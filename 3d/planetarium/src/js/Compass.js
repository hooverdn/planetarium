

import { ssettings } from './settingsControl.js';

// so it will also work in node
var window;
window = window || {};

// to make this into a class Compass or Orientation?

let noDOC = false;
let isApple = false;

let compassHeading = 0;

let needAlphaAdjustment = true;
let alphaAdjustment = 0;
let compassCorrection = undefined;

function getCompassCorrection() {

	if ( compassCorrection === undefined ) {

		compassCorrection = ssettings.get( 'location', 'compassCorrection' );
		compassCorrection = compassCorrection === undefined ? 0 : compassCorrection;

	}

}


function requestCompassCorrection() {

	//if ( !useCompass ) { return; }

	let httpRequest = new XMLHttpRequest();

	httpRequest.onreadystatechange = handleCompassCorrection;

	httpRequest.open( 'POST', 'https://www.ngdc.noaa.gov/geomag-web/calculators/calculateDeclination', true );
	httpRequest.setRequestHeader( 'Content-Type', 'application/x-www-form-urlencoded' );
	httpRequest.send( 'browserRequest=true&lat1=37.4&lat1Hemisphere=N&lon1=122&lon1Hemisphere=W&model=WMM&startYear=2017&startMonth=7&startDay=27&resultFormat=xml' );

	function handleCompassCorrection() {

		if ( httpRequest.readyState === XMLHttpRequest.DONE ) {

			if ( httpRequest.status === 200 ) {

				let doc = httpRequest.responseXML;
				let xpathResult =
                    doc.evaluate( '//declination', doc, null, XPathResult.NUMBER_TYPE, null );
				if ( xpathResult && ! xpathResult.invalidIteratorState && xpathResult.resultType === XPathResult.NUMBER_TYPE ) {

					setCompassCorrection( xpathResult.numberValue );

					console.log( 'Compass correction: ' + compassCorrection );
					return;

				}

			}

			// log any error
			console.log( 'Compass correction request failed:' +
                         ' status: ' + httpRequest.status +
                         ', responseText ' + httpRequest.responseText );

			clearCompassCorrection();

		}

	}

}

function setCompassCorrection( angle ) {

	compassCorrection = angle;
	ssettings.set( 'location', 'compassCorrection', compassCorrection );

}

function clearCompassCorrection() {

	setCompassCorrection( 0 );

}

let lastTrueAlpha = - 1000;
let lastBeta = - 1000;

function setTrueNorth() {

	alphaAdjustment = lastTrueAlpha;
	needAlphaAdjustment = false;

}
window.setTrueNorth = setTrueNorth;

function setDirectionFromCompass() {

	needAlphaAdjustment = true;

}
window.setDirectionFromCompass = setDirectionFromCompass;


function absoluteOrientationHandler( e ) {

	if ( noDOC ) return;

	//useDeviceOrientation = true;
	//cameraControl.disable();

	compassHeading = 360 - e.alpha + getCompassCorrection();

}


function deviceOrientationHandler( e ) {

	if ( noDOC ) return;

	// we can't really tell if we are going to get device
	// orientation events until we get them

	let rawAlpha = 360 - e.alpha;

	if ( isApple && e.webkitCompassHeading && needAlphaAdjustment ) {

		alphaAdjustment = e.alpha - e.webkitCompassHeading + getCompassCorrection();
		needAlphaAdjustment = false;

	} else if ( compassHeading && needAlphaAdjustment ) {

		alphaAdjustment = compassHeading - rawAlpha;
		needAlphaAdjustment = false;

	}

	let trueAlpha = rawAlpha + alphaAdjustment;

	trueAlpha = trueAlpha % 360;
	if ( trueAlpha > 180 ) trueAlpha -= 360;
	if ( trueAlpha < - 180 ) trueAlpha += 360;

	if ( Math.abs( trueAlpha - lastTrueAlpha ) > 1 ||
         Math.abs( e.beta - lastBeta ) > 1 ) {

		lastTrueAlpha = e.alpha;
		lastBeta = e.beta;

		let alt = e.beta;
		if ( alt < 0 ) alt = 0;
		if ( alt > 89 ) alt = 89;
		ssettings.set( 'view', 'rotation', trueAlpha );
		ssettings.set( 'view', 'elevation', alt );

	}

}

function initOrientation( isMobile, isAppleIn ) {

	isApple = !! isAppleIn;

	// We need this check because otherwise we get an "elevation 0" event on
	// webkit browsers.
	if ( isMobile ) {

		if ( 'ondeviceorientationabsolute' in window ) {

			window.addEventListener( 'deviceorientationabsolute', absoluteOrientationHandler, false );

		}

		if ( 'ondeviceorientation' in window ||
             ( isApple && window.DeviceOrientationEvent ) ) {

			window.addEventListener( 'deviceorientation', deviceOrientationHandler, false );

		}

	}

}

export { initOrientation, requestCompassCorrection };
