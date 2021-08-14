/*
 * (MIT License)
 * Copyright © 2017-2021  Douglas N. Hoover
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

/**
 *  Flag indicating that we should set alpha adjustment, either
 *  because we just opened the page or because the user pressed the
 *  "Use Compass" button.
 */
let needAlphaAdjustment = false;
let alphaAdjustment = 0;
let noDOC = false;
let isApple = !! navigator.userAgent && navigator.userAgent.indexOf( 'Mac OS X' ) >= 0;

function setNoDOC( val ) {

	noDOC = val;

}

let lastTrueAlpha = 0;
let lastAlt = 0;

/**
 *  Indicates that we should orient the view once even if we are not
 *  using DOC; because if the user pressed either the "Device
 *  Compass", the "Point North", or the "Orient" button.
 */
let doOrient = false;

function setTrueNorth() {

	needAlphaAdjustment = true;

}

let orientationAngle = 0;
function orientationChangeHandler() {

	orientationAngle = window.orientation;

}


function deviceOrientationHandler( e ) {

	if ( noDOC && ! doOrient ) return;

	doOrient = false;

	// we can't really tell if we are going to get device
	// orientation events until we get them

	let rawAlpha = 360 - e.alpha;

	if ( isApple &&
		 ( typeof e.webkitCompassHeading === 'number' ) &&
		 needAlphaAdjustment ) {

		alphaAdjustment = e.alpha - e.webkitCompassHeading;
		needAlphaAdjustment = false;

	} else if ( e.absolute ) {

		alphaAdjustment = 0;
		needAlphaAdjustment = false;

	} else if ( needAlphaAdjustment ) {

		alphaAdjustment = - rawAlpha;
		needAlphaAdjustment = false;

	}

	let trueAlpha = rawAlpha + alphaAdjustment;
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

	// Orientation flips when alt reaches 90.  Undo that.
	// This has the side effect of making the view flip when
	// alt goes below 0, but that seems ok.  You just can't look down.
	if ( alt < 0 ) {

		alt += 180;
		trueAlpha += 180;

	}

	if ( Math.abs( trueAlpha - lastTrueAlpha ) > 0.1 &&
		 Math.abs( alt - lastAlt ) > 0.1 ) {

		lastTrueAlpha = trueAlpha;
		lastAlt = alt;
		ssettings.set( 'view', 'elevation', alt, false );
		ssettings.set( 'view', 'rotation', trueAlpha + orientationAngle );

	}

}

export {
	setTrueNorth,
	setNoDOC,
	doOrient,
	deviceOrientationHandler,
	orientationChangeHandler,
};
