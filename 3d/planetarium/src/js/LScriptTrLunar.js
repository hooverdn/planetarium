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

let titleSprite1 = null;

LScript.init = function ( titlePage ) {

	let titleCanvas1 = document.createElement( 'canvas' );
	titleCanvas1.height = 400;
	titleCanvas1.width = 2000;

	titleSprite1 = new CanvasSprite(
		titleCanvas1, - 0.16, - 0.6, 'hsl(195,0%,55%)', 80 );
	titleSprite1.setCenter( 0.75, 0.9 );

	titlePage.addCanvasSprite( titleSprite1 );

	// Should we be able to set multiple settings from an object?
	// Or is that importSettings?  I think so.

	var initialSettings = {
		general: {
			version: '3.4.1',
		},
		location: {
			floating: 0,
			floatModeCt: 2, // number of float modes that are enabled
			planet: 'moon',
			'location-decimals': '1',
			latitude: 0,
			longitude: 139.2,
			altitude: 1.583,
			//cwp: { x: 0, y: 0, z: 0 },
		},
		view: {
			'view-decimals': '1',
			roll: 0,
			noroll: false,
			zoom: 60,
			baseTimeUpdateInterval: 16,
		},
		time: {
			gmt_offset: '0',
			local_time: false,
		},
		planets: {
			planetmag: 1,
			localsystemmag: 1,
			sunmoonmag: 1,
			sunbrightness: 3,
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
			controlpanel: true,
			crosshairs: true,
			controlstab: false,
		},
	};

	API.setHomePlanet( 'moon' );
	ssettings.importSettings( initialSettings );
	API.setLatLong();
	API.setAltitude( 1.583 );

	API.setTime( new Date( '1919-05-29T13:00:00Z' ).getTime() );
	API.setTimeRate( 15 );

	API.viewPlanet( 'sun' );
	//let elevation = ssettings.get( 'view', 'elevation' );
	//API.rotate( elevation + 0.1, undefined );
	API.setTracking( 'sun', true );
	//API.rotateEquatorial( 247.89, - 0.03 );

	let ra = API.getSetting( 'view', 'rt_ascension' ) + 180;
	if ( ra >= 360 ) ra -= 360;
	let decl = - API.getSetting( 'view', 'declination' );
	API.rotateEquatorial( ra, decl );

	//API.toggleControlPanel();
	//API.toggleTimeStopped( false );

};

LScript.writeTitle = function () {

	if ( titleSprite1 ) {

		let dateString = getDateTimeStringUTC( API.getTime(), '%YYYY %MM %DD  %hh:%mm UTC' );
		titleSprite1.writeLines( [
			[ 'Lunar Transit of Earth' ], [],
			[ 'Viewed from near the Moon, 139.2\u00B0 W, 0\u00B0 Lat',
			  '', '', '65px sans-serif' ],
			[ dateString, '', '', '65px sans-serif' ],
		] );

	}

};

export default LScript;
