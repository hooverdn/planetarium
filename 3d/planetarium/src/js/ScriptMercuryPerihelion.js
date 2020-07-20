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

	return dateObj.getUTCFullYear() + ', ' +
		months[ dateObj.getUTCMonth() ] + ' ' +
		dateObj.getUTCDate();

}

let worldPos = new Vector3();
// In millions of KM, to 2 decimals.
function distanceToSun() {

	API.getWorldPosition( 'mercury', worldPos );
	let str = '' + ( worldPos.length() * AU / 1000000 );
	return str.substring( 0, 4 );

}

Script.run = function ( canvasIn, renderIn, sceneIn, titlePage ) {

	ssettings.scriptRunning = true;

	setCanvasRenderScene( canvasIn, renderIn, sceneIn );

	let titleCanvas = document.createElement( 'canvas' );
	titleCanvas.height = 120;
	titleCanvas.width = 1800;

	let titleSprite = new CanvasSprite(
		titleCanvas, - 0.95, 0.98, 'yellow', 90 );

	titlePage.addCanvasSprite( titleSprite );

	let textCanvas = document.createElement( 'canvas' );
	textCanvas.height = 1200;
	textCanvas.width = 1300;

	let textSprite = new CanvasSprite(
		textCanvas, - 0.95, 0.84, 'lightblue', 70 );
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
	targetDate.setUTCDate( 19 );
	targetDate.setUTCHours( 0 );
	targetDate.setUTCMinutes( 0 );
	targetDate.setUTCSeconds( 0 );
	let startTime = targetDate.getTime();
	titleSprite.writeLine(
		getDateString( targetDate ) +
			', Millions of KM to Sun ' + distanceToSun() );

	textSprite.writeLines(
		[
			'On Mercury, the stars move across',
			'the sky at the same rate as',
			'the planet turns \u2013 very slowly.'
		]
	);
	API.setTime( startTime ),

	API.setSetting( 'planets', 'planetmag', 10 );
	API.setSetting( 'planets', 'sunmoonmag', 1 );
	API.setSetting( 'planets', 'sunbrightness', 1 );
	API.setSetting( 'stars', 'starbrightness', 10 );
	API.setSetting( 'decoration', 'lines', false );
	API.setSetting( 'decoration', 'directions', false );

	const chain = new Chain( [] );
	chain.addStep( 0, noop );

	let textStep = 0;

	const timeUpdater = new ChainSection(
		null,
		function () {

			this.starts = [ startTime ];
			this.goals = [ startTime + 30 * day ];

		},
		54000,
		function ( vals ) {

			let time = vals[ 0 ];
			API.setTime( time );
			targetDate.setTime( time );
			if ( textStep < 8 ) {

				titleSprite.writeLine(
					getDateString( targetDate ) +
						', Millions of KM to Sun ' + distanceToSun() );

			}
			if ( textStep < 1 && targetDate.getUTCMonth() === 6 &&
				 targetDate.getUTCDate() === 21 ) {

				textStep = 1;
				textSprite.advance();
				textSprite.appendLines(
					[
						'Mercury\'s orbital motion makes',
						'the Sun move even more slowly,',
						'and the stars pass it by.',
					]
				);

			} else if ( textStep < 2 && targetDate.getUTCMonth() === 6 &&
				 targetDate.getUTCDate() === 24 ) {

				textStep = 2;
				textSprite.writeLines(
					[
						'As Mercury gets closer to the Sun,',
						'it orbits the Sun faster. That makes',
						'the Sun move slower yet \u2026',
					]
				);

			} if ( textStep < 3 && targetDate.getUTCMonth() === 7 &&
				   targetDate.getUTCDate() === 1 ) {

				textStep = 3;
				textSprite.advance();
				textSprite.appendLines(
					[
						'\u2026 until, finally, the Sun',
						'comes to a complete stop.',
					]
				);

			} else if ( textStep < 4 && targetDate.getUTCMonth() === 7 &&
				 targetDate.getUTCDate() === 3 ) {

				textStep = 4;
				textSprite.advance();
				textSprite.appendLines(
					[
						'Then it backs up.',
					]
				);

			} else if ( textStep < 5 && targetDate.getUTCMonth() === 7 &&
				 targetDate.getUTCDate() === 10 ) {

				textStep = 5;
				textSprite.writeLines(
					[
						'As Mercury gets farther away,',
						'the Sun stops moving backwards \u2026',
					]
				);

			} else if ( textStep < 6 && targetDate.getUTCMonth() === 7 &&
				 targetDate.getUTCDate() === 12 ) {

				textStep = 6;
				textSprite.advance();
				textSprite.appendLines(
					[
						'\u2026 resumes moving forward \u2026',
					]
				);

			} else if ( textStep < 7 && targetDate.getUTCMonth() === 7 &&
				 targetDate.getUTCDate() === 15 ) {

				textStep = 7;
				textSprite.advance();
				textSprite.appendLines(
					[
						'\u2026 and finally sets.',
					]
				);

			} else if ( textStep < 8 && targetDate.getUTCMonth() === 7 &&
				 targetDate.getUTCDate() === 16 ) {

				textStep = 8;
				titleSprite.clear();
				textSprite.clear();

			}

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
