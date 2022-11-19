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
	PerspectiveCamera,
	Object3D,
	Quaternion,
	Spherical,
	Vector3,
} from '../../js/three.js/three.module.js';

import CameraWrapper from './CameraWrapper.js';
import { unit, distance } from './StarBase.js';
import { ssettings } from './SSettings.js';
import DecoratedPlanet, { planets, moons } from './DecoratedPlanet.js';
import LabelManager from './LabelManager.js';
import Bands from './Bands.js';
import Utils from './Utils.js';
import Annotation from './Annotation.js';

let viewer;

const MIN_ALT = 1.001;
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
const curCameraWPos = new Vector3();
const localPos = new Vector3();
const localSpherical = new Spherical();

const wEuler = new Euler( 0, 0, 0, 'YXZ' );

const floatingMode = Utils.floatingMode;
const freeMode = Utils.freeMode;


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
		let realCamera = new PerspectiveCamera( fov, aspect, near, far );
		this.camera = new CameraWrapper( realCamera );

		// CameraControl uses this helper to determine the screen
		// coordinates of the zenith with noRoll.
		var cameraHelper = new Object3D();
		cameraHelper.visible = false;
		this.camera.helper = cameraHelper;
		cameraHelper.position.set( 0, 10000, 0 ); // high above the camera

		// We get snapback problems dragging the view if we don't put the
		// camera up a bit (!?)
		this.camera.position.set( 0, this.camera.camera.near, 0 );

		this.cameraGroup = new Group();
		this.cameraGroup.name = 'cameraGroup';
		this.cameraInnerGroup = new Group();
		this.cameraInnerGroup.name = 'cameraInnerGroup';
		this.cameraGroup.add( this.cameraInnerGroup );
		this.cameraInnerGroup.add( this.camera );
		this.cameraInnerGroup.add( this.camera.helper );

		this.setDirectionTextVisible();

		this.isMobile = isMobile;

		let qObj = ssettings.get( 'view', 'cwq' );
		this.cameraWorldQuaternion = new Quaternion();
		if ( typeof qObj === 'object' ) {

			this.cameraWorldQuaternion.set( qObj.x, qObj.y, qObj.z, qObj.w );

		}

		qObj = ssettings.get( 'view', 'pcq' );
		this.planetCameraQuaternion = new Quaternion();
		if ( typeof qObj === 'object' ) {

			this.planetCameraQuaternion.set( qObj.x, qObj.y, qObj.z, qObj.w );

		}

		let pObj = ssettings.get( 'location', 'cwp' );
		this.cameraWorldPosition = new Vector3();
		if ( typeof pObj === 'object' ) {

			this.cameraWorldPosition.set( pObj.x, pObj.y, pObj.z );

		} else {

			this.camera.getWorldPosition( this.cameraWorldPosition );

		}

		this.latitude = modLat( ssettings.get( 'location', 'latitude' ) );
		this.longitude = ssettings.get( 'location', 'longitude' );
		this.altitude = ssettings.get( 'location', 'altitude' );
		this.worldZenith = new Vector3();
		this.slowJauntIntervalId = undefined;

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

	get zoom() {

		return this.camera.zoom;

	}

	set zoom( zoom ) {

		this.setZoom( zoom );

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
		// not sure why this is needed here, but viewPlanet and tracking need it.
		this.camera.getWorldQuaternion( this.cameraWorldQuaternion );

		this.getQuaternionToWorldPosition( this.camera, wPos, upDir, posWQ );

		posWQ.conjugate().multiply( this.cameraWorldQuaternion );

		return posWQ.normalize();

	}

	savePlanetCameraQuaternion() {

		const q = this.planetCameraQuaternion;
		ssettings.set( 'view', 'pcq', Utils.quaternionToObject( q ) );

	}

	/**
	 *  Set home planet at start.  Current
	 *  <code>DecoratedPlanet.homePlanet</code> must be undefined.
	 */
	setInitialHomePlanet( planetName ) {

		DecoratedPlanet.homePlanet =
			planets[ planetName ] || moons[ planetName ] || planets.earth;
		DecoratedPlanet.homePlanet.group.add( this.cameraGroup );

		// set lat long

		// Needed for synchronous moons.
		DecoratedPlanet.homePlanet.updatePositionAndRotation();

		this.homePlanetRotation = DecoratedPlanet.homePlanet.getRotationDegrees();

		const floating = ssettings.get( 'location', 'floating' );

		if ( floating === freeMode )
			this.setLatLongAltFromWorldPosition( this.cameraWorldPosition );

		this.setCameraPosition();
		DecoratedPlanet.homePlanet.updatePositionAndRotation();

		// set elev and rotation
		const tracking = ssettings.get( 'view', 'tracking' );
		this.trackedPlanet = undefined;

		switch ( tracking ) {

		case '':
		case 'none':
			if ( floating === freeMode ) {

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

	}

	get slowJauntInProgress() {

		return this.slowJauntIntervalId !== undefined;

	}

	resolveJauntSpeed( oldHomePlanet, destPlanet ) {

		let jauntSpeed = ssettings.get( 'location', 'jauntSpeed' );

		if ( jauntSpeed == 0 ) return 100000;

		let resolved;

		if ( destPlanet.parentPlanet === oldHomePlanet ||
			 oldHomePlanet.parentPlanet === destPlanet ||
			 ( oldHomePlanet.parentPlanet &&
			   ( oldHomePlanet.parentPlanet === destPlanet.parentPlanet ) ) ) {

			if ( destPlanet === moons.callisto || oldHomePlanet === moons.callisto )
				resolved = 0.2;
			else if ( destPlanet === moons.iapetus || oldHomePlanet === moons.iapetus )
				resolved = 0.5;
			else if ( destPlanet === moons.margaret || oldHomePlanet === moons.margaret )
				resolved = 1.0;
			else
				resolved = 0.1;

		} else {

			const destIsInner = destPlanet === planets.sun || destPlanet.isInnerPlanet();
			const homeIsInner = oldHomePlanet === planets.sun || oldHomePlanet.isInnerPlanet();

			if ( destIsInner && homeIsInner )
				resolved = 100;

			else if ( destPlanet === planets.uranus ||
				 destPlanet === planets.neptune ||
				 oldHomePlanet === planets.uranus ||
				 oldHomePlanet === planets.neptune ||
				 destPlanet.parentPlanet === planets.uranus ||
				 destPlanet.parentPlanet === planets.neptune ||
				 oldHomePlanet.parentPlanet === planets.uranus ||
				 oldHomePlanet.parentPlanet === planets.neptune )
				resolved = 1000;

			else if ( destPlanet === planets.jupiter ||
					  destPlanet === planets.saturn ||
					  oldHomePlanet === planets.jupiter ||
					  oldHomePlanet === planets.saturn ||
					  destPlanet.parentPlanet === planets.jupiter ||
					  destPlanet.parentPlanet === planets.saturn ||
					  oldHomePlanet.parentPlanet === planets.jupiter ||
					  oldHomePlanet.parentPlanet === planets.saturn )
				resolved = 500;

		}

		return Math.round( 100 * resolved * jauntSpeed ) / 100;

	}

	resolveSmootherParam( jauntSpeed ) {

		if ( jauntSpeed <= 1 )
			return 6;

		if ( jauntSpeed <= 10 )
			return 7;

		if ( jauntSpeed <= 200 )
			return 8;

		if ( jauntSpeed <= 500 )
			return 10;

		return 12;

	}

	setHomePlanetFree( oldHomePlanet, newHomePlanet ) {

		// We stay in the same place, looking at the same spot.
		this.camera.getWorldPosition( oldCameraWPos );

		DecoratedPlanet.homePlanet = newHomePlanet;

		newHomePlanet.group.add( this.cameraGroup );
		Bands.bands.setPlanet( newHomePlanet );
		newHomePlanet.updatePositionAndRotation();

		this.camera.updateWorldMatrix( true );
		this.setLatLongAltFromWorldPosition( oldCameraWPos );

		return true;

	}

	// Plain planet change, not free, not jaunt
	setHomePlanetPlain( newHomePlanet ) {

		this.camera.updateWorldMatrix( true );

		const tracking = ssettings.get( 'view', 'tracking' );

		if ( tracking === 'none' ) {

			this.setTracking( 'sun' );

		}

		// should be unnecessary - cameraWQ should always be up-to-date
		//this.camera.getWorldQuaternion( this.cameraWorldQuaternion );

		this.getWorldZenith();

		if ( this.trackedPlanet ) {

			this.trackedPlanet.getWorldPosition( wPosTracked );
			if ( this.trackedPlanet !== DecoratedPlanet.homePlanet ) {

				this.getQuaternionToWorldPosition( this.camera, wPosTracked,
												   this.trackedPlanet.northPole, qToTracked1 );
				this.getQuaternionToWorldPosition( newHomePlanet.mesh, wPosTracked,
												   this.trackedPlanet.northPole, qToTracked2 );
				qDirChange.multiplyQuaternions( qToTracked2, qToTracked1.conjugate() );

			}

		}

		DecoratedPlanet.homePlanet = newHomePlanet;

		newHomePlanet.group.add( this.cameraGroup );
		newHomePlanet.updatePositionAndRotation();
		this.camera.updateWorldMatrix( true );
		LabelManager.getLabelManager().updateDisplay( false, true );
		Bands.bands.setPlanet( newHomePlanet );

		switch ( tracking ) {

		case 'point':
			this.setLatLongFromWorldZenith();
			this.setCameraPosition();
			this.setCameraRotationByWorldQuaternion( this.cameraWorldQuaternion );
			break;

		case 'none':
		default:

			if ( this.trackedPlanet !== DecoratedPlanet.homePlanet ) {

				this.worldZenith.applyQuaternion( qDirChange );
				this.setLatLongFromWorldZenith();
				this.setCameraPosition();

				this.getQuaternionToWorldPosition( this.camera, wPosTracked,
												   this.trackedPlanet.northPole, qToTracked1 );
				qDirChange.multiplyQuaternions( qToTracked1, qToTracked2.conjugate() );

				this.worldZenith.applyQuaternion( qDirChange );
				this.setLatLongFromWorldZenith();
				this.setCameraPosition();

			}

			this.rotateCameraByPlanetQuaternion(
				this.trackedPlanet,
				this.planetCameraQuaternion
			);

			this.computePlanetToCameraQuaternion();

		}

		this.homePlanetRotation = DecoratedPlanet.homePlanet.getRotationDegrees();

		//DecoratedPlanet.homePlanet.updatePositionAndRotation();

		if ( tracking === 'none' ) this.setTracking( 'none' );

		// The following is a HACK to get around non-appearance of Sun
		// after non-tracked change planet to Sun.
		if ( newHomePlanet.name === 'Sun' )
			this.setAltitude( this.altitude - 0.000001 );

		return true;

	}


	setHomePlanetFastJaunt( oldHomePlanet, newHomePlanet, touch ) {

		this.camera.updateWorldMatrix( true );

		const oldRadius = oldHomePlanet.radius;
		let newRadius = newHomePlanet.radius;
		const distanceFromPlanet = oldRadius * ( this.altitude - 1.0 );

		oldHomePlanet.getWorldPosition( wPosOld );

		oldCameraWPos.copy( this.cameraWorldPosition );

		const altFactor = ssettings.get( 'location', 'jauntAltFactor' );

		let newAltitude = distanceFromPlanet / newRadius;
		newAltitude = Utils.clamp(
			newAltitude,
			( this.altitude - 1 ) / altFactor,
			( this.altitude - 1 ) * altFactor ) + 1;
		newHomePlanet.getWorldPosition( wPosNew );

		const distanceToNewPlanet = oldCameraWPos.distanceTo( wPosNew ) - newRadius;
		newAltitude = Math.min( newAltitude, 0.95 * distanceToNewPlanet / newRadius + 1.0 );

		newHomePlanet.updatePositionAndRotation( undefined, newRadius * newAltitude );
		newHomePlanet.getWorldPosition( wPosNew );

		newCameraWPos.subVectors( oldCameraWPos, wPosNew ).normalize()
			.multiplyScalar( newAltitude * newRadius )
			.add( wPosNew );

		DecoratedPlanet.homePlanet = newHomePlanet;
		newHomePlanet.group.add( this.cameraGroup );

		LabelManager.getLabelManager().updateDisplay( false, true );
		Bands.bands.setPlanet( newHomePlanet );

		this.setLatLongAltFromWorldPosition( newCameraWPos );
		this.setCameraPosition();
		this.camera.updateWorldMatrix( true );

		if ( this.trackedPlanet ) {

			this.rotateCameraByPlanetQuaternion(
				this.trackedPlanet,
				this.planetCameraQuaternion
			);

		} else {

			// tracking point or nothing
			this.setCameraRotationByWorldQuaternion( this.cameraWorldQuaternion );

		}

		let fromName = oldHomePlanet.name;
		let toName = newHomePlanet.name;

		if ( touch ) {

			Annotation.annotate(
				`Long touch &ndash; jaunt from ${fromName} to ${toName}.`
			);

		} else {

			Annotation.annotate(
				`Left-click &ndash; jaunt from ${fromName} to ${toName}.`
			);

		}

		this.homePlanetRotation = DecoratedPlanet.homePlanet.getRotationDegrees();

		return true;

	}


	setHomePlanetSlowJaunt( oldHomePlanet, newHomePlanet, touch ) {

		let oldJauntSpeed =
			this.resolveJauntSpeed( oldHomePlanet, newHomePlanet );

		let fromName = oldHomePlanet.name;
		let toName = newHomePlanet.name;

		if ( touch ) {

			Annotation.error(
				`Long touch &ndash; jaunting from ${fromName} to ${toName} at ${oldJauntSpeed} times speed of light.`,
				'nofade',
			);

		} else {

			Annotation.error(
				`Left-click &ndash; jaunting from ${fromName} to ${toName} at ${oldJauntSpeed} times speed of light.`,
				'nofade',
			);

		}

		this.camera.updateWorldMatrix( true );

		const tracking = ssettings.get( 'view', 'tracking' );

		const oldRadius = oldHomePlanet.radius;
		let newRadius = newHomePlanet.radius;
		const distanceFromPlanet = oldRadius * ( this.altitude - 1.0 );

		if ( oldHomePlanet.parentPlanet )
			oldHomePlanet.parentPlanet.updatePositionAndRotation();
		oldHomePlanet.updatePositionAndRotation();
		oldHomePlanet.getWorldPosition( wPosOld );

		oldCameraWPos.copy( this.cameraWorldPosition );

		const altFactor = ssettings.get( 'location', 'jauntAltFactor' );

		let newAltitude = distanceFromPlanet / newRadius;
		newAltitude = Utils.clamp(
			newAltitude,
			( this.altitude - 1 ) / altFactor,
			( this.altitude - 1 ) * altFactor ) + 1;

		newHomePlanet.getWorldPosition( wPosNew );

		const distanceToNewPlanet = oldCameraWPos.distanceTo( wPosNew ) - newRadius;
		newAltitude = Math.min( newAltitude, 0.95 * distanceToNewPlanet / newRadius + 1.0 );

		if ( newHomePlanet.parentPlanet )
			newHomePlanet.parentPlanet.updatePositionAndRotation( undefined, newRadius * newAltitude );
		newHomePlanet.updatePositionAndRotation( undefined, newRadius * newAltitude );
		newHomePlanet.getWorldPosition( wPosNew );

		newCameraWPos.subVectors( oldCameraWPos, wPosNew ).normalize()
			.multiplyScalar( newAltitude * newRadius )
			.add( wPosNew );

		DecoratedPlanet.homePlanet = newHomePlanet;
		newHomePlanet.group.add( this.cameraGroup );

		LabelManager.getLabelManager().updateDisplay( false, true );
		Bands.bands.setPlanet( newHomePlanet );

		newHomePlanet.updatePositionAndRotation( undefined, newRadius * newAltitude );

		const standardMillis = 500000 * newCameraWPos.distanceTo( oldCameraWPos ) / unit;
		let elapsed = 0;

		curCameraWPos.copy( oldCameraWPos );

		if ( newHomePlanet.parentPlanet )
			newHomePlanet.parentPlanet.updatePositionAndRotation();
		newHomePlanet.updatePositionAndRotation();

		this.setLatLongAltFromWorldPosition( curCameraWPos );
		this.setCameraPosition();
		this.camera.updateWorldMatrix( true );

		if ( this.trackedPlanet ) {

			this.rotateCameraByPlanetQuaternion(
				this.trackedPlanet,
				this.planetCameraQuaternion
			);

		} else {

			// point or nothing tracked
			this.setCameraRotationByWorldQuaternion( this.cameraWorldQuaternion );

		}

		// This is necessary, not sure why.
		this.homePlanetRotation = DecoratedPlanet.homePlanet.getRotationDegrees();

		let smootherParam = 0;
		let smoother = null;
		let lastMillis = Date.now();

		this.setLatLongAltFromWorldPosition( curCameraWPos );
		this.setCameraPosition();

		this.slowJauntIntervalId = setInterval( () => {

			let jauntSpeed =
				this.resolveJauntSpeed( oldHomePlanet, newHomePlanet );
			if ( jauntSpeed !== oldJauntSpeed && jauntSpeed < 100000 ) {

				console.log( 'jauntSpeed', jauntSpeed );
				// changed, not instant
				oldJauntSpeed = jauntSpeed;
				Annotation.error(
					`Left-click &ndash; jaunting from ${fromName} to ${toName} at ${oldJauntSpeed} times speed of light.`,
					'nofade',
				);

			}

			let newSmootherParam = this.resolveSmootherParam( jauntSpeed );
			if ( newSmootherParam !== smootherParam ) {

				smootherParam = newSmootherParam;
				smoother = Utils.smoother( - smootherParam, smootherParam );

			}

			let now = Date.now();
			elapsed += Math.round( now - lastMillis ) * jauntSpeed;
			if ( jauntSpeed > 10000 ) console.log( 'elapsed', elapsed );
			lastMillis = now;

			if ( newHomePlanet.parentPlanet )
				newHomePlanet.parentPlanet.updatePositionAndRotation();
			newHomePlanet.updatePositionAndRotation();

			newHomePlanet.getWorldPosition( wPosNew );

			newCameraWPos.subVectors( oldCameraWPos, wPosNew ).normalize()
				.multiplyScalar( newAltitude * newRadius )
				.add( wPosNew );

			if ( elapsed < standardMillis && this.altitude >= 1.0001 ) {

				curCameraWPos.lerpVectors(
					oldCameraWPos, newCameraWPos, smoother( elapsed / standardMillis ) );

			} else {

				curCameraWPos.copy( newCameraWPos );
				clearInterval( this.slowJauntIntervalId );
				this.slowJauntIntervalId = undefined;

				this.setTracking( tracking );

				// Force another planet update callback to get
				// right moons in CP drop menus.
				ssettings.scheduleUpdate( 'location', 'planet', true );
				Annotation.error(
					`Jaunt from ${fromName} to ${toName} completed.`
				);

			}

			// Stops jumps of things near start planet, if jaunt is far.
			this.homePlanetRotation = DecoratedPlanet.homePlanet.getRotationDegrees();

			this.setLatLongAltFromWorldPosition( curCameraWPos );
			this.setCameraPosition();
			this.camera.updateWorldMatrix( true );

			this.setLatLongAltFromWorldPosition( curCameraWPos );
			this.setCameraPosition();
			this.camera.updateWorldMatrix( true );

			// Recompute newCameraWPos because home planet will
			// have moved during jaunt.

		}, 1 );

		return true;

	}


	setHomePlanet( planetName, jaunt, touch ) {

		// If slow jaunt is in progress, cancel it.
		if ( this.slowJauntIntervalId !== undefined ) {

			clearInterval( this.slowJauntIntervalId );
			this.slowJauntIntervalId = undefined;
			Annotation.error( 'Jaunt canceled' );

		}

		if ( DecoratedPlanet.homePlanet === undefined ) {

			this.setInitialHomePlanet( planetName );
			return true;

		}

		if ( DecoratedPlanet.homePlanet.name.toLowerCase() === planetName ) {

			if ( jaunt )
				Annotation.error( 'Cannot jaunt to current Home Planet' );

			return false;

		}

		let newHomePlanet = planets[ planetName ] || moons[ planetName ];
		newHomePlanet = newHomePlanet || planets.earth;
		let oldHomePlanet = DecoratedPlanet.homePlanet;

		if ( ssettings.get( 'location', 'floating' ) === freeMode )
			return this.setHomePlanetFree( oldHomePlanet, newHomePlanet );


		if ( ! jaunt )
			return this.setHomePlanetPlain( newHomePlanet );


		let jauntSpeed = ssettings.get( 'location', 'jauntSpeed' );

		if ( jauntSpeed == 0 )
			return this.setHomePlanetFastJaunt( oldHomePlanet, newHomePlanet );
		else
			return this.setHomePlanetSlowJaunt( oldHomePlanet, newHomePlanet, touch );

		return false;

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
		this.camera.quaternion.normalize();

		if ( this.noRoll() ) {

			this.camera.rotation.reorder( 'YXZ' );
			this.camera.rotation.z = 0;

		}

		if ( this.tracking === 'point' ) {

			this.camera.getWorldQuaternion( viewer.cameraWorldQuaternion );

		} else if ( this.tracking !== 'none' ) {

			this.computePlanetToCameraQuaternion();

		}

		viewer.fireViewListeners();

	}

	corotateCameraByQuaternion( localQ ) {

		this.camera.quaternion.premultiply( localQ );
		this.camera.quaternion.normalize();

		if ( this.noRoll() ) {

			this.camera.rotation.reorder( 'YXZ' );
			this.camera.rotation.z = 0;

		}

		if ( this.tracking === 'point' ||
			 ( this.tracking === 'none' && ssettings.get( 'location', 'floating' ) === freeMode ) ) {

			this.camera.getWorldQuaternion( viewer.cameraWorldQuaternion );

		} else if ( this.tracking !== 'none' &&
					this.trackedPlanet !== DecoratedPlanet.homePlane ) {

			this.computePlanetToCameraQuaternion();

		}

		this.camera.getWorldQuaternion( this.cameraWorldQuaternion );

		viewer.fireViewListeners();

	}

	setCameraQuaternion( localQ ) {

		this.camera.quaternion.copy( localQ );

		if ( this.noRoll() ) {

			this.camera.rotation.reorder( 'YXZ' );
			this.camera.rotation.z = 0;

		}

	}

	setTracking( tracking ) {

		this.tracking = tracking;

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

	}

	updateCameraPosition() {

		if ( ! DecoratedPlanet.homePlanet ) return;

		let oldRotation = this.homePlanetRotation;
		this.homePlanetRotation = DecoratedPlanet.homePlanet.getRotationDegrees();

		// Can't treat camera mode as *fixed* during slow jaunt.
		// Free seems to work well.
		const floating = ssettings.get( 'location', 'floating' );
		if ( floating === freeMode || this.slowJauntIntervalId !== undefined ) {

			this.setLatLongAltFromWorldPosition( this.cameraWorldPosition );
			this.setCameraPosition();

		} else if ( floating === floatingMode ) {

			// Adjust longitude for rotation.
			let delta = this.homePlanetRotation - oldRotation;

			if ( delta !== 0 ) {

				// A substitute for subtracting delta from longitude, but
				// so far it doesn't work properly.
				// this.cameraGroup.rotateOnAxis( Utils.yaxis, - Utils.radians( delta ) );
				this.longitude -= delta;
				if ( this.longitude > 180 ) this.longitude -= 360;
				else if ( this.longitude < - 180 ) this.longitude += 360;

				ssettings.set( 'location', 'longitude', this.longitude );
				this.setCameraPosition();

				if ( this.trackedPlanet ) {

					this.trackedPlanet.updateWorldMatrix( true );
					this.rotateCameraByPlanetQuaternion(
						this.trackedPlanet,
						this.planetCameraQuaternion
					);

				}

			}

		}

		//DecoratedPlanet.homePlanet.updatePositionAndRotation();

	}

	updatePositionAndView() {

		// Location and view direction are in terms that don't make
		// sense without a home planet.
		if ( ! DecoratedPlanet.homePlanet ) return;

		this.camera.updateWorldMatrix( true );

		// Difference between tracking a point and not tracking will
		// be slight, but real, if position is floating.
		const tracking = ssettings.get( 'view', 'tracking' );
		const floating = ssettings.get( 'location', 'floating' );

		switch ( tracking ) {

		case 'none':
			if ( floating === freeMode ) {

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
     *  Set position of group to current lat long alt.
     */
	setCameraPosition() {

		let longitude = this.longitude;

		const homePlanet = DecoratedPlanet.homePlanet;
		if ( homePlanet ) {

			homePlanet.computeLightAndRotationOffsets( this.altitude * homePlanet.radius );
			// Compensate for planet appearing lightOffset behind in time.
			longitude += homePlanet.rotationOffset;

			// console.log(
			// 	homePlanet.name,
			// 	this.longitude.toFixed( 1 ),
			// 	longitude.toFixed( 1 ),
			// 	homePlanet.rotationOffset.toFixed( 2 )
			// );

		}

		Utils.setLatLong( this.cameraGroup, this.latitude, longitude );

		this.setCameraRadius( this.latitude, longitude );

	}

	setCameraRadius( latitude, longitude ) {

		const homePlanet = DecoratedPlanet.homePlanet;

		if ( homePlanet ) {

			this.cameraInnerGroup.position.set(
				0,
				Math.max( this.altitude * homePlanet.radius,
						  MIN_ALT * homePlanet.radiusAtLatLong( latitude, longitude ) ),
				0
			);
			this.camera.updateWorldMatrix( true );
			this.camera.getWorldPosition( this.cameraWorldPosition );

		}

	}

	setAltitude( alt, updatePos ) {

		this.setLatLongAlt( undefined, undefined, alt, updatePos );

	}

	setLatLong( lat, longt, updatePos ) {

		this.setLatLongAlt( lat, longt, undefined, updatePos );

	}

	setLatLongAlt( latitude, longitude, altitude, updatePos ) {

		this.altitude = altitude === undefined ?
			this.altitude :
			altitude;

		this.latitude = latitude === undefined ?
			this.latitude :
			modLat( latitude );
		this.longitude = longitude === undefined ?
			this.longitude :
			longitude;

		const homePlanet = DecoratedPlanet.homePlanet;
		if ( homePlanet ) {

			homePlanet.computeLightAndRotationOffsets( this.altitude * homePlanet.radius );
			longitude += homePlanet.rotationOffset;

		}

		ssettings.set( 'location', 'latitude', this.latitude );
		ssettings.set( 'location', 'longitude', this.longitude );
		ssettings.set( 'location', 'altitude', this.altitude );

		if ( homePlanet ) {

			this.cameraInnerGroup.position.set(
				0,
				Math.max( this.altitude * homePlanet.radius,
						  MIN_ALT * homePlanet.radiusAtLatLong( this.latitude, longitude ) ),
				0
			);

			if ( updatePos !== false ) this.setCameraPosition();

			this.camera.updateWorldMatrix( true );

			// causes view to move when changing planets.
			this.fireViewListeners();

		}

		this.setDirectionTextVisible();

	}

	setLatLongAltFromWorldPosition( wPos, homePlanet ) {

		homePlanet = homePlanet || DecoratedPlanet.homePlanet;
		homePlanet.getWorldPosition( localPos );
		let radius = wPos.distanceTo( localPos );
		const alt = radius / homePlanet.radius;
		homePlanet.computeLightAndRotationOffsets( radius );

		localPos.copy( wPos );
		homePlanet.worldToLocal( localPos );
		localSpherical.setFromVector3( localPos );

		let lat = 90 - Utils.degrees( localSpherical.phi );
		let longt = Utils.degrees( localSpherical.theta ) - 90 - homePlanet.rotationOffset;
		if ( longt > 180 ) longt -= 360;
		else if ( longt < - 180 ) longt += 360;

		this.camera.updateWorldMatrix( true );

		this.setLatLongAlt( lat, longt, alt, false );

	}

	rotate( elevation, rotation, roll ) {

		Utils.rotate( this.camera, elevation, rotation + Math.PI / 2, roll );
		this.camera.updateWorldMatrix( true );
		this.camera.getWorldQuaternion( this.cameraWorldQuaternion );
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

	rotateCameraPosition( localQ ) {

		this.cameraGroup.applyQuaternion( localQ );

		// We need to transfer the rotational part of the cameraGroup quaternion to camera.
		this.camera.updateWorldMatrix( true );
		this.camera.getWorldQuaternion( this.cameraWorldQuaternion );

		// Set lat and long, without rotation.
		let zenith = Utils.yaxis.clone().applyQuaternion( this.cameraGroup.quaternion );
		let sph = new Spherical().setFromVector3( zenith );
		this.longitude = Utils.degrees( sph.theta ) - 90;
		this.latitude = 90 - Utils.degrees( sph.phi );

		const homePlanet = DecoratedPlanet.homePlanet;
		if ( homePlanet ) {

			homePlanet.computeLightAndRotationOffsets( this.altitude * homePlanet.radius );
			this.longitude -= homePlanet.rotationOffset;

		}

		this.setCameraPosition();

		// Push rotational part of localQ down to camera, because it
		// is not represented in lat-long-alt.
		Utils.worldQuaternionToLocal(
			this.camera.parent,
			this.cameraWorldQuaternion,
			this.camera.quaternion
		);

		// Set final camera quaternion.
		this.camera.updateWorldMatrix( true );
		//this.setCameraRotationByWorldQuaternion( this.cameraWorldQuaternion );

		ssettings.set( 'location', 'longitude', this.longitude );
		ssettings.set( 'location', 'latitude', this.latitude );

	}

	getLocalZenith( zenith ) {

		zenith.copy( Utils.yaxis ).applyQuaternion( this.cameraGroup.quaternion );

		return zenith;

	}

	printCameraPosition( caption ) {

		this.camera.getWorldPosition( newCameraWPos );
		console.log( caption || '', newCameraWPos );

	}

}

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

	return function () {

		euler.setFromQuaternion( this.camera.quaternion, 'YXZ' );

		let elevation = Utils.clamp( Utils.degrees( euler.x ), - 90, 90 );
		let rotation = Utils.degrees( euler.y ) - 90;
		let roll = this.noRoll() ? 0 : Utils.degrees( euler.z );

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
		this.camera.getWorldPosition( this.cameraWorldPosition );

		eqQ.multiplyQuaternions(
			DecoratedPlanet.homePlanet.poleQ,
			this.cameraWorldQuaternion
		);

		wEuler.setFromQuaternion( eqQ, 'YXZ' );
		let ra = Utils.degrees( Math.PI / 2 + wEuler.y );
		ra -= DecoratedPlanet.homePlanet.findLocalRAAN();
		if ( ra < 0 ) ra += 360;
		if ( ra > 360 ) ra -= 360;
		let decl = Utils.clamp( Utils.degrees( wEuler.x ), - 90, 90 );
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

		ssettings.set(
			'location', 'cwp',
			Utils.positionToObject( this.cameraWorldPosition )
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

		this.computeWPosToCameraQuaternion(
			wPosTmp, planet.northPole,
			quaternion );

		return quaternion; //this.planetCameraQuaternion;

	};

}();

Viewer.prototype.getLatLongFromLocalZenith = function () {

	const spherical = new Spherical();
	return function ( up, latLong ) {

		spherical.setFromVector3( up );
		let lat = 90 - Utils.degrees( spherical.phi );
		// I don't understand why rotation isn't in planet group.
		const homePlanet = DecoratedPlanet.homePlanet;
		let longt = Utils.degrees( spherical.theta ) - 90 -
			homePlanet.getRotationDegrees() - homePlanet.rotationOffset;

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

		if ( postQ ) {

			planetWQ.multiply( postQ );

		}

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
		let decl = Utils.clamp( Utils.degrees( euler.x ), - 90, 90 );

		equ.ra = ra;
		equ.decl = decl;

		return equ;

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

		// We need to update position or else drag on planet gets partly
		// undone on next time tick.
		this.setLatLong( lat, longt, true );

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

Viewer.prototype.distanceToCamera = function () {

	const planetWPos = new Vector3();
	const cameraWPos = new Vector3();

	return function ( planet ) {

		planet.updateWorldMatrix( true );
		//this.camera.updateWorldMatrix( true );

		planet.getWorldPosition( planetWPos );
		this.camera.getWorldPosition( cameraWPos );

		return planetWPos.distanceTo( cameraWPos );

	};

}();

Viewer.prototype.isPlanetVisible = function () {

	const planetWPos = new Vector3();
	const parentWPos = new Vector3();
	const diff = new Vector3();

	return function ( planet, zoom ) {

		// Sometimes this.camera.zoom doesn't get updated till after this call.
		if ( zoom === undefined ) {

			zoom = this.camera.zoom;

		}

		planet.getWorldPosition( planetWPos );
		diff.subVectors( planetWPos, this.cameraWorldPosition );
		let tooSmall = ( planet.radius * zoom / diff.length() < 0.00075 );
		let tooClose = false;
		const parentPlanet = planet.parentPlanet ||
			  ( ( planet.name === 'Moon' ||
				  planet.name === 'Earth-Moon' ||
				  planet.name === 'Earth-L2' ) ? planets.earth : undefined );
		if ( parentPlanet ) {

			parentPlanet.getWorldPosition( parentWPos );
			tooClose = planetWPos.distanceTo( parentWPos ) < parentPlanet.radius;

		}

		return ! ( tooSmall || tooClose );

	};

}();


export default Viewer;
export { viewer };
