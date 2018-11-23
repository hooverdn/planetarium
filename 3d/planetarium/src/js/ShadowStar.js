/*
 * (MIT License)
 * Copyright 2017,2018  Douglas N. Hoover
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
} from 'three';

import { distance } from './Star.js';
import { planets, innerPlanets } from './DecoratedPlanet.js';
import Geometry from './Geometry.js';
import StarLabel, { planetColorCode } from './StarLabel.js';
import LabeledStar from './LabeledStar.js';
import ConstellationLabel from './ConstellationLabel.js';
import Viewer from './Viewer.js';
import Line3X from './util/Line3X.js';
import * as numeric from 'numericjs';

let baseStarScaleFactor = distance / 1000;

let v3tmp = new Vector3();
let v3tmp2 = new Vector3();

/**
 *  A shadow star is a pretend star located at the point in the sphere
 *  of fixed stars on the line from the camera through an associated
 *  planet.  The shadow star of a planet carries its label, whose
 *  location is determined like that of a regular labeled star, except
 *  that the vector has to be recalculated every time the planet moves
 *  significantly.
 *
 *  The shadow star itself has no mesh and never appears or is added
 *  to a group.
 *
 *  Its nominal position is a point in the sphere of fixed stars on
 *  the ray from the camera through its planet, so it needs to be
 *  refreshed every time before we compute the label position in case
 *  the camera or planet has changed position.
 *
 *  <p>Perhaps we can refine things so we only have to recompute label
 *  positions when there has been a significant change.
 */
class ShadowStar {

	/**
	 *  @param {DecoratedPlanet} planet
	 *  @camera camera
	 */
	constructor( planet, camera ) {

		this.planet = planet;
		this.camera = camera;

		this.shortNameLabel = new StarLabel( planetColorCode, planet.name );
		this.letterLabel = new StarLabel( planetColorCode, planet.name.substring( 0, 2 ) );

		this.position = new Vector3();
		this.normal = new Vector3();

		// project a position at distance distance from camera
		this.updatePositionEtc();

		this.main = true;

	}

	updatePositionEtc() {

		// project a position at distance distance from camera
		this.planet.mesh.getWorldPosition( v3tmp );
		this.camera.getWorldPosition( v3tmp2 );
		this.position.subVectors( v3tmp, v3tmp2 );
		let ratio = distance / this.position.length();
		this.position.multiplyScalar( ratio );
		this.position.add( v3tmp2 );
		this.radius = this.planet.radius * ratio;
		this.normal.copy( this.position );
		this.normal.normalize();

	}

	getPosition() {

		return this.position;

	}

	static init( camera ) {

		ShadowStar.allShadows = [];
		let allShadows = ShadowStar.allShadows;
		allShadows.push( new ShadowStar( planets.sun, camera ) );
		allShadows.push( new ShadowStar( planets.jupiter, camera ) );
		allShadows.push( new ShadowStar( planets.saturn, camera ) );
		allShadows.push( new ShadowStar( planets.earth, camera ) );
		allShadows.push( new ShadowStar( planets.moon, camera ) );
		allShadows.push( new ShadowStar( planets.venus, camera ) );
		allShadows.push( new ShadowStar( planets.mars, camera ) );
		allShadows.push( new ShadowStar( planets.mercury, camera ) );
		allShadows.push( new ShadowStar( planets.uranus, camera ) );
		allShadows.push( new ShadowStar( planets.neptune, camera ) );

		LabeledStar.shadows =
			allShadows.filter( shadow => shadow.planet !== planets.moon );

	}

	// Make tol relative (somehow) and use real planets?
	static getPlanetsNearRay( ray, tol, planetsNearRay ) {

		planetsNearRay = planetsNearRay || [];
		let shadows = ShadowStar.allShadows;

		for ( let idx = 0; idx < shadows.length; idx ++ ) {

			let shadow = shadows[ idx ];

			if ( ray.distanceSqToPoint( shadow.getPosition() ) < tol ) {

				planetsNearRay.push( shadow.planet );

			}

		}

		return planetsNearRay;

	}




	computeLabelVectors( shortName, onscreen, zoom ) {

		// if ( ! shortName ) return;

		let label = shortName ? this.shortNameLabel : this.letterLabel;

		let radius =
			this.radius +
			label.labelMesh.radius * LabeledStar.getStarScaleFactor( zoom );

		let xVtr = new Vector3();
		let yVtr = new Vector3();
		Geometry.getOrthonormal( this.normal, xVtr, yVtr );

		let f = Geometry.sumInvDistanceFn(
			this, xVtr, yVtr, this.radius, radius,
 			[ ConstellationLabel.labels, onscreen ],
			( ( thing, vtr ) => thing.getWorldPosition( vtr ) ),
			( ( entity, line ) => entity.getAxis( shortName, zoom, line ) ),
			( entity => entity.getRadius() )
		);

		let val = f( [ 0 ] );
		let start = label.theta;
		let tol = 1.0;

		if ( start === undefined || LabeledStar.recomputeLabelVectors ) {

			tol = 0.0001;
			start = 0;
			let cand = 0;

			for ( let idx = 1; idx < 16; idx ++ ) {

				cand += Math.PI / 8;
				let val2 = f( [ cand ] );
				if ( val2 < val ) {

					start = cand;

				}

			}

		}

		let result = numeric.uncmin( f, [ start ], tol );

		let theta = result.solution[ 0 ] % ( 2 * Math.PI );

		label.theta = theta;
		label.vtr = xVtr.clone();
		label.vtr.multiplyScalar( Math.cos( theta ) );
		let tmp = new Vector3();
		tmp.copy( yVtr );
		tmp.multiplyScalar( Math.sin( theta ) );
		label.vtr.add( tmp );

		label.orthogVtr = label.vtr.clone();
		label.orthogVtr.cross( this.normal );

		label.normal = this.normal.clone();

	}


	setLabelPosition( zoom, onscreen, lookAtPos, up, shortName ) {

		//if ( ! shortName ) return;

		this.computeLabelVectors( shortName, onscreen, zoom );
		let unitVtr = new Vector3();
		let labelObj = shortName ? this.shortNameLabel : this.letterLabel;
		unitVtr.copy( labelObj.vtr );

		var starScaleFactor = baseStarScaleFactor / Math.max( 1, zoom - 0.2 );
		labelObj.setScaleFactor( starScaleFactor );

		let pos = labelObj.getPosition();
		pos.addVectors(
			this.getPosition(),
			unitVtr.multiplyScalar( this.radius + labelObj.getPositionOffset() )
		);

		labelObj.lookAt( lookAtPos, up );

	}

	setStarLabelVisible( main, visible ) {

		let starLabel = main ? this.shortNameLabel : this.letterLabel;
		if ( starLabel ) {

			let labelGroup = main ? LabeledStar.shortNameGroup : LabeledStar.letterGroup;
			starLabel.setVisible( visible, labelGroup );

		}

	}

	setLabelVisibility( main ) {

		//if ( ! main ) return;

		let homePlanet = Viewer.getViewer().homePlanet;
		let invisible = this.planet === homePlanet ||
			( innerPlanets.includes( homePlanet ) &&
			  this.planet === planets.sun ) ||
			this.planet === planets.moon ||
			( homePlanet === planets.moon && this.planet === planets.earth );

		this.setStarLabelVisible( main, ! invisible );

	}

	orientLabel( lookAtPos, up, shortName ) {

		if ( this.planet !== Viewer.getViewer().homePlanet ) {

			this.orientLabelInner( lookAtPos, up, shortName );

		}

	}

	// Return a line from the far end of the label, if there is one,
	// to the opposite side of the star.  Or if there is no label, the
	// start and end of the line will just be the position of the
	// star.
	getAxis( shortName, zoom, line ) {

		const labelObj = shortName ? this.shortNameLabel : this.letterLabel;

		if ( labelObj && labelObj.vtr ) {

			zoom = zoom || 1.0;
			const labelRadius =
				  labelObj.labelMesh.radius * LabeledStar.getStarScaleFactor( zoom ) / labelObj.scaleFactor;

			line = line || new Line3X();

			this.planet.mesh.getWorldPosition( line.start );
			line.end.copy( labelObj.vtr ).
				multiplyScalar( this.radius + labelObj.getPositionOffset() + labelRadius );
			this.planet.mesh.localToWorld( line.end );

			return line;

		} else {

			return undefined;

		}

	}

	localToWorld( vtr ) {

		this.planet.mesh.localToWorld( vtr );

	}

	getWorldPosition( vtr ) {

		this.planet.mesh.getWorldPosition( vtr );

	}

	getRadius() {

		return this.radius;

	}

}

ShadowStar.prototype.orientLabelInner = LabeledStar.prototype.orientLabel;
ShadowStar.prototype.getLabelReach = LabeledStar.prototype.getLabelReach;
ShadowStar.prototype.findNearbyStars = LabeledStar.prototype.findNearbyStars;

export default ShadowStar;
