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
} from '../../js/three.js/three.module.js';

import { ssettings, } from './SSettings.js';
import {
	Chain,
	ChainSection,
	pauseSteps, noop,
	setCanvasRenderScene,
	day, year,
	months,
} from './ScriptUtils.js';

import CanvasSprite from './CanvasSprite.js';

import API from './API.js';
import { AU } from './Planet.js';

class Script {

}

Script.run = function ( canvasIn, renderIn, sceneIn, titlePage ) {

	ssettings.scriptRunning = true;

	setCanvasRenderScene( canvasIn, renderIn, titlePage.scene );

	let fadeCanvas = document.createElement( 'canvas' );
	fadeCanvas.height = 2 * window.innerHeight;
	fadeCanvas.width = 2 * window.innerWidth;
	let fadeSprite =
		new CanvasSprite( fadeCanvas, 0.0, 0.0, 'black', 90 );
	fadeSprite.name = 'fadeSprite';
	fadeSprite.setCenter( 0.5, 0.5 );
	fadeSprite.setDepth( 1 );
	titlePage.addCanvasSprite( fadeSprite );

	fadeSprite.fill(
		'white',
		0, 0, fadeCanvas.width, fadeCanvas.height );

	let titleCanvas = document.createElement( 'canvas' );
	titleCanvas.height = 400;
	titleCanvas.width = 2000;

	let titleSprite = new CanvasSprite(
		titleCanvas, - 0.93, 0.57, 'hsl(195,0%,55%)', 90 );
	titleSprite.name = 'titleSprite';
	titleSprite.setCenter( 0.0, 0.0 );
	titleSprite.setDepth( 2 );

	titlePage.addCanvasSprite( titleSprite );

	titleSprite.writeLine( 'A Lazy Year on the Rings of Saturn and Uranus' );
	titleSprite.setFontSize( 80 );
	titleSprite.appendLines(
		[
			'',
			'In which we just watch from above the north pole.',
		]
	);

	let textCanvas = document.createElement( 'canvas' );
	textCanvas.height = 1200;
	textCanvas.width = 1300;

	let textSprite = new CanvasSprite(
		textCanvas, - 0.94, - 1.84, 'hsl(195,0%,40%)', 70 );
	textSprite.name = 'textSprite';
	textSprite.setCenter( 0.0, 0.0 );
	textSprite.setTextAlign( 'left' );

	titlePage.addCanvasSprite( textSprite );

	API.setSetting( 'planets', 'planetmag', 20 );
	API.setSetting( 'planets', 'sunmoonmag', 8 );
	API.setSetting( 'planets', 'sunbrightness', 3 );
	API.setSetting( 'stars', 'starbrightness', 30 );
	API.setSetting( 'decoration', 'lines', false );
	API.setSetting( 'decoration', 'directions', false );

	const planetName = 'saturn';
	API.realTime();
	API.setFloat( true );
	API.setMode( 'st' );
	API.setHomePlanet( planetName );
	API.setLatLong( 90, 0 );
	API.setAltitude( 5.8 );
	API.rotate( - 90, 0, 0 );

	const targetDate = new Date();
	targetDate.setUTCFullYear( 2020 );
	targetDate.setUTCMonth( 8 );
	targetDate.setUTCDate( 1 );
	targetDate.setUTCHours( 0 );
	targetDate.setUTCMinutes( 0 );
	targetDate.setUTCSeconds( 0 );
	let startTime = targetDate.getTime();

	API.setTime( startTime );

	const chain = new Chain( [] );

	textSprite.clear();
	textSprite.setOpacity( 0.0 );

	// This first fade just means "hold for two seconds
	// before fading out".
	chain.addStep( 0, function () {

		fadeSprite.startFade( 1, 2000, true, function () {

			titleSprite.startFade( 0, 2000, true, function () {

				fadeSprite.startFade( 0, 2000, true );
				titleSprite.fadeInOutLines(
					2000, 2000, 2000, [ '', 'Saturn' ], true );

			} );

		} );

	} );

	let writeDate = function () {

		let dateObj = new Date();
		return function ( dateTime ) {

			dateObj.setTime( dateTime );
			let dateStr = dateObj.getUTCFullYear() + ' ' +
				months[ dateObj.getUTCMonth() ];
			textSprite.writeLines( [ '', 'Earth Date:  ', dateStr ] );

		};

	}();

	let textStep = 0;
	pauseSteps( 5000 ).addToChain( chain );

	const saturnUpdater = new ChainSection(
		null,
		function () {

			this.starts = [ startTime ];
			this.goals = [ startTime + 30 * year ];

		},
		56000,
		function ( vals ) {

			let time = vals[ 0 ];
			API.setTime( time );

			writeDate( time );
			// should fade this in initially
			if ( textStep < 1 ) {

				textSprite.startFade( 1, 1000, true );
				textStep ++;

			} else if ( textStep < 2 && time + 2 * year > this.goals[ 0 ] ) {

				textStep ++;
				fadeSprite.startFade( 1, this.goals[ 0 ] - time );
				textSprite.startFade( 0, this.goals[ 0 ] - time );

			}

		},
		[ x => x ],
	);
	saturnUpdater.addToChain( chain );

	chain.addStep(
		0,
		function () {

			const planetName = 'uranus';
			API.setTime( startTime );
			API.setHomePlanet( planetName );
			API.setLatLong( 90, 0 );
			API.setAltitude( 4.8 );
			API.rotate( - 90, 0, 0 );

			fadeSprite.startFade( 1, 2000, true, function () {

				textSprite.clear();
				textSprite.startFade( 0, 0 );
				fadeSprite.startFade( 1, 1500, true, function () {

					fadeSprite.startFade( 0, 2000, true );
					titleSprite.fadeInOutLines(
						2000, 2000, 2000, [ '', 'Uranus' ], true );

				} );

			} );

		}
	);

	pauseSteps( 4500 ).addToChain( chain );
	//chain.addStep(
	//	0, () => textSprite.startFade( 1, 1000, true ) );

	let uranusUpdater = new ChainSection(
		null,
		function () {

			this.starts = [ startTime ];
			this.goals = [ startTime + 94 * year ];
			textStep = 0;

		},
		56000,
		function ( vals ) {

			let time = vals[ 0 ];
			API.setTime( time );

			writeDate( time );
			// should fade this in initially
			if ( textStep < 1 ) {

				textSprite.startFade( 1, 1000, true );
				textStep ++;

			} else if ( textStep < 2 && time + 4 * year > this.goals[ 0 ] ) {

				textStep ++;
				fadeSprite.startFade( 1, this.goals[ 0 ] - time );
				textSprite.startFade( 0, this.goals[ 0 ] - time );

			}

		},
		[ x => x ],
	);
	uranusUpdater.addToChain( chain );
	pauseSteps( 5000 ).addToChain( chain );

	chain.run().then( console.log )
		.finally(
			() => {

				ssettings.scriptRunning = false;
				titlePage.removeCanvasSprite( titleSprite );
				titlePage.removeCanvasSprite( textSprite );
				titlePage.removeCanvasSprite( fadeSprite );
				//renderIn();

			}

		);

};


export default Script;
