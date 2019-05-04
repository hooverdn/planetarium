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
import SettingsControl from './SettingsControl.js';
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

		let obj = ssettings.get( 'view', 'cwq' );
		this.cameraWorldQuaternion = new Quaternion();
		if ( typeof obj === 'object' ) {

			this.cameraWorldQuaternion.set( obj.x, obj.y, obj.z, obj.w );
			//console.log( 'cameraWorldQuaternion', this.cameraWorldQuaternion );

		}

		obj = ssettings.get( 'view', 'cgwq' );
		this.worldZenith = new Vector3();
		if ( typeof obj === 'object' ) {

			this.worldZenith.set( obj.x, obj.y, obj.z, obj.w );
			//console.log( 'cameraWorldQuaternion', this.worldZenith );

		}

		obj = ssettings.get( 'view', 'pcq' );
		this.planetCameraQuaternion = new Quaternion();
		if ( typeof obj === 'object' ) {

			this.planetCameraQuaternion.set( obj.x, obj.y, obj.z, obj.w );
			//console.log( 'planetCameraQuaternion', this.planetCameraQuaternion );

		}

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
		return zoom;

	}

	saveHomePlanetRotation() {

		this.homePlanetRotation =
			this.homePlanet.getRotationDegrees( time.currentTime );
		//console.log( 'home planet rotation 2', this.homePlanetRotation );
		ssettings.set( 'location', 'home-planet-rotation', this.homePlanetRotation );

	}

	saveCameraWorldQuaternion() {

		if ( this.cameraWorldQuaternion === undefined ) {

			this.cameraWorldQuaternion = new Quaternion();

		}
		this.camera.getWorldQuaternion( this.cameraWorldQuaternion );
		let q = this.cameraWorldQuaternion;
	    ssettings.set( 'view', 'cwq', { x: q.x, y: q.y, z: q.z, w: q.w } );

		euler.setFromQuaternion( this.cameraWorldQuaternion, 'YXZ' );

		let ra = Utils.degrees( Math.PI / 2 + euler.y );
		if ( ra < - 180 ) ra += 360;
		if ( ra > 180 ) ra -= 360;
		let decl = Utils.degrees( euler.x );
		if ( decl < - 90 ) decl += 180;
		if ( decl > 90 ) decl -= 180;

		ssettings.set( 'view', 'declination', decl, true );
		ssettings.set( 'view', 'rt_ascension', ra, true );
		SettingsControl.setViewValues();

		return this.cameraWorldQuaternion;

	}

	saveWorldZenith() {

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

		ssettings.set( 'location', 'longitude', longt );
		ssettings.set( 'location', 'latitude', lat );
		SettingsControl.setLocationValues();


	}

	savePlanetCameraQuaternion() {

		if ( ! this.viewedPlanet ) return undefined;

		if ( this.planetCameraQuaternion === undefined ) {

			this.planetCameraQuaternion = new Quaternion();

		}

		let planetQuaternion = this.getQuaternionToPlanet( this.viewedPlanet, new Quaternion() );
		console.log( '*planetQuaternion', planetQuaternion,
					 '\n*cameraWorldQ', this.cameraWorldQuaternion );
		this.planetCameraQuaternion.multiplyQuaternions(
			this.cameraWorldQuaternion,
			planetQuaternion.inverse()
		);

		let q = this.planetCameraQuaternion;
		console.log( 'planetCameraQuaternion', q );
		ssettings.set( 'view', 'pcq', { x: q.x, y: q.y, z: q.z, w: q.w } );
		this.camera.updateWorldMatrix( true );

		return this.planetCameraQuaternion;

	}

	/**
	 *  Set home planet at start.  Current
	 *  <code>this.homePlanet</code> must be undefined.
	 */
	setInitialHomePlanet( planetName ) {

		this.homePlanet = planets[ planetName ] || planets.earth;
		this.viewedPlanet = planets[ ssettings.get( 'view', 'view-planet' ) ];
		this.homePlanet.group.add( this.cameraGroup );

		// do planet magnification stuff here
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
		//console.log( 'floating', floating, 'home planet rotation 1', this.homePlanetRotation );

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

		this.saveWorldZenith();
		// console.log(
		// 	'cameraGroup.parent WQ',
		// 	this.cameraGroup.parent.getWorldQuaternion( new Quaternion() )
		// );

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

		this.camera.updateWorldMatrix( true );

		this.setLatLongFromWorldZenith();

		if ( ssettings.get( 'view', 'tracking' ) === 'planet' && this.viewedPlanet ) {

			this.rotateCameraByPlanetQuaternion( this.planetCameraQuaternion );

		} else {

			this.rotateCameraByWorldQuaternion( this.cameraWorldQuaternion );

		}

		SettingsControl.setViewValues();

		this.saveHomePlanetRotation();
		this.setCameraPosition();
		this.camera.updateProjectionMatrix();
		this.camera.updateWorldMatrix( true );
		ShadowStar.recomputeLabelVectors = true;

	}

	rotateCameraByQuaternion( localQ ) {

		this.camera.quaternion.copy( localQ );
		euler.setFromQuaternion( localQ, 'YXZ' );
		let elevation = Utils.degrees( euler.x );
		let rotation = Utils.degrees( euler.y );
		let roll = Utils.degrees( euler.z );

		if ( rotation > 180 ) rotation -= 360;
		else if ( rotation < - 180 ) rotation += 360;
		this.rotateDegrees( elevation, rotation, roll );
		ssettings.set( 'view', 'elevation', elevation );
		ssettings.set( 'view', 'rotation', rotation );
		ssettings.set( 'view', 'roll', roll );
		this.camera.updateWorldMatrix( true );
		this.saveCameraWorldQuaternion();

	}

	rotateCameraByWorldQuaternion( worldQ ) {

		let localQ = new Quaternion();
		Utils.worldQuaternionToLocal( this.camera, worldQ, localQ );
		this.rotateCameraByQuaternion( localQ );

	}

	setViewedPlanet( planetName ) {

		this.viewedPlanet = planets[ planetName ];
		this.camera.updateWorldMatrix( true );
		this.savePlanetCameraQuaternion();

	}

	updatePositionAndView() {

		// Location and view direction are in terms that don't make
		// sense without a home planet.
		if ( ! this.homePlanet ) return;

		if ( ssettings.get( 'location', 'float' ) ) {

			let oldRotation = this.homePlanetRotation;
			this.saveHomePlanetRotation();
			let delta = this.homePlanetRotation - oldRotation;
			//console.log( 'rotation delta', this.homePlanetRotation, oldRotation );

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

		this.camera.updateWorldMatrix( true );

		// Difference between tracking a point and not tracking will
		// be slight, but real, if position is floating.
		if ( ssettings.get( 'view', 'tracking' ) === 'point' &&
					this.cameraWorldQuaternion ) {

			this.rotateCameraByWorldQuaternion( this.cameraWorldQuaternion );

		} else if ( ssettings.get( 'view', 'tracking' ) === 'planet' ) {

			// Define new direction of view so quaternion between it and direction to planet
			// is the came as old direction of view and old position of planet.

			// We need to record that when we enter tracking state.

			if ( this.homePlanet && this.viewedPlanet ) {

				this.rotateCameraByPlanetQuaternion( this.planetCameraQuaternion );

			}

		}
		this.saveCameraWorldQuaternion();
		this.saveWorldZenith();

	}

	rotateCameraByPlanetQuaternion( postQ ) {

		//this.camera.updateWorldMatrix( true );
		let planetWQ =
			this.getQuaternionToPlanet( this.viewedPlanet, new Quaternion() );
		if ( postQ ) planetWQ.premultiply( postQ );
		console.log( 'planetWQ', planetWQ, '\nplanetCameraQ',
					 this.planetCameraQuaternion,
					 '\ncameraWQ', this.cameraWorldQuaternion );
		this.rotateCameraByWorldQuaternion( planetWQ );
		this.saveCameraWorldQuaternion();

	}

	rotateCameraToPlanetDirection() {

		this.camera.updateWorldMatrix( true );
		let planetWDir =
			this.getDirectionToPlanet( this.viewedPlanet, new Vector3() );

		let planetWQ = this.planetCameraQuaternion.clone().inverse();
		planetWQ.multiply( this.cameraWorldQuaternion );
		//planetWQ.set( - planetWQ.x, - planetWQ.y, - planetWQ.z, - planetWQ.w );

		Utils.rotateQuaternionToDirection( planetWQ, planetWDir );
		//console.log( 'planetWQ rotated', planetWQ );
		let newCameraWQ = planetWQ.premultiply( this.planetCameraQuaternion );

		console.log( '3. new camera WQ', newCameraWQ );
		this.rotateCameraByWorldQuaternion( newCameraWQ );
		this.camera.updateWorldMatrix( true );
		this.saveCameraWorldQuaternion();

	}

	getQuaternionToPlanet( planet, planetWQ ) {

		planetWQ = planetWQ || new Quaternion();
		let planetWDir = this.getDirectionToPlanet( planet, new Vector3() );
		//this.camera.getWorldQuaternion( planetWQ );
		//let cameraWDir = this.camera.parent.getWorldDirection( new Vector3() );
		let cameraWDir = Utils.zaxis.clone();//this.camera.parent.getWorldDirection( new Vector3() );
		cameraWDir.multiplyScalar( - 1 );
		console.log( '**planetWDir', planetWDir,
					 '\n**cameraWDir', cameraWDir );

		planetWQ.setFromUnitVectors( cameraWDir, planetWDir );
		euler.setFromQuaternion( planetWQ, 'YXZ' );
		let elevation = Utils.degrees( euler.x );
		let rotation = Utils.degrees( euler.y );
		let roll = Utils.degrees( euler.z );
		console.log( 'from planetWQ, elev', elevation, 'rotation', rotation );

		let yaxis = Utils.yaxis.clone().applyQuaternion( planetWQ );
		let planetPole = new Vector3().setFromSpherical( planet.northPole.clone() );
		planetPole.projectOnPlane( planetWDir ).normalize();
		rotation = new Quaternion().setFromUnitVectors( planetPole, yaxis );
		planetWQ.premultiply( new Quaternion().setFromUnitVectors( yaxis, planetPole ) );
		//euler.setFromQuaternion( planetWQ, 'YXZ' );


		//quaternion.setFromEuler( euler );
		//console.log( 'euler to planet', euler, '\nyaxis', yaxis, '\nplanetPole', planetPole );
		//console.log( 'quaternion to planet', cameraWQ, '\neuler to planet', euler );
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

		//this.viewedPlanet = planets[ planetName ];
		//ssettings.set( 'view', 'view-planet', planetName );

		//let direction = this.getDirectionToPlanet( this.viewedPlanet, new Vector3() );
		//this.rotateViewToDirection( direction );
		this.camera.updateWorldMatrix( true );
		this.rotateCameraByPlanetQuaternion();
		this.savePlanetCameraQuaternion();
		//this.planetCameraQuaternion.set( 0, 0, 0, 1 );

	}

	rotateViewToDirection( direction ) {

		let cameraWQ = new Quaternion();
		let cameraWDir = new Vector3();
		this.camera.getWorldQuaternion( cameraWQ );
		this.camera.getWorldDirection( cameraWDir );
		console.log( 'cameraWDir', cameraWDir );
		console.log( 'wdir 2', Utils.zaxis.clone().applyQuaternion( cameraWQ ) );
		let rotation = new Quaternion().setFromUnitVectors( cameraWDir, direction );
		cameraWQ.premultiply( rotation );
		euler.setFromQuaternion( cameraWQ, 'YXZ' );
		console.log( '4. new cameraWQ', cameraWQ, 'euler', euler );

		this.rotateCameraByWorldQuaternion( cameraWQ );

		this.camera.updateWorldMatrix( true );
		this.saveCameraWorldQuaternion();

	}

	setLatLong( latitude, longitude ) {

		//latitude = Math3js.clamp( latitude, - 89.999, 89.999 );
		Utils.setLatLong( this.cameraGroup, latitude, longitude );
		this.camera.updateWorldMatrix( true );
		if ( ! ssettings.get( 'location', 'float' ) ) {

			this.updatePositionAndView();

		}

	}

	rotate( elevation, rotation, roll ) {

		Utils.rotate( this.camera, elevation, rotation, roll );
		this.camera.updateWorldMatrix( true );
		this.saveCameraWorldQuaternion();
		this.savePlanetCameraQuaternion();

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
