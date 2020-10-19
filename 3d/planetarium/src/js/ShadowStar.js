/*
 * (MIT License)
 * Copyright © 2017-2019	Douglas N. Hoover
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
	Plane,
	Quaternion,
	Vector3,
} from 'three';

import { distance } from './Star.js';
import DecoratedPlanet, { planets, moons } from './DecoratedPlanet.js';
import Geometry from './Geometry.js';
import StarLabel, { planetColorCode, moonColorCode } from './StarLabel.js';
//import LabeledStar from './LabeledStar.js';
//import ConstellationLabel from './ConstellationLabel.js';
import Line3X from './util/Line3X.js';
import Utils from './Utils.js';
import { sumInvDistanceFn } from './util/DistanceFn.js';

//let baseStarScaleFactor = distance / 1000;

const xaxis = Utils.xaxis;
const yaxis = Utils.yaxis;
const zaxis = Utils.zaxis;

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
	Jupiter: [ 'ganymede', 'io', 'europa', 'callisto', ],
	Saturn: [ 'titan', 'iapetus', 'rhea', 'dione', 'tethys', 'enceladus', ],
	Earth: [ 'moon' ],
	Mars: [ 'phobos', 'deimos', ],
	Uranus: [ 'titania', 'oberon', 'ariel', 'umbriel', 'miranda', ],
	Neptune: [ 'triton', ],
};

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

		const colorCode = planet.parentPlanet ? moonColorCode : planetColorCode;
		this.label = new StarLabel( colorCode, planet.name );

		//this.index = 0;

		this.position = new Vector3();
		this.normal = new Vector3();
		this.xVtr = new Vector3();
		this.yVtr = new Vector3();
		this.plane = new Plane();


		this.main = true;

		this.name = this.planet.name;

	}

	getLabelHeight( zoom ) {

		zoom = zoom || 1.0;
		return this.label.labelMesh.height
			* StarLabel.getStarScaleFactor( zoom ) / this.label.scaleFactor;

	}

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

	setLabelVisibility() {

		let homePlanet = DecoratedPlanet.homePlanet;
		let invisible = this.planet === homePlanet ||
			( homePlanet.isInnerPlanet() && this.planet === planets.sun ) ||
			( homePlanet === planets.earth && this.planet === planets.moon ) ||
			( homePlanet === planets.moon && this.planet === planets.earth ) ||
			this.planetInvisible;

		return this.setStarLabelVisible( ! invisible );

	}


	// Return a line from the far end of the label, if there is one,
	// to the opposite side of the star.  Or if there is no label, the
	// start and end of the line will just be the position of the
	// star.
	getAxis( zoom, line ) {

		const labelObj = this.label;

		if ( labelObj && labelObj.vtrDefined() ) {

			zoom = zoom || 1.0;
			const labelRadius =
				  labelObj.labelMesh.radius * StarLabel.getStarScaleFactor( zoom ) / labelObj.scaleFactor;

			line = line || new Line3X();

			this.getWorldPosition( line.start );
			line.end.copy( labelObj.vtr ).
				multiplyScalar( this.radius
								+ labelObj.getPositionOffset()
								+ labelRadius * 3.0 );
			line.end.add( line.start ); // world position // this.position );

			return line;

		} else {

			return undefined;

		}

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

		//zoom = zoom || 1.0;
		return this.radius;// * StarLabel.getStarScaleFactor( zoom ) / this.label.scaleFactor;

	}

	getLabelRadius( zoom ) {

		return this.getRadius( zoom ) + this.label.getLabelRadius();

	}

	findNearbyStars( label, candidates, nearbyStars ) {

		nearbyStars = nearbyStars || [];
		let labelReach = this.getLabelReach();
		let len = candidates.length;
		for ( let idx = 0; idx < len; idx ++ ) {

			let star1 = candidates[ idx ];

			let dist = this.position.distanceToSquared( star1.mesh.position );
			let maxDist =
				Math.pow( labelReach + star1.getLabelReach(), 2 ) * 2;

			if ( dist < maxDist ) {

				nearbyStars.push( star1 );

			}

		}

		return nearbyStars;

	}

	// Same as LabeledStar.prototype.getLabelReach.
	getLabelReach() {

		let label = this.label;

		return this.radius + ( label ? label.labelMesh.radius : 0 );

	}

	orientLabel( cameraWPos, frustum, up ) {

		if ( this.planet !== DecoratedPlanet.homePlanet &&
			 frustum.containsPoint( this.position ) ) {

			this.label.lookAt( cameraWPos, up );

		}

	}

	static orientLabels( cameraWPos, frustum, up ) {

		for ( let idx = 0; idx < ShadowStar.allShadows.length; idx ++ ) {

			ShadowStar.allShadows[ idx ].orientLabel( cameraWPos, frustum, up );

		}

	}

}

ShadowStar.prototype.setLine = function () {

	// direction of the line
	const vtr = new Vector3();

	const tmp = new Vector3();

	return function ( theta ) {

		this.line = this.line || new Line3X();
		vtr.copy( this.xVtr );
		vtr.multiplyScalar( Math.cos( theta ) );

		tmp.copy( this.yVtr );
		tmp.multiplyScalar( Math.sin( theta ) );

		vtr.add( tmp );

		// WHERE should radius1 and radius2 come from?  Rename?
		let radius1 = this.radius + this.label.labelMesh.height / 2;
		let radius2 = radius1 + this.label.labelMesh.width;
		this.line.start.copy( vtr ).multiplyScalar( radius1 ).add( this.position );
		this.line.end.copy( vtr ).multiplyScalar( radius2 ).add( this.position );

		this.label.vtr.copy( vtr );

	};

}();

ShadowStar.prototype.prepare = function ( otherShadow, useLine ) {

	if ( useLine && otherShadow.line && otherShadow.label.isVisible() ) {

		otherShadow.projectedLine = otherShadow.projectedLine || new Line3X();

		otherShadow.projectedLine.copy( otherShadow.line );
		otherShadow.projectedLine.projectOnPlane( this.plane );

	}

	otherShadow.projectedPos = otherShadow.projectedPos || new Vector3();
	otherShadow.projectedPos.copy( otherShadow.position );
	otherShadow.projectedPos.sub( this.position ).projectOnPlane( this.normal );
	otherShadow.projectedPos.add( this.position );

};

ShadowStar.prototype.prepareOtherShadows = function () {

	let useLine = true;
	const allShadows = ShadowStar.allShadows;
	const len = allShadows.length;
	for ( let idx = 0; idx < len; idx ++ ) {

		if ( allShadows[ idx ] === this ) {

			useLine = false;

		} else {

			this.prepare( allShadows[ idx ], useLine );

		}

	}

};

ShadowStar.prototype.distance = function ( otherShadow, zoom, minLimit, useLine ) {

	const closestPoint = new Vector3();
	const max = Math.max;
	const min = Math.min;

	let dist1 = 10000;
	let dist2 = 10000;

	// Other shadnows that are on the other side of the sky are "far away".
	// We need to eliminate them lest antipodal shadows project to near this one.
	if ( this.position.dot( otherShadow.position ) <= 0 ) return 10000;

	// line to disk dist
	this.line.closestPointToPoint( otherShadow.projectedPos, true, closestPoint );
	dist1 = closestPoint.distanceTo( otherShadow.projectedPos );
	dist1 = max( 0, dist1 - this.getRadius( zoom ) - otherShadow.getRadius( zoom ) );

	if ( dist1 <= minLimit ) return dist1;

	if ( useLine && otherShadow.projectedLine ) {

		// line to line dist
		dist2 =
			Math.sqrt(
				this.line.planarDistanceToLineSq(
					otherShadow.projectedLine,
					this.xVtr, this.yVtr
				)
			) - ( this.label.getLabelHeight() + otherShadow.label.getLabelHeight() ) / 2;

	}

	return min( dist1, dist2 );

};


ShadowStar.prototype.computeLabelVectors = function ( shadows, zoom, minLimit ) {

	this.prepareOtherShadows();

	const len = shadows.length;

	let minDistance = 10000000;
	let useLine = true;
	let extra = 1;

	if ( this.label.theta !== undefined ) {

		extra = 0;

		this.setLine( this.label.theta );

		for ( let idx = 0; idx < len && minDistance > minLimit; idx ++ ) {

			if ( shadows[ idx ] === this ) {

				useLine = false;

			} else {

				minDistance =
					Math.min(
						minDistance,
						this.distance( shadows[ idx ], zoom, minLimit, useLine )
					);

			}

		}

	}

	let lastTheta = undefined;
	if ( this.label.theta === undefined || minDistance <= minLimit ) {

		let theta = this.label.theta || 0;
		let lastMinDistance = 0;

		for ( let jdx = 0; jdx < 15 + extra; jdx ++, theta += Math.PI / 8 ) {

			minDistance = 1000000;
			this.setLine( theta );

			for ( let idx = 0; idx < len && minDistance > minLimit; idx ++ ) {

				if ( shadows[ idx ] === this ) {

					useLine = false;

				} else {

					minDistance =
						Math.min(
							minDistance,
							this.distance( shadows[ idx ], zoom, minLimit, useLine )
						);

				}

			}

			if ( minDistance > lastMinDistance && minDistance > minLimit ) {

				lastTheta = theta;
				lastMinDistance = minDistance;

			}

		}

	} else {

		// old theta was ok, just use it
		lastTheta = this.label.theta;

	}

	this.label.setVisible( lastTheta !== undefined, ShadowStar.planetLabelGroup );
	if ( lastTheta !== undefined ) {

		this.setLine( lastTheta );

		this.label.theta = lastTheta;
		this.label.vtr.copy( this.xVtr );
		this.label.vtr.multiplyScalar( Math.cos( this.label.theta ) );

		const tmp = new Vector3();
		tmp.copy( this.yVtr );
		tmp.multiplyScalar( Math.sin( this.label.theta ) );

		this.label.vtr.add( tmp );

		this.label.orthogVtr.copy( this.label.vtr );
		this.label.orthogVtr.cross( this.normal );

		this.label.normal.copy( this.normal );

	}

};

ShadowStar.prototype.computeLabelVectorsOld = function () {

	const xVtr = new Vector3();
	const yVtr = new Vector3();
	const tmp = new Vector3();

	return function ( onscreen, zoom ) {

		let label = this.label;
		label.lastPosition = label.lastPosition || new Vector3();
		label.lastPosition.copy( this.position );

		let radius =
			this.radius +
			label.labelMesh.radius * StarLabel.getStarScaleFactor( zoom ) /
			label.scaleFactor;

		Geometry.getOrthonormal( this.normal, xVtr, yVtr );

		let f = sumInvDistanceFn(
			this, xVtr, yVtr, this.radius, radius,
			[ /*ConstellationLabel.labels,*/ onscreen/*, nearbyStars*/ ],
			( ( thing, vtr ) => thing.getWorldPosition( vtr ) ),
			( ( entity, line ) => entity.getAxis( zoom, line ) ),
			( entity => entity.getRadius( zoom ) ),
			( entity => ( entity.getLabelHeight( zoom ) * 6.0 ) ),
			false
		);

		let slices = 16;

		let candIdx = this.index;
		let cand = candIdx * 2 * Math.PI / slices;
		let start = cand;
		let val = f( [ cand ] );
		if ( val[ 0 ] > 1.0 * zoom ) {

			for ( let idx = 0; idx < slices; idx ++ ) {

				candIdx = ( candIdx + 1 ) % slices;
				cand = candIdx * 2 * Math.PI / slices;
				let val2 = f( [ cand ] );
				if ( val2[ 0 ] < val[ 0 ]
					 || ( val2[ 0 ] === Infinity && val[ 0 ] === Infinity
						  && val2[ 1 ] < val[ 1 ] ) ) {

					this.index = candIdx;
					start = cand;
					val = val2;

				}

			}

		}
		// second stage
		let subdiv = 11;
		let half = subdiv / 2;
		let step = ( 2 * Math.PI ) / ( subdiv * slices );
		cand = start - half * step;
		for ( let idx = 0; idx < subdiv; idx ++ ) {

			let val2 = f( [ cand ] );
			if ( val2[ 0 ] < val[ 0 ]
				 || ( val2[ 0 ] === Infinity && val[ 0 ] === Infinity
					  && val2[ 1 ] < val[ 1 ] ) ) {

				start = cand;
				val = val2;

			}
			cand += step;

		}

		label.setVisible( val[ 0 ] < 1.0 * zoom, ShadowStar.planetLabelGroup );
		label.theta = start;
		label.vtr.copy( xVtr );
		label.vtr.multiplyScalar( Math.cos( label.theta ) );

		tmp.copy( yVtr );
		tmp.multiplyScalar( Math.sin( label.theta ) );
		label.vtr.add( tmp );

		label.orthogVtr.copy( label.vtr );
		label.orthogVtr.cross( this.normal );

		label.normal.copy( this.normal );

	};

}();

ShadowStar.prototype.setLabelPosition = function () {

	const pos = new Vector3();

	return function ( zoom, shadows, minLimit, lookAtPos, up, noVtrs ) {

		if ( ! noVtrs ) {

			this.computeLabelVectors( shadows, zoom, minLimit / zoom );

		}
		let unitVtr = new Vector3();
		let labelObj = this.label;
		unitVtr.copy( labelObj.vtr );

		this.getPosition( pos );
		pos.add(
			unitVtr.multiplyScalar( this.radius + labelObj.getPositionOffset() )
		);
		labelObj.setPosition( pos );

		labelObj.lookAt( lookAtPos, up );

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

		return shadow.planet === homePlanet.parentPlanet || shadow.setLabelVisibility();

	} );
	for ( let idx = 0; idx < planetShadows.length; idx ++ ) {

		let shadow = planetShadows[ idx ];

		// Already checked label visibility.
		//if ( shadow.setLabelVisibility() ) {

		shadow.setLabelPosition( zoom, planetShadows, 500, cameraWPos, up );

		//}

	}

};

// Make tol relative (somehow) and use real planets?
ShadowStar.getPlanetsNearRay = function () {

	const tmp = new Vector3();
	return function ( ray, tol, planetsNearRay ) {

		planetsNearRay = planetsNearRay || [];
		let shadowMap = ShadowStar.shadowMap;

		for ( let idx = 0; idx < planetPriority.length; idx ++ ) {

			let planetName = planetPriority[ idx ];
			let shadow = shadowMap[ planetName ];

			if ( ray.distanceSqToPoint( shadow.getPosition( tmp ) ) < tol ) {

				planetsNearRay.push( shadow.planet );

			} else {

				let moons = moonPriority[ shadow.planet.getName() ] || [];
				for ( let idx = 0; idx < moons.length; idx ++ ) {

					let moonShadow = shadowMap[ moons[ idx ] ];
					if ( ray.distanceSqToPoint( moonShadow.getPosition( tmp ) ) < tol ) {

						planetsNearRay.push( moonShadow.planet );

					}

				}

			}

		}

		return planetsNearRay;

	};

}();

ShadowStar.prototype.updatePositionEtc = function () {

	const planetWPos = new Vector3();
	const cameraWPos = new Vector3();
	const parentWPos = new Vector3();
	const diff = new Vector3();
	const q = new Quaternion();

	return function ( zoom ) {

		this.label.setZoom( zoom );

		// project a position at distance distance from camera
		this.planet.getWorldPosition( planetWPos );
		this.camera.getWorldPosition( cameraWPos );
		diff.subVectors( planetWPos, cameraWPos );
		let tooSmall = this.planet.radius * zoom / diff.length() < 0.00075;
		let tooClose = false;
		if ( this.planet.parentPlanet ) {

			this.planet.parentPlanet.getWorldPosition( parentWPos );
			tooClose = planetWPos.distanceTo( parentWPos ) < this.planet.parentPlanet.radius;

		}


		// Find a point at distance from center along line from camera
		// to planet position.
		// The following is approximate, based on camera position length
		// being small compared to distance.

		this.planetInvisible =
			(
				( ( this.planet.parentPlanet !== undefined &&
					this.planet.parentPlanet !== DecoratedPlanet.homePlanet &&
					this.planet.parentPlanet !== DecoratedPlanet.homePlanet.parentPlanet ) ||
				  this.planet.name === 'Moon' ) &&
					( tooSmall || tooClose )
			)
			|| this.planet === DecoratedPlanet.homePlanet.parentPlanet;

		// make planet labels closer than star labels and a bit bigger
		let factor = this.planet.parentPlanet ? 0.875 : 0.75;
		let c = Geometry.projectToDistance( cameraWPos, diff, distance * factor );
		diff.multiplyScalar( c );
		diff.add( cameraWPos );

		this.position.copy( diff );
		this.radius = this.planet.radius * c;
		this.normal.copy( this.position );
		let wDist = this.position.length();
		this.normal.divideScalar( wDist );
		this.plane.set( this.normal, - wDist );
		this.labelReach = this.getLabelReach();

		q.setFromUnitVectors( zaxis, this.normal );
		this.xVtr.copy( xaxis ).applyQuaternion( q );
		this.yVtr.copy( yaxis ).applyQuaternion( q );

	};

}();


ShadowStar.planetLabelGroup = new Group();
ShadowStar.planetLabelGroup.name = 'planetLabelGroup';

export default ShadowStar;
