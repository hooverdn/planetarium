/*
 * (MIT License)
 * Copyright © 2020-2021  Douglas N. Hoover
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

import { ssettings, } from './SSettings.js';
import {
	getDateTimeStringUTC,
} from './ScriptUtils.js';

import CanvasSprite from './CanvasSprite.js';

import API from './API.js';

/**
 *  A simplified "lite script" that,  on init,  sets the
 *  settings as required,  and after that just writes  the titles when
 *  requested, expected to be on each screen refresh.
 */
class LScript {

}

let titleSprite = null;

LScript.init = function ( titlePage ) {

	let titleCanvas = document.createElement( 'canvas' );
	titleCanvas.height = 600;
	titleCanvas.width = 2000;

	titleSprite = new CanvasSprite(
		titleCanvas, 0, - 100, 'hsl(195,0%,0%)', 80 );
	titleSprite.setCenter( 0, 0 );

	titlePage.addCanvasSprite( titleSprite );

	// Should we be able to set multiple settings from an object?
	// Or is that importSettings?  I think so.

	var initialSettings = {
		general: {
			version: '3.4.1',
		},
		location: {
			floating: 0,
			floatModeCt: 2, // number of float modes that are enabled
			planet: 'earth',
			'location-decimals': '1',
			latitude: 0,
			longitude: 0,
			altitude: 1,
			//cwp: { x: 0, y: 0, z: 0 },
		},
		view: {
			'view-decimals': '1',
			rt_ascension: 0,
			declination: 0,
			roll: 180,
			noroll: false, //true,
			zoom: 95,
			baseTimeUpdateInterval: 2000,
		},
		time: {
			gmt_offset: '0',
			local_time: false,
		},
		planets: {
			planetmag: 1,
			localsystemmag: 1,
			sunmoonmag: 1,
			sunbrightness: 2,
			magstyle: 'Gradual',
		},
		stars: {
			starbrightness: 60,
			colorlevel: 5,
		},
		information: {
			lines: false,
			labels: 'none',
			infobars: 'none',
			labelpalette: 'equispaced',
			os_controls_on: 'no',
			annotate: 0,
			trackball: false,
			controlpanel: false,
			crosshairs: false,
			controlstab: false,
		},
	};

	API.setHomePlanet( 'earth' );
	ssettings.importSettings( initialSettings );
	API.setAltitude( 1 );
	API.setLatLong( 0, 0 );
	//let elevation = ssettings.get( 'view', 'elevation' );
	//API.rotate( elevation + 0.1, undefined );
	API.setTime( new Date( '2024-03-20T12:44:37Z' ).getTime() );
	API.viewPlanet( 'sun' );
	//API.setTime( new Date( '2024-03-20T10:39:37Z' ).getTime() );
	API.setTimeRate( 100 );
	API.setZoom( 95 );
	API.rotateEquatorial( 0, 0, 0 );
	API.toggleTimeStopped( true );

};

LScript.writeTitle = function () {

	if ( titleSprite ) {

		let dateString = getDateTimeStringUTC( API.getTime(), '%YYYY %MM %DD  %hh:%mm UTC' );
		titleSprite.writeLines( [
			[ 'TRANSITS', '', '', '300px sans-serif' ],
		] );

	}

};

export default LScript;
