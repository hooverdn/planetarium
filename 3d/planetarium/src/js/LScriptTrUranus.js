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
	titleCanvas.height = 400;
	titleCanvas.width = 2000;

	titleSprite = new CanvasSprite(
		titleCanvas, 1.2, - 0.6, 'hsl(195,0%,55%)', 80 );
	titleSprite.setCenter( 0.75, 0.9 );

	titlePage.addCanvasSprite( titleSprite );

	// Should we be able to set multiple settings from an object?
	// Or is that importSettings?  I think so.

	var initialSettings = {
		general: {
			version: '3.5.0',
		},
		location: {
			floating: 1,
			floatModeCt: 2, // number of float modes that are enabled
			planet: 'uranus',
			'location-decimals': '1',
			longitude: 0,
			latitude: 0,
			altitude: 90,
			//cwp: { x: 0, y: 0, z: 0 },
		},
		view: {
			'view-decimals': '1',
			roll: 0,
			noroll: false,
			zoom: 40,
			baseTimeUpdateInterval: 1250,
			cwq: { x: - 0.34736694393981776,
				   y: 0.9190456851246964,
				   z: 0.14006187154829353,
				   w: 0.12277584066084946 },
		},
		time: {
			gmt_offset: '0',
			local_time: false,
		},
		planets: {
			planetmag: 1,
			localsystemmag: 1,
			sunmoonmag: 1,
			sunbrightness: 1.8,
			magstyle: 'Gradual',
		},
		stars: {
			starbrightness: 60,
			colorlevel: 5,
		},
		information: {
			lines: false,
			labels: 'none',
			infobars: 'all',
			labelpalette: 'equispaced',
			os_controls_on: 'no',
			annotate: 0,
			trackball: false,
			controlpanel: true,
			crosshairs: true,
			controlstab: false,
		},
	};

	API.setHomePlanet( 'uranus' );
	ssettings.importSettings( initialSettings );
	//API.setLocationDecimals( 1 );
	API.setLatLong( 0, 0 );
	API.setAltitude( 91 );
	API.viewPlanet( 'uranus' );
	API.rotateEquatorial( 359.1, 0, 0 );
	//let elevation = ssettings.get( 'view', 'elevation' );
	//API.rotate( elevation + 0.1, undefined );
	//API.setTracking( 'uranus', true );
	API.setTime( new Date( '2259-12-30T12:42:11Z' ).getTime() ); // fixed
	//API.setTime( new Date( '2259-07-28T21:30:00Z' ).getTime() ); // fixed
	API.setTimeRate( 120 );
	//API.toggleControlPanel();
	//API.toggleTimeStopped( false );

};

LScript.writeTitle = function () {

	if ( titleSprite ) {

		let dateString = getDateTimeStringUTC( API.getTime(), '%YYYY %MM %DD  %hh:%mm UTC' );
		titleSprite.writeLines( [
			[ 'Ariel, Miranda, Umbriel, and' ],
			[ 'Oberon Transit Uranus' ],
			[],
			[ 'Viewed from near Uranus', '', '', '65px sans-serif' ],
			[ dateString, '', '', '65px sans-serif' ],
		] );

	}

};

export default LScript;
