
import {

	getWorldCoordinates,
	setWorldCoordinates,
	screenCoordsToWorld,
	computeCameraFrustum,

} from './SWLUtils';


/**
 * @author doguleez / http://www.doguleez.com
 */
class DistanceControl extends THREE.EventDispatcher {
	
	constructor( camera ) {

		super();

		this.camera = camera;

		this.raycaster = new THREE.Raycaster();

		// Set to false to disable this control
		this.enabled = true;

		//
		// internals
		//

		var scope = this;

		var changeEvent = { type: 'change' };
		var startEvent = { type: 'start' };
		var endEvent = { type: 'end' };

		var startPos = new THREE.Vector2();
		var endPos = new THREE.Vector2();

		var v1 = new THREE.Vector3();

		function changeDistance( object, point, start, end, rate ) {

			rate = rate || 1;
			v1.subVectors( end, start );

			if ( v1.y !== 0 ) {

				var scale = getScale( rate );
				if ( v1.y > 0 ) scale = 1 / scale;
				stretchDistance( object, point, scale );

				return true;

			}

			return false;

		}

		var objectWorld = new THREE.Vector3();
		var cameraWorld = new THREE.Vector3();
		var stretchVector = new THREE.Vector3();
		var diffVector =  new THREE.Vector3();
		var newPoint =  new THREE.Vector3();
		var newPosition =  new THREE.Vector3();
		function stretchDistance( object, point, factor ) {

			// Convert to world coords; point is already in world coords.
			getWorldCoordinates( object, objectWorld );
			getWorldCoordinates( scope.camera, cameraWorld );
			stretchVector.subVectors( objectWorld, cameraWorld );
			diffVector.copy( stretchVector );
			stretchVector.multiplyScalar( factor );

			diffVector.sub( stretchVector );

			// The position to which the raycaster point will be moved.
			newPoint.subVectors( point, diffVector );
			newPosition.addVectors( stretchVector, cameraWorld );
			
			var frustum = computeCameraFrustum( camera );
			if ( frustum.containsPoint( newPoint ) && frustum.containsPoint( newPosition ) ) {

				setWorldCoordinates( object, newPosition );
				scope.dispatchEvent( changeEvent );

			}

		}

		//
		// event callbacks - update the camera state
		//

		this.mousedownHandler = function ( event, targets ) {

			if ( targets.length === 0 ) {

				scope.target = null;

			} else {

				var spot = targets[ 0 ];
				scope.target = spot.object;

				startPos.set( event.clientX, event.clientY );

			}

			return false;

		};

		this.mousemoveHandler = function ( event, targets ) {

			if ( targets.length === 0 ) {

				scope.target = null;

			} else {

				var spot = targets[ 0 ];

				if ( spot.object === scope.target ) {

					endPos.set( event.clientX, event.clientY );

					if ( changeDistance( scope.target, spot.point, startPos, endPos, 2 ) ) {

						startPos.copy( endPos );
						scope.dispatchEvent( changeEvent );

					}

				} else {

					// new target
					scope.target = spot.object;
					startPos.set( event.clientX, event.clientY );

				}

			}

			return false;

		};

		this.mouseupHandler = function ( event ) {

			scope.target = null;

			return false;

		};

		var temp2 = new THREE.Vector2();
		this.touchstartHandler = function ( event, targets ) {

			if ( targets.length === 0 ) {

				scope.target = null;

			} else {

				var spot = targets[ 0 ];
				scope.target = spot.object;

				temp2.set( event.touches[ 0 ].pageX - event.touches[ 1 ].pageX,
						   event.touches[ 0 ].pageY - event.touches[ 1 ].pageY );

				startPos.set( 0, - temp2.length() );

			}

			return false;

		};


		this.touchmoveHandler = function ( event, targets ) {

			if ( targets.length === 0 ) {

				scope.target = null;

			} else {

				var spot = targets[ 0 ];

				if ( spot.object === scope.target ) {

					temp2.set( event.touches[ 0 ].pageX - event.touches[ 1 ].pageX,
							   event.touches[ 0 ].pageY - event.touches[ 1 ].pageY );
					endPos.set( 0, - temp2.length() );

					if ( changeDistance( scope.target, spot.point, startPos, endPos ) ) {

						startPos.copy( endPos );
						scope.dispatchEvent( changeEvent );

					}

				} else {

					// new target
					scope.target = spot.object;
					startPos.set( event.touches[ 0 ].clientX,
								  event.touches[ 0 ].clientY );

				}

			}

			return false;

		};


		this.touchendHandler = function ( event ) {

			scope.target = null;

			return false;

		};


		function getScale( rate ) {

			rate = rate || 1.0; // scope.zoomSpeed;
			return Math.pow( 0.95, rate );

		}

		this.mousewheelHandler = function ( event, targets ) {

			if ( targets.length === null ) return;

			var target = targets[ 0 ];

			if ( event.deltaY !== 0 ) {

				var scale = getScale();
				if ( event.deltaY < 0 ) scale = 1 / scale;
				stretchDistance( target.object, target.point, scale );

			}

			return false;

		};

		this.reset = function () {

			scope.target = null;

		};

	}

}

export default DistanceControl;
