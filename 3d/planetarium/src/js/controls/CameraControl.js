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

var CameraControl = function ( camera, renderer ) {

	let enabled = true;
	let startCoords = new Vector2();
	let endCoords = new Vector2();
	let startDir = new Vector3();
	let endDir = new Vector3();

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

		let cameraWorldQ = new Quaternion();
		let worldQ = new Quaternion();
		let localQ = new Quaternion();

		return function ( x, y ) {

			if ( _this.changeCallback ) {

				//console.log( 'start coords', coords );
				endCoords.set( x, y );

				camera.updateWorldMatrix( true );
				Utils.screenCoordsToWorldDirection(
					camera, renderer, startCoords, startDir
				);
				Utils.screenCoordsToWorldDirection(
					camera, renderer, endCoords, endDir
				);
				//console.log( 'start', startCoords, startDir );
				//console.log( 'end', endCoords, endDir );
				worldQ.setFromUnitVectors( endDir, startDir );
				camera.getWorldQuaternion( cameraWorldQ );
				worldQ.multiply( cameraWorldQ );
				//console.log( 'quaternion world', quaternionWorld );
				Utils.worldQuaternionToLocal( camera, worldQ, localQ );
				camera.quaternion.copy( localQ );
				startCoords.copy( endCoords );
				euler.setFromQuaternion( camera.quaternion, 'YXZ' );
				//console.log( 'quaternion local', quaternionLocal );
				//console.log( 'camera q  ', camera.quaternion );
				// console.log(
				// 	'degrees',
				// 	Utils.degrees( euler.x ),
				// 	Utils.degrees( euler.y ),
				// 	Utils.degrees( euler.z )
				// );

				_this.changeCallback(
					Utils.degrees( euler.x ),
					Utils.degrees( euler.y ),
					Utils.degrees( euler.z )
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

//let vtmp = new Vector3();
//let v2tmp = new Vector2();

export default CameraControl;
