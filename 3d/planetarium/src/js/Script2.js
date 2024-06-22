/*
 * (MIT License)
 * Copyright © 2017-2021  Douglas N. Hoover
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

import API from './API.js';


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

	run() {

		let self = this;
		let entry = this.stepList[ this.index ++ ];
		if ( entry ) {

			setTimeout(
				function () {

					entry.fn();
					self.run();

				},
				entry.timeout
			);

		}

	}

}

function noop() {}

class SmoothUpdate {

	constructor( steps, stepTimeMs, starts, goals, update, smoothers ) {

		this.step = 0;
		this.steps = steps;
		this.stepTimeMs = stepTimeMs;
		this.starts = Array.isArray( starts ) ? starts : [ starts ];
		this.goals = Array.isArray( goals ) ? goals : [ goals ];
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


class Script {

}

Script.run = function () {

	let planetName = 'saturn';
	API.setHomePlanet( planetName );
	API.setSetting( 'location', 'float', true );
	let node = new Vector3();
	let latLong = {};
	API.realTime();
	API.toggleTimeStopped();
	API.findAscendingNode( planetName, undefined, node );
	node.multiplyScalar( - 1 ); // descending node
	API.getLatLongFromWorldZenith( node, latLong );

	let chain = new Chain(
		[
			{ timeout: 250, fn: () => {

				API.rotate( 0, 90, 0 );

			} },
		]
	);

	chain.addStep(
		1000,
		function () {

			let longt = API.getSetting( 'location', 'longitude' );
			let longGoal = latLong.longt;
			if ( longGoal - longt > 180 ) longGoal -= 360;
			if ( longGoal - longt < - 180 ) longGoal += 360;

			let updater = new SmoothUpdate(
				160, 25,
				[ API.getSetting( 'location', 'altitude' ),
				  API.getSetting( 'location', 'latitude' ),
				  longt,
				  API.getSetting( 'view', 'elevation' ) ],
				[ 4.7, 89.9, - 22, - 89.9 ],
				function ( altLat ) {

					//API.setSetting( 'location', 'altitude', altLat[ 0 ] );
					API.setAltitude( altLat[ 0 ] );
					//API.setSetting( 'location', 'latitude', altLat[ 1 ] );
					API.setLatLong( altLat[ 1 ], altLat[ 2 ] );
					//API.setSetting( 'view', 'elevation', altLat[ 3 ] );
					API.rotate( altLat[ 3 ] );

				},
				[
					smoother( - 4, 4 ),
					smoother( - 4, 4 ),
					smoother( - 4, 4 ),
					smoother( - 2, 4 ),
				]
			);
			updater.addToChain( chain );

			chain.addStep(
				0,
				function () {

					let cameraQ = API.getViewQuaternion();
					let targetQ = API.dirAndUpToQ(
						node.clone().normalize(),
						API.getNorthPole( planetName )
					);
					let angle = cameraQ.angleTo( targetQ );
					// API.setViewQuaternion( q );
					let steps = 160;
					let stepTime = 4000 / steps;
					let updater2 = new SmoothUpdate(
						steps, stepTime,
						[
							89.9, //API.getSetting( 'location', 'latitude' ),
							longGoal,
							4.7, //API.getSetting( 'location', 'altitude' ),
							0,
							//equ.ra,
							//equ.decl,
						],
						[
							// position
							3.0, // lat
							longGoal, //long
							1.0, // alt
							angle, // angle to target
							// view
							//API.findLocalRAAN( planetName ) + 180, // RA
							//0, //decl
						],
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
							smoother( - 4, 6 ),
							smoother( - 4, 6 ),
							smoother( - 4, 6 ),
							smoother( - 4, 6 ),
							smoother( - 4, 6 )
						]
					);
					updater2.addToChain( chain );

					chain.addStep(
						1000,
						function () {

							let now = API.getTime();
							let targetDate = new Date();
							targetDate.setUTCFullYear( 2021 );
							targetDate.setUTCMonth( 8 );
							targetDate.setUTCDate( 1 );
							let targetTime1 = targetDate.getTime();
							let timeUpdater = new SmoothUpdate(
								40, 25,
								[ now ],
								[ targetTime1 ],
								vals => API.setTime( vals[ 0 ] ),
								[ smoother( - 4, 0 ) ]
							);
							timeUpdater.addToChain( chain );

							chain.addStep(
								0,
								function () {

									targetDate.setUTCFullYear( 2025 );
									targetDate.setUTCMonth( 3 );
									let targetTime2 = targetDate.getTime();

									let zoomUpdater = new SmoothUpdate(
										160, 25,
										[
											targetTime1,
											API.getSetting( 'view', 'zoom' ),
											API.getSetting(
												'planets', 'sunmoonmag' ),
											API.getSetting(
												'stars', 'starbrightness' ),
											API.getSetting(
												'location', 'latitude' ),
											API.getSetting(
												'planets', 'planetmag' ),
										],
										[
											targetTime2,
											40,
											1,
											4,
											0.03,
											5,
										],
										function ( vals ) {

											API.setTime( vals[ 0 ] );
											API.setZoom( vals[ 1 ] );
											API.setSetting(
												'planets', 'sunmoonmag',
												vals[ 2 ] );
											API.setSetting(
												'stars', 'starbrightness',
												vals[ 3 ] );
											API.setLatLong( vals[ 4 ] );
											API.setSetting(
												'planets', 'planetmag',
												vals[ 5 ] );
											API.setViewQuaternion( targetQ );

										},
										[
											smoother( 0, 4 ),
											smoother( - 7, 4 ),
											smoother( - 4, 4 ),
											smoother( - 4, 4 ),
											smoother( - 4, 4 ),
											smoother( - 4, 4 ),
										]
									);
									zoomUpdater.addToChain( chain );

								}
							);

						}
					);

				}
			);

		}
	);
	chain.addStep( 250, noop );

	// chain.addStep(
	// 	250,
	// 	() => console.log( 'Local RAAN', API.findLocalRAAN( planetName ) )
	// );
	// chain.addStep(
	// 	250,
	// 	//() => API.viewEquatorial( 180, 0, planetName )
	// 	function () {

	// 		API.findAscendingNode( planetName, undefined, node );
	// 		API.getLatLongFromWorldZenith( node, latLong );
	// 		API.setLatLong( latLong.lat, latLong.longt + 180 );
	// 		//API.rotate( 90 );
	// 		//API.findLocalRAAN( planetName );
	// 		API.viewEquatorial(
	// 			API.findLocalRAAN( planetName ) + 180,
	// 			0, planetName );

	// 	}

	// );

	//chain.addStep(
	//);


	chain.run();

};


export default Script;
