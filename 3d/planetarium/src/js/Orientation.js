/*
 * (MIT License)
 * Copyright 2017,2018  Douglas N. Hoover
 *
 * Permission is hereby granted, free of charge, to any person obtaining
 * a copy of this software and associated documentation files (the
 * "Software"), to deal in the Software without restriction, including
 * without limitation the rights to use, copy, modify, merge, publish,
 * distribute, sublicense, and/or sell copies of the Software, and to
 * permit persons to whom the Software is furnished to do so, subject to
 * the following conditions:
 *
 * The above copyright notice and this permission notice shall be
 * included in all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
 * MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
 * LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
 * OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
 * WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
 */

import { ssettings } from './SSettings.js';

// make this into a class Compass or Orientation?

let compassHeading = 0;

/**
 *  Flag indicating that we should set alpha adjustment, either
 *  because we just opened the page or because the user pressed the
 *  "Use Compass" button.
 */
let needAlphaAdjustment = true;
let alphaAdjustment = 0;
let noDOC = false;
let isApple = navigator.userAgent.indexOf( 'Mac OS X' ) >= 0;

function setNoDOC( val ) {

	noDOC = val;

}

let lastTrueAlpha = - 1000;
let lastBeta = - 1000;

function setTrueNorth() {

	alphaAdjustment = lastTrueAlpha;
	needAlphaAdjustment = false;

}

function setDirectionFromCompass() {

	needAlphaAdjustment = true;

}

let orientationAngle = 0;
function orientationChangeHandler() {

	orientationAngle = window.orientation;

}


/**
 *  Get compass direction in case DeviceOrientationEvents are relative.
 */
function absoluteOrientationHandler( e ) {

	if ( noDOC /*|| ! needAlphaAdjustment */ ) return;

	e.stopPropagation();
	e.preventDefault();

	let newCompassHeading = 360 - e.alpha;
	if ( newCompassHeading - compassHeading > 180 ) {

		newCompassHeading -= 360;

	} else if ( compassHeading - newCompassHeading > 180 ) {

		newCompassHeading += 360;

	}

	trueAlpha -= 0.1 * ( newCompassHeading - compassHeading );
	compassHeading = compassHeading * 0.9 + newCompassHeading * 0.1;
	compassHeading = compassHeading % 360;
	if ( compassHeading > 180 ) compassHeading -= 360;
	if ( compassHeading < - 180 ) compassHeading += 360;

	//console.log( 'set compass heading to ' + compassHeading );

}

/**
 *  Indicates that we should orient the view once even if we are not
 *  using DOC; for example if the user pressed the orient button or
 *  "one of the buttons to orient using compass or to manually set
 *  north.
 */
let doOrient = false;
let trueAlpha = 0;

function deviceOrientationHandler( e ) {

	if ( noDOC && ! doOrient ) return;

	doOrient = false;

	// we can't really tell if we are going to get device
	// orientation events until we get them

	let rawAlpha = 360 - e.alpha;

	if ( isApple && e.webkitCompassHeading && needAlphaAdjustment ) {

		alphaAdjustment = e.alpha - e.webkitCompassHeading;
		needAlphaAdjustment = false;

	} else /* if ( needAlphaAdjustment ) */ {

		if ( e.absolute ) {

			alphaAdjustment = 0;

		} else {

			alphaAdjustment = compassHeading - rawAlpha;

		}
		needAlphaAdjustment = false;

	}

	trueAlpha = rawAlpha + alphaAdjustment;
	if ( e.absolute ) {

		if ( lastTrueAlpha - trueAlpha > 180 ) lastTrueAlpha -= 360;
		else if ( trueAlpha - lastTrueAlpha > 180 ) lastTrueAlpha += 360;
		trueAlpha = lastTrueAlpha * 0.9 + trueAlpha * 0.1;

	}
	trueAlpha = trueAlpha % 360;
	if ( trueAlpha > 180 ) trueAlpha -= 360;
	if ( trueAlpha < - 180 ) trueAlpha += 360;

	let alt;
	switch ( orientationAngle ) {

	case 0:
		alt = e.beta;
		break;

	case 90:
		alt = - e.gamma;
		break;

	case 270:
	case - 90:
		alt = e.gamma;
		break;

	default:
		console.log( 'unexpected orientationAngle ' + orientationAngle );

	}

	if ( Math.abs( trueAlpha - lastTrueAlpha ) > 1 ||
	     Math.abs( alt - lastBeta ) > 1 ) {

		lastTrueAlpha = trueAlpha; //e.alpha;

		lastBeta = alt;

		if ( alt < 0 ) alt = 0;
		if ( alt > 89 ) alt = 89;
		ssettings.set( 'view', 'rotation', trueAlpha + orientationAngle );
		ssettings.set( 'view', 'elevation', alt );

	}

}

export {
	setTrueNorth,
	setDirectionFromCompass,
	setNoDOC,
	doOrient,
	absoluteOrientationHandler,
	deviceOrientationHandler,
	orientationChangeHandler,
};
