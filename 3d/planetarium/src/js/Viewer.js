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
	Euler,
	Group,
	PerspectiveCamera,
	Spherical,
	Quaternion,
	Vector3,
} from 'three';

import { unit } from './Star.js';
import { ssettings } from './SSettings.js';
import { time } from './SettingsControl.js';
import { planets } from './DecoratedPlanet.js';
import ShadowStar from './ShadowStar.js';
import Utils from './Utils.js';

let viewer;
let euler = new Euler();
let spherical = new Spherical();

/**
 *  A class representing the person viewing the stars.  It has a
 *  camera, location (planet, latitude, longitude, altitude) and
 *  direction of view ( elevation (altitude) and rotation (azimuth)).
 */
class Viewer {

	constructor( near, far, isMobile ) {

		//this.degreesPerPixel = ( isMobile ? 45 : 60 ) / 1000;
		this.degreesPerPixel = 45 / 1000;


		const fov = this.degreesPerPixel * window.innerHeight;
		const aspect = window.innerWidth / window.innerHeight;
		this.camera = new PerspectiveCamera( fov, aspect, near, far );

		// CameraControl needs this helper
		var cameraHelper = new THREE.Object3D();
		cameraHelper.visible = false;
		this.camera.helper = cameraHelper;

		// We get snapback problems dragging the view if we don't put the
		// camera up a bit (!?)
		this.camera.position.set( 0, this.camera.near, 0 );

		this.cameraGroup = new Group();
		this.cameraGroup.name = 'cameraGroup';
		this.cameraInnerGroup = new Group();
		this.cameraInnerGroup.name = 'cameraInnerGroup';
		this.cameraGroup.add( this.cameraInnerGroup );
		this.cameraInnerGroup.add( this.camera );
		this.cameraInnerGroup.add( this.camera.helper );
		this.setDirectionTextVisible( ssettings.get( 'general', 'mode' ) === 'sg' );

		this.isMobile = isMobile;

		let obj = ssettings.get( 'view', 'cwq' );
		this.cameraWorldQuaternion = new Quaternion();
		if ( typeof obj === 'object' ) {

			this.cameraWorldQuaternion.set( obj.x, obj.y, obj.z, obj.w );

		}

		obj = ssettings.get( 'view', 'pcq' );
		this.planetCameraQuaternion = new Quaternion();
		if ( typeof obj === 'object' ) {

			this.planetCameraQuaternion.set( obj.x, obj.y, obj.z, obj.w );

		}
		this.latitude = ssettings.get( 'location', 'latitude' );
		this.longitude = ssettings.get( 'location', 'longitude' );
		this.altitude = ssettings.get( 'location', 'altitude' );
		this.worldZenith = new Vector3();

		this.viewedPlanet = planets[ ssettings.get( 'view', 'view-planet' ) ];
		this.setInitialHomePlanet( ssettings.get( 'location', 'planet' ) );

	}

	static createViewer( near, far, isMobile ) {

		if ( ! viewer ) {

			viewer = new Viewer( near, far, isMobile );

		}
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
		this.updateProjectionMatrix();
		if ( this.viewListener ) this.viewListener();
		return zoom;

	}

	saveHomePlanetRotation() {

		this.homePlanetRotation =
			this.homePlanet.getRotationDegrees( time.currentTime );
		ssettings.set( 'location', 'home-planet-rotation', this.homePlanetRotation );

		return this.homePlanetRotation;

	}

	getWorldZenith() {

		let lat = ssettings.get( 'location', 'latitude' );
		let longt = ssettings.get( 'location', 'longitude' );

		this.worldZenith.setFromSpherical(
			spherical.set(
				1,
				Math.PI / 2 - Utils.radians( lat ),
				Utils.radians( longt ) + Math.PI / 2
			)
		);

		Utils.localDirectionToWorld( this.cameraGroup, this.worldZenith );

		//let q = this.worldZenith;
	    //ssettings.set( 'view', 'cGrpWQ', { x: q.x, y: q.y, z: q.z, w: q.w } );
		return this.worldZenith;

	}

	setLatLongFromWorldZenith() {

		let up = this.worldZenith.clone();
		Utils.worldDirectionToLocal( this.cameraGroup, up );
		let spherical = new Spherical().setFromVector3( up );
		let lat = 90 - Utils.degrees( spherical.phi );
		let longt = Utils.degrees( spherical.theta ) - 90;

		if ( longt > 180 ) longt -= 360;
		if ( longt < - 180 ) longt += 360;

		this.latitude = lat;
		this.longitude = longt;
		ssettings.set( 'location', 'latitude', lat );
		ssettings.set( 'location', 'longitude', longt );

	}

	savePlanetCameraQuaternion() {

		if ( ! this.viewedPlanet ) return undefined;

		if ( this.planetCameraQuaternion === undefined ) {

			this.planetCameraQuaternion = new Quaternion();

		}

		let planetQuaternion = this.getQuaternionToPlanet( this.viewedPlanet, new Quaternion() );
		this.planetCameraQuaternion.multiplyQuaternions(
			this.cameraWorldQuaternion,
			planetQuaternion.inverse()
		);

		let q = this.planetCameraQuaternion;
		ssettings.set( 'view', 'pcq', { x: q.x, y: q.y, z: q.z, w: q.w } );
		this.camera.updateWorldMatrix( true );

		return this.planetCameraQuaternion;

	}

	saveViewElements() {

		/*
		ssettings.set( 'location', 'float', this.floating );
		ssettings.set( 'location', 'planet', this.homePlanet );
		ssettings.set( 'location', 'latitude', this.latitude );
		ssettings.set( 'location', 'longitude', this.longitude );
		ssettings.set( 'location', 'altitude', this.altitude );
		ssettings.set( 'location', 'home-planet-rotation', this.homePlanetRotation );
		ssettings.set( 'view', 'tracking', this.tracking );
		ssettings.set( 'view', 'view-planet', this.viewPlanet.name );
		*/

		let mode = ssettings.get( 'general', 'mode' );

		euler.setFromQuaternion( this.camera.quaternion, 'YXZ' );
		let elevation = Utils.degrees( euler.x );
		let rotation = Utils.degrees( euler.y );
		let roll = mode === 'st' ? Utils.degrees( euler.z ) : 0;

		if ( elevation > 90 ) elevation -= 180;
		else if ( elevation < - 90 ) elevation += 180;
		if ( rotation > 180 ) rotation -= 360;
		else if ( rotation < - 180 ) rotation += 360;

		ssettings.set( 'view', 'elevation', elevation );
		ssettings.set( 'view', 'rotation', rotation );
		ssettings.set( 'view', 'roll', roll );

		this.camera.updateWorldMatrix( true );
		this.camera.getWorldQuaternion( this.cameraWorldQuaternion );
		euler.setFromQuaternion( this.cameraWorldQuaternion, 'YXZ' );
		let ra = Utils.degrees( Math.PI / 2 + euler.y );
		if ( ra < 0 ) ra += 360;
		if ( ra > 360 ) ra -= 360;
		let decl = Utils.degrees( euler.x );
		if ( decl < - 90 ) decl += 180;
		if ( decl > 90 ) decl -= 180;

		ssettings.set( 'view', 'declination', decl );
		ssettings.set( 'view', 'rt_ascension', ra );

		console.log( 'saveViewElements, cwq', this.cameraWorldQuaternion );
		ssettings.set( 'view', 'cwq', this.cameraWorldQuaternion );
		ssettings.set( 'view', 'pcq', this.planetCameraQuaternion );

		if ( this.viewedPlanet ) this.savePlanetCameraQuaternion();

		if ( this.viewListener ) this.viewListener();

	}

	/**
	 *  Set home planet at start.  Current
	 *  <code>this.homePlanet</code> must be undefined.
	 */
	setInitialHomePlanet( planetName ) {

		this.homePlanet = planets[ planetName ] || planets.earth;
		this.viewedPlanet = planets[ ssettings.get( 'view', 'view-planet' ) ];
		this.homePlanet.group.add( this.cameraGroup );

		// planet magnification stuff
		this.homePlanet.updateRadius();

		switch ( this.homePlanet.name ) {

		case 'Earth':
			planets.moon.updateRadius();
			break;

		case 'Moon':
			planets.earth.updateRadius();
			break;

		default:
			break;

		}

		// set lat long
		let floating = ssettings.get( 'location', 'float' );
		this.homePlanetRotation = ssettings.get( 'location', 'home-planet-rotation' );

		if ( floating ) {

			if ( this.homePlanetRotation === 0 ) {

				this.saveHomePlanetRotation();

			}

		}

		this.setCameraPosition();
		this.camera.updateWorldMatrix( true );

		// set elev and rotation
		switch ( ssettings.get( 'view', 'tracking' ) ) {

		case 'none':
			this.rotateDegrees(
				ssettings.get( 'view', 'elevation' ),
				ssettings.get( 'view', 'rotation' ),
				ssettings.get( 'view', 'roll' )
			);
			break;

		case 'point':
			this.rotateCameraByWorldQuaternion( this.cameraWorldQuaternion );
			break;

		case 'planet':

			if ( this.viewedPlanet ) {

				this.rotateCameraByPlanetQuaternion( this.planetCameraQuaternion );

			} else {

				ssettings.set( 'view', 'view-planet', 'sun' );
				ssettings.set( 'view', 'tracking', 'none' );
				this.rotateDegrees(
					ssettings.get( 'view', 'elevation' ),
					ssettings.get( 'view', 'rotation' ),
					ssettings.get( 'view', 'roll' )
				);

			}
			break;

		}

	}

	/**
	 *
	 */
	setHomePlanet( planetName ) {

		if ( this.homePlanet === undefined ) {

			this.setInitialHomePlanet( planetName );
			return;

		}
		console.log( 'setHomePlanet', planetName );
		this.getWorldZenith();
		// should be unnecessary - cameraWQ should always be up-to-date
		this.camera.updateWorldMatrix( true );
		this.camera.getWorldQuaternion( this.cameraWorldQuaternion );

		let planet = planets[ planetName ];
		planet = planet || planets.earth;
		let oldHomePlanet = this.homePlanet;
		this.homePlanet = planet;

		planet.updateRadius();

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
		//planet.group.updateMatrixWorld();

		oldHomePlanet.updateRadius();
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

		this.setLatLongFromWorldZenith();
		this.setCameraPosition();

		this.camera.updateWorldMatrix( true );
		let tracking = ssettings.get( 'view', 'tracking' );
		if ( tracking === 'planet' && this.viewedPlanet ) {

			this.rotateCameraByPlanetQuaternion( this.planetCameraQuaternion );

		} else {

			console.log( 'tracking:', tracking, this.cameraWorldQuaternion );
			this.rotateCameraByWorldQuaternion( this.cameraWorldQuaternion );

		}

		this.saveHomePlanetRotation();
		this.saveViewElements();
		//this.setCameraPosition();
		this.camera.updateProjectionMatrix();
		this.camera.updateWorldMatrix( true );
		ShadowStar.recomputeLabelVectors = true;

	}

	addViewListener( listener ) {

		this.viewListener = listener;

	}

	rotateCameraByQuaternion( localQ ) {

		this.camera.quaternion.copy( localQ );
		/*
		euler.setFromQuaternion( localQ, 'YXZ' );
		let elevation = Utils.degrees( euler.x );
		let rotation = Utils.degrees( euler.y );
		let roll = mode === 'st' ? Utils.degrees( euler.z ) : 0;

		if ( rotation > 180 ) rotation -= 360;
		else if ( rotation < - 180 ) rotation += 360;
		this.rotateDegrees( elevation, rotation, roll );
		ssettings.set( 'view', 'elevation', elevation );
		ssettings.set( 'view', 'rotation', rotation );
		ssettings.set( 'view', 'roll', roll );
		this.camera.updateWorldMatrix( true );
		this.saveCameraWorldQuaternion();
		*/

	}

	rotateCameraByWorldQuaternion( worldQ ) {

		let localQ = new Quaternion();
		Utils.worldQuaternionToLocal( this.camera, worldQ, localQ );
		this.rotateCameraByQuaternion( localQ );

	}

	setViewedPlanet( planetName ) {

		this.viewedPlanet = planets[ planetName ];
		this.savePlanetCameraQuaternion();

	}

	updatePositionAndView() {

		// Location and view direction are in terms that don't make
		// sense without a home planet.
		if ( ! this.homePlanet ) return;

		this.camera.updateWorldMatrix( true );

		// Difference between tracking a point and not tracking will
		// be slight, but real, if position is floating.
		if ( ssettings.get( 'view', 'tracking' ) === 'point' &&
					this.cameraWorldQuaternion ) {

			console.log( 'updatePV ', this.cameraWorldQuaternion );
			this.rotateCameraByWorldQuaternion( this.cameraWorldQuaternion );

		} else if ( ssettings.get( 'view', 'tracking' ) === 'planet' ) {

			// Define new direction of view so quaternion between it and direction to planet
			// is the came as old direction of view and old position of planet.

			// We need to record that when we enter tracking state.

			if ( this.homePlanet && this.viewedPlanet ) {

				// I don't understand why this is necessary, but
				// otherwise there is a jerk at the next update.
				this.rotateCameraByPlanetQuaternion( this.planetCameraQuaternion );
				this.saveViewElements();
				this.rotateCameraByPlanetQuaternion( this.planetCameraQuaternion );

			}

		}
		this.saveViewElements();

	}

	rotateCameraByPlanetQuaternion( postQ ) {

		let planetWQ =
			this.getQuaternionToPlanet( this.viewedPlanet, new Quaternion() );

		if ( postQ ) planetWQ.premultiply( postQ );

		this.rotateCameraByWorldQuaternion( planetWQ );

	}

	getQuaternionToPlanet( planet, planetWQ ) {

		// Is there a more quaternion-ly way to do this?
		// Without directions and trigonometry, that is.

		planetWQ = planetWQ || new Quaternion();
		let planetWDir = this.getDirectionToPlanet( planet, new Vector3() );

		// I don't understand why it is just zaxis here.
		// Multiply by "-1" because in default position the camera looks
		// toward the negative z-axis.
		let cameraWDir = Utils.zaxis.clone().multiplyScalar( - 1 );

		planetWQ.setFromUnitVectors( cameraWDir, planetWDir );

		// rotate so the planet's north pole points "up" on the screen
		let yaxis = Utils.yaxis.clone().applyQuaternion( planetWQ );
		let planetPole = new Vector3().setFromSpherical( planet.northPole.clone() );
		planetPole.projectOnPlane( planetWDir ).normalize();
		planetWQ.premultiply( new Quaternion().setFromUnitVectors( yaxis, planetPole ) );

		return planetWQ;

	}

	getDirectionToPlanet( planet, direction ) {

		direction = direction || new Vector3();
		let planetPos = planet.getWorldPosition( new Vector3() );
		let cameraWorld = this.camera.getWorldPosition( new Vector3() );
		direction.subVectors( planetPos, cameraWorld ).normalize();

		return direction;

	}

	viewPlanet() {

		// If we don't have a home planet yet, we can't find direction
		// to a planet in terms of elevation and rotation.
		if ( ! this.homePlanet ) return;

		//this.camera.updateWorldMatrix( true );
		this.rotateCameraByPlanetQuaternion();
		this.saveViewElements();

	}

	/**
     *  Set position of group so camera is still on earth, and
     *  update camera position to take account of rotation of
     *  earth.
     */
	setCameraPosition() {

		Utils.setLatLong( this.cameraGroup, this.latitude, this.longitude );
		if ( this.homePlanet ) {

			this.cameraInnerGroup.position.set(
				0,
				this.altitude * this.homePlanet.eqRadius * 1.0001,
				0
			);

		}

	}

	setAltitude( altitude ) {

		this.altitude = altitude;
		ssettings.set( 'location', 'altitude', altitude );
		if ( this.homePlanet ) {

			this.cameraInnerGroup.position.set(
				0,
				altitude * this.homePlanet.eqRadius * 1.0001,
				0
			);
			this.camera.updateWorldMatrix( true );
			this.updatePositionAndView();

		}

	}

	timeUpdate() {

		if ( ssettings.get( 'location', 'float' ) ) {

			let oldRotation = this.homePlanetRotation;

			// sets this.homePlanetRotation
			this.saveHomePlanetRotation();
			let delta = this.homePlanetRotation - oldRotation;

			if ( delta !== 0 ) {

				this.longitude -= delta;
				if ( this.longitude > 180 ) this.longitude -= 360;
				else if ( this.longitude < - 180 ) this.longitude += 360;

				ssettings.set( 'location', 'longitude', this.longitude );

			}

			this.setCameraPosition();

		}

		this.camera.updateWorldMatrix( true );
		this.updatePositionAndView();

	}

	setLatLong( latitude, longitude ) {

		//latitude = Math3js.clamp( latitude, - 89.999, 89.999 );
		this.latitude = latitude;
		this.longitude = longitude;

		Utils.setLatLong( this.cameraGroup, latitude, longitude );
		ssettings.set( 'location', 'latitude', latitude );
		ssettings.set( 'location', 'longitude', longitude );
		this.updatePositionAndView();

	}

	rotate( elevation, rotation, roll ) {

		Utils.rotate( this.camera, elevation, rotation, roll );
		this.camera.updateWorldMatrix( true );
		this.saveViewElements();

	}

	rotateDegrees( elevation, rotation, roll ) {

		this.rotate(
			Utils.radians( elevation ),
			Utils.radians( rotation ),
			Utils.radians( roll )
		);

	}

	rotateEquatorial( ra, decl ) {

		euler.setFromQuaternion( this.cameraWorldQuaternion, 'YXZ' );
		// console.log(
		// 	'euler degrees',
		// 	Utils.degrees( euler.x ),
		// 	90 + Utils.degrees( euler.y ),
		// 	Utils.degrees( euler.z ),
		// 	'ra', ra, 'decl', decl
		// );
		euler.x = Utils.radians( decl );
		euler.y = Utils.radians( ra - 90 );
		this.cameraWorldQuaternion.setFromEuler( euler );
		this.rotateCameraByWorldQuaternion( this.cameraWorldQuaternion );
		this.saveViewElements();

	}

	updateProjectionMatrix() {

		this.camera.updateProjectionMatrix();

	}

	displayDirectionText( font ) {

		var material = new THREE.MeshBasicMaterial( {
			color: 0x444444,
			transparent: true,
			opacity: 0.5,
		} );

		let sqrt2 = Math.sqrt( 2 );

		// Zenith marker
		// var tgPlus = new THREE.TextGeometry( '+', {
		//     font: font,
		//     size: 0.15,
		//     height: 0.1,
		// });
		// var tmPlus = new THREE.Mesh(tgPlus, material);
		// var bBox = new THREE.Box3().setFromObject( tmPlus );
		// console.log( 'zenith bbox ' + JSON.stringify( bBox ) );
		// tmPlus.position.x = - 0.5 * ( bBox.max.x - bBox.min.x );
		// tmPlus.position.y = 5;
		// tmPlus.position.z = - 0.5 * ( bBox.max.z - bBox.min.z );
		// tmPlus.lookAt(camera.position);
		// cameraInnerGroup.add(tmPlus);

		var tgE = new THREE.TextGeometry( 'E', {
			font: font,
			size: 0.001,
			height: 0.001,
		} );
		var tmE = new THREE.Mesh( tgE, material );
		tmE.position.x = - 0.00035 * unit;
		tmE.position.y = 0;
		tmE.position.z = - 0.05 * unit;
		tmE.lookAt( Utils.origin ); //this.camera.position );
		this.cameraInnerGroup.add( tmE );

		var tgNE = new THREE.TextGeometry( 'NE', {
			font: font,
			size: 0.001,
			height: 0.001,
		} );
		var tmNE = new THREE.Mesh( tgNE, material );
		tmNE.position.x = - 0.05 * unit / sqrt2;
		tmNE.position.y = 0;
		tmNE.position.z = - 0.05 * unit / sqrt2;
		tmNE.lookAt( Utils.origin );
		this.cameraInnerGroup.add( tmNE );

		var tgN = new THREE.TextGeometry( 'N', {
			font: font,
			size: 0.001 * unit,
			height: 0.001 * unit,
		} );
		var tmN = new THREE.Mesh( tgN, material );
		tmN.position.x = - 0.05 * unit;
		tmN.position.y = 0;
		tmN.position.z = 0.0004 * unit;
		tmN.lookAt( Utils.origin );
		this.cameraInnerGroup.add( tmN );

		var tgNW = new THREE.TextGeometry( 'NW', {
			font: font,
			size: 0.001 * unit,
			height: 0.001 * unit,
		} );
		var tmNW = new THREE.Mesh( tgNW, material );
		tmNW.position.x = - 0.05 * unit / sqrt2;
		tmNW.position.y = 0;
		tmNW.position.z = 0.05 * unit / sqrt2;
		tmNW.lookAt( Utils.origin );
		this.cameraInnerGroup.add( tmNW );

		var tgW = new THREE.TextGeometry( 'W', {
			font: font,
			size: 0.001,
			height: 0.001,
		} );
		var tmW = new THREE.Mesh( tgW, material );
		tmW.position.x = 0.00055 * unit;
		tmW.position.y = 0;
		tmW.position.z = 0.05 * unit;
		tmW.lookAt( Utils.origin );
		this.cameraInnerGroup.add( tmW );

		var tgSW = new THREE.TextGeometry( 'SW', {
			font: font,
			size: 0.001,
			height: 0.001,
		} );
		var tmSW = new THREE.Mesh( tgSW, material );
		tmSW.position.x = 0.05 * unit / sqrt2;
		tmSW.position.y = 0;
		tmSW.position.z = 0.05 * unit / sqrt2;
		tmSW.lookAt( Utils.origin );
		this.cameraInnerGroup.add( tmSW );

		var tgS = new THREE.TextGeometry( 'S', {
			font: font,
			size: 0.001,
			height: 0.001,
		} );
		var tmS = new THREE.Mesh( tgS, material );
		tmS.position.x = 0.05 * unit;
		tmS.position.y = 0;
		tmS.position.z = - 0.0003 * unit;
		tmS.lookAt( Utils.origin );
		this.cameraInnerGroup.add( tmS );

		var tgSE = new THREE.TextGeometry( 'SE', {
			font: font,
			size: 0.001,
			height: 0.001,
		} );
		var tmSE = new THREE.Mesh( tgSE, material );
		tmSE.position.x = 0.05 * unit / sqrt2;
		tmSE.position.y = 0;
		tmSE.position.z = - 0.05 * unit / sqrt2;
		tmSE.lookAt( Utils.origin );
		this.cameraInnerGroup.add( tmSE );

		var nameGeom = new THREE.TextGeometry(
			'\u0394\u039F\u0393\u039F\u03A5\u039B\u0397\u03A3', {
				font: font,
				size: 0.00065,
				height: 0.0003,
			} );
		var nameMesh = new THREE.Mesh( nameGeom, material );
		nameMesh.position.x = - 0.0022;
		nameMesh.position.y = - 0.0015;
		nameMesh.position.z = - 0.05;
		nameMesh.lookAt( Utils.origin );
		this.cameraInnerGroup.add( nameMesh );

	}

	setDirectionTextVisible( visible ) {

		this.cameraInnerGroup.visible = visible;

	}

	onWindowResize() {

		// In the mobile case, assume this is a change from portrait
		// to landscape or vice-versa.
		// Change fov to reflect the change in vertical dimension.
		this.camera.fov = this.degreesPerPixel * window.innerHeight;
		//console.log( 'changed fov ' + this.camera.fov );

		this.camera.aspect = window.innerWidth / window.innerHeight;
		this.camera.updateProjectionMatrix();

	}

}

export default Viewer;
export { viewer };
