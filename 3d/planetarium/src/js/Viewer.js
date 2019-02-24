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
	Group,
	PerspectiveCamera,
	Spherical,
	Quaternion,
	Vector3,
	Math as Math3js
} from 'three';

import { unit } from './Star.js';
import { ssettings } from './SSettings.js';
import SettingsControl from './SettingsControl.js';
import { time } from './SettingsControl.js';
import { planets } from './DecoratedPlanet.js';
import ShadowStar from './ShadowStar.js';
import Utils from './Utils.js';
import Geometry from './Geometry.js';

let viewer;

/**
 *  A class representing the person viewing the stars.  It has a
 *  camera, location (planet, latitude, longitude, altitude) and
 *  direction of view ( elevation (altitude) and rotation (azimuth)).
 */
class Viewer {

	constructor( near, far, isMobile ) {

		this.degreesPerPixel = ( isMobile ? 45 : 60 ) / 1000;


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

		this.isMobile = isMobile;

		this.homePlanetRotation = 0;

		let obj = ssettings.get( 'view', 'cwd' );
		if ( typeof obj === 'object' ) {

			this.cameraWorldDirection = new Vector3( obj.x, obj.y, obj.z );

		}
		obj = ssettings.get( 'view', 'cpq' );
		if ( typeof obj === 'object' ) {

			this.cameraPlanetQuaternion = new Quaternion( obj.x, obj.y, obj.z, obj.w );

		}

	}

	static createViewer( near, far, isMobile ) {

		if ( ! viewer ) {

			viewer = new Viewer( near, far, isMobile );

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
		this.updateProjectionMatrix();
		return zoom;

	}

	saveCameraWorldDirection() {

		if ( this.cameraWorldDirection === undefined ) {

			this.cameraWorldDirection = new Vector3();

		}
		this.camera.getWorldDirection( this.cameraWorldDirection );
		//this.cameraWorldDirection.multiplyScalar( 10000000 );
		ssettings.set( 'view', 'cwd', this.cameraWorldDirection );
		return this.cameraWorldDirection;

	}

	saveCameraPlanetQuaternion() {

		if ( ! this.viewedPlanet ) return undefined;

		if ( this.cameraPlanetQuaternion === undefined ) {

			this.cameraPlanetQuaternion = new Quaternion();

		}

		this.camera.updateWorldMatrix( true );
		let cameraWorld = new Vector3();
		this.camera.getWorldPosition( cameraWorld );
		let planetWorld = new Vector3();
		this.viewedPlanet.getWorldPosition( planetWorld );

		let direction = new Vector3().subVectors( planetWorld, cameraWorld ).normalize();
		let worldDirection = this.cameraWorldDirection.normalize().clone();
		let normal = new Vector3().crossVectors( worldDirection, direction ).normalize();
	    let angle = worldDirection.angleTo( direction );
		this.cameraPlanetQuaternion.setFromAxisAngle( normal, - angle );//.normalize();
		// this.cameraPlanetQuaternion.setFromUnitVectors(
		// 	direction,
		// 	worldDirection
		// ).normalize();
		// console.log( 'direction', direction, 'cwd', this.cameraWorldDirection,
		// 			 'angle', angle, 'quaternion', this.cameraPlanetQuaternion );
		// worldDirection.applyQuaternion( this.cameraPlanetQuaternion );
		// angle = this.cameraWorldDirection.angleTo( worldDirection );
		// console.log( 'angle', angle,
		// 			 'worldDirection rotated', worldDirection,
		// 			 'direction', direction
		// 		   );


		ssettings.set( 'view', 'cpq', this.cameraWorldQuaternion );

		return this.cameraPlanetQuaternion;

	}

	setHomePlanet( planetName ) {

		// get world direction camera direction vector
		let direction = undefined;
		let poleDirection = undefined;

		if ( this.homePlanet ) {

			// yaxis because position of innerGroup is purely vertical
			// Why doesn't using cameraGroup world quaternion here and
			// not applying planet world quaternion work?
			// Could we do view direction just with camera quaternion and no poleDirection?
			let latitude = ssettings.get( 'location', 'latitude' );
			let longitude = ssettings.get( 'location', 'longitude' );
			// no, I don't know why
			if ( this.homePlanet.name === 'Moon' ) longitude += 180;
			let spherical = new Spherical(
				1.0,
				Math.PI / 2 - Utils.radians( latitude ),
				Utils.radians( longitude ) + Math.PI / 2
			);
			direction = new Vector3().setFromSpherical( spherical );
			//direction = Utils.yaxis.clone().applyQuaternion( this.cameraGroup.quaternion );
			poleDirection = Utils.yaxis.clone();

			let planetQ = new Quaternion();
			this.homePlanet.getWorldQuaternion( planetQ );
			direction.applyQuaternion( planetQ );
			poleDirection.applyQuaternion( planetQ );

		}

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
		this.setAltitude( ssettings.get( 'location', 'altitude' ) );
		//planet.group.updateMatrixWorld();
		if ( oldHomePlanet ) {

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

		}
		if ( direction ) {

		    let planetQ = new Quaternion();
			this.homePlanet.getWorldQuaternion( planetQ );
			planetQ.conjugate();
			direction.applyQuaternion( planetQ );
			poleDirection.applyQuaternion( planetQ );

			let spherical = new Spherical().setFromVector3( direction );

			let latitude = Utils.degrees( Math.PI / 2 - spherical.phi );
			latitude = Math3js.clamp( latitude, - 89.9999, 89.9999 );
			ssettings.set( 'location', 'latitude', latitude, true );
			let longitude = ( Utils.degrees( spherical.theta - Math.PI / 2 ) ) % 360;
			if ( this.homePlanet.name === 'Moon' ) {

				// no, I don't know why.  Is there an extra turn by PI somewhere?
				longitude += 180;

			}
			if ( longitude > 180 ) longitude -= 360;
			else if ( longitude < - 180 ) longitude += 360;
			ssettings.set( 'location', 'longitude', longitude );
			SettingsControl.setLocationValues();

			let newPole = Utils.yaxis.clone();
			newPole.projectOnPlane( direction );
			poleDirection.projectOnPlane( direction );
			let delta = Geometry.signedAngle( poleDirection, newPole, direction );

			let rotation = ssettings.get( 'view', 'rotation' ) - Utils.degrees( delta );

			if ( rotation > 180 ) rotation -= 360;
			else if ( rotation < - 180 ) rotation += 360;
			ssettings.set( 'view', 'rotation', rotation );
			SettingsControl.setViewValues();

		}

		this.homePlanetRotation =
			this.homePlanet.getRotationDegrees( time.currentTime );
		this.setCameraPosition();
		this.camera.updateProjectionMatrix();
		this.camera.updateWorldMatrix( true );
		ShadowStar.recomputeLabelVectors = true;

	}

	setViewedPlanet( planetName ) {

		this.viewedPlanet = planets[ planetName ];
		this.saveCameraPlanetQuaternion();

	}

	updatePositionAndView( unixTime ) {

		unixTime = unixTime || time.currentTime;

		// Location and view direction are in terms that don't make
		// sense without a home planet.
		if ( ! this.homePlanet ) return;

		if ( ssettings.get( 'location', 'float' ) ) {

			let oldRotation = this.homePlanetRotation;
			this.homePlanetRotation = this.homePlanet.planet.getRotationDegrees( unixTime );
			let delta = this.homePlanetRotation - oldRotation;

			if ( delta !== 0 ) {

				let newLongitude = ssettings.get( 'location', 'longitude' ) - delta;
				if ( newLongitude > 180 ) newLongitude -= 360;
				else if ( newLongitude < - 180 ) newLongitude += 360;

				ssettings.set( 'location', 'longitude', newLongitude );
				SettingsControl.setLocationValues();

			}

			this.setCameraPosition();
			this.camera.updateProjectionMatrix();

		}

		// Difference between tracking a point and not tracking will
		// be slight, but real, if position is floating.
		if ( ssettings.get( 'view', 'tracking' ) === 'point' &&
					this.cameraWorldDirection ) {

			// Keep view direction pointing at the same spot in the sky.

			//this.camera.updateWorldMatrix( true );
			let cameraWorld = new Vector3();
			this.camera.getWorldPosition( cameraWorld );

			let homePlanetWorld = new Vector3();
			this.homePlanet.getWorldPosition( homePlanetWorld );

			let direction = this.cameraWorldDirection.clone();

			this.setViewFromDirection( direction, homePlanetWorld );
			// this.camera.worldToLocal( direction );
			// //console.log( 'camera local dir', direction );
			// direction.normalize();
			// this.camera.worldToLocal( homePlanetWorld );
			// homePlanetWorld.normalize();
			// //let dot = Math3js.clamp( homePlanetWorld.dot( direction ), - 1, 1 );
			// //let elevation =
			// //	Utils.degrees( Math.PI / 2 - Math.acos( dot ) );
			// let angle = homePlanetWorld.angleTo( direction );
			// let elevation = Utils.degrees( Math.PI / 2 - angle );
			// if ( isNaN( elevation ) ) {

			// 	console.log( 'homePlanetWorld', homePlanetWorld,
			// 				 'direction', direction,
			// 				 'dot', homePlanetWorld.dot( direction ) );

			// }
			// direction.projectOnPlane( homePlanetWorld );
			// let northPole = Utils.yaxis.clone();
			// this.homePlanet.localToWorld( northPole );
			// //console.log( 'north pole world', northPole );
			// this.camera.worldToLocal( northPole );
			// //console.log( 'north pole from camera', northPole );
			// northPole.projectOnPlane( homePlanetWorld );
			// //console.log( 'north pole from camera, projected', northPole );
			// let rotation =
			// 	Utils.degrees( Geometry.signedAngle( northPole, direction, homePlanetWorld ) );

			// //let cameraDirection = this.cameraGroup.position.clone().normalize();

			// //let quaternion =
			// //	new Quaternion().setFromUnitVectors( cameraWorld, direction );
			// //let rotation = new Euler().setFromQuaternion( quaternion, 'YXZ', false );
			// //console.log( 'Euler rotation', rotation );

			// //ssettings.set( 'view', 'elevation', 89.9999 );
			// //console.log( 'elevation', elevation, 'rotation', rotation );
			// Utils.rotate( this.camera, - Utils.radians( elevation ), - Utils.radians( rotation ) );
			// ssettings.set( 'view', 'elevation', - elevation, true );
			// ssettings.set( 'view', 'rotation', - rotation, true );

			// SettingsControl.setViewValues();

		} else if ( ssettings.get( 'view', 'tracking' ) === 'planet' ) {

			// Define new direction of view so quaternion between it and direction to planet
			// is the came as old direction of view and old position of planet.

			// We need to record that when we enter tracking state.

			if ( this.homePlanet && this.viewedPlanet ) {

				this.camera.updateWorldMatrix( true );
				let cameraWorld = new Vector3();
				this.camera.getWorldPosition( cameraWorld );
				let homePlanetWorld = new Vector3();
				this.homePlanet.getWorldPosition( homePlanetWorld );
				//console.log( 'cameraWorld', cameraWorld );

				let planetWorld = new Vector3();
				this.viewedPlanet.getWorldPosition( planetWorld );
				//console.log( 'planetWorld', planetWorld );

				let direction = new Vector3().subVectors( planetWorld, cameraWorld );
				direction.normalize();
				let oldDirection = direction.clone();
				direction.applyQuaternion( this.cameraPlanetQuaternion );
				let angle = oldDirection.angleTo( direction );
				// console.log( 'tracking angle', angle );
				// console.log( 'direction', direction, 'cwd', this.cameraWorldDirection,
				// 	 'angle', angle, 'quaternion', this.cameraPlanetQuaternion );
				this.setViewFromDirection( direction, homePlanetWorld );
				// this.camera.worldToLocal( direction );
				// console.log( 'direction', direction );
				// direction.normalize();
				// console.log( 'normalized', direction );

				// let spherical = new Spherical().setFromVector3( direction );

				// let elevation = Utils.degrees( Math.PI / 2 - spherical.phi );
				// elevation = Math3js.clamp( elevation, - 89.9999, 89.9999 );
				// ssettings.set( 'view', 'elevation', elevation, true );
				// let rotation = ( Utils.degrees( spherical.theta - Math.PI / 2 ) ) % 360;
				// if ( rotation > 180 ) rotation -= 360;
				// else if ( rotation < - 180 ) rotation += 360;
				// ssettings.set( 'view', 'rotation', rotation, true );
				// SettingsControl.setViewValues();

				// //ssettings.set( 'view', 'elevation', 89.9999 );
				// SettingsControl.setViewValues();

			}

		}

	}

	viewPlanet( planetName ) {

		// If we don't have a home planet yet, we can't find direction
		// to a planet in terms of elevation and rotation.
		if ( ! this.homePlanet ) return;

		this.viewedPlanet = planets[ planetName ];
		this.saveCameraPlanetQuaternion();
		let cameraWorld = new Vector3();
		this.camera.getWorldPosition( cameraWorld );

		let homePlanetWorld = new Vector3();
		this.homePlanet.getWorldPosition( homePlanetWorld );
		let planetWorld = new Vector3();
		this.viewedPlanet.getWorldPosition( planetWorld );

		let direction = new Vector3().subVectors( planetWorld, cameraWorld ).normalize();

		this.setViewFromDirection( direction, homePlanetWorld );

	}

	setViewFromDirection( direction, homePlanetWorld ) {

		let cameraWQ = new Quaternion();
		this.camera.getWorldQuaternion( cameraWQ );
		direction.applyQuaternion( cameraWQ.conjugate() );
		//this.camera.worldToLocal( direction );
		//direction.normalize();
		this.camera.worldToLocal( homePlanetWorld );
		homePlanetWorld.normalize();
		//let dot = Math3js.clamp( homePlanetWorld.dot( direction ), - 1, 1 );
		//let elevation =
		//	Utils.degrees( Math.PI / 2 - Math.acos( dot ) );
		let angle = homePlanetWorld.angleTo( direction );
		let elevation = Utils.degrees( Math.PI / 2 - angle );
		if ( isNaN( elevation ) ) {

			console.log( 'homePlanetWorld', homePlanetWorld,
						 'direction', direction,
						 'dot', homePlanetWorld.dot( direction ) );

		}
		direction.projectOnPlane( homePlanetWorld );
		let northPole = Utils.yaxis.clone();
		this.homePlanet.localToWorld( northPole );
		this.camera.worldToLocal( northPole );
		northPole.projectOnPlane( homePlanetWorld );
		let rotation =
			Utils.degrees( Geometry.signedAngle( northPole, direction, homePlanetWorld ) );

		//let cameraDirection = this.cameraGroup.position.clone().normalize();

		//let quaternion =
		//	new Quaternion().setFromUnitVectors( cameraWorld, direction );
		//let rotation = new Euler().setFromQuaternion( quaternion, 'YXZ', false );
		//console.log( 'Euler rotation', rotation );

		//ssettings.set( 'view', 'elevation', 89.9999 );
		//console.log( 'elevation', elevation, 'rotation', rotation );
		ssettings.set( 'view', 'elevation', - elevation, true );
		ssettings.set( 'view', 'rotation', - rotation );
		SettingsControl.setViewValues();
		this.saveCameraWorldDirection();
		this.saveCameraPlanetQuaternion();
		//this.setCameraPosition();
		this.camera.updateProjectionMatrix();
		ShadowStar.recomputeLabelVectors = true;

	}

	setLatLong( latitude, longitude ) {

		latitude = Math3js.clamp( latitude, - 89.999, 89.999 );
		Utils.setLatLong( this.cameraGroup, latitude, longitude );
		this.camera.updateWorldMatrix( true );
		if ( ! ssettings.get( 'location', 'float' ) ) {

			this.updatePositionAndView();

		}
		//this.saveCameraWorldDirection();

	}

	rotate( elevation, rotation ) {

		Utils.rotate( this.camera, elevation, rotation );
		this.saveCameraWorldDirection();
		this.saveCameraPlanetQuaternion();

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
