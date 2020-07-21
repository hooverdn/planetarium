/*
 * (MIT License)
 * Copyright © 2020  Douglas N. Hoover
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
} from 'three';

import { ssettings, } from './SSettings.js';
import {
	Chain,
	ChainSection,
	noop,
	setCanvasRenderScene,
	day,
} from './ScriptUtils.js';

import CanvasSprite from './CanvasSprite.js';

import API from './API.js';
import { AU } from './Planet.js';

class Script {

}

let months = [
	'Jan.',
	'Feb.',
	'Mar.',
	'Apr.',
	'May',
	'June',
	'July',
	'Aug.',
	'Sept.',
	'Oct.',
	'Nov.',
	'Dec.'
];

function getDateString( dateObj ) {

	let date = dateObj.getUTCDate();
	let dayStr = ( date < 10 ? '0' : '' ) + date;
	return dateObj.getUTCFullYear() + ', ' +
		months[ dateObj.getUTCMonth() ] + ' ' + dayStr;

}

let worldPos = new Vector3();
// In millions of KM, to 2 decimals.
function distanceToSun() {

	API.getWorldPosition( 'mercury', worldPos );
	let rounded = Math.round( worldPos.length() * AU / 10000 ) / 100 + 0.0001;
	let str = '' + rounded;

	return str.substr( 0, 5 );

}

Script.run = function ( canvasIn, renderIn, sceneIn, titlePage ) {

	ssettings.scriptRunning = true;

	setCanvasRenderScene( canvasIn, renderIn, sceneIn );

	let titleCanvas = document.createElement( 'canvas' );
	titleCanvas.height = 400;
	titleCanvas.width = 2000;

	let titleSprite = new CanvasSprite(
		titleCanvas, 0.0, - 0.58, 'hsl(195,0%,55%)', 80 );
	titleSprite.setTextAlign( 'center' );
	titleSprite.setCenter( 0.5, 1.0 );

	titlePage.addCanvasSprite( titleSprite );

	let textCanvas = document.createElement( 'canvas' );
	textCanvas.height = 1200;
	textCanvas.width = 1300;

	let textSprite = new CanvasSprite(
		textCanvas, 0.0, - 0.60, 'hsl(195,0%,55%)', 70 );
	textSprite.setTextAlign( 'center' );
	textSprite.setCenter( 0.5, 0.65 );

	titlePage.addCanvasSprite( textSprite );

	const planetName = 'mercury';
	API.realTime();
	API.toggleTimeStopped();
	API.setMode( 'st' );
	API.setHomePlanet( planetName );
	API.setLatLong( 0, 126.5 );
	API.rotate( 3, 180.0, 0 );
	API.setZoom( 4 );

	const targetDate = new Date();
	targetDate.setUTCFullYear( 2020 );
	targetDate.setUTCMonth( 6 );
	targetDate.setUTCDate( 14 );
	targetDate.setUTCHours( 0 );
	targetDate.setUTCMinutes( 0 );
	targetDate.setUTCSeconds( 0 );
	let startTime = targetDate.getTime();

	let textStep = 0;
	const titleStrArray = [
		[ 'Mercury', 'Distance to Sun: ', ' million KM', 'Earth date: ' ],
		[ '', '', ' \u00D7 10\u2076 KM', '' ]
	];
	let titleStrs = titleStrArray[ 0 ];

	titleSprite.writeLines( [
		titleStrs[ 0 ],
		titleStrs[ 1 ] + distanceToSun() + titleStrs[ 2 ],
		titleStrs[ 3 ] + getDateString( targetDate ),
	] );

	API.setTime( startTime ),

	API.setSetting( 'planets', 'planetmag', 10 );
	API.setSetting( 'planets', 'sunmoonmag', 1 );
	API.setSetting( 'planets', 'sunbrightness', 1 );
	API.setSetting( 'stars', 'starbrightness', 10 );
	API.setSetting( 'decoration', 'lines', false );
	API.setSetting( 'decoration', 'directions', false );

	const chain = new Chain( [] );
	chain.addStep( 0, noop );

	const timeUpdater = new ChainSection(
		null,
		function () {

			this.starts = [ startTime ];
			this.goals = [ startTime + 36 * day ];

		},
		54000,
		function ( vals ) {

			let time = vals[ 0 ];
			API.setTime( time );
			targetDate.setTime( time );

			titleSprite.writeLines( [
				titleStrs[ 0 ],
				titleStrs[ 1 ] + distanceToSun() + titleStrs[ 2 ],
				titleStrs[ 3 ] + getDateString( targetDate ),
			] );

			if ( textStep < 1 && targetDate.getUTCMonth() === 6 &&
				 targetDate.getUTCDate() === 16 ) {

				textStep ++;
				textSprite.fadeToLines(
					0, 0, 0.4 * day,
					[
						'', '',
						'The closer Mercury is to the Sun,',
						'the faster it goes around the Sun.',
					]
				);
				titleSprite.startFade( 0, 0.4 * day, function () {

					titleStrs = titleStrArray[ 1 ];
					titleSprite.setFont( 'courier new' );
					titleSprite.startFade( 1, 0.4 * day );

				} );

			} else if ( textStep < 2 && targetDate.getUTCMonth() === 6 &&
				 targetDate.getUTCDate() === 19 ) {

				textStep ++;
				//textSprite.advance();
				textSprite.fadeToLines(
					0.4 * day, 0.4 * day, 0.4 * day,
					[
						'',
						'The faster Mercury goes around ',
						'the Sun, the slower the Sun moves',
						'forward across Mercury\'s sky.',
					]
				);

			} else if ( textStep < 3 && targetDate.getUTCMonth() === 6 &&
				 targetDate.getUTCDate() === 22 ) {

				textStep ++;
				//textSprite.advance();
				textSprite.fadeToLines(
					0.4 * day, 0.4 * day, 0.4 * day,
					[
						'From where we are watching,',
						'sunset will occur just before',
						'and just after Mercury reaches',
						'its closest point to the Sun.',
					]
				);

			} else if ( textStep < 4 && targetDate.getUTCMonth() === 6 &&
						targetDate.getUTCDate() === 25 ) {

				textStep ++;
				textSprite.startFade( 0, 0.5 * day );

			} else if ( textStep < 5 && targetDate.getUTCMonth() === 7 &&
				 targetDate.getUTCDate() === 16 ) {

				textStep ++;
				titleSprite.startFade( 0, 0.75 * day );//titleSprite.clear();

			}
			textSprite.stepFade();
			titleSprite.stepFade();

		},
		[ x => x ],
	);
	timeUpdater.addToChain( chain );

	chain.run().then( console.log )
		.finally(
			() => {

				ssettings.scriptRunning = false;
				titlePage.removeCanvasSprite( titleSprite );
				//renderIn();

			}

		);

};


export default Script;
