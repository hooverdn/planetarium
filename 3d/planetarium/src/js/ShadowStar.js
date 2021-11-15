/*
 * (MIT License)
 * Copyright © 2017-2021	Douglas N. Hoover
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
	Group,
	Vector3,
} from '../../js/three.js/three.module.js';

import DecoratedPlanet, { planets, moons } from './DecoratedPlanet.js';
import StarLabel, { planetColorCode, moonColorCode } from './StarLabel.js';
import { ssettings } from './SSettings.js';

const planetPriority = [
	'sun',
	'jupiter',
	'saturn',
	'uranus',
	'neptune',
	'earth',
	'mars',
	'venus',
	'mercury',
];

const moonPriority = {
	Jupiter: [ 'thebe', 'amalthea', 'ganymede', 'io', 'europa', 'callisto' ],
	Saturn: [ 'titan', 'iapetus', 'rhea', /*'dione',*/ 'tethys', 'enceladus',
			  //'methone', 'anthe',
			  'pallene',
			  'mimas', 'atlas', 'daphnis', 'pan',
			  'prometheus', 'pandora', 'janus', 'epimetheus', ],
	Earth: [ 'moon' ],
	Mars: [ 'phobos', 'deimos', ],
	Uranus: [ 'titania', 'oberon', 'ariel', 'umbriel', 'miranda',
			  'cordelia', 'ophelia', 'margaret' ],
	Neptune: [ 'larissa', 'proteus', 'triton' ],
};

let wPos = new Vector3();

/**
 *	A shadow star is a pretend star located at the point in the sphere
 *	of fixed stars on the line from the camera through an associated
 *	planet.	 The shadow star of a planet carries its label, whose
 *	location is determined like that of a regular labeled star, except
 *	that the vector has to be recalculated every time the planet moves
 *	significantly.
 *
 *	The shadow star itself has no mesh and never appears or is added
 *	to a group.
 *
 *	Its nominal position is a point in the sphere of fixed stars on
 *	the ray from the camera through its planet, so it needs to be
 *	refreshed every time before we compute the label position in case
 *	the camera or planet has changed position.
 *
 *	<p>Perhaps we can refine things so we only have to recompute label
 *	positions when there has been a significant change.
 */
class ShadowStar {

	/**
	 *	@param {DecoratedPlanet} planet
	 *	@camera camera
	 */
	constructor( planet, camera ) {

		this.planet = planet;
		this.camera = camera;

		this.isMoon = !! planet.parentPlanet || planet.name === 'Moon';
		const colorCode = this.isMoon ? moonColorCode : planetColorCode;
		const fontSize = this.isMoon ? StarLabel.moonFontSize : StarLabel.planetFontSize;
		this.label = new StarLabel(
			colorCode, planet.name, fontSize,
			undefined, undefined, undefined, undefined, undefined,
			true
		);

		//this.index = 0;

		this.position = new Vector3();
		this.normal = new Vector3();
		this.xVtr = new Vector3();
		this.yVtr = new Vector3();

		this.main = true;

		this.name = this.planet.name;

	}

	// getLabelHeight( zoom ) {

	// 	zoom = zoom || 1.0;
	// 	return this.label.labelMesh.height
	// 		* StarLabel.getStarScaleFactor( zoom ) / this.label.scaleFactor;

	// }

	getShortName() {

		return this.planet.getShortName();

	}

	getPosition( vtr ) {

		return vtr.copy( this.position );

	}

	setPosition( vtr ) {

		this.position.copy( vtr );

	}

	static init( camera ) {

		ShadowStar.allShadows = [];
		let allShadows = ShadowStar.allShadows;
		ShadowStar.shadowMap = {};
		let shadowMap = ShadowStar.shadowMap;

		for ( let idx = 0; idx < planetPriority.length; idx ++ ) {

			let planetName = planetPriority[ idx ];
			let shadow = new ShadowStar( planets[ planetName ], camera );
			allShadows.push( shadow );
			shadowMap[ planetName ] = shadow;

		}

		for ( let planetName in moonPriority ) {

			let moonNames = moonPriority[ planetName ];
			for ( let idx = 0; idx < moonNames.length; idx ++ ) {

				let moonName = moonNames[ idx ];
				let shadow =
					new ShadowStar( moons[ moonName ] || planets[ moonName ], camera );
				allShadows.push( shadow );
				shadowMap[ moonName ] = shadow;

			}

		}

		// LabeledStar.shadows = allShadows;
		// LabeledStar.shadows =
		// 	allShadows.filter( shadow => shadow.planet !== planets.moon );

	}

	// Has to be done after first time update so planets have a real position.
	static updateShadowPositions( zoom ) {

		for ( let idx = 0; idx < ShadowStar.allShadows.length; idx ++ ) {

			ShadowStar.allShadows[ idx ].updatePositionEtc( zoom );

		}

	}

	needAdjustLabel() {

		let label = this.label;

		return ! label.lastPosition ||
			 label.lastPosition.distanceToSquared( this.position ) >=
				 0.00000001 * this.position.lengthSq();

	}


	setStarLabelVisible( visible ) {

		let starLabel = this.label;
		if ( starLabel ) {

			starLabel.setVisible( visible, ShadowStar.planetLabelGroup );

		}

		return starLabel && visible;

	}

	setLabelVisibility( zoom, cameraWPos ) {

		let diffLen = this.planet.getWorldPosition( wPos ).distanceTo( cameraWPos );
		let lim = this.planet === planets.moon ? 50 :
			( this.isMoon ? 15 : ( this.planet === planets.sun ? 100 : 80 ) );

		let invisible = diffLen / ( zoom * this.radius ) < lim; // magnified radius

		if ( this.planet === planets.moon ) {

			invisible = zoom * this.label.scaleFactor / diffLen < 0.0012 || invisible;

		} else if ( this.isMoon ) {

			let lim2 = 0.00085;
			if ( this.planet.parentPlanet === planets.jupiter ) {

				if ( this.planet === moons.thebe || this.planet === planets.amalthea ) {

					lim2 = 0.0004;

				} else {

					lim2 = 0.0009;

				}

			} else if ( this.planet === moons.margaret ) {

				lim2 = 0.00003;

			}

			invisible = zoom * this.label.scaleFactor / diffLen < lim2 || invisible;
			// if ( this.planet.parentPlanet === planets.uranus )
			// 	console.log( this.planet.name, zoom * this.label.scaleFactor / diffLen );

		}


		return this.setStarLabelVisible( ! invisible );

	}

	localToWorld( vtr ) {

		if ( this.planet.mesh.parent ) {

			this.planet.mesh.parent.updateWorldMatrix( true );
			this.planet.mesh.localToWorld( vtr );

		}

		// else no change
		return vtr;

	}

	worldToLocal( vtr ) {

		if ( this.planet.mesh.parent ) {

			this.planet.mesh.parent.updateMatrixWorld();
			this.planet.mesh.worldToLocal( vtr );

		}

		// else no change
		return vtr;

	}

	getWorldPosition( vtr ) {

		vtr.copy( this.position );

	}

	getRadius() {

		return this.radius;

	}

	// Simpler than LabeledStar.prototype.getLabelReach because we can
	// assume that the planet is at one end, width-wise.
	getLabelReach() {

		let label = this.label;

		return this.radius +
			( label ? label.getPositionOffset() + 0.5 * label.getRadiusFrom() : 0 );

	}

	orientLabel( cameraWPos, frustum, up ) {

		if ( frustum.containsPoint( this.position ) ) {

			this.label.lookAt( cameraWPos, up );

		}

	}

	static orientLabels( cameraWPos, frustum, up ) {

		for ( let idx = 0; idx < ShadowStar.allShadows.length; idx ++ ) {

			ShadowStar.allShadows[ idx ].orientLabel( cameraWPos, frustum, up );

		}

	}

}

// ShadowStar.prototype.distance = function ( otherShadow, zoom, minLimit, useLine ) {

// 	const closestPoint = new Vector3();
// 	const max = Math.max;
// 	const min = Math.min;

// 	let dist1 = 10000;
// 	let dist2 = 10000;

// 	// Other shadnows that are on the other side of the sky are "far away".
// 	// We need to eliminate them lest antipodal shadows project to near this one.
// 	if ( this.position.dot( otherShadow.position ) <= 0 ) return 10000;

// 	// line to disk dist
// 	this.line.closestPointToPoint( otherShadow.projectedPos, true, closestPoint );
// 	dist1 = closestPoint.distanceTo( otherShadow.projectedPos );
// 	dist1 = max( 0, dist1 - this.getRadius( zoom ) - otherShadow.getRadius( zoom ) );

// 	if ( dist1 <= minLimit ) return dist1;

// 	if ( useLine && otherShadow.projectedLine ) {

// 		// line to line dist
// 		dist2 =
// 			Math.sqrt(
// 				this.line.planarDistanceToLineSq(
// 					otherShadow.projectedLine,
// 					this.xVtr, this.yVtr
// 				)
// 			) - ( this.label.getLabelHeight() + otherShadow.label.getLabelHeight() ) / 2;

// 	}

// 	return min( dist1, dist2 );

// };


ShadowStar.prototype.computeLabelVectors = function () {

	return function () {

		// not used, but keep label from being treated as a circle
		this.label.degrees = 0;

		this.label.setVtrs( this.xVtr, this.yVtr );

	};

}();

ShadowStar.prototype.setLabelPosition = function () {

	const pos = new Vector3();

	return function ( zoom, shadows, lookAtPos, up, noVtrs ) {

		if ( ! noVtrs ) {

			this.computeLabelVectors();

		}

		let unitVtr = new Vector3();
		let labelObj = this.label;
		unitVtr.copy( labelObj.vtr );

		this.getPosition( pos );
		pos.add(
			unitVtr.multiplyScalar( this.radius + labelObj.getPositionOffset() )
		);

		// Face label in the right direction.
		// setPosition *before* so we get about the right position.
		// setPosition *after* so we get the right "up" during adjust.
		labelObj.setPosition( pos );
		labelObj.lookAt( lookAtPos, up );
		labelObj.adjustPosition( pos );

	};

}();

ShadowStar.setLabelPositions = function ( zoom, cameraWPos, up ) {

	for ( let idx = 0; idx < ShadowStar.allShadows.length; idx ++ ) {

		ShadowStar.allShadows[ idx ].updatePositionEtc( zoom );

	}

	let homePlanet = DecoratedPlanet.homePlanet;
	let shadowMap = ShadowStar.shadowMap;
	let homePlanetMoonNames = moonPriority[ homePlanet.getName() ];

	let planetShadows = planetPriority.map( name => shadowMap[ name ] );

	if ( homePlanetMoonNames ) {

		for ( let idx = 0; idx < homePlanetMoonNames.length; idx ++ ) {

			planetShadows.push( shadowMap[ homePlanetMoonNames[ idx ] ] );

		}

	}

	for ( let planetName in moonPriority ) {

		if ( planetName !== homePlanet.getName() ) {

			let moonNames = moonPriority[ planetName ];
			for ( let idx = 0; idx < moonNames.length; idx ++ ) {

				planetShadows.push( shadowMap[ moonNames[ idx ] ] );

			}

		}

	}

	planetShadows = planetShadows.filter( function ( shadow ) {

		return shadow.setLabelVisibility( zoom, cameraWPos );

	} );
	for ( let idx = 0; idx < planetShadows.length; idx ++ ) {

		let shadow = planetShadows[ idx ];

		// Already checked label visibility.
		//if ( shadow.setLabelVisibility( zoom ) ) {

		shadow.setLabelPosition( zoom, planetShadows, cameraWPos, up );

		//}

	}

};

// Tol relative (an angle) and using real planet.
ShadowStar.getPlanetsNearRay = function () {

	const tmp = new Vector3();

	return function ( ray, tol, planetsNearRay ) {

		planetsNearRay = planetsNearRay || [];

		for ( let idx = 0; idx < planetPriority.length; idx ++ ) {

			let planetName = planetPriority[ idx ];
			let planet = planets[ planetName ];

			planet.getWorldPosition( tmp );
			let sinRayAngle =
				ray.distanceSqToPoint( tmp ) / tmp.distanceToSquared( ray.origin );
			if ( sinRayAngle < tol ) {

				planet.sinRayAngle = sinRayAngle;
				planetsNearRay.push( planet );

			}

			// Shouldn't show the moons when the planet is just a dot?
			if ( planetsNearRay.length === 0 ) {

				let moonNames = moonPriority[ planet.getName() ] || [];
				for ( let idx = 0; idx < moonNames.length; idx ++ ) {

					let moonName = moonNames[ idx ];
					let moon = moons[ moonName ] || planets[ moonName ]; // for Moon
					moon.getWorldPosition( tmp );
					let sinRayAngle =
						ray.distanceSqToPoint( tmp ) / tmp.distanceToSquared( ray.origin );
					if ( sinRayAngle < tol ) {

						moon.sinRayAngle = sinRayAngle;
						planetsNearRay.push( moon );

					}

				}

			}

		}

		// sort in order of distance from ray.origin
		if ( planetsNearRay.length > 1 ) {

			let wpos = new Vector3();
			function compare( sh1, sh2 ) {

				sh1.getWorldPosition( wpos );
				let d1 = ray.origin.distanceToSquared( wpos );

				sh2.getWorldPosition( wpos );
				let d2 = ray.origin.distanceToSquared( wpos );

				return d1 < d2;

			}

			planetsNearRay.sort( compare );

		}

		return planetsNearRay;

	};

}();

// "Near ray" relative to magnified radius, suitable for choosing planets
// whose "background" audio we should play.
ShadowStar.getPlanetsNearRayRel = function () {

	const wPos = new Vector3();
	const nearestRayPoint = new Vector3();

	return function ( ray, tol, planetsNearRay ) {

		tol *= 50;
		planetsNearRay = planetsNearRay || [];

		for ( let idx = 0; idx < planetPriority.length; idx ++ ) {

			let planetName = planetPriority[ idx ];
			let planet = planets[ planetName ];

			planet.getWorldPosition( wPos );
			ray.closestPointToPoint( wPos, nearestRayPoint );
			let sinRayAngle = nearestRayPoint.distanceTo( wPos );
			if ( sinRayAngle < ( 1 + tol ) * planet.magnifiedRadius ) {

				planet.sinRayAngle = sinRayAngle;
				planetsNearRay.push( planet );
				planet.nearestToRay.copy( nearestRayPoint ).sub( wPos ).normalize();
				planet.nearestToRay.multiplyScalar( Math.min( sinRayAngle, planet.magnifiedRadius ) ).add( wPos );

			}

			// if ( planet.name === 'Earth' ) {

			// 	console.log( planet.name, planet.magnifiedRadius,
			// 				 ray.distanceToPoint( wPos ), wPos.distanceTo( ray.origin ),
			// 				 sinRayAngle, tol, ( 1 + tol ) * planet.magnifiedRadius );

			// }

			// This seems wrong - shouldn't show moon if parent planet
			// or moon itself it too small.
			if ( true ) { // planetsNearRay.length === 0 ) {

				let moonNames = moonPriority[ planet.getName() ] || [];
				for ( let idx = 0; idx < moonNames.length; idx ++ ) {

					let moonName = moonNames[ idx ];
					let moon = moons[ moonName ] || planets[ moonName ]; // for Moon
					moon.getWorldPosition( wPos );
					let sinRayAngle = ray.distanceToPoint( wPos );
					if ( sinRayAngle < ( 1 + tol ) * moon.magnifiedRadius ) {

						moon.sinRayAngle = sinRayAngle;
						planetsNearRay.push( moon );

					}

				}

			}

		}

		// sort in order of distance from ray.origin
		if ( planetsNearRay.length > 1 ) {

			let wpos = new Vector3();
			function compare( sh1, sh2 ) {

				sh1.getWorldPosition( wpos );
				let d1 = ray.origin.distanceToSquared( wpos );

				sh2.getWorldPosition( wpos );
				let d2 = ray.origin.distanceToSquared( wpos );

				return d1 < d2;

			}

			planetsNearRay.sort( compare );

		}

		//if ( planetsNearRay.length > 0 )
		//console.log( planetsNearRay.map( planet => planet.name ) );
		return planetsNearRay;

	};

}();


ShadowStar.prototype.updatePositionEtc = function () {

	const planetWPos = new Vector3();
	const cameraWPos = new Vector3();
	const parentWPos = new Vector3();
	const diff = new Vector3();
	const parentDiff0 = new Vector3();
	const parentDiff1 = new Vector3();
	const parentNPole = new Vector3();

	return function ( zoom ) {

		// project a position at distance distance from camera
		let parent = this.planet.parentPlanet || planets.sun;
		parent.getWorldPosition( parentWPos );
		this.planet.getWorldPosition( planetWPos );
		this.camera.getWorldPosition( cameraWPos );

		let baseLen = 30 * parent.radius;
		let parentDiffLen0 = parentDiff0.subVectors( parentWPos, cameraWPos ).length();
		let parentDiffLen1 = 0;
		let diffLen0 = diff.subVectors( planetWPos, cameraWPos ).length();
		// if ( parentDiffLen0 > baseLen ) {

		// 	parentDiff0.normalize();
		// 	parentDiff1.copy( parentDiff0 );
		// 	parentDiffLen1 = parentDiffLen0 - baseLen;
		// 	parentDiffLen0 = baseLen;
		// 	parentDiff0.multiplyScalar( parentDiffLen0 );
		// 	parentDiff1.multiplyScalar( parentDiffLen1 );

		// 	cameraWPos.sub( parentDiff1 ).multiplyScalar( - 1 );

		// }

		// this way, because we use diff later
		//let diffLen1 = diff.subVectors( planetWPos, cameraWPos ).length();

		//if ( this.planet === DecoratedPlanet.homePlanet ) parentDiffLen /= 20;
		//let homePlanet = DecoratedPlanet.homePlanet;

		// if ( this.planet.isInnerPlanet() && homePlanet === planets.uranus ) {

		// 	this.label.setZoom( zoom, diffLen / 1.2 );

		// } else if ( this.planet.isInnerPlanet() && homePlanet === planets.neptune ) {

		// 	this.label.setZoom( zoom, diffLen / 1.4 );

		// } else {

		// let exp =
		// 	this.name === 'Margaret' ? 0.85 : ( parent !== planets.sun ? 0.1 : 0.3 );

		let cSun =
			70 * planets.sun.radius / Math.pow( 100 * planets.sun.radius, 0.85 );
		let fSun = cSun * Math.pow( diffLen0, 0.85 );

		if ( this.isMoon ) {

			// This.planet.radius is unmagnified radius.
			let c = 1.5 * 40 * this.planet.radius / ( parent.radius * Math.pow( 100 * this.planet.radius, 0.75 ) );
			let f2 = 7 * c * parent.radius * Math.pow( diffLen0, 0.75 );
			this.label.setZoom( zoom, Math.min( 1.4 * diffLen0, f2 ), true );

		} else if ( this.planet === planets.sun ) {

			this.label.setZoom( zoom, 5 * fSun );

		} else {

			// The first term is suppose to limit label size close up.
			// The second slows label shrinkage over distance.
			//let f1 = 2.0 * Math.pow( diffLen0, 0.85 );
			let c1 = 4 * 101 * this.planet.radius / Math.pow( 101 * this.planet.radius, 0.8 );
			let f1 = c1 * Math.pow( diffLen0, 0.8 );

			let c2 = 5 * 101 * this.planet.radius / Math.pow( 101 * this.planet.radius, 0.75 );
			let f2 = c2 * Math.pow( diffLen0, 0.75 );

			fSun *= 2;

			//let f3 = 20 * Math.pow( diffLen0, 0.55 );
			let factor = Math.min( f1, 2 * diffLen0 );//Math.min( f1, Math.max( f2, fSun ) );
			//console.log( this.name, f1, this.planet.radius );
			//	3.0 * 101 * planets.sun.radius / Math.pow( 101 * planets.sun.radius, 0.85 ) );
			let scale = this.label.setZoom( zoom, factor );

		}

		// this.tooSmall = this.planet.radius * zoom / diffLen < 0.00003;
		// if ( this.tooSmall && this.planet.isInnerPlanet() )
		// 	console.log( this.name, this.planet.radius * zoom / diffLen );
		// let tooClose =
		// 	this.planet.parentPlanet &&
		// 	this.planetParentPlanet === DecoratedPlanet.homePlanet;
		// if ( this.planet.parentPlanet ) {

		// 	tooClose = planetWPos.distanceTo( parentWPos ) < this.planet.parentPlanet.radius;

		// }
		// if ( tooSmall || tooClose ) {

		// 	//console.log( this.planet.name, tooSmall, tooClose );

		// }


		// Find a point at distance from center along line from camera
		// to planet position.
		// The following is approximate, based on camera position length
		// being small compared to distance.

		// this.planetInvisible =
		// 	this.planet.parentPlanet !== undefined &&
		// 	this.planet.parentPlanet !== DecoratedPlanet.homePlanet &&
		// 	this.planet.parentPlanet !== DecoratedPlanet.homePlanet.parentPlanet;

		// if ( ! this.planetInvisible ) {

		this.position.copy( planetWPos );
		this.radius = this.planet.eqRadius;

		this.normal.copy( diff ).normalize();
		if ( parent === this.planet ) { // Sun

			this.xVtr.copy( this.planet.northPoleDir );

		} else {

			this.xVtr.subVectors( planetWPos, parentWPos ).normalize();
			this.xVtr.projectOnPlane( this.normal ).normalize();
			// XXX: should use home planet's ecliptic pole?
			parentNPole.copy( parent.northPoleDir );
			if ( parentNPole.dot( this.xVtr ) <= 0 )
				parentNPole.multiplyScalar( - 1 );
			parentNPole.projectOnPlane( this.normal );
			const len = parentNPole.length();
			this.xVtr.multiplyScalar( 1 - len );
			this.xVtr.add( parentNPole ).normalize();

		}

		this.xVtr.projectOnPlane( this.normal ).normalize();
		this.yVtr.crossVectors( this.normal, this.xVtr );

		// }

	};

}();


ShadowStar.planetLabelGroup = new Group();
ShadowStar.planetLabelGroup.name = 'planetLabelGroup';

export default ShadowStar;
