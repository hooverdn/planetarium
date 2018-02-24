
import {
	Frustum,
	Vector3,
} from 'three.js';

import { colors, constellations } from './constellations.js';
import { unit, distance } from './Star.js';
import { planets } from './DecoratedPlanet.js';
import StarLabel from './StarLabel.js';
import LabeledStar from './LabeledStar.js';
import DecoratedPlanet from './DecoratedPlanet.js';

let baseStarScaleFactor = distance / 1000;

let v3tmp = new Vector3();
let v3tmp2 = new Vector3();
let frustum = new Frustum();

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
 */
class ShadowStar {

	/**
	 *  @param {DecoratedPlanet} planet
	 *  @camera camera
	 */
	constructor( planet, camera ) {

		this.planet = planet;
		this.camera = camera;

		this.shortNameLabel = new StarLabel( colors.length - 2, planet.name );

		this.position = new Vector3();
		this.normal = new Vector3();

		// project a position at distance distance from camera
		this.position.subVectors( planet.mesh.position, camera.position );
		this.position.multiplyScalar( distance / this.position.length() );
		this.position.add( camera.position );

		this.main = true;

	}

	getPosition() {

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

		return this.position;

	}

	static init( camera ) {

		LabeledStar.shadows = [];
		let shadows = LabeledStar.shadows;
		shadows.push( new ShadowStar( planets.jupiter, camera ) );
		shadows.push( new ShadowStar( planets.saturn, camera ) );
		shadows.push( new ShadowStar( planets.earth, camera ) );
		shadows.push( new ShadowStar( planets.venus, camera ) );
		shadows.push( new ShadowStar( planets.mars, camera ) );
		shadows.push( new ShadowStar( planets.mercury, camera ) );
		shadows.push( new ShadowStar( planets.uranus, camera ) );
		shadows.push( new ShadowStar( planets.neptune, camera ) );

	}

	computeLabelVectors( shortName ) {

		if ( ! shortName ) return;

		let label = this.shortNameLabel;

		this.camera.updateMatrixWorld();
		frustum.setFromMatrix(
			new THREE.Matrix4().multiplyMatrices(
				this.camera.projectionMatrix,
				this.camera.matrixWorldInverse
			)
		);

		let labelVtr = label.vtr.set( 0, 0, 0 );

		// only for on-screen planets?
		this.sumShadowGradients( shortName, labelVtr );

		for ( let constName in constellations ) {

			if ( constellations.hasOwnProperty( constName ) ) {

				let constell = constellations[ constName ];

				if ( frustum.intersectsBox( constellations[ constName ].box ) ) {

					this.sumConstellationGradients( constell, shortName, labelVtr );

				}

			}

		}

		// project labelVtr onto tangent plane
		labelVtr.projectOnPlane( this.normal );
		labelVtr.normalize();

		label.orthogVtr.copy( labelVtr );
		label.orthogVtr.cross( this.normal );

		label.normal.copy( this.normal );

	}


	sumShadowGradients( shortName, labelVtr ) {

		if ( ! shortName ) return;

		let shadows = LabeledStar.shadows;
		let len = shadows.length;
		for ( let idx = 0; idx < len; idx ++ ) {

			let star1 = shadows[ idx ];
			if ( ! shortName || star1.main ) {

				if ( this !== star1 ) {

					this.computeDistanceGradient( star1, v3tmp );
					labelVtr.add( v3tmp );

				}

			}

		}

	}


	setLabelPosition( zoom, lookAtPos, up, shortName ) {

		if ( ! shortName ) return;
		if ( this.planet === DecoratedPlanet.homePlanet ) return;

		this.computeLabelVectors( shortName );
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

		if ( ! main ) return;

		let visible = ! ( this.planet === DecoratedPlanet.homePlanet );

		this.setStarLabelVisible( main, visible );

	}

}

ShadowStar.prototype.computeDistanceGradient =
	LabeledStar.prototype.computeDistanceGradient;

ShadowStar.prototype.sumStarlistGradients =
	LabeledStar.prototype.sumStarlistGradients;

ShadowStar.prototype.sumConstellationGradients =
	LabeledStar.prototype.sumConstellationGradients;

ShadowStar.prototype.orientLabel =
	LabeledStar.prototype.orientLabel;

export default ShadowStar;
