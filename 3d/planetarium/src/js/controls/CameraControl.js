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

/**
 *  Based on TrackballControls in three.js, but the aim is find how to
 *  rotate the camera horizontally or vertically about its own
 *  position so that the point at the start of a mouse drag will move
 *  to the point where the drag ends.
 *
 *  @author Doguleez / http://www.doguleez.com
 */

import { MOUSE, Euler, Vector2, Vector3, Quaternion } from 'three';
import Utils from '../Utils.js';
import { ssettings } from '../SSettings.js';


var CameraControl = function ( camera, renderer ) {

	let enabled = true;
	let startCoords = new Vector2();
	let endCoords = new Vector2();
	let startNCoords = new Vector2();
	let endNCoords = new Vector2();
	let startDir = new Vector3();
	let endDir = new Vector3();
	let qxyz = new Vector3();
	let cameraParentWqInverse = new Quaternion();
	let localQ = new Quaternion();
	let euler = new Euler();

	this.callback = null;
	document.addEventListener( 'mousedown', mousedown, { passive: false } );
	document.addEventListener( 'touchstart', touchstart, { passive: false } );

	let _this = this;
	this.dispose = function () {

		document.removeEventListener( 'mousedown', mousedown, { passive: false } );
		document.removeEventListener( 'mousemove', mousemove, { passive: false } );
		document.removeEventListener( 'mouseup', mouseup, { passive: false } );
		document.removeEventListener( 'touchstart', touchstart, { passive: false } );
		document.removeEventListener( 'touchmove', touchmove, { passive: false } );
		document.removeEventListener( 'touchend', touchend, { passive: false } );

	};

	function mousedown( event ) {

		if ( enabled === false ) return;
		if ( event.button != MOUSE.LEFT ) return;

		event.preventDefault();
		event.stopPropagation();

		startCoords.set( event.clientX, event.clientY );

		document.addEventListener( 'mousemove', mousemove, { passive: false } );
	    document.addEventListener( 'mouseup', mouseup, { passive: false } );

	}

	function touchstart( event ) {

		if ( enabled === false ) return;

		switch ( event.touches.length ) {

		case 1:
			startCoords.set(
				event.touches[ 0 ].clientX,
				event.touches[ 0 ].clientY
			);

			document.addEventListener( 'touchmove', touchmove, { passive: false } );
	        document.addEventListener( 'touchend', touchend, { passive: false } );

			break;

		default:
			break;

		}

	}

	let reportChange = function () {


		return function ( x, y ) {

			if ( _this.changeCallback ) {

				let noRoll = ssettings.get( 'general', 'mode' ) !== 'st';

				endCoords.set( x, y );

				camera.updateWorldMatrix( true );
				Utils.screenCoordsToWorldDirection(
					camera, renderer, startCoords, startDir, startNCoords
				);
				cameraParentWqInverse =
					camera.parent.getWorldQuaternion( cameraParentWqInverse ).inverse();
				startDir.applyQuaternion( cameraParentWqInverse );

				Utils.screenCoordsToWorldDirection(
					camera, renderer, endCoords, endDir, endNCoords
				);
				endDir.applyQuaternion( cameraParentWqInverse );

				localQ.setFromUnitVectors( endDir, startDir );
				if ( ! noRoll && startNCoords.y < - 0.8 && endNCoords.y < - 0.8 ) {

					qxyz.set( localQ.x, localQ.y, localQ.z );
					localQ.x = 0;
					localQ.y = 0;

					let z = qxyz.length();
					if ( startCoords.x > endCoords.x ) z *= - 1;

					Utils.quaternionToDirection( camera.quaternion, qxyz );

					qxyz.multiplyScalar( z );

					localQ.x = qxyz.x;
					localQ.y = qxyz.y;
					localQ.z = qxyz.z;

				}
				camera.quaternion.premultiply( localQ );

				startCoords.copy( endCoords );
				euler.setFromQuaternion( camera.quaternion, 'YXZ' );

				let elevation = Utils.degrees( euler.x );
				let rotation = Utils.degrees( euler.y );
				let roll = Utils.degrees( euler.z );

				if ( noRoll ) {

					roll = 0;
					if ( elevation > 89 ) elevation = 89;
					if ( elevation < - 89 ) elevation = - 89;

					// shouldn't we set the camera quaternion right
					// back here?

				}


				_this.changeCallback(
					elevation,
					rotation,
					roll
				);

			}

		};

	}();

	function mouseup( event ) {

		if ( enabled === false ) return;
		if ( event.button != MOUSE.LEFT ) return;

		event.preventDefault();

		// IE needs the parameter for remove to work.
		document.removeEventListener( 'mousemove', mousemove, { passive: false } );
		document.removeEventListener( 'mouseup', mouseup, { passive: false } );

	}

	function touchend( /* event */ ) {

		if ( enabled === false ) return;

		document.removeEventListener( 'touchmove', touchmove, { passive: false } );
		document.removeEventListener( 'touchend', touchend, { passive: false } );

	}

	function mousemove( event ) {

		if ( enabled === false ) return;
		if ( event.button != MOUSE.LEFT ) return;

		event.preventDefault();
		event.stopPropagation();

		reportChange( event.clientX, event.clientY );

	}

	function touchmove( event ) {

		if ( enabled === false ) return;

		switch ( event.touches.length ) {

		case 1:
			event.preventDefault();
			//event.stopPropagation();

			reportChange( event.touches[ 0 ].clientX, event.touches[ 0 ].clientY );
			break;

		default:
			break;

		}

	}

	this.disable = function () {

		enabled = false;
		document.removeEventListener( 'mousemove', mousemove, { passive: false } );
		document.removeEventListener( 'mouseup', mouseup, { passive: false } );
		document.removeEventListener( 'touchmove', touchmove, { passive: false } );
		document.removeEventListener( 'touchend', touchend, { passive: false } );

	};

	this.enable = function () {

		enabled = true;

	};

};

export default CameraControl;
