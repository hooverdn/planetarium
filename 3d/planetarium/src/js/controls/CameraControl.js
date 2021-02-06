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

/**
 *  Based on TrackballControls in three.js, but the aim is find how to
 *  rotate the camera horizontally or vertically about its own
 *  position so that the point at the start of a mouse drag will move
 *  to the point where the drag ends.
 *
 *  @author Doguleez / http://www.doguleez.com
 */

import {
	MOUSE,
	Quaternion,
	Raycaster,
	Spherical,
	Vector2,
	Vector3,
} from '../../../js/three.js/three.module.js';
import Utils from '../Utils.js';
import { ssettings } from '../SSettings.js';
import DecoratedPlanet from '../DecoratedPlanet.js';


let mouseMoved = false;

//var document;
let controlsElem = document ? document.getElementById( 'controls' ) : null;
function inControlsElem( pageX, pageY ) {

	if ( ! controlsElem ) return false;

	let domRect = controlsElem.getBoundingClientRect();
	let left = domRect.x || domRect.left;
	let top = domRect.y || domRect.top;

	return left <= pageX && pageX <= left + domRect.width &&
        top <= pageY && pageY <= top + domRect.height;

}

let CameraControl = function ( viewer, renderer ) {

	const camera = viewer.camera;
	let enabled = true;
	const mouse = new Vector2();
	const startCoords = new Vector2();
	const endCoords = new Vector2();
	const startNCoords = new Vector2();
	const endNCoords = new Vector2();
	const startDir = new Vector3();
	const endDir = new Vector3();
	const qxyz = new Vector3();
	const zenith = new Vector3();
	const zenithScreen = new Vector2();
	const cameraParentWqInverse = new Quaternion();
	const localQ = new Quaternion();
	const raycaster = new Raycaster();
	const domElement = renderer.domElement;
	let inHomePlanet = undefined;
	let crossedBounds = true;
	let startIntersections = undefined;
	let endIntersections = undefined;
	let changeRoll = false;
	this.callback = null;

	this.dispose = function () {

		domElement.removeEventListener( 'mousedown', mousedown, { passive: false } );
		domElement.removeEventListener( 'mousemove', mousemove, { passive: false } );
		domElement.removeEventListener( 'mouseup', mouseup, { passive: false } );
		domElement.removeEventListener( 'mouseout', mouseup, { passive: false } );
		domElement.removeEventListener( 'touchstart', touchstart, { passive: false } );
		domElement.removeEventListener( 'touchmove', touchmove, { passive: false } );
		domElement.removeEventListener( 'touchend', touchend, { passive: false } );
		domElement.removeEventListener( 'keydown', key, true );

	};

	function mousedown( event ) {

		if ( enabled === false ) return;
		if ( event.button != MOUSE.LEFT ) return;

		//event.preventDefault();
		// Allow propagation so jaunting can use a no-move click.
		//event.stopPropagation();

		startCoords.set( event.clientX, event.clientY );
		Utils.normalizeCoords( startCoords, renderer, startNCoords );
		changeRoll = startNCoords.y < - 0.90;

		domElement.addEventListener( 'mousemove', mousemove, { passive: false } );
		domElement.addEventListener( 'mouseup', mouseup, { passive: false } );
		domElement.addEventListener( 'mouseout', mouseup, { passive: false } );
		domElement.removeEventListener( 'touchstart', touchstart, { passive: false } );
		domElement.removeEventListener( 'keydown', key, true );
		crossedBounds = false;
		inHomePlanet = undefined;
		mouseMoved = false;

	}

	function touchstart( event ) {

		if ( enabled === false ) return;

		switch ( event.touches.length ) {

		case 1:

			if ( inControlsElem( event.touches[ 0 ].clientX,
								 event.touches[ 0 ].clientY ) )
				return;

			let spaceTravel = true; //ssettings.get( 'general', 'mode' ) === 'st';
			if ( spaceTravel ) {

				startIntersections =
					getIntersections( event.touches[ 0 ].clientX,
									  event.touches[ 0 ].clientY );

			}
			startCoords.set(
				event.touches[ 0 ].clientX,
				event.touches[ 0 ].clientY
			);
			Utils.normalizeCoords( startCoords, renderer, startNCoords );
			changeRoll = startNCoords.y < - 0.90;

			domElement.addEventListener( 'touchmove', touchmove, { passive: false } );
			domElement.addEventListener( 'touchend', touchend, { passive: false } );
			domElement.removeEventListener( 'mousedown', mousedown, { passive: false } );
			domElement.removeEventListener( 'keydown', key, true );
			crossedBounds = false;
			inHomePlanet = undefined;

			break;

		default:
			break;

		}

	}

	function getIntersections( clientX, clientY ) {

		let rect = domElement.getBoundingClientRect();
		mouse.x = ( ( clientX - rect.left ) / rect.width ) * 2 - 1;
		mouse.y = - ( ( clientY - rect.top ) / rect.height ) * 2 + 1;
		raycaster.setFromCamera( mouse, camera );
		return raycaster.intersectObject( DecoratedPlanet.homePlanet.mesh );

	}

	function canTurn() {

		// same as direction text visible
		if ( viewer.altitude < 1.01 ) return false;

		mouse.x = - 0.86;
		mouse.y = 0.86;
		raycaster.setFromCamera( mouse, camera );
		if ( raycaster.intersectObject( DecoratedPlanet.homePlanet.mesh ).length === 0 )
			return true;

		mouse.x = - 0.86;
		mouse.y = - 0.86;
		raycaster.setFromCamera( mouse, camera );
		if ( raycaster.intersectObject( DecoratedPlanet.homePlanet.mesh ).length === 0 )
			return true;

		mouse.x = 0.86;
		mouse.y = - 0.86;
		raycaster.setFromCamera( mouse, camera );
		if ( raycaster.intersectObject( DecoratedPlanet.homePlanet.mesh ).length === 0 )
			return true;

		mouse.x = 0.86;
		mouse.y = 0.86;
		raycaster.setFromCamera( mouse, camera );
		if ( raycaster.intersectObject( DecoratedPlanet.homePlanet.mesh ).length === 0 )
			return true;

		return false;

	}

	const getQuaternionFromIntersections = function () {

		const startPoint = new Vector3();
		const endPoint = new Vector3();

		return function () {

			// we need to copy endPoint because we will use is as
			// startPoint next time.
			startPoint.copy( startIntersections[ 0 ].point );
			endPoint.copy( endIntersections[ 0 ].point );

			DecoratedPlanet.homePlanet.worldToLocal( startPoint );
			DecoratedPlanet.homePlanet.worldToLocal( endPoint );
			startPoint.normalize();
			endPoint.normalize();

			localQ.setFromUnitVectors( endPoint, startPoint );

		};

	}();

	function reportChange( x, y ) {

		if ( viewer.noRoll() ) {

			return reportChangeSG( x, y );

		} else {

			return reportChangeST( x, y );

		}

	}

	const reportChangeST = function () {

		const zenith1 = new Vector3();
		const zenith2 = new Vector3();
		const zenithSph = new Spherical();
		const wq = new Quaternion();

		return function ( x, y ) {

			endCoords.set( x, y );
			camera.updateWorldMatrix( true );

			// This way, if off the surface, it will drag until you can
			// see the horizon and then it will turn.
 			let canTurnPlanet = canTurn();

			// not sure why, but it seems we need to compute both start
			// and end intersections here
			startIntersections = getIntersections( startCoords.x, startCoords.y );
			endIntersections = getIntersections( endCoords.x, endCoords.y );
			if ( canTurnPlanet &&
				 ( ( ( endIntersections.length > 0 ) !== ( startIntersections.length > 0 ) )
				   || ( ( inHomePlanet !== undefined ) &&
						( ( endIntersections.length > 0 ) !== inHomePlanet ) ) ) ) {

				crossedBounds = true;
				return;

			}

			Utils.screenCoordsToWorldDirection(
				camera, renderer, startCoords, startDir, startNCoords
			);
			camera.parent.getWorldQuaternion( cameraParentWqInverse ).invert();
			startDir.applyQuaternion( cameraParentWqInverse );

			Utils.screenCoordsToWorldDirection(
				camera, renderer, endCoords, endDir, endNCoords
			);
			endDir.applyQuaternion( cameraParentWqInverse );

			localQ.setFromUnitVectors( endDir, startDir );

			inHomePlanet = endIntersections.length > 0;
			if ( inHomePlanet && canTurnPlanet && ! changeRoll ) {

				getQuaternionFromIntersections();
				viewer.getLocalZenith( zenith1 );

				// Here, we are essentially finding the full rotation of
				// the cameraGroup and tnen transferring the roll
				// component to the camera.
				viewer.cameraGroup.quaternion.premultiply( localQ );
				zenith2.copy( zenith1 );
				zenith2.applyQuaternion( localQ );
				zenithSph.setFromVector3( zenith2 );

				camera.updateWorldMatrix( true );
				camera.getWorldQuaternion( wq );
				let lat = 90 - zenithSph.phi * 180 / Math.PI;
				let longt = zenithSph.theta * 180 / Math.PI - 90;
				if ( longt <= - 180 ) longt += 360;
				viewer.setLatLong( lat, longt );

				camera.updateWorldMatrix( true );
				if ( ssettings.get( 'view', 'tracking' ) === 'none' )
					viewer.setCameraRotationByWorldQuaternion( wq );
				camera.getWorldQuaternion( viewer.cameraWorldQuaternion );
				viewer.updatePositionAndView();

				startCoords.copy( endCoords );
				startIntersections = endIntersections;
				return;

			}

			if ( changeRoll ) {

				// allow some leeway, but stop rolling if we get too
				// far out of bottom strip.
				if ( ! crossedBounds && endNCoords.y < - 0.85 ) {

					qxyz.set( localQ.x, localQ.y, localQ.z );
					localQ.x = 0;
					localQ.y = 0;

					// increase the roll
					let z = 4 * qxyz.length() * viewer.camera.zoom;
					if ( startCoords.x > endCoords.x ) z *= - 1;

					Utils.quaternionToDirection( camera.quaternion, qxyz );

					qxyz.multiplyScalar( z );

					localQ.x = qxyz.x;
					localQ.y = qxyz.y;
					localQ.z = qxyz.z;

				} else {

					crossedBounds = true;

				}

			}

			// XXX: move this stuff into Viewer.
			camera.quaternion.premultiply( localQ );
			camera.quaternion.normalize();
			viewer.computePlanetToCameraQuaternion();

			startCoords.copy( endCoords );

			camera.getWorldQuaternion( viewer.cameraWorldQuaternion );
			viewer.updatePositionAndView();

		};

	}();

	function reportChangeSG( x, y ) {

		let elevation = ssettings.get( 'view', 'elevation' );
		let rotation = ssettings.get( 'view', 'rotation' );

		let angles = getAngleChange( x, y );
		elevation += angles.elevation;
		rotation += angles.rotation;

		//elevation = Math.round( elevation * 10 ) / 10;
		//rotation = ( Math.round( rotation * 10 ) / 10 );

		elevation = Math.max( Math.min( elevation, 89 ), - 89 );
		rotation %= 360;
		if ( rotation > 180 ) {

			rotation -= 360;

		} else if ( rotation < - 180 ) {

			rotation += 360;

		}
		viewer.rotateDegrees( elevation, rotation, 0 );

		viewer.saveViewElements();

		startCoords.x = x;
		startCoords.y = y;

	}

	function mouseup( event ) {

		if ( enabled === false ) return;
		if ( event.button != MOUSE.LEFT ) return;

		//event.preventDefault();

		// IE needs the parameter for remove to work.
		domElement.removeEventListener( 'mousemove', mousemove, { passive: false } );
		domElement.removeEventListener( 'mouseup', mouseup, { passive: false } );
		domElement.removeEventListener( 'mouseout', mouseup, { passive: false } );
		domElement.addEventListener( 'touchstart', touchstart, { passive: false } );
		domElement.addEventListener( 'keydown', key, true );

		if ( mouseMoved ) {

			// Prevent jaunt if this was a drag.
			event.stopPropagation();
			mouseMoved = false;

		}

	}

	function touchend( event ) {

		if ( inControlsElem( event.changedTouches[ 0 ].clientX,
							 event.changedTouches[ 0 ].clientY ) )
			return;

		if ( enabled === false ) return;

		domElement.removeEventListener( 'touchmove', touchmove, { passive: false } );
		domElement.removeEventListener( 'touchend', touchend, { passive: false } );
		domElement.addEventListener( 'mousedown', mousedown, { passive: false } );
		domElement.addEventListener( 'keydown', key, true );

	}

	function mousemove( event ) {

		if ( enabled === false ) return;
		if ( event.button != MOUSE.LEFT ) return;

		event.preventDefault();
		event.stopPropagation();

		mouseMoved = true;

		if ( ! crossedBounds )
			reportChange( event.clientX, event.clientY );

	}

	function touchmove( event ) {

		if ( enabled === false ) return;

		switch ( event.touches.length ) {

		case 1:
			if ( inControlsElem( event.touches[ 0 ].clientX,
								 event.touches[ 0 ].clientY ) )
				return;
			event.preventDefault();

			if ( ! crossedBounds )
				reportChange( event.touches[ 0 ].clientX, event.touches[ 0 ].clientY );
			break;

		default:
			break;

		}

	}

	function key( keyEvent ) {

		// This doesn't cause any roll, whether roll is on or not.

		switch ( keyEvent.key ) {

		case 'ArrowDown':
			localQ.setFromAxisAngle( Utils.xaxis, - Math.PI / 180 );
			break;

		case 'ArrowUp':
			localQ.setFromAxisAngle( Utils.xaxis, Math.PI / 180 );
			break;

		case 'ArrowLeft':
			localQ.setFromAxisAngle( Utils.yaxis, Math.PI / 180 );
			break;

		case 'ArrowRight':
			localQ.setFromAxisAngle( Utils.yaxis, - Math.PI / 180 );
			break;

		default:
			return;

		}

		keyEvent.preventDefault();
		keyEvent.stopPropagation();

		// XXX: move this stuff into Viewer.
		camera.quaternion.multiply( localQ );
		camera.quaternion.normalize();

		viewer.computePlanetToCameraQuaternion();

		camera.getWorldQuaternion( viewer.cameraWorldQuaternion );
		viewer.updatePositionAndView();


	}

	function getAngleChange( currX, currY ) {

		// we have camera helper *object* because we need to find its
		// screen position as the zenith. (Prob. not necessary.)
		//viewer.camera.helper.position.copy( viewer.camera.position );

		// helper is positioned high up directly over the camera, approximates the zenith
		// viewer.camera.helper.position.multiplyScalar( 10000 );
		Utils.toScreenPosition(
			viewer.camera.helper, viewer.camera, renderer,
			zenith, zenithScreen
		);
		let factor = viewer.camera.rotation.x > 0 ? - 1 : 1;

		let height = renderer.domElement.height * viewer.camera.zoom;

		let deltaAngle = {
			elevation: ( currY - startCoords.y ) * viewer.camera.fov / height,
			rotation: - ( currX - startCoords.x ) * viewer.camera.fov / height,
		};
		if ( zenithScreen !== null &&
			 zenithScreen.y > ( currY + startCoords.y ) / 2 ) {

			factor *= - 1;

		}

		deltaAngle.rotation *= factor;

		return deltaAngle;

	}

	this.disable = function () {

		enabled = false;
		domElement.removeEventListener( 'mousemove', mousemove, { passive: false } );
		domElement.removeEventListener( 'mouseup', mouseup, { passive: false } );
		domElement.removeEventListener( 'mouseout', mouseup, { passive: false } );
		domElement.removeEventListener( 'touchmove', touchmove, { passive: false } );
		domElement.removeEventListener( 'touchend', touchend, { passive: false } );
		domElement.removeEventListener( 'keydown', key, true );

	};

	this.enable = function () {

		enabled = true;

	};

	this.addMouseListeners = function () {

		domElement.addEventListener( 'mousedown', mousedown, { passive: false } );
		domElement.addEventListener( 'touchstart', touchstart, { passive: false } );
		domElement.addEventListener( 'keydown', key, true );

	};

};

export default CameraControl;
