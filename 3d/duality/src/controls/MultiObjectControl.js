/**
 * @author doguleez / http://www.doguleez.com
 */

// doguleez: This control is meant as a replacement for the rotation
// control in OrbitControls.js in case you want to rotate a number of
// individual objects individually instead of orbiting the camera
// around a target.	 The handling of listeners is considerably boiled
// down from what OrbitControls.js does, since we only have one
// control.	 If you want to use the panning and dollying/zooming
// aspect of OrbitControls in connection with this control, you can -
// just OrbitControls.enableRotate to false.

// Possibly OrbitControls could be made into a framework into which
// one can plug controls like this one, indicating which mouse and
// touch events they should use, the framework signaling overall
// updates.


export const MOUSE_BUTTONS = {

	// Official names
	PRIMARY: 1,
	SECONDARY: 2,
	AUXILIARY: 4,
	FOURTH: 8,
	FIFTH: 16,

	// Common names
	LEFT: 1,
	RIGHT: 2,
	MIDDLE: 4,
	WHEEL: 4,
	BACK: 8,
	FORWARD: 16,

};


class MultiObjectControl {
	
	constructor ( camera, domElement, objects ) {

		this.camera = camera;
		this.domElement = ( domElement !== undefined ) ? domElement : document;
		this.objects = objects || [];
		this.mouseControls = [];
		this.touchControls = [[], [], []];
		this.wheelControls = [];

		this.raycaster = new THREE.Raycaster();

		this.enabled = true;

		//
		// public methods
		//

		this.dispose = function () {

			scope.domElement.removeEventListener( 'mousedown', onMouseEvent, false );
			scope.domElement.removeEventListener( 'mousemove', onMouseEvent, false );
			scope.domElement.removeEventListener( 'mouseup', onMouseEvent, false );
			scope.domElement.removeEventListener( 'mouseout', resetAllControls, false );

			scope.domElement.removeEventListener( 'wheel', onMouseWheel, false );

			scope.domElement.removeEventListener( 'touchstart', onTouchEvent, false );
			scope.domElement.removeEventListener( 'touchmove', onTouchEvent, false );
			scope.domElement.removeEventListener( 'touchend', onTouchEvent, false );

		};

		//
		// internals
		//

		var scope = this;

		var mouse = new THREE.Vector2();

		function getTargets( clientX, clientY ) {

			var element = scope.domElement === document ? scope.domElement.body : scope.domElement;
			var rect = element.getBoundingClientRect();

			mouse.x = ( ( clientX - rect.left ) / rect.width ) * 2 - 1;
			mouse.y = - ( ( clientY - rect.top ) / rect.height ) * 2 + 1;

			scope.raycaster.setFromCamera( mouse, scope.camera );

			return scope.raycaster.intersectObjects( objects, false );

		}

		function resetAllControls() {

			var idx, jdx;
			var controls;

			for ( idx = 0; idx < scope.mouseControls; idx ++ ) {

				controls = scope.mouseControls[ idx ];
					
				if ( controls ) {

					for ( jdx = 0; jdx < controls.length; jdx ++ ) {

						controls[ jdx ].reset();

					}

				}

			}

			for ( idx = 0; idx < scope.touchControls.length; idx ++ ) {

				controls = scope.touchControls[ idx ];

				for ( jdx = 0; jdx < controls.length; jdx ++ ) {

					controls[ jdx ].reset();

				}

			}

			for ( jdx = 0; jdx < scope.wheelControls.length; jdx ++ ) {

				scope.wheelControls[ jdx ].reset();

			}

		}


		const empty = [];
		var pointerCursor = 'pointer';
		var defaultCursor = 'default';

		function onMouseEvent( event ) {

			if ( scope.enabled === false ) {

				scope.domElement.style.cursor = defaultCursor;
				return;

			}

			var targets = getTargets( event.clientX, event.clientY );
			if ( targets.length > 0 ) {

				scope.domElement.style.cursor = pointerCursor;

			} else {

				scope.domElement.style.cursor = defaultCursor;
				resetAllControls();

				// should we send empty target list to any controls?
				return;

			}

			var buttons = event.buttons;
			var controls = scope.mouseControls[ buttons ] || empty;
			var len = controls.length;

			if ( len > 0 ) {

				event.preventDefault();
				event.stopPropagation();
				var targets = getTargets( event.clientX, event.clientY );

				if ( targets.length > 0 ) {

					scope.domElement.style.cursor = 'pointer';

					var stop = false;
					for ( var idx = 0; idx < len && !stop; idx ++ ) {

						stop = controls[ idx ][ event.type + 'Handler' ]( event, targets );

					}

				}

			}

		}

		function onTouchEvent( event ) {

			if ( scope.enabled === false || event.touches.length === 0 ) return;

			var touches = event.touches.length - 1;
			var controls = scope.touchControls[ touches ];
			var len = controls.length;

			if ( len > 0 ) {

				event.preventDefault();
				event.stopPropagation();
				// use touches / 2 so we get middle touch in case of 3-finger touch
				// how many touches are supported?
				var targets = getTargets(
					event.touches[ Math.floor( touches / 2 ) ].clientX,
					event.touches[ Math.floor( touches / 2 ) ].clientY
				);

				if ( targets.length > 0 ) {

					var stop = false;
					for ( var idx = 0; idx < len && !stop; idx ++ ) {

						stop = controls[ idx ][ event.type + 'Handler' ]( event, targets );

					}

				} else {

					resetAllControls();

				}

			}

		}

		function onMouseWheel( event ) {

			if ( scope.enabled === false ) return;

			var controls = scope.wheelControls;
			var len = controls.length;

			if ( len > 0 ) {

				event.preventDefault();
				event.stopPropagation();
				var targets = getTargets( event.clientX, event.clientY );

				if ( targets.length > 0 ) {

					scope.domElement.style.cursor = 'pointer';

					var stop = false;
					for ( var idx = 0; idx < len && !stop; idx ++ ) {

						stop = controls[ idx ].mousewheelHandler( event, targets );

					}

				} else {

					scope.domElement.style.cursor = 'default';

				}

			}

		}

		scope.domElement.addEventListener( 'mousedown', onMouseEvent, false );
		scope.domElement.addEventListener( 'mousemove', onMouseEvent, false );
		scope.domElement.addEventListener( 'mouseup', onMouseEvent, false );
		scope.domElement.addEventListener( 'mouseout', resetAllControls, false );

		scope.domElement.addEventListener( 'wheel', onMouseWheel, false );

		scope.domElement.addEventListener( 'touchstart', onTouchEvent, false );
		scope.domElement.addEventListener( 'touchend', onTouchEvent, false );
		scope.domElement.addEventListener( 'touchmove', onTouchEvent, false );

	}

	addMouseControl( buttons, control ) {

		if ( !this.mouseControls[ buttons ] ) {

			this.mouseControls[ buttons ] = []; 

		}

		this.mouseControls[ buttons ].push( control );

	}

	addTouchControl( touchCount, control ) {

		this.touchControls[ touchCount - 1 ].push( control );

	}

	addWheelControl( control ) {

		this.wheelControls.push( control );

	}

	removeMouseControl( buttons, control ) {

		var controls =	this.mouseControls[ buttons ];

		if ( controls ) {

			for ( var idx = controls.indexOf( control );
				  idx !== - 1;
				  idx = controls.indexOf( control ) ) {

				controls.splice( idx, 1 );

			}

		}

	}

	removeTouchControl( touchCount, control ) {

		var controls =	this.touchControls[ touchCount - 1 ];

		for ( var idx = controls.indexOf( control );
			  idx !== - 1;
			  idx = controls.indexOf( control ) ) {

			controls.splice( idx, 1 );

		}

	}

	removeWheelControl( control ) {

		var controls =	this.wheelControls;

		for ( var idx = controls.indexOf( control );
			  idx !== - 1;
			  idx = controls.indexOf( control ) ) {

			controls.splice( idx, 1 );

		}

	}

	addObject( object ) {

		this.objects.push( object );

	}

	removeObject( object ) {

		var objects = this.objects;

		for ( var idx = objects.indexOf( object );
			  idx !== - 1;
			  idx = objects.indexOf( object ) ) {

			objects.splice( idx, 1 );

		}

	}

}

export default MultiObjectControl;
