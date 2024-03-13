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

import {
	Vector2,
	Vector3,
} from '../../js/three.js/three.module.js';
import Utils from './Utils.js';
import { viewer } from './Viewer.js';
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
let titleSprite2 = null;

LScript.init = function ( titlePage ) {

	let titleCanvas1 = document.createElement( 'canvas' );
	titleCanvas1.height = 400;
	titleCanvas1.width = 2000;

	titleSprite1 = new CanvasSprite(
		titleCanvas1, - 0.16, - 0.6, 'hsl(195,0%,55%)', 80 );
	titleSprite1.setCenter( 0.75, 0.9 );

	titlePage.addCanvasSprite( titleSprite1 );

	let titleCanvas2 = document.createElement( 'canvas' );
	titleCanvas2.height = 400;
	titleCanvas2.width = 2000;

	titleSprite2 = new CanvasSprite(
		titleCanvas2, 1.35, - 0.7, 'hsl(195,0%,55%)', 80 );
	titleSprite2.setCenter( 0.75, 0.9 );

	titlePage.addCanvasSprite( titleSprite2 );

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
			latitude: 45,
			longitude: 90,
			altitude: 1,
			//cwp: { x: 0, y: 0, z: 0 },
		},
		view: {
			'view-decimals': '1',
			roll: 0,
			noroll: false,
			zoom: 95,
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

	ssettings.importSettings( initialSettings );
	API.viewPlanet( 'sun' );
	//let elevation = ssettings.get( 'view', 'elevation' );
	//API.rotate( elevation + 0.1, undefined );
	API.setTracking( 'sun', true );
	API.setTime( new Date( '1615-05-03T06:00:00Z' ).getTime() );
	API.setTimeRate( 5 );
	//API.toggleTimeStopped( false );

};

const circle = document.getElementById( 'circle1' );
circle.style.display = 'block';
circle.style.top = '1000';
circle.style.left = '1000';
const rect = circle.getBoundingClientRect();
const width = rect.width;
const height = rect.height;

const screenPos = new Vector2();
const projectedPos = new Vector3();

LScript.writeTitle = function ( renderer ) {

	if ( titleSprite1 ) {

		const mercury = API.getPlanetOrMoon( 'mercury' );
		Utils.toScreenPosition( mercury.group, viewer.camera._camera, renderer, projectedPos, screenPos );
		circle.style.left = ( screenPos.x - width / 2 ) + 'px';
		circle.style.top = ( screenPos.y - height / 2 ) + 'px';

		let dateString = getDateTimeStringUTC( API.getTime(), '%YYYY %MM %DD  %hh:%mm UTC' );
		titleSprite1.writeLines( [
			[ 'Transit of Mercury' ], [],
			[ 'Viewed from Earth, 90\u00B0 E, 45\u00B0 N', '', '', '65px sans-serif' ],
			[ dateString, '', '', '65px sans-serif' ],
		] );

		// titleSprite2.writeLines( [
		// 	[ 'Sun\'s North Pole is at top', '', '',
		// 	  '65px sans-serif' ],
		// ] );

	}

};

export default LScript;
