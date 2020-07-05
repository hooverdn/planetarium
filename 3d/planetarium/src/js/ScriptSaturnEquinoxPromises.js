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

import API from './API.js';

const sec = 1000;
const min = 60 * sec;
const hour = 60 * min;
const day = 24 * hour;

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

		return new Promise( ( resolve, reject ) => {

			setTimeout(
				() => {

					if ( fn ) fn();
					resolve();

				},
				timeout );

		} );

	} else {

		return new Promise( ( resolve, reject ) => {

			if ( fn ) fn();
			resolve();

		} );

	}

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

	async run() {

		// Note that steps may add to stepList.
		for ( let idx = 0; idx < this.stepList.length; idx ++ ) {

			let step = this.stepList[ idx ];
			await doAfter( step.timeout, step.fn );

		}
		return true;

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

	// let planetName = API.getHomePlanet();
	let planetName = 'saturn';
	API.rotate( 6.0 );
	API.setSetting( 'stars', 'starbrightness', 18 );
	API.osControls( false );
	API.realTime();
	API.toggleTimeStopped();
	API.setSetting( 'decoration', 'os-controls-on', false );

	let node = new Vector3();
	API.findAscendingNode( planetName, undefined, node );
	node.multiplyScalar( - 1 ); // descending node

	API.setMode( 'st' );
	API.setSetting( 'location', 'float', true );
	let latLong = {};

	let chain = new Chain(
		[
			{ timeout: 0, fn: noop },
			{ timeout: 2000, fn: () => {

				API.setSetting( 'planets', 'sunmoonmag', 1 );
				API.setDirectionTextVisible( false );
				API.setHomePlanet( planetName );
				API.getLatLongFromWorldZenith( node, latLong );
				API.rotate( 0, 90, 0 );

			} },
		]
	);

	chain.addStep( 1000, function () {

		let longt = API.getSetting( 'location', 'longitude' );
		let longGoal = latLong.longt;
		if ( longGoal - longt > 180 ) longGoal -= 360;
		if ( longGoal - longt < - 180 ) longGoal += 360;
		let maxAlt = 5.2;

		let updater = new SmoothUpdate(
			160, 25,
			[ API.getSetting( 'location', 'altitude' ),
			  API.getSetting( 'location', 'latitude' ),
			  longt,
			  API.getSetting( 'view', 'elevation' ) ],
			[ maxAlt, 89.9, longGoal, - 89.9 ],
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

		chain.addStep( 100, function () {

			let cameraQ = API.getViewQuaternion( new Quaternion() );
			let targetQ = API.dirAndUpToQ(
				node.clone().normalize(),
				API.getNorthPole( planetName, new Spherical() ),
				new Quaternion(),
			);
			let angle = cameraQ.angleTo( targetQ );
			// API.setViewQuaternion( q );
			let steps = 160;
			let stepTime = 4000 / steps;
			let updater2 = new SmoothUpdate(
				steps, stepTime,
				[
					API.getSetting( 'location', 'latitude' ),
					longGoal,
					maxAlt, //API.getSetting( 'location', 'altitude' ),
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
					smoother( - 8, 8 ),
					smoother( - 8, 8 ),
					smoother( - 8, 8 ),
					smoother( - 8, 8 ),
					smoother( - 8, 8 )
				]
			);
			updater2.addToChain( chain );

			chain.addStep( 0, function () {

				let now = API.getTime();
				let targetDate = new Date();
				targetDate.setUTCFullYear( 2021 );
				targetDate.setUTCMonth( 8 );
				targetDate.setUTCDate( 1 );
				let targetTime1 = targetDate.getTime();
				let timeUpdater = new SmoothUpdate(
					80, 25,
					[ now ],
					[ targetTime1 ],
					vals => API.setTime( vals[ 0 ] ),
					[ smoother( - 4, 0 ) ]
				);
				timeUpdater.addToChain( chain );

				chain.addStep( 0, function () {

					targetDate.setUTCFullYear( 2025 );
					targetDate.setUTCMonth( 3 ); // May
					targetDate.setUTCDate( 11 );
					let targetTime2 = targetDate.getTime();

					let startDecl = API.getRaDecl(
						'sun', {}, 'saturn' ).decl;
					let startZoom =
						API.getSetting( 'view', 'zoom' );
					// let startSunMag = API.getSetting(
					// 	'planets', 'sunmoonmag' );
					let startPlanetMag = API.getSetting(
						'planets', 'planetmag' );
					let startBB = API.getSetting(
						'stars', 'starbrightness' );
					let startLat = API.getSetting(
						'location', 'latitude' );
					//console.log( 'targetTime2 - targetTime1', targetTime2 - targetTime1 );

					let zoomUpdater = new SmoothUpdate(
						480, 25,
						[
							targetTime1,
						],
						[
							targetTime2,
						],
						function ( vals ) {

							API.setTime( vals[ 0 ] );

							let decl = API.getRaDecl(
								'sun', {}, 'saturn' ).decl;
							let multiple = startDecl / decl;
							//let multiple = ( 1 + startDecl - decl );
							let zoom = startZoom * multiple;
							if ( zoom > 48.8 ) {

								zoom = 47.8 + Math.pow( zoom - 47.8, 0.70 );

							}
							API.setSetting(
								'view', 'zoom',
								zoom );
							// API.setSetting(
							// 	'planets', 'sunmoonmag',
							// 	Math.max(
							// 		1.0,
							// 		startSunMag /
							// 			Math.pow( multiple, 0.43 ) ) );
							API.setSetting(
								'stars', 'starbrightness',
								7 + ( startBB - 8 ) / multiple );
							API.setLatLong(
								Math.min( 3, 2 * startLat, decl / 3 )
							);
							API.setSetting(
								'planets', 'planetmag',
								Math.min(
									5,
									startPlanetMag / multiple )
							);
							API.setViewQuaternion( targetQ );

						},
						[
							smoother( 0, 4 ), //x => x,
						]
					);
					zoomUpdater.addToChain( chain );

					// Sunset 1 - from above
					chain.addStep( 0, function () {

						targetDate.setUTCFullYear( 2025 );
						targetDate.setUTCMonth( 5 );
						targetDate.setUTCDate( 22 );
						let targetTime3 = targetDate.getTime();
						let startLat2 = API.getSetting(
							'location', 'latitude' );
						//console.log( 'targetTime3 - targetTime2', targetTime3 - targetTime2 );

						let sunset1 = new SmoothUpdate(
							600, 25,
							[ targetTime2 ],
							[ targetTime3 ],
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
						chain.addStep( 0, function () {

							API.toggleLines();

							let sunset2 = new SmoothUpdate(
								960, 25,
								[ targetTime2 - 20 * day ],
								[ targetTime3 ],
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

							chain.addStep( 0, function () {

								//let startLat = API.getSetting(
								//	'location', 'latitude' );
								let sunset3 = new SmoothUpdate(
									960, 25,
									[ targetTime2 - 20 * day ],
									[ targetTime3 ],
									function ( vals ) {

										API.setTime( vals[ 0 ] );
										let decl = API.getRaDecl(
											'sun', {}, 'saturn' ).decl;
										API.setLatLong(
											decl >= 0 ?
												- Math.min( startLat2, decl ) :
												decl
										);
										API.setViewQuaternion( targetQ );

									},
									[ x => x ]
								);
								sunset3.addToChain( chain );

							} );

						} );

					} );

				} );

			} );

		} );

	} );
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


	chain.run().then( console.log );

};


export default Script;
