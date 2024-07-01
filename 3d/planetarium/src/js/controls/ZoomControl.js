// This is OrbitControl cut down to cover just zoom.  Plus my own
// additions for altitude.

/*
The MIT License

Copyright © 2010-2021 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/

/*
 * (MIT License)
 * Copyright © 2017-2022  Douglas N. Hoover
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
 * @author qiao / https://github.com/qiao
 * @author mrdoob / http://mrdoob.com
 * @author alteredq / http://alteredqualia.com/
 * @author WestLangley / http://github.com/WestLangley
 * @author erich666 / http://erichaines.com
 */

// This set of controls performs orbiting, dollying (zooming), and panning.
// Unlike TrackballControls, it maintains the "up" direction object.up (+Y by default).
//
//    Zoom - middle mouse, or mousewheel / touch: two finger spread or squish

import {
	MOUSE,
	Vector2,
	EventDispatcher,
	Raycaster
} from '../../../js/three.js/three.module.js';
import Utils from '../Utils.js';
import DecoratedPlanet from '../DecoratedPlanet.js';
import ShadowStar from '../ShadowStar.js';
import Annotation from '../Annotation.js';
import API from '../API.js';


let ZoomControl = function ( viewer, domElement ) {

	this.viewer = viewer;
	this.camera = viewer.camera;
	this.domElement = domElement || document;

	// Set to false to disable this control
	this.enabled = true;

	// Set to false to disable zooming
	this.enableZoom = true;
	this.zoomSpeed = 1.0;

	// Mouse button
	this.mouseButton = MOUSE.MIDDLE;

	this.active = false;

	//
	// public methods
	//

	this.dispose = function () {

		scope.domElement.removeEventListener( 'wheel', onMouseWheel, { passive: true } );

		scope.domElement.removeEventListener( 'touchstart', onTouchStart, false );
		scope.domElement.removeEventListener( 'touchend', onTouchEnd, false );
		scope.domElement.removeEventListener( 'touchmove', onTouchMove, false );
		scope.domElement.removeEventListener( 'keydown', onKey, false );

	};

	//
	// internals
	//

	var scope = this;

	var nearHomePlanet = false;
	var raycaster = new Raycaster();
	var mouse = new Vector2();
	var zoomStart = new Vector2();
	var zoomEnd = new Vector2();

	function getZoomScale( rate ) {

		rate = rate || scope.zoomSpeed;
		return Math.pow( 0.95, rate );

	}

	// Supposed to be same tolerance as used for infobar in planetarium.js.
	const tolerance = Math.PI / 360;

	// Same test as in planetarium.js for whether to put planet on infobar.
	// XXX: Reorg to share info.
	function isNearHomePlanet( clientX, clientY, touch ) {

		let rect = domElement.getBoundingClientRect();
		mouse.x = ( ( clientX - rect.left ) / rect.width ) * 2 - 1;
		mouse.y = - ( ( clientY - rect.top ) / rect.height ) * 2 + 1;
		raycaster.setFromCamera( mouse, scope.camera.camera );

		const homePlanet = DecoratedPlanet.homePlanet;

		// not sure why, but we need actual intersect check when we
		// are close to home planet.
		if ( raycaster.intersectObject( homePlanet.mesh ).length > 0 )
			return true;

		return ShadowStar.isPlanetNearRay(
			raycaster.ray,
			Math.pow( ( touch ? 3 * tolerance : tolerance ) / viewer.getZoom(), 2 ),
					  homePlanet );

	}

	//
	// event callbacks - update the object state
	//

	function handleMouseWheel( event ) {

		if ( scope.zoomCallback && event.deltaY !== 0 ) {

			let delta = - event.deltaY;
			if ( event.deltaMode === 0 ) delta /= 18; // use font size instead of 18?

			delta = delta > 0 ? Math.min( 8, delta ) : Math.max( - 8, delta );
			var scale = getZoomScale();

			if ( isNearHomePlanet( event.clientX, event.clientY ) ) {

				if ( ! viewer.slowJauntInProgress ) {

					let newAltitude =
						scope.viewer.altitude * Math.pow( scale, delta / 4 );
					scope.viewer.setAltitude( Math.max( newAltitude, 1.0 ) );

				}

			} else {

				scope.zoomCallback( Math.pow( scale, - delta / 4 ) );

			}

		}

	}


	function handleTouchStartZoom( event ) {

		nearHomePlanet =
			isNearHomePlanet( event.touches[ 0 ].pageX,
							  event.touches[ 0 ].pageY, true ) ||
			isNearHomePlanet( event.touches[ 1 ].pageX,
							  event.touches[ 1 ].pageY, true );

		var dx = event.touches[ 0 ].pageX - event.touches[ 1 ].pageX;
		var dy = event.touches[ 0 ].pageY - event.touches[ 1 ].pageY;

		var distance = Math.sqrt( dx * dx + dy * dy );

		zoomStart.set( 0, distance );

	}

	function handleTouchMoveZoom( event ) {

		var dx = event.touches[ 0 ].pageX - event.touches[ 1 ].pageX;
		var dy = event.touches[ 0 ].pageY - event.touches[ 1 ].pageY;

		var distance = Math.sqrt( dx * dx + dy * dy );

		zoomEnd.set( 0, distance );

		let ratio = zoomEnd.y / zoomStart.y;

		if ( scope.zoomCallback && ratio != 1 ) {

			if ( nearHomePlanet ) {

				if ( ! viewer.slowJauntInProgress ) {

					let newAltitude = scope.viewer.altitude / ratio;
					scope.viewer.setAltitude( Math.max( newAltitude, 1.0 ) );

				}

			} else {

				scope.zoomCallback( ratio );

			}

		}

		zoomStart.copy( zoomEnd );

	}

	function handleTouchEnd( /* event */ ) {}

	//
	// event handlers - FSM: listen for events and reset state
	//

	function onMouseWheel( event ) {

		if ( scope.enabled === false ||
			 scope.enableZoom === false ||
			 scope.active ) return;

		//event.preventDefault();
		event.stopPropagation();

		Annotation.annotate(
			'Mouse wheel turn ' + ( event.deltaY < 0 ? 'forward' : 'back' ),
			'quickfade'
		);
		Utils.dropOldEvents( handleMouseWheel, 500 )( event );

	}

	function onTouchStart( event ) {

		if ( scope.enabled === false ) return;

		switch ( event.touches.length ) {

		case 2:

			// Propagate to planetarium.js handler so it can kill
			// context menu timeout.
			//event.stopPropagation();

			if ( scope.enableZoom === false ) return;

			Annotation.annotate( 'Two-finger pinch', 'quickfade' );
			handleTouchStartZoom( event );
			scope.active = true;
			API.showCrosshairs();

			break;

		default:

			scope.active = false;

		}

	}

	function onTouchMove( event ) {

		if ( scope.enabled === false ) return;
		if ( scope.active === false ) return;
		if ( scope.enableZoom === false ) return;

		switch ( event.touches.length ) {

		case 2:
			event.preventDefault();
			//event.stopPropagation();
			Annotation.annotate( 'Two-finger pinch', 'quickfade' );
			handleTouchMoveZoom( event );
			break;

		default:
				//scope.active = false;

		}

	}

	function onTouchEnd( event ) {

		if ( scope.enabled === false ) return;

		event.preventDefault();
		//event.stopPropagation();

		handleTouchEnd( event );

		scope.active = false;
		API.hideCrosshairs();

	}

	function onKey( keyEvent ) {

		let newAlt;
		switch ( keyEvent.key ) {

		case '-':
		case '_':
			viewer.zoom = Math.max( 1.0, viewer.zoom * 0.9 );
			break;

		case '+':
		case '=':
			viewer.zoom = viewer.zoom * 1.1;
			break;

		case 'PageDown':
			newAlt = viewer.altitude * 0.9;
			if ( newAlt >= 1.0 )
				viewer.setAltitude( newAlt );
			break;

		case 'PageUp':
			newAlt = viewer.altitude * 1.1;
			if ( newAlt < 100000.0 )
				viewer.setAltitude( newAlt );
			break;

		default:
			return;

		}

		Annotation.annotate( 'Key ' + keyEvent.key );
		keyEvent.preventDefault();
		keyEvent.stopPropagation();

	}

	scope.domElement.addEventListener( 'wheel', onMouseWheel, { passive: true } );

	scope.domElement.addEventListener( 'touchstart', onTouchStart, false );
	scope.domElement.addEventListener( 'touchend', onTouchEnd, false );
	scope.domElement.addEventListener( 'touchmove', onTouchMove, false );

	scope.domElement.addEventListener( 'keydown', onKey, false );

};

ZoomControl.prototype = Object.create( EventDispatcher.prototype );
ZoomControl.prototype.constructor = ZoomControl;

ZoomControl.prototype.enable = function () {

	this.enabled = true;

};

ZoomControl.prototype.disable = function () {

	this.enabled = false;

};


export default ZoomControl;
