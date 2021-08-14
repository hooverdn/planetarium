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
	Vector3,
} from '../../js/three.js/three.module.js';

import { ssettings, } from './SSettings.js';
import {
	Chain,
	ChainSection,
	noop,
	setCanvasRenderScene,
	day,
	hour,
	min,
	sec,
	getDateTimeStringUTC,
} from './ScriptUtils.js';

import CanvasSprite from './CanvasSprite.js';

import API from './API.js';

class Script {

}


Script.run = function ( canvasIn, renderIn, sceneIn, titlePage, options ) {

	options = options || {};
	ssettings.scriptRunning = true;

	setCanvasRenderScene( canvasIn, renderIn, titlePage.scene );

	let titleSprite = null;
	if ( options.showTitle ) {

		let titleCanvas = document.createElement( 'canvas' );
		titleCanvas.height = 400;
		titleCanvas.width = 2000;

		titleSprite = new CanvasSprite(
			titleCanvas, 0.0, - 0.58, 'hsl(195,0%,55%)', 80 );
		titleSprite.setCenter( 0.73, 0.9 );

		titlePage.addCanvasSprite( titleSprite );

	}

	function writeTitle() {

		let dateString = getDateTimeStringUTC( API.getTime(), '%YYYY %MM %DD  %hh:%mm:%ss UTC' );
		titleSprite.writeLines( [
			[ 'Triton transits Neptune three times' ], [],
			[ 'Viewed from near Neptune', '', '', '65px sans-serif' ],
			[ dateString, '', '', '65px sans-serif' ],
		] );

	}

	API.toggleTimeStopped( true );
	//API.setTime( new Date( '2021-06-17T09:00:00Z' ).getTime() ); // float
	API.setTime( new Date( '1936-12-26T06:00:00Z' ).getTime() ); // fixed
	API.setZoom( 7 );
	API.setTimezoneOffset( 0 );

	//API.setAltitude( 40.0 ); // Fixed
	//API.setAltitude( 200.0 ); // Float
	//API.setLatLong( - 1.99, - 173.38 );
	//API.setLatLong( 0.33, 165 ); // Float

	let startTime = API.getTime();
	writeTitle();

	//API.setTime( startTime );

	const chain = new Chain( [] );
	chain.addStep( 0, noop );

	const timeUpdater = new ChainSection(
		null,
		function () {

			this.starts = [ startTime ];
			this.goals = [ startTime + 12.65 * day ];

		},
		13 * 6 * sec, // 0.5 sec per hour
		function ( vals ) {

			let time = vals[ 0 ];
			API.setTime( time );
			writeTitle();

		},
		[ x => x ],
	);
	timeUpdater.addToChain( chain );

	chain.run().then( console.log )
		.finally(
			() => {

				ssettings.scriptRunning = false;
				//renderIn();

			}

		);

};


export default Script;
