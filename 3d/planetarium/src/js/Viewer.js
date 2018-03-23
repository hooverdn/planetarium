
import {
	Group,
	PerspectiveCamera,
} from 'three';

import { ssettings } from './SSettings.js';
import { planets } from './DecoratedPlanet.js';
import Utils from './Utils.js';

let viewer;
//let camera;

/**
 *  A class representing the person viewing the stars.  It has a
 *  camera, location (planet, latitude, longitude, altitude) and
 *  direction of view ( elevation (altitude) and rotation (azimuth)).
 */
class Viewer {

	constructor( fov, aspect, near, far ) {

		this.camera = new PerspectiveCamera( fov, aspect, near, far );
		// CameraControl needs this helper
		var cameraHelper = new THREE.Object3D();
		cameraHelper.visible = false;
		this.camera.helper = cameraHelper;

		// We get snapback problems dragging the view if we don't put the
		// camera up a bit (!?)
		this.camera.position.set( 0, .5 * this.camera.near, 0 );

		this.cameraGroup = new Group();
		this.cameraGroup.name = 'cameraGroup';
		this.cameraInnerGroup = new Group();
		this.cameraGroup.add( this.cameraInnerGroup );
		this.cameraInnerGroup.add( this.camera );
		this.cameraInnerGroup.add( this.camera.helper );

	}

	static createViewer( fov, aspect, near, far ) {

		if ( ! viewer ) {

			viewer = new Viewer( fov, aspect, near, far );

		}
		//camera = viewer.camera;
		return viewer;

	}

	static getViewer() {

		return viewer;

	}

	getZoom() {

		return this.camera.zoom;

	}

	setZoom( zoom ) {

		this.camera.zoom = zoom;
		return zoom;

	}

	setHomePlanet( planetName ) {

		let planet = planets[ planetName ];
		let oldHomePlanet = this.homePlanet;
		this.homePlanet = planet;

		planet.updateRadius();
		planet.updateColor();

		switch ( planet.name ) {

		case 'Earth':
			planets.moon.updateRadius();
			break;

		case 'Moon':
			planets.earth.updateRadius();
			break;

		default:
			break;

		}

		planet.group.add( this.cameraGroup );
		this.cameraInnerGroup.position.set(
			0,
			ssettings.get( 'location', 'altitude' ) * planet.eqRadius * 1.001,
			0
		);
		planet.group.updateMatrixWorld();
		if ( oldHomePlanet ) {

			oldHomePlanet.updateRadius();
			oldHomePlanet.updateColor();
			switch ( oldHomePlanet.name ) {

			case 'Earth':
				planets.moon.updateRadius();
				break;

			case 'Moon':
				planets.earth.updateRadius();
				break;

			default:
				break;

			}

		}
		this.setCameraPosition();
		this.camera.updateProjectionMatrix();

	}

	setLatLong( latitude, longitude ) {

		Utils.setLatLong( this.cameraGroup, latitude, longitude );

	}

	rotate( elevation, rotation ) {

		Utils.rotate( this.camera, elevation, rotation );

	}

	rotateDegrees( elevation, rotation ) {

		this.rotate( Utils.radians( elevation ), Utils.radians( rotation ) );

	}

	updateProjectionMatrix() {

		this.camera.updateProjectionMatrix();

	}

	/**
     *  Set position of group so camera is still on earth, and
     *  update camera position to take account of rotation of
     *  earth.
     */
	setCameraPosition() {

		this.setLatLong(
			ssettings.get( 'location', 'latitude' ),
			ssettings.get( 'location', 'longitude' )
		);
		this.setAltitude( ssettings.get( 'location', 'altitude' ) );

	}

	setAltitude( alt ) {

		if ( this.homePlanet ) {

			this.cameraInnerGroup.position.set(
				0,
				alt * this.homePlanet.eqRadius * 1.001,
				0
			);

		}

	}

}

export default Viewer;
export { viewer };
