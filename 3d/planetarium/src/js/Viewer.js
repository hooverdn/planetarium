/*
 * (MIT License)
 * Copyright © 2017-2021  Douglas N. Hoover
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
	Mesh,
	MeshBasicMaterial,
	TextGeometry,
	PerspectiveCamera,
	Object3D,
	Quaternion,
	Spherical,
	Vector3,
} from '../../js/three.js/three.module.js';

import { distance } from './StarBase.js';
import { ssettings } from './SSettings.js';
import DecoratedPlanet, { planets, moons } from './DecoratedPlanet.js';
import LabelManager from './LabelManager.js';
import Bands from './Bands.js';
import Utils from './Utils.js';
import Triangle from './Triangle.js';
import Annotation from './Annotation.js';

let viewer;

const MIN_ALT = 1.00001;
const MIN_LAT = - 89.99999;
const MAX_LAT = 89.99999;
//const dirToTracked1 = new Vector3();
//const dirToTracked2 = new Vector3();
const qToTracked1 = new Quaternion();
const qToTracked2 = new Quaternion();
const qDirChange = new Quaternion();
const wPosOld = new Vector3();
const wPosNew = new Vector3();
const wPosTracked = new Vector3();
const oldCameraWPos = new Vector3();
const newCameraWPos = new Vector3();
const cameraWPos = new Vector3();
const localPos = new Vector3();
const localSpherical = new Spherical();

const triangle = new Triangle();
const wEuler = new Euler( 0, 0, 0, 'YXZ' );

function modLat( lat ) {

	return Math.min( MAX_LAT, Math.max( MIN_LAT, lat ) );

}


/**
 *  A class representing the person viewing the stars.  It has a
 *  camera, location (planet, latitude, longitude, altitude) and
 *  direction of view ( elevation (altitude) and rotation (azimuth)).
 */
class Viewer {

	constructor( near, far, isMobile ) {

		//this.degreesPerPixel = ( isMobile ? 45 : 75 ) / 1000;

		const fov = isMobile ? 45 * window.innerHeight / 1000 : 50;
		const aspect = window.innerWidth / window.innerHeight;
		this.camera = new PerspectiveCamera( fov, aspect, near, far );

		// CameraControl uses this helper to determine the screen
		// coordinates of the zenith with noRoll.
		var cameraHelper = new Object3D();
		cameraHelper.visible = false;
		this.camera.helper = cameraHelper;
		cameraHelper.position.set( 0, 10000, 0 ); // high above the camera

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

		this.setDirectionTextVisible();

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

		this.latitude = modLat( ssettings.get( 'location', 'latitude' ) );
		this.longitude = ssettings.get( 'location', 'longitude' );
		this.altitude = ssettings.get( 'location', 'altitude' );
		this.worldZenith = new Vector3();

		const scope = this;

		ssettings.addListener( 'view', 'tracking', function ( e ) {

			scope.setTracking( e );

		} );

		this.viewListeners = [];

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

		const tracking = ssettings.get( 'view', 'tracking' );
		if ( tracking !== '' && tracking !== 'none' && tracking !== 'point' ) {

			// Keep tracked planet at same place relative to center of screen.
			const fraction = this.camera.zoom / zoom;
			const q = this.planetCameraQuaternion;
			this.camera.getWorldQuaternion( this.cameraWorldQuaternion );
			this.cameraWorldQuaternion.premultiply( q );
			const angle = 2 * Math.acos( q.w );
			const axis = new Vector3( q.x, q.y, q.z ).normalize();
			q.setFromAxisAngle( axis, angle * fraction );
			this.cameraWorldQuaternion.premultiply( q.conjugate() );
			q.conjugate();
			this.setCameraRotationByWorldQuaternion( this.cameraWorldQuaternion );

		}

		this.setZoomNoAdjust( zoom );

	}

	setZoomNoAdjust( zoom ) {

		this.camera.zoom = zoom;
		this.updatePositionAndView();
		this.updateProjectionMatrix();
		ssettings.set( 'view', 'zoom', zoom );

		this.fireViewListeners();
		return zoom;

	}

	getWorldZenith() {

		this.getLocalZenith( this.worldZenith );

		Utils.localDirectionToWorld( this.cameraGroup, this.worldZenith );

		return this.worldZenith;

	}

	computeWPosToCameraQuaternion( wPos, upDir, posWQ ) {

		this.camera.updateWorldMatrix( true );
		//this.camera.getWorldQuaternion( this.cameraWorldQuaternion );

		this.getQuaternionToWorldPosition( this.camera, wPos, upDir, posWQ );

		posWQ.conjugate().multiply( this.cameraWorldQuaternion );

		return posWQ.normalize();

	}

	savePlanetCameraQuaternion() {

		const q = this.planetCameraQuaternion;
		ssettings.set( 'view', 'pcq', { x: q.x, y: q.y, z: q.z, w: q.w } );

	}

	/**
	 *  Set home planet at start.  Current
	 *  <code>DecoratedPlanet.homePlanet</code> must be undefined.
	 */
	setInitialHomePlanet( planetName ) {

		DecoratedPlanet.homePlanet =
			planets[ planetName ] || moons[ planetName ] || planets.earth;
		DecoratedPlanet.homePlanet.group.add( this.cameraGroup );

		// planet magnification stuff
		DecoratedPlanet.homePlanet.updateRadius();

		switch ( DecoratedPlanet.homePlanet.name ) {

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
		this.homePlanetRotation = DecoratedPlanet.homePlanet.getRotationDegrees();


		this.setCameraPosition();

		// set elev and rotation
		const tracking = ssettings.get( 'view', 'tracking' );
		const floating = ssettings.get( 'location', 'floating' );
		this.trackedPlanet = undefined;

		switch ( tracking ) {

		case '':
		case 'none':
			if ( floating === 'Free' ) {

				this.setCameraRotationByWorldQuaternion( this.cameraWorldQuaternion );

			} else {

				this.rotateDegrees(
					ssettings.get( 'view', 'elevation' ),
					ssettings.get( 'view', 'rotation' ),
					ssettings.get( 'view', 'roll' )
				);

			}

			break;

		case 'point':
			this.setCameraRotationByWorldQuaternion( this.cameraWorldQuaternion );
			break;

		default:

			this.trackedPlanet = planets[ tracking ] || moons[ tracking ];
			this.rotateCameraByPlanetQuaternion(
				this.trackedPlanet,
				this.planetCameraQuaternion
			);
			this.computePlanetToCameraQuaternion();
			break;

		}

		Bands.bands.setPlanet( planetName );
		this.updatePositionAndView();

	}

	/**
	 *
	 */
	setHomePlanet( planetName, jaunt ) {

		let tracking = ssettings.get( 'view', 'tracking' );
		if ( ssettings.get( 'location', 'floating' ) !== 'Free' &&
			 jaunt && tracking !== 'none' ) {

			Annotation.error( 'To Jaunt, first turn off Tracking' );
			return false;

		}

		if ( DecoratedPlanet.homePlanet === undefined ) {

			this.setInitialHomePlanet( planetName );
			return true;

		}

		if ( DecoratedPlanet.homePlanet.name.toLowerCase() === planetName )
			return false;

		let newHomePlanet = planets[ planetName ] || moons[ planetName ];
		newHomePlanet = newHomePlanet || planets.earth;
		let oldHomePlanet = DecoratedPlanet.homePlanet;

		this.camera.updateWorldMatrix( true );
		if ( ssettings.get( 'location', 'floating' ) !== 'Free' && tracking === 'none' && ! jaunt ) {

			this.setTracking( 'sun' );

		}

		// should be unnecessary - cameraWQ should always be up-to-date
		this.camera.getWorldQuaternion( this.cameraWorldQuaternion );

		if ( ssettings.get( 'location', 'floating' ) === 'Free' ) {

			// We stay in the same place, looking at the same spot.
			this.camera.getWorldPosition( oldCameraWPos );

		} else {

			// let dirToTracked = new Vector3();
			switch ( tracking ) {

			case 'point':
				this.getWorldZenith();
				break;

			case 'none':
			default:
				this.getWorldZenith();
				if ( jaunt ) {

					oldHomePlanet.getWorldPosition( wPosOld );
					newHomePlanet.getWorldPosition( wPosNew );

					this.camera.getWorldPosition( oldCameraWPos );
					let radius1 = oldCameraWPos.distanceTo( wPosOld );

					let oldRadius = oldHomePlanet.planet.radius;
					let newRadius = newHomePlanet.planet.radius;
					let radius2 = radius1 * newRadius / oldRadius;

					triangle.init( wPosOld, wPosNew, oldCameraWPos );
					let theta = triangle.angleC;
					let alpha = Math.asin(
						Utils.clamp( radius2 * Math.sin( theta ) / triangle.sideAB.length(), - 1, 1 )
					);
					if ( isNaN( alpha ) ) {

						console.log(
							'alpha', alpha, Math.sin( theta ),
							triangle.sideAB, triangle.sideAB.length(),
							radius2 * Math.sin( theta ) / triangle.sideAB.length()
						);

					}

					let coBeta = alpha + theta;
					qDirChange.setFromAxisAngle( triangle.normal, triangle.angleA + coBeta );
					this.worldZenith.applyQuaternion( qDirChange );

					newCameraWPos.copy( this.worldZenith ).multiplyScalar( radius2 );
					newCameraWPos.add( wPosNew );
					this.cameraWorldQuaternion.premultiply( qDirChange );

				} else {

					this.trackedPlanet.getWorldPosition( wPosTracked );
					if ( this.trackedPlanet !== DecoratedPlanet.homePlanet ) {

						this.getQuaternionToWorldPosition( this.camera, wPosTracked,
														   this.trackedPlanet.northPole, qToTracked1 );
						this.getQuaternionToWorldPosition( newHomePlanet.mesh, wPosTracked,
														   this.trackedPlanet.northPole, qToTracked2 );
						qDirChange.multiplyQuaternions( qToTracked2, qToTracked1.conjugate() );

					}

				}

				break;

			}

		}

		DecoratedPlanet.homePlanet = newHomePlanet;

		let parentPlanet = newHomePlanet.parentPlanet || newHomePlanet;
		parentPlanet.updateRadius();

		if ( parentPlanet.moons ) {

			for ( let moon in parentPlanet.moons ) {

				parentPlanet.moons[ moon ].updateRadius();

			}

		}

		switch ( newHomePlanet.name ) {

		case 'Earth':
			planets.moon.updateRadius();
			break;

		case 'Moon':
			planets.earth.updateRadius();
			break;

		default:
			break;

		}

		newHomePlanet.group.add( this.cameraGroup );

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

		if ( ssettings.get( 'location', 'floating' ) === 'Free' ) {

			// We stay in the same place, looking at the same spot.
			this.camera.updateWorldMatrix( true );
			this.setLatLongAltFromWorldPosition( oldCameraWPos );
			this.camera.getWorldPosition( oldCameraWPos );
			this.setCameraPosition();

			//oldWorldZenith.copy( this.worldZenith );
			//this.getWorldZenith();
			//zenithChangeQ.setFromUnitVectors( oldWorldZenith, this.worldZenith );
			//this.cameraWorldQuaternion.premultiply( zenithChangeQ );

			//this.setCameraRotationByWorldQuaternion( this.cameraWorldQuaternion );
			if ( this.trackedPlanet ) {

				this.computePlanetToCameraQuaternion();
				this.rotateCameraByPlanetQuaternion(
					this.trackedPlanet,
					this.planetCameraQuaternion
				);

			}

		} else {

			switch ( tracking ) {

			case 'point':
				this.setLatLongFromWorldZenith();
				this.setCameraPosition();
				this.setCameraRotationByWorldQuaternion( this.cameraWorldQuaternion );
				break;

			case 'none':
			default:
				// 'planet'
				if ( jaunt ) {

					this.setLatLongFromWorldZenith( this.worldZenith );
					this.setCameraPosition();
					this.camera.updateWorldMatrix( true );

				} else {

					if ( this.trackedPlanet !== DecoratedPlanet.homePlanet ) {

						this.worldZenith.applyQuaternion( qDirChange );

					}

				}

				this.setLatLongFromWorldZenith( this.worldZenith );
				this.setCameraPosition();

				if ( this.trackedPlanet ) {

					if ( this.trackedPlanet !== DecoratedPlanet.homePlanet ) {

						this.getQuaternionToWorldPosition( this.camera, wPosTracked,
														   this.trackedPlanet.northPole, qToTracked1 );
						qDirChange.multiplyQuaternions( qToTracked1, qToTracked2.conjugate() );

						this.worldZenith.applyQuaternion( qDirChange );
						this.setLatLongFromWorldZenith( this.worldZenith );
						this.setCameraPosition();

					}

					this.rotateCameraByPlanetQuaternion(
						this.trackedPlanet,
						this.planetCameraQuaternion
					);

				} else if ( jaunt ) {

					this.setCameraRotationByWorldQuaternion( this.cameraWorldQuaternion );
					this.camera.updateWorldMatrix( true );

				}

				this.computePlanetToCameraQuaternion();

			}

		}

		this.homePlanetRotation = DecoratedPlanet.homePlanet.getRotationDegrees();
		if ( ssettings.get( 'location', 'floating' ) !== 'Free' ) this.updatePositionAndView();
		this.camera.updateProjectionMatrix();
		this.camera.updateWorldMatrix( true );
		LabelManager.getLabelManager().updateDisplay( false, true );
		if ( tracking === 'none' ) this.setTracking( 'none' );
		Bands.bands.setPlanet( planetName );

		return true;

	}

	addViewListener( listener ) {

		this.viewListeners.push( listener );

	}

	fireViewListeners() {

		for ( let idx = 0; idx < this.viewListeners.length; idx ++ ) {

			this.viewListeners[ idx ]();

		}

	}

	rotateCameraByQuaternion( localQ ) {

		this.camera.quaternion.multiply( localQ );

		if ( this.noRoll() ) {

			this.camera.rotation.reorder( 'YXZ' );
			this.camera.rotation.z = 0;

		}

	}

	setCameraQuaternion( localQ ) {

		this.camera.quaternion.copy( localQ );

		if ( this.noRoll() ) {

			this.camera.rotation.reorder( 'YXZ' );
			this.camera.rotation.z = 0;

		}

	}

	setTracking( tracking ) {

		switch ( tracking ) {

		case 'none':
		case 'point':
			this.trackedPlanet = undefined;
			break;

		default:
			this.trackedPlanet = planets[ tracking ] || moons[ tracking ];
			this.computePlanetToCameraQuaternion();

		}

	}

	setPlanetCameraQuaternion( obj ) {

		this.planetCameraQuaternion.set( obj.x, obj.y, obj.z, obj.w );
		this.updatePositionAndView();

	}


	updatePositionAndView() {

		// Location and view direction are in terms that don't make
		// sense without a home planet.
		if ( ! DecoratedPlanet.homePlanet ) return;

		this.camera.updateWorldMatrix( true );
		this.camera.getWorldPosition( cameraWPos );

		// Difference between tracking a point and not tracking will
		// be slight, but real, if position is floating.
		const tracking = ssettings.get( 'view', 'tracking' );
		const floating = ssettings.get( 'location', 'floating' );

		switch ( tracking ) {

		case 'none':
			if ( floating === 'Free' ) {

				if ( this.cameraWorldQuaternion ) {

					this.setCameraRotationByWorldQuaternion(
						this.cameraWorldQuaternion
					);

				}

			} else {

				this.camera.getWorldQuaternion( this.cameraWorldQuaternion );

			}

			break;

		case 'point':
			if ( this.cameraWorldQuaternion ) {

				this.setCameraRotationByWorldQuaternion(
					this.cameraWorldQuaternion
				);

			}

			break;

		default:

			// Define new direction of view so quaternion between it
			// and direction to planet is the came as old direction of
			// view and old position of planet.

			// We need to record that when we enter tracking state.

			if ( DecoratedPlanet.homePlanet && this.trackedPlanet ) {

				this.trackedPlanet.updateWorldMatrix( true );
				this.rotateCameraByPlanetQuaternion(
					this.trackedPlanet,
					this.planetCameraQuaternion
				);

			}

		}

		this.saveViewElements();

	}

	viewPlanet( planetName ) {

		// If we don't have a home planet yet, we can't find direction
		// to a planet in terms of elevation and rotation.
		if ( ! DecoratedPlanet.homePlanet ) return;

		let planet = planets[ planetName ] || moons[ planetName ];
		if ( planet ) {

			this.rotateCameraByPlanetQuaternion( planet );
			this.computePlanetToCameraQuaternion();

			this.saveViewElements();

		}

	}

	/**
     *  Set position of group so camera is still on earth, and
     *  update camera position to take account of rotation of
     *  earth.
     */
	setCameraPosition() {

		Utils.setLatLong( this.cameraGroup, this.latitude, this.longitude );
		const homePlanet = DecoratedPlanet.homePlanet;
		if ( homePlanet ) {

			this.cameraInnerGroup.position.set(
				0,
				Math.max( this.altitude * homePlanet.radius,
						  MIN_ALT * homePlanet.radiusAtLatLong( this.latitude, this.longitude ) ),
				0
			);
			this.camera.updateWorldMatrix( true );
			this.camera.getWorldPosition( cameraWPos );
			// If we do the following during setInitialHomePlanet, we
			// end up with 0 for elevation, rotation, and roll.
			//this.updatePositionAndView();

		}

	}

	setAltitude( altitude, fireListeners ) {

		this.altitude = altitude;
		// Catch render triggered by setting altitude.
		this.setDirectionTextVisible();
		ssettings.set( 'location', 'altitude', altitude, fireListeners );
		const homePlanet = DecoratedPlanet.homePlanet;
		if ( homePlanet ) {

			this.cameraInnerGroup.position.set(
				0,
				Math.max( altitude * homePlanet.radius,
						  MIN_ALT * homePlanet.radiusAtLatLong( this.latitude, this.longitude ) ),
				0
			);
			this.camera.updateWorldMatrix( true );
			this.camera.getWorldPosition( cameraWPos );
			this.computePlanetToCameraQuaternion();
			if ( fireListeners || fireListeners === undefined ) {

				this.updatePositionAndView();
				this.fireViewListeners();

			}

		}

	}

	timeUpdate() {

		if ( DecoratedPlanet.homePlanet ) {

			this.camera.getWorldPosition( cameraWPos );
			let oldRotation = this.homePlanetRotation;
			this.homePlanetRotation = DecoratedPlanet.homePlanet.getRotationDegrees();

			switch ( ssettings.get( 'location', 'floating' ) ) {

			case 'Floating': {

				let delta = this.homePlanetRotation - oldRotation;

				if ( delta !== 0 ) {

					this.longitude -= delta;
					if ( this.longitude > 180 ) this.longitude -= 360;
					else if ( this.longitude < - 180 ) this.longitude += 360;

					ssettings.set( 'location', 'longitude', this.longitude );
					//this.setCameraPosition();

				}

				break;

			}

			case 'Free': {

				// set long, lat, alt from camera world position
				this.setLatLongAltFromWorldPosition( cameraWPos );
				//this.camera.getWorldPosition( cameraWPos );
				//console.log( 'timeUpdate', cameraWPos );
				break;

			}

			}

			this.setCameraPosition();

		}

		this.camera.updateWorldMatrix( true );
		this.updatePositionAndView();

	}

	setLatLong( latitude, longitude, computeQ ) {

		this.latitude = modLat( latitude );
		this.longitude = longitude;

		ssettings.set( 'location', 'latitude', latitude, false );
		ssettings.set( 'location', 'longitude', longitude );
		this.setCameraPosition();
		this.camera.updateWorldMatrix( true );
		if ( computeQ !== false ) {

			// Need to do this to avoid jerk on next update,
			// but not when setting home planet.
			//this.computePlanetToCameraQuaternion();
			this.updatePositionAndView();

		}

		// causes view to move when changing planets.
		this.fireViewListeners();

	}

	setLatLongAltFromWorldPosition( wPos, homePlanet, fireCallbacks ) {

		homePlanet = homePlanet || DecoratedPlanet.homePlanet;
		homePlanet.getWorldPosition( localPos );
		let radius = wPos.distanceTo( localPos );
		this.setAltitude( radius / homePlanet.radius, false );
		localPos.copy( wPos );
		homePlanet.worldToLocal( localPos );
		localSpherical.setFromVector3( localPos );
		//this.setAltitude( localSpherical.radius, false );

		let lat = 90 - Utils.degrees( localSpherical.phi );
		let longt = Utils.degrees( localSpherical.theta ) - 90;
		if ( longt > 180 ) longt -= 360;
		else if ( longt < - 180 ) longt += 360;
		this.setLatLong( lat, longt, fireCallbacks );

	}

	rotate( elevation, rotation, roll ) {

		Utils.rotate( this.camera, elevation, rotation + Math.PI / 2, roll );
		this.camera.updateWorldMatrix( true );
		this.camera.getWorldQuaternion( this.cameraWorldQuaternion );
		//console.log( 'rotate - cameraWorldQ', this.cameraWorldQuaternion );
		this.computePlanetToCameraQuaternion();

		this.saveViewElements();

	}

	rotateDegrees( elevation, rotation, roll ) {

		this.rotate(
			Utils.radians( elevation ),
			Utils.radians( rotation ),
			Utils.radians( roll )
		);

	}

	updateProjectionMatrix() {

		this.camera.updateProjectionMatrix();

	}


	setDirectionTextVisible( visible ) {

		visible =
			visible === undefined ? ssettings.get( 'information', 'directions' ) : visible;
		this.cameraInnerGroup.visible = visible && this.altitude <= 1.01;
		ssettings.set( 'information', 'directions', visible );

	}

	onWindowResize( width, height ) {

		// In the mobile case, assume this is a change from portrait
		// to landscape or vice-versa.
		// Change fov to reflect the change in vertical dimension.
		const aspect = width / height;

		// XXX: camera.fov is read-only
		//this.camera.fov = fov;
		this.camera.aspect = aspect;
		this.camera.updateProjectionMatrix();

	}

	noRoll() {

		return ssettings.get( 'view', 'noroll' ) && this.altitude <= 1.05;

	}

}

Viewer.prototype.getLocalZenith = function () {

	const spherical = new Spherical();
	return function ( zenith ) {

		let lat = ssettings.get( 'location', 'latitude' );
		let longt = ssettings.get( 'location', 'longitude' );

		zenith.setFromSpherical(
			spherical.set(
				1,
				Math.PI / 2 - Utils.radians( lat ),
				Utils.radians( longt ) + Math.PI / 2
			)
		);

		return zenith;

	};

}();

Viewer.prototype.rotateEquatorial = function () {

	const eqQ = new Quaternion();

	return function ( ra, decl, bearing ) {

		ra += DecoratedPlanet.homePlanet.findLocalRAAN();
		eqQ.multiplyQuaternions(
			DecoratedPlanet.homePlanet.poleQ,
			this.cameraWorldQuaternion
		);

		wEuler.setFromQuaternion( eqQ, 'YXZ' );
		wEuler.x = Utils.radians( decl );
		wEuler.y = Utils.radians( ra - 90 );
		if ( bearing !== undefined ) {

			wEuler.z = Utils.radians( bearing );

		}

		this.cameraWorldQuaternion.setFromEuler( wEuler );
		this.cameraWorldQuaternion.premultiply(
			DecoratedPlanet.homePlanet.poleQ.conjugate()
		);
		DecoratedPlanet.homePlanet.poleQ.conjugate();

		this.setCameraRotationByWorldQuaternion( this.cameraWorldQuaternion );
		this.computePlanetToCameraQuaternion();
		this.saveViewElements();

	};

}();

Viewer.prototype.viewEquatorial = function () {

	const sphTmp = new Spherical();
	const wPosTmp = new Vector3();

	return function ( ra, decl, refPlanet ) {

		sphTmp.set(
			distance,
			Utils.radians( 90 - decl ),
			Utils.radians( ra + 90 )
		);
		wPosTmp.setFromSpherical( sphTmp );
		let pole = new Vector3().setFromSpherical( refPlanet.northPole );
		let q = new Quaternion().setFromUnitVectors( Utils.yaxis, pole );
		wPosTmp.applyQuaternion( q );
		// if ( refPlanet ) {

		// 	refPlanet.updateWorldMatrix( true );
		// 	refPlanet.posGroup.localToWorld( wPosTmp );

		// }

		this.viewWPos( wPosTmp, pole );

	};

}();

Viewer.prototype.viewWPos = function () {

	const wPosTmp = new Vector3();
	const qTmp = new Quaternion();
	return function ( wPos, upDir ) {

		// If we don't have a home planet yet, we can't find direction
		// to a planet in terms of elevation and rotation.
		if ( ! DecoratedPlanet.homePlanet ) return;

		if ( wPos instanceof Spherical )
			wPos = wPosTmp.setFromSpherical( wPos );

		this.getQuaternionToWorldPosition( this.camera, wPos, upDir, qTmp );
		this.setCameraRotationByWorldQuaternion( qTmp );
		this.camera.quaternion.normalize();

		this.saveViewElements();

	};

}();

/**
 *  Find a quaternion from the camera to a given world position
 *  so that <code>upDir</code> will point up on the screen.
 *
 *  <p>The direction <code>upDir</code> can be given as either
 *  Vector3 or Spherical.
 *
 *  <p>This computation is done in camera local coordinates.  I had a
 *  computation that used world coordinates, but didn't understand why
 *  it worked.  It also had a jump sometimes when tracking because a
 *  quaternion was being set from nearly parallel vectors.  (Planet up
 *  was nearly opposite of Y-axis.)  I don't think that can happen
 *  with this computation when tracking one planet from another,
 *  though it might when tracking a planet from over one of its poles.
 *
 *  <p>At the end, we translate the quaternion into world coordinates,
 *  because the rest of the code expects that.  Should we change the
 *  other code?
 */
Viewer.prototype.getQuaternionToWorldPosition = function () {

	const upTmp = new Vector3();
	const cameraDir = new Vector3();
	const posDir = new Vector3();
	const localQ = new Quaternion();
	const upQ = new Quaternion();

	return function ( obj, wPos, upDir, posQ ) {

		obj.updateWorldMatrix( true );

		Utils.getLocalDirectionToWPos( obj, wPos, posDir );

		// In local coordinates, camera looks toward the negative z-axis.
		cameraDir.copy( Utils.zaxis ).multiplyScalar( - 1 );

		// Rotation to make camera point in posDir.
		posQ.setFromUnitVectors( cameraDir, posDir );

		if ( upDir ) {

			// Now rotate so home planet's north pole points "up" on the screen.
			if ( upDir instanceof Spherical ) {

				upTmp.setFromSpherical( upDir );

			} else {

				upTmp.copy( upDir );

			}

			Utils.worldDirectionToLocal( obj.parent, upTmp );
			localQ.copy( obj.quaternion );
			upTmp.applyQuaternion( localQ.conjugate() );
			upTmp.applyQuaternion( posQ.conjugate() );
			posQ.conjugate();

			upTmp.projectOnPlane( Utils.zaxis );
			upTmp.normalize();

			upQ.setFromUnitVectors( Utils.yaxis, upTmp );

			posQ.multiply( upQ );

		}

		localQ.copy( posQ );
		Utils.localQuaternionToWorld( obj, localQ, posQ );

		return posQ;

	};

}();

Viewer.prototype.getQuaternionToPlanet = function () {

	const wPosTmp = new Vector3();
	return function ( planet, planetWQ ) {

		planet.updateWorldMatrix( true );
		planet.getWorldPosition( wPosTmp );
		return this.getQuaternionToWorldPosition(
			this.camera, wPosTmp, planet.northPole, planetWQ
		);

	};

}();

// The arguments are a hack so that when elevation is +- 90d and
// roll and rotation are the same, changes to roll on the control
// panel end up changing the roll and not the rotation.
// But updates are still changing it.
Viewer.prototype.saveViewElements = function () {

	const euler = new Euler( 0, 0, 0, 'YXZ' );
	const eqQ = new Quaternion();

	return function ( elevationR, rotationR, rollR ) {

		if ( elevationR !== undefined ) {

			euler.x = elevationR;
			euler.y = rotationR;
			euler.z = rollR;

		} else {

			euler.setFromQuaternion( this.camera.quaternion, 'YXZ' );

		}

		let elevation = Utils.degrees( euler.x );
		let rotation = Utils.degrees( euler.y ) - 90;
		let roll = this.noRoll() ? 0 : Utils.degrees( euler.z );

		if ( elevation > 90 ) elevation -= 180;
		else if ( elevation < - 90 ) elevation += 180;
		if ( rotation > 180 ) rotation -= 360;
		else if ( rotation < - 180 ) rotation += 360;

		if ( Math.abs( elevation ) > 89.8 && roll === 0 ) {

			// A hack to prevent roll from getting lumped into
			// rotation in gimbal lock situation.
			// A better solution would be to make set from quaternion
			// give the closest solution to the old rotation.
			let oldRotation = ssettings.get( 'view', 'rotation' );
			roll = rotation - oldRotation;
			rotation = oldRotation;

		}

		ssettings.set( 'view', 'elevation', elevation, false );
		ssettings.set( 'view', 'rotation', rotation, false );
		ssettings.set( 'view', 'roll', roll, false );

		this.camera.updateWorldMatrix( true );
		this.camera.getWorldQuaternion( this.cameraWorldQuaternion );
		eqQ.multiplyQuaternions(
			DecoratedPlanet.homePlanet.poleQ,
			this.cameraWorldQuaternion
		);

		wEuler.setFromQuaternion( eqQ, 'YXZ' );
		let ra = Utils.degrees( Math.PI / 2 + wEuler.y );
		ra -= DecoratedPlanet.homePlanet.findLocalRAAN();
		if ( ra < 0 ) ra += 360;
		if ( ra > 360 ) ra -= 360;
		let decl = Utils.degrees( wEuler.x );
		if ( decl < - 90 ) decl += 180;
		if ( decl > 90 ) decl -= 180;
		let bearing = Utils.degrees( wEuler.z );
		if ( bearing < - 180 ) bearing += 360;
		if ( bearing > 180 ) bearing -= 360;

		ssettings.set( 'view', 'declination', decl, false );
		ssettings.set( 'view', 'rt_ascension', ra, false );
		ssettings.set( 'view', 'bearing', bearing, true );

		ssettings.set(
			'view', 'cwq',
			Utils.quaternionToObject( this.cameraWorldQuaternion )
		);

		if ( this.trackedPlanet ) this.savePlanetCameraQuaternion();

		this.fireViewListeners();

	};

}();


Viewer.prototype.computePlanetToCameraQuaternion = function () {

	const wPosTmp = new Vector3();
	return function ( planet, quaternion ) {

		planet = planet || this.trackedPlanet;
		if ( ! planet ) return undefined;

		if ( this.planetCameraQuaternion === undefined ) {

			this.planetCameraQuaternion = new Quaternion();

		}

		quaternion = quaternion || this.planetCameraQuaternion;

		planet.updateWorldMatrix( true );
		planet.getWorldPosition( wPosTmp );

		//console.log( 'computePlanetToCameraQ wPosTmp', wPosTmp );

		this.computeWPosToCameraQuaternion(
			wPosTmp, planet.northPole,
			quaternion );

		console.log( 'computePlanetToCameraQ', this.planetCameraQuaternion );
		return quaternion; //this.planetCameraQuaternion;

	};

}();

Viewer.prototype.getLatLongFromLocalZenith = function () {

	const spherical = new Spherical();
	return function ( up, latLong ) {

		spherical.setFromVector3( up );
		let lat = 90 - Utils.degrees( spherical.phi );
		// I don't understand why rotation isn't in planet group.
		let longt = Utils.degrees( spherical.theta ) - 90 -
			DecoratedPlanet.homePlanet.getRotationDegrees();

		if ( longt > 180 ) longt -= 360;
		if ( longt < - 180 ) longt += 360;

		latLong.lat = lat;
		latLong.longt = longt;

		return latLong;

	};

}();


Viewer.prototype.setCameraRotationByWorldQuaternion = function () {

	const localQ = new Quaternion();
	return function ( worldQ, extraLocalQ ) {

		// Takes out this.camera.quaternion
		Utils.worldQuaternionToLocal( this.camera, worldQ, localQ );
		if ( extraLocalQ ) localQ.multiply( extraLocalQ );
		this.rotateCameraByQuaternion( localQ );

	};

}();

Viewer.prototype.rotateCameraByWorldQuaternion = function () {

	const localQ = new Quaternion();
	return function ( worldQ ) {

		// Don't take out this.camera.quaternion.
		Utils.worldQuaternionToLocal( this.camera, worldQ, localQ );
		localQ.premultiply( this.camera.quaternion ); // start from current rotation
		this.rotateCameraByQuaternion( localQ );

	};

}();

Viewer.prototype.rotateCameraByPlanetQuaternion = function () {

	const planetWQ = new Quaternion();
	return function ( planet, postQ ) {

		planet = planet || this.trackedPlanet;
		this.getQuaternionToPlanet( planet, planetWQ );
		console.log( 'rotateCameraByPlanet ..., q to planet pre ', planetWQ );

		if ( postQ ) {

			planetWQ.multiply( postQ );

		}

		console.log( 'rotateCameraByPlanet ..., q to planet post ', planetWQ );
		this.setCameraRotationByWorldQuaternion( planetWQ );
		this.camera.quaternion.normalize();

	};

}();

Viewer.prototype.getViewEquatorial = function () {

	const pole = new Vector3();
	const q = new Quaternion();
	const euler = new Euler();
	return function ( refPlanet, equ ) {

		equ = equ || {};

		pole.setFromSpherical( refPlanet.northPole );
		q.setFromUnitVectors( pole, Utils.yaxis );
		q.multiply( this.cameraWorldQuaternion );
		euler.setFromQuaternion( q, 'YXZ' );
		let ra = Utils.degrees( Math.PI / 2 + euler.y );
		if ( ra < 0 ) ra += 360;
		if ( ra > 360 ) ra -= 360;
		let decl = Utils.degrees( euler.x );
		if ( decl < - 90 ) decl += 180;
		if ( decl > 90 ) decl -= 180;

		equ.ra = ra;
		equ.decl = decl;

		return equ;

	};

}();

Viewer.prototype.displayDirectionText = function () {

	const material = new MeshBasicMaterial( {
		color: 0x444444,
		transparent: true,
		opacity: 0.5,
	} );

	return function ( font ) {

		let sqrt2 = Math.sqrt( 2 );

		var tgE = new TextGeometry( 'E', {
			font: font,
			size: 0.001,
			height: 0.001,
		} );
		var tmE = new Mesh( tgE, material );
		tmE.position.x = - 0.00035;
		tmE.position.y = 0.001;
		tmE.position.z = - 0.05;
		tmE.lookAt( Utils.origin ); //this.camera.position );
		this.cameraInnerGroup.add( tmE );

		var tgNE = new TextGeometry( 'NE', {
			font: font,
			size: 0.001,
			height: 0.001,
		} );
		var tmNE = new Mesh( tgNE, material );
		// for tmNE, tmNW, tmSE, tmSW, we should probably adjust x and
		// z together
		tmNE.position.x = - 0.0515 / sqrt2;
		tmNE.position.y = - 0.00;
		tmNE.position.z = - 0.05 / sqrt2;
		tmNE.lookAt( Utils.origin );
		this.cameraInnerGroup.add( tmNE );

		var tgN = new TextGeometry( 'N', {
			font: font,
			size: 0.001,
			height: 0.001,
		} );
		var tmN = new Mesh( tgN, material );
		tmN.position.x = - 0.05;
		tmN.position.y = - 0.00;
		tmN.position.z = 0.0004;
		tmN.lookAt( Utils.origin );
		this.cameraInnerGroup.add( tmN );

		var tgNW = new TextGeometry( 'NW', {
			font: font,
			size: 0.001,
			height: 0.001,
		} );
		var tmNW = new Mesh( tgNW, material );
		tmNW.position.x = - 0.0477 / sqrt2;
		tmNW.position.y = - 0.00;
		tmNW.position.z = 0.05 / sqrt2;
		tmNW.lookAt( Utils.origin );
		this.cameraInnerGroup.add( tmNW );

		var tgW = new TextGeometry( 'W', {
			font: font,
			size: 0.001,
			height: 0.001,
		} );
		var tmW = new Mesh( tgW, material );
		tmW.position.x = 0.0007;
		tmW.position.y = - 0.00;
		tmW.position.z = 0.05;
		tmW.lookAt( Utils.origin );
		this.cameraInnerGroup.add( tmW );

		var tgSW = new TextGeometry( 'SW', {
			font: font,
			size: 0.001,
			height: 0.001,
		} );
		var tmSW = new Mesh( tgSW, material );
		tmSW.position.x = 0.05215 / sqrt2;
		tmSW.position.y = - 0.00;
		tmSW.position.z = 0.05 / sqrt2;
		tmSW.lookAt( Utils.origin );
		this.cameraInnerGroup.add( tmSW );

		var tgS = new TextGeometry( 'S', {
			font: font,
			size: 0.001,
			height: 0.001,
		} );
		var tmS = new Mesh( tgS, material );
		tmS.position.x = 0.05;
		tmS.position.y = - 0.00;
		tmS.position.z = - 0.0003;
		tmS.lookAt( Utils.origin );
		this.cameraInnerGroup.add( tmS );

		var tgSE = new TextGeometry( 'SE', {
			font: font,
			size: 0.001,
			height: 0.001,
		} );
		var tmSE = new Mesh( tgSE, material );
		tmSE.position.x = 0.0479 / sqrt2;
		tmSE.position.y = - 0.00;
		tmSE.position.z = - 0.05 / sqrt2;
		tmSE.lookAt( Utils.origin );
		this.cameraInnerGroup.add( tmSE );

		var nameGeom = new TextGeometry(
			'\u0394\u039F\u0393\u039F\u03A5\u039B\u0397\u03A3', {
				font: font,
				size: 0.00065,
				height: 0.0003,
			} );
		var nameMesh = new Mesh( nameGeom, material );
		nameMesh.position.x = - 0.0024;
		nameMesh.position.y = - 0.0002;
		nameMesh.position.z = - 0.05;
		nameMesh.lookAt( Utils.origin );
		this.cameraInnerGroup.add( nameMesh );

	};

}();

Viewer.prototype.getLatLongFromWorldZenith = function () {

	const up = new Vector3();

	return function ( zenith, latLong ) {

		up.copy( zenith );
		Utils.worldDirectionToLocal( DecoratedPlanet.homePlanet.group, up );

		return this.getLatLongFromLocalZenith( up, latLong );

	};

}();

Viewer.prototype.setLatLongFromLocalZenith = function () {

	const spherical = new Spherical();
	return function ( up ) {

		spherical.setFromVector3( up );
		let lat = 90 - Utils.degrees( spherical.phi );
		let longt = Utils.degrees( spherical.theta ) - 90;

		if ( longt > 180 ) longt -= 360;
		if ( longt < - 180 ) longt += 360;

		this.setLatLong( lat, longt, false );

	};

}();

Viewer.prototype.setLatLongFromWorldZenith = function () {

	const up = new Vector3();

	return function () {

		up.copy( this.worldZenith );
		Utils.worldDirectionToLocal( this.cameraGroup, up );
		this.setLatLongFromLocalZenith( up );

	};

}();

Viewer.prototype.isPlanetVisible = function () {

	const planetWPos = new Vector3();
	const parentWPos = new Vector3();
	const cameraWPos = new Vector3();
	const diff = new Vector3();

	return function ( planet, zoom ) {

		// Sometimes this.camera.zoom doesn't get updated till after this call.
		if ( zoom === undefined ) {

			zoom = this.camera.zoom;

		}

		planet.getWorldPosition( planetWPos );
		this.camera.getWorldPosition( cameraWPos );
		diff.subVectors( planetWPos, cameraWPos );
		let tooSmall = ( planet.radius * zoom / diff.length() < 0.00075 );
		let tooClose = false;
		const parentPlanet = planet.parentPlanet ||
			  ( planet.name === 'Moon' || planet.name === 'Earth-Moon' ? planets.earth : undefined );
		if ( parentPlanet ) {

			parentPlanet.getWorldPosition( parentWPos );
			tooClose = planetWPos.distanceTo( parentWPos ) < parentPlanet.radius;

		}

		return ! ( tooSmall || tooClose );

	};

}();

export default Viewer;
export { viewer };
