/*
 * (MIT License)
 * Copyright © 2024  Douglas N. Hoover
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

import {
	Vector3,
} from '../../js/three.js/three.module.js';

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

const minDist = 19.5;
const maxDist = 143.3;
const distDiff = maxDist - minDist;

// const farTime = new Date( '1937-012-25T16:12:00Z' ).getTime();
// const nearTime = new Date( '1936-12-28T01:15:00Z' ).getTime();
const farTime = new Date( '1936-12-31T03:30:00Z' ).getTime(); // -164.05, 22.8
const nearTime = new Date( '1937-01-01T13:09:00Z' ).getTime(); //161.47, 22.8
const factor = Math.PI / ( 1 * ( nearTime - farTime ) );

LScript.init = function ( titlePage ) {

	let titleCanvas = document.createElement( 'canvas' );
	titleCanvas.height = 400;
	titleCanvas.width = 2000;

	titleSprite = new CanvasSprite(
		titleCanvas, - 0.1, - 0.6, 'hsl(195,0%,55%)', 80 );
	titleSprite.setCenter( 0.75, 0.9 );

	titlePage.addCanvasSprite( titleSprite );

	// Should we be able to set multiple settings from an object?
	// Or is that importSettings?  I think so.

	var initialSettings = {
		general: {
			version: '3.4.1',
		},
		location: {
			floating: 1,
			floatModeCt: 2, // number of float modes that are enabled
			planet: 'neptune',
			'location-decimals': '2',
			longitude: - 164.05,
			latitude: 22.8,
			altitude: 26,
			//cwp: { x: 0, y: 0, z: 0 },
		},
		view: {
			'view-decimals': '1',
			roll: 0,
			noroll: false,
			zoom: 7,
			baseTimeUpdateInterval: 16,
		},
		time: {
			gmt_offset: '0',
			local_time: false,
			stopped: true,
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
			trackball: true,
			controlpanel: true,
			crosshairs: true,
			controlstab: false,
		},
	};

	API.setHomePlanet( 'neptune' );
	ssettings.importSettings( initialSettings );
	//API.setLocationDecimals( 1 );
	API.setAltitude( 26 );
	API.setLatLong();
	API.viewPlanet( 'triton' );
	//let elevation = ssettings.get( 'view', 'elevation' );
	//API.rotate( elevation + 0.1, undefined );
	API.setTracking( 'triton', true );
	API.setTime( farTime ); // fixed
	API.setTimeRate( 360 );
	//API.toggleControlPanel();
	//API.toggleTimeStopped( false );

};

const neptunePos = new Vector3();
const cameraPos = new Vector3();
const tritonPos = new Vector3();
const projection = new Vector3();

function formatNumber( num ) {

	num /= 1000;
	if ( num < 1000 ) {

		return num.toFixed() + ',000';

	} else {

		return Math.floor( num / 1000 ) + ',' +
			( 1000 + num % 1000 ).toFixed().substring( 1 ) +
			',000';

	}

}

LScript.writeTitle = function () {

	if ( titleSprite ) {

		let dateString = getDateTimeStringUTC( API.getTime(), '%YYYY %MM %DD  %hh:%mm UTC' );
		titleSprite.writeLines( [
			[ 'Triton Transits Neptune' ],
			[ '(Orbiting backwards)', '', '', '65px sans-serif' ],
			[ 'Viewed from near Neptune', '', '', '65px sans-serif' ],
			[ dateString, '', '', '65px sans-serif' ],
		] );

	}

};

export default LScript;
