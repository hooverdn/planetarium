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
		titleCanvas.height = 1000;
		titleCanvas.width = 2500;

		titleSprite = new CanvasSprite(
			titleCanvas, 0.0, 0.0, 'hsl(195,0%,3%)', 120 );
		titleSprite.setCenter( 0.5, 0.65 );

		titlePage.addCanvasSprite( titleSprite );

	}

	let titles = [
		[
			[ '', 'Transit of Mercury', '', '160px sans-serif' ], [], [],
			[ '', 'Viewed from the surface of Earth', ], [],
			[ '', '(northern hemisphere)', ], [],
			[ '', '"Up" = away from Earth', ],
			[], [ '', '1616, May 3', ],
		],
		[
			[ '', 'Transit of Venus', '', '160px sans-serif' ], [], [],
			[ '', 'Viewed from the surface of Earth', ], [],
			[ '', '(northern hemisphere)', ], [],
			[ '', '"Up" = away from Earth', ],
			[], [ '', '1639, December 4', ],
		],
		[
			[], [], [], [ '', 'Lunar Transit of Earth', '', '160px sans-serif' ],
			[], [ '', '1919, May 29', ],
		],
		[
			[ '', 'Transit of', '', '160px sans-serif' ],
			[], [ '', 'Earth and Moon', '', '160px sans-serif' ], [], [],
			[ '', 'Viewed from Mars', ], [],
			[ '', '"Up" = dir. of  Sun\'s north pole', ],
			[], [ '', '2084, November 10', ],
		],
		[
			[ '', 'Transit of Phobos', '', '160px sans-serif' ], [], [],
			[ '', 'Viewed from near Mars', ],
			[], [ '', '2021, June 19', ],
		],
		[
			[ '', 'Transit of Deimos', '', '160px sans-serif' ], [], [],
			[ '', 'As observed by Mars Rover', ], [],
			[ '', 'SPIRIT', '', 'italic 120px sans-serif' ],
			[], [ '', '2005, March 09', ],
		],
		[
			[], [], [], [ '', 'Europa transits Jupiter I', '', '160px sans-serif' ], [], [],
			[ '', 'Viewed from Jupiter', ],
			[], [ '', '2021, June 17', ],
		],
		[
			[], [], [], [ '', 'Europa transits Jupiter II', '', '160px sans-serif' ], [], [],
			[ '', 'Viewed from beyond Europa', ],
			[], [ '', '2021, June 17', ],
		],
		[
			[], [], [ '', 'Europa transits Jupiter III', '', '160px sans-serif' ], [], [],
			[ '', 'Viewed from above', ],
			[ '', 'a fixed point on Jupiter', ],
			[], [ '', '2021, June 17', ],
		],
		[
			[], [], [ '', 'Titan casts a shadow', '', '160px sans-serif' ], [], [],
			[ '', 'on the man in the hat', ],
			[], [ '', '2025, July 22', ],
		],
		[
			[], [ '', 'Four moons', '', '160px sans-serif' ],
			[], [ '', 'transit Uranus', '', '160px sans-serif' ], [], [],
			[ '', 'Ariel, Titania, Umbriel, and \u2026', ],
			[ '', 'Miranda', ],
			[], [ '', '2259, July 28', ],
		],
		[
			[], [], [ '', 'Triton transits Neptune', '', '160px sans-serif' ], [], [],
			[ '', 'three times', ],
			[], [ '', '1936, Dec. 26 - 1937, Jan. 7', ],
		],
	];

	function writeTitle( idx ) {

		// let dateString = getDateTimeStringUTC( API.getTime(), '%YYYY %MM %DD  %hh:%mm UTC' );
		titleSprite.writeLines(
			titles[ idx ]
		);

	}

	API.setTime( new Date( '1615-05-03T03:30:00Z' ).getTime() );
	API.setZoom( 100 );
	API.setTimezoneOffset( 0 );
	API.toggleTimeStopped( true );

	let startTime = API.getTime();
	//writeTitle();

	//API.setTime( startTime );

	const chain = new Chain( [] );
	chain.addStep( 0, noop );
	let strPos = 1800;

	const timeUpdater = new ChainSection(
		null,
		function () {

			this.starts = [ 0 ];
			this.goals = [ titles.length ];

		},
		titles.length * sec,
		function ( vals ) {

			let time = startTime + sec * vals[ 0 ];
			API.setTime( time );
			writeTitle( Math.floor( vals[ 0 ] ) );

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
