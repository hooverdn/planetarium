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

import { ssettings, } from './SSettings.js';
import {
	Chain,
	ChainSection,
	noop,
	setCanvasRenderScene,
	day,
} from './ScriptUtils.js';

import API from './API.js';

class Script {

}

Script.run = function ( canvasIn, renderIn, sceneIn ) {

	ssettings.scriptRunning = true;

	setCanvasRenderScene( canvasIn, renderIn, sceneIn );

	// const planetName = API.getHomePlanet();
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
			this.goals = [ startTime + 30 * day ];

		},
		54000,
		function ( vals ) {

			API.setTime( vals[ 0 ] );

		},
		[ x => x ],
	);
	timeUpdater.addToChain( chain );

	chain.run().then( console.log )
		.finally( () => ssettings.scriptRunning = false );

};


export default Script;
