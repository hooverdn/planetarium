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
	Spherical,
	Vector3,
	Quaternion,
} from 'three';
import { ssettings, } from './SSettings.js';

import API from './API.js';
import Utils from './Utils.js';

const sec = 1000;
const min = 60 * sec;
const hour = 60 * min;
const day = 24 * hour;

const makeRecording = true;

/**
 *  Sigmoid function [0, 1]-> [0, 1].
 */
function smoother( start, stop ) {

	const min = 1 / ( 1 + Math.exp( - start ) );
	const max = 1 / ( 1 + Math.exp( - stop ) );
	const maxMinusMin = max - min;
	const stopMinusStart = stop - start;

	return function ( num ) {

		//return num;
		if ( num === 0.0 || num === 1.0 ) return num;

		num = stopMinusStart * num + start;
		return ( 1 / ( 1 + Math.exp( - num ) ) - min ) / maxMinusMin;

	};

}

function doAfter( timeout, fn ) {

	if ( typeof timeout === 'object' ) {

		fn = timeout.fn;
		timeout = timeout.timeout;

	}

	if ( timeout > 0 ) {

		return new Promise( ( resolve ) => {

			setTimeout(
				() => {

					if ( fn ) fn();
					resolve();

				},
				timeout );

		} );

	} else {

		return new Promise( ( resolve ) => {

			if ( fn ) fn();
			resolve();

		} );

	}

}

let render = undefined;

class Chain {

	constructor( stepList ) {

		this.index = 0;
		this.stepList = stepList || [];

	}

	reset() {

		this.index = 0;

	}

	addStep( timeout, fn ) {

		if ( typeof timeout === 'object' ) {

			this.stepList.push( timeout );

		} else {

			this.stepList.push( { timeout: timeout, fn: fn } );

		}

	}

	addSteps( stepList, start, end ) {

		start = start || 0;
		end = end || stepList.length;
		for ( let idx = start; idx < end; idx ++ ) {

			this.stepList.push( stepList[ idx ] );

		}

	}

	async run() {

		// Note that steps may add to stepList.
		for ( let idx = 0; idx < this.stepList.length; idx ++ ) {

			let step = this.stepList[ idx ];
			await doAfter( makeRecording ? 1000 : 1000 / fps, function () {

				step.fn();
				render();

				if ( makeRecording ) {

					let url = canvas.toDataURL( 'image/png' );
					elem.href = url;
					elem.download = 'script-video-' + fps + 'fps-' +
						Utils.intDigits( idx, 6 ) + '.png';
					elem.click();

				}

			} );

		}

		console.log( 'Final number of steps: ', this.stepList.length );
		return true;

	}

}

const fps = makeRecording ? 75 : 10;

function noop() {}

class SmoothUpdate {

	constructor( timeSpan, starts, goals, update, smoothers ) {

		this.step = 0;
		this.stepTimeMs = 1000 / fps;
		this.steps = Math.round( timeSpan / this.stepTimeMs );
		if ( starts ) {

			this.starts = Array.isArray( starts ) ? starts : [ starts ];

		}
		if ( goals ) {

			this.goals = Array.isArray( goals ) ? goals : [ goals ];

		}
		this.update = update;
		this.smoothers = smoothers;

	}

	takeStep() {

		this.step ++;
		let vals = [];
		for ( let idx = 0; idx < this.starts.length; idx ++ ) {

			let lambda = this.smoothers[ idx ]( this.step / this.steps );
			vals.push(
				this.starts[ idx ] * ( 1 - lambda ) +
					this.goals[ idx ] * lambda
			);

		}
		this.update( vals );

	}

	addToChain( chain ) {

		let self = this;
		for ( let idx = 0; idx < this.steps; idx ++ ) {

			chain.addStep(
				this.stepTimeMs,
				() => self.takeStep()
			);

		}

	}

}

/**
 *  Return a SmoothUpdate that does nothing for <code>timeSpan</code>
 *  milliseconds.
 */
function pauseSteps( timeSpan ) {

	return new SmoothUpdate( timeSpan, [], [], noop, [] );

}

class ChainSection extends SmoothUpdate {

	constructor( prevSection, initializer, timeSpan, update, smoothers ) {

		super( timeSpan, undefined, undefined, update, smoothers );
		this.prevSection = prevSection;
		this.initializer = initializer;

	}

	addToChain( chain ) {

		if ( this.initializer ) {

			let self = this;
			chain.addStep(
				0,
				function () {

					self.initializer();

				}
			);

		}
		super.addToChain( chain );

	}

}


class Script {

}

let elem;
let canvas;
Script.run = function ( canvasIn, renderIn ) {

	ssettings.scriptRunning = true;

	render = renderIn;
	elem = document.createElement( 'a' );
	document.body.appendChild( elem );
	canvas = canvasIn;

	// const planetName = API.getHomePlanet();
	const planetName = 'saturn';
	API.rotate( 6.0 );
	API.setSetting( 'stars', 'starbrightness', 18 );
	API.osControls( false );
	API.realTime();
	API.toggleTimeStopped();

	let node = new Vector3();
	API.findAscendingNode( planetName, undefined, node );
	node.multiplyScalar( - 1 ); // descending node

	API.setMode( 'st' );
	API.setSetting( 'location', 'float', true );
	let latLong = {};

	const chain = new Chain( [] );
	pauseSteps( 500 ).addToChain( chain );
	chain.addStep(
		0, () => {

			API.setSetting( 'planets', 'sunmoonmag', 1 );
			API.setDirectionTextVisible( false );
			API.setHomePlanet( planetName );
			API.getLatLongFromWorldZenith( node, latLong );
			API.rotate( 0, 90, 0 );

		}
	);

	pauseSteps( 500 ).addToChain( chain );

	const updater = new ChainSection(
		null,
		function () {

			this.longt = API.getSetting( 'location', 'longitude' );
			this.longGoal = latLong.longt;
			if ( this.longGoal - this.longt > 180 ) this.longGoal -= 360;
			if ( this.longGoal - this.longt < - 180 ) this.longGoal += 360;
			this.maxAlt = 5.3;
			this.starts =
				[ API.getSetting( 'location', 'altitude' ),
				  API.getSetting( 'location', 'latitude' ),
				  this.longt,
				  API.getSetting( 'view', 'elevation' ) ];
			this.goals = [ this.maxAlt, 89.9, this.longGoal, - 89.9 ];

		},
		4000,
		function ( altLat ) {

			//API.setSetting( 'location', 'altitude', altLat[ 0 ] );
			API.setAltitude( altLat[ 0 ] );
			//API.setSetting( 'location', 'latitude', altLat[ 1 ] );
			API.setLatLong( altLat[ 1 ], altLat[ 2 ] );
			//API.setSetting( 'view', 'elevation', altLat[ 3 ] );
			API.rotate( altLat[ 3 ] );

		},
		[
			smoother( - 8, 6 ),
			smoother( - 8, 6 ),
			smoother( - 8, 6 ),
			smoother( - 6, 6 ),
		]
	);
	updater.addToChain( chain );

	pauseSteps( 100 ).addToChain( chain );
	const cameraQ = new Quaternion();
	const targetQ = new Quaternion();
	const targetDate = new Date();
	let angle;
	let startLat2;
	let targetTime1, targetTime2, targetTime3;

	const updater2 = new ChainSection(
		updater,
		function () {

			API.getViewQuaternion( cameraQ );
			API.dirAndUpToQ(
				node.clone().normalize(),
				API.getNorthPole( planetName, new Spherical() ),
				targetQ,
			);
			angle = cameraQ.angleTo( targetQ );
			this.starts =
				[
					API.getSetting( 'location', 'latitude' ),
					this.prevSection.longGoal,
					this.prevSection.maxAlt,
					0,
				];
			this.goals =
				[
					// position
					3.0, // lat
					this.prevSection.longGoal, //long
					1.0, // alt
					angle, // angle to target
				];

		},
		4000,
		function () {

			let lastAngle = 0;
			return function ( vals ) {

				API.setLatLong( vals[ 0 ], vals[ 1 ] );
				API.setAltitude( vals[ 2 ] );
				API.setViewQuaternion(
					cameraQ.rotateTowards(
						targetQ, vals[ 3 ] - lastAngle ) );
				lastAngle = vals[ 3 ];

			};

		}(),
		[
			smoother( - 8, 8 ),
			smoother( - 8, 8 ),
			smoother( - 8, 8 ),
			smoother( - 8, 8 ),
			smoother( - 8, 8 )
		]
	);
	updater2.addToChain( chain );

	const timeUpdater = new ChainSection(
		updater2,
		function () {

			let now = API.getTime();
			targetDate.setUTCFullYear( 2021 );
			targetDate.setUTCMonth( 8 );
			targetDate.setUTCDate( 1 );
			targetTime1 = targetDate.getTime();
			this.starts = [ now ];
			this.goals = [ targetTime1 ];

		},
		2000,
		vals => API.setTime( vals[ 0 ] ),
		[ smoother( - 4, 0 ) ]
	);
	timeUpdater.addToChain( chain );

	const zoomUpdater = new ChainSection(
		timeUpdater,
		function () {

			targetDate.setUTCFullYear( 2025 );
			targetDate.setUTCMonth( 3 ); // May
			targetDate.setUTCDate( 11 );
			targetTime2 = targetDate.getTime();

			this.starts = [ targetTime1, ];
			this.goals = [ targetTime2, ];

			this.startDecl = API.getRaDecl(
				'sun', {}, 'saturn' ).decl;
			this.startZoom =
				API.getSetting( 'view', 'zoom' );
			this.startPlanetMag = API.getSetting(
				'planets', 'planetmag' );
			this.startBB = API.getSetting(
				'stars', 'starbrightness' );
			this.startLat = API.getSetting(
				'location', 'latitude' );

		},
		12000,
		function ( vals ) {

			API.setTime( vals[ 0 ] );

			let decl = API.getRaDecl(
				'sun', {}, planetName ).decl;
			let multiple = this.startDecl / decl;
			let zoom = this.startZoom * multiple;
			if ( zoom > 48.8 ) {

				zoom = 47.8 + Math.pow( zoom - 47.8, 0.75 );

			}
			API.setSetting( 'view', 'zoom', zoom );
			API.setSetting(
				'stars', 'starbrightness',
				7 + ( this.startBB - 8 ) / multiple );
			API.setLatLong(
				Math.min( 3, 2 * this.startLat, decl / 3 )
			);
			API.setSetting(
				'planets', 'planetmag',
				Math.min(
					5,
					this.startPlanetMag / multiple )
			);
			API.setViewQuaternion( targetQ );

		},
		[
			smoother( 0, 4 ), //x => x,
		]
	);
	zoomUpdater.addToChain( chain );

	// Sunset 1 - from above
	let sunset1 = new ChainSection(
		zoomUpdater,
		function () {

			targetDate.setUTCFullYear( 2025 );
			targetDate.setUTCMonth( 5 );
			targetDate.setUTCDate( 10 );
			targetTime3 = targetDate.getTime();
			startLat2 = API.getSetting(
				'location', 'latitude' );
			this.starts = [ targetTime2 ];
			this.goals = [ targetTime3 ];

		},
		10000,
		function ( vals ) {

			API.setTime( vals[ 0 ] );
			let decl = API.getRaDecl(
				'sun', {}, 'saturn' ).decl;
			decl = decl >= 0 ? decl / 3 : - decl;
			API.setLatLong(
				Math.min( startLat2, Math.abs( decl ) ),
			);
			API.setViewQuaternion( targetQ );

		},
		[ x => x ]
	);
	sunset1.addToChain( chain );


	// Sunset 2 - follow the Sun
	let sunset2 = new ChainSection(
		sunset1,
		function () {

			API.toggleLines();

			this.starts = [ targetTime2 - 15 * day ];
			this.goals = [ targetTime3 + 8 * day ];

		},
		14000,
		function ( vals ) {

			API.setTime( vals[ 0 ] );
			let decl = API.getRaDecl(
				'sun', {}, 'saturn' ).decl;
			API.setLatLong(
				decl / 3,
			);
			API.setViewQuaternion( targetQ );

		},
		[ x => x ]
	);
	sunset2.addToChain( chain );

	const sunset3 = new ChainSection(
		sunset2,
		function () {

			this.starts = [ targetTime2 - 12 * day ];
			this.goals = [ targetTime3 + 30 * day ];

		},
		20000,
		function ( vals ) {

			API.setTime( vals[ 0 ] );
			let decl = API.getRaDecl(
				'sun', {}, 'saturn' ).decl;
			API.setLatLong(
				decl >= 0 ?
					- Math.min( startLat2, decl ) :
					decl / 1.3
			);
			API.setViewQuaternion( targetQ );

		},
		[ x => x ]
	);
	sunset3.addToChain( chain );

	chain.addStep( 250, noop );

	chain.run().then( console.log )
		.finally( () => ssettings.scriptRunning = false );

};


export default Script;
