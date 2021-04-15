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
	MathUtils,
	Vector3,
} from '../../js/three.js/three.module.js';

import DecoratedPlanet, { planets, moons } from './DecoratedPlanet.js';
import StarLabel, { planetColorCode, moonColorCode } from './StarLabel.js';
//import LabeledStar from './LabeledStar.js';
//import ConstellationLabel from './ConstellationLabel.js';
import Line3X from './util/Line3X.js';
import Utils from './Utils.js';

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
	Saturn: [ 'titan', 'iapetus', 'rhea', /*'dione',*/ 'tethys', 'enceladus',
			  //'methone', 'anthe',
			  'pallene',
			  'mimas', 'atlas', 'daphnis', 'pan',
			  'prometheus', 'pandora', 'janus', 'epimetheus', ],
	Earth: [ 'moon' ],
	Mars: [ 'phobos', 'deimos', ],
	Uranus: [ 'titania', 'oberon', 'ariel', 'umbriel', 'miranda',
			  'cordelia', 'ophelia', 'margaret' ],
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

		const isMoon = !! planet.parentPlanet;
		const colorCode = isMoon ? moonColorCode : planetColorCode;
		const fontSize = isMoon ? StarLabel.moonFontSize : StarLabel.planetFontSize;
		this.label = new StarLabel( colorCode, planet.name, fontSize );

		//this.index = 0;

		this.position = new Vector3();
		this.normal = new Vector3();
		this.xVtr = new Vector3();
		this.yVtr = new Vector3();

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

	setLabelVisibility( zoom ) {

		let homePlanet = DecoratedPlanet.homePlanet;
		let invisible = this.planet === homePlanet ||
			this.planet === homePlanet.parentPlanet ||
			( homePlanet.isInnerPlanet() && this.planet === planets.sun ) ||
			( homePlanet === planets.earth && this.planet === planets.moon ) ||
			( ( homePlanet === planets.moon || homePlanet === planets[ 'earth-moon' ] )
			  && this.planet === planets.earth ) ||
			( ( homePlanet === planets.uranus || homePlanet.parentPlanet === planets.uranus )
			  && this.planet.isInnerPlanet() && zoom < 1.5 ) ||
			( ( homePlanet === planets.neptune || homePlanet.parentPlanet === planets.neptune )
			 && this.planet.isInnerPlanet() && zoom < 2.0 ) ||
			this.planetInvisible;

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

	// Simpler LabeledStar.prototype.getLabelReach because we can assume
	// that the star is at one end, width-wise.
	getLabelReach() {

		let label = this.label;

		return this.radius +
			( label ? label.getPositionOffset() + 0.5 * label.getRadiusFrom() : 0 );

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

	const vtr = new Vector3();
	const orthogVtr = new Vector3();
	const tmp = new Vector3();
	const proj = new Vector3();

	return function () {

		// not used, but keep label from being treated as a circle
		this.label.degrees = 0;

		// do something about collinearity of xVtr and normal
		proj.copy( this.xVtr );
		this.xVtr.projectOnPlane( this.normal ).normalize();
		let cosVal =
			MathUtils.clamp(
				proj.dot( this.xVtr ) * ( 1 - this.normalDotPole * this.normalDotPole ),
				- 1, 1
			);
		let labelAngle = Math.PI / 2 - Math.acos( cosVal );
		this.yVtr.crossVectors( this.normal, this.xVtr );

		vtr.copy( this.xVtr );
		vtr.multiplyScalar( Math.cos( labelAngle ) );

		tmp.copy( this.yVtr );
		tmp.multiplyScalar( Math.sin( labelAngle ) );

		vtr.add( tmp );

		orthogVtr.copy( vtr );
		orthogVtr.cross( this.normal );

		this.label.setVtrs( vtr, orthogVtr );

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

		return shadow.setLabelVisibility( zoom );

	} );
	for ( let idx = 0; idx < planetShadows.length; idx ++ ) {

		let shadow = planetShadows[ idx ];

		// Already checked label visibility.
		//if ( shadow.setLabelVisibility( zoom ) ) {

		shadow.setLabelPosition( zoom, planetShadows, cameraWPos, up );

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

			if ( ray.distanceSqToPoint( shadow.planet.getWorldPosition( tmp ) ) <
				 tol * tmp.distanceToSquared( ray.origin ) ) {

				planetsNearRay.push( shadow.planet );

			}

			// Don't show all the moons when the planet is just a dot.
			if ( planetsNearRay.length === 0 ) {

				let moons = moonPriority[ shadow.planet.getName() ] || [];
				for ( let idx = 0; idx < moons.length; idx ++ ) {

					let moonShadow = shadowMap[ moons[ idx ] ];
					if ( ray.distanceSqToPoint( moonShadow.planet.getWorldPosition( tmp ) ) <
						 tol * tmp.distanceToSquared( ray.origin ) ) {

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

	return function ( zoom ) {

		// project a position at distance distance from camera
		let parent = this.planet.parentPlanet || planets.sun;
		parent.getWorldPosition( parentWPos );
		this.planet.getWorldPosition( planetWPos );
		this.camera.getWorldPosition( cameraWPos );
		// this way, because we use diff later
		let diffLen = diff.subVectors( planetWPos, cameraWPos ).length();
		let parentDiffLen = parentWPos.distanceTo( cameraWPos );
		let homePlanet = DecoratedPlanet.homePlanet;

		if ( this.planet.isInnerPlanet() && homePlanet === planets.uranus ) {

			this.label.setZoom( zoom, diffLen / 1.2 );

		} else if ( this.planet.isInnerPlanet() && homePlanet === planets.neptune ) {

			this.label.setZoom( zoom, diffLen / 1.4 );

		} else {

			let exp =
				this.name === 'Margaret' ? 0.85 :
					( this.planet.isInnerPlanet() && ! homePlanet.isInnerPlanet() )
						? 0.3 : ( parent !== planets.sun ? 0.5 : 0.8 );
			this.label.setZoom(
				zoom, 1.1 * parentDiffLen * Math.pow( diffLen / parentDiffLen, exp ) );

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

		this.planetInvisible =
			(
				( ( this.planet.parentPlanet !== undefined &&
					this.planet.parentPlanet !== DecoratedPlanet.homePlanet &&
					this.planet.parentPlanet !== DecoratedPlanet.homePlanet.parentPlanet ) ||
				  this.planet.name === 'Moon' ) // && ( tooSmall || tooClose )
			)
			|| this.planet === DecoratedPlanet.homePlanet.parentPlanet;

		if ( ! this.planetInvisible ) {

			this.position.copy( planetWPos );
			this.radius = this.planet.radius;

			this.normal.copy( diff ).normalize();
			if ( parent === this.planet ) { // Sun

				this.xVtr.copy( Utils.zaxis );//this.planet.northPoleDir );

			} else {

				this.xVtr.subVectors( planetWPos, parentWPos ).normalize();
				if ( this.xVtr.dot( this.normal ) > 0.9999 )
					this.xVtr.copy( this.planet.northPoleDir );

			}

			this.normalDotPole = this.normal.dot( parent.northPoleDir );

		}

	};

}();


ShadowStar.planetLabelGroup = new Group();
ShadowStar.planetLabelGroup.name = 'planetLabelGroup';

export default ShadowStar;
