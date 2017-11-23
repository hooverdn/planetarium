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

import {

	worldCoordinatesToLocal,

} from './SWLUtils';

class RotationControl extends THREE.EventDispatcher {

	constructor() {

		super();

		// Set to false to disable this control
		this.enabled = true;

		//
		// internals
		//

		var scope = this;

		var changeEvent = { type: 'change' };
		var startEvent = { type: 'start' };
		var endEvent = { type: 'end' };

		var rotateStart = new THREE.Vector3();
		var rotateEnd = new THREE.Vector3();

		var startLocal = new THREE.Vector3();
		var endLocal = new THREE.Vector3();
		var v1 = new THREE.Vector3();
		var v2 = new THREE.Vector3();
		var q = new THREE.Quaternion();

		function rotate( object, start, end ) {

			var pos = object.position;

			// convert start and end to object-local
			worldCoordinatesToLocal( object, start, startLocal );
			worldCoordinatesToLocal( object, end, endLocal );
			
			v1.subVectors( startLocal, pos );
			v1.normalize();
			v2.subVectors( endLocal, pos );
			v2.normalize();

			q.setFromUnitVectors( v1, v2 );
			var sinHalfAngle = Math.sqrt( 1 - q.w * q.w );
			if ( sinHalfAngle > 1 / ( 2 << 62 ) ) {

				object.quaternion.premultiply( q );
				return true;

			}

			return false;

		}


		//
		// event callbacks - update the camera state
		//

		this.mousedownHandler = function ( event, targets ) {

			var spot = targets[ 0 ];
			scope.target = spot.object;

			if ( scope.target != null ) {

				rotateStart.copy( spot.point );

			}

			return false;

		};


		this.mousemoveHandler = function ( event, targets ) {

			if ( targets.length === 0 ) {

				scope.target = null;

			} else {

				var spot = targets[ 0 ];
				if ( spot.object === scope.target ) {

					rotateEnd.copy( spot.point );

					if ( rotate( scope.target, rotateStart, rotateEnd ) ) {

						rotateStart.copy( rotateEnd );
						//scope.update();
						scope.dispatchEvent( changeEvent );

					}

				} else {

					scope.target = spot.object;
					rotateStart.copy( spot.point );

				}

			}

			return false;

		};

		this.mouseupHandler = function ( event ) {

			scope.target = null;
			return false;

		};


		this.touchstartHandler = function ( event, targets ) {

			if ( targets.length > 0 && scope.target != null ) {

				rotateStart.copy( targets[ 0 ].point );

			}

			return false;

		};


		this.touchmoveHandler = function ( event, targets ) {

			if ( targets.length === 0 ) {

				scope.target = null;

			} else {

				var spot = targets[ 0 ];

				if ( spot.object === scope.target ) {

					rotateEnd.copy( spot.point );

					// rotating across whole screen goes 360 degrees around
					if ( rotate( scope.target, rotateStart, rotateEnd ) ) {

						rotateStart.copy( rotateEnd );
						//scope.update();
						scope.dispatchEvent( changeEvent );

					}

				} else {

					// new target
					scope.target = spot.object;
					rotateStart.copy( spot.point );

				}

			}

			return false;

		};


		this.touchendHandler = function ( event ) {

			scope.target = null;

			return false;

		};

		this.reset = function () {

			scope.target = null;

		};

	}

}

export default RotationControl;
