/**
 * @author doguleez / http://www.doguleez.com
 */

import { getWorldCoordinates, setWorldCoordinates, screenCoordsToWorld, } from './SWLUtils';

class DirectionControl extends THREE.EventDispatcher {

	constructor( camera, renderer ) {

		super();

		this.camera = camera;
		this.renderer = renderer;

		// Set to false to disable this control
		this.enabled = true;

		//
		// internals
		//

		var scope = this;

		var changeEvent = { type: 'change' };
		var startEvent = { type: 'start' };
		var endEvent = { type: 'end' };

		var startPos = new THREE.Vector3();
		var endPos = new THREE.Vector3();

		var v0 = new THREE.Vector3();
		var v1 = new THREE.Vector3();
		var v2 = new THREE.Vector3();
		var s0 = new THREE.Spherical();
		var s1 = new THREE.Spherical();
		var s2 = new THREE.Spherical();

		var objectWorld = new THREE.Vector3();
		var cameraWorld = new THREE.Vector3();
		
		function changeDirection( camera, object, start, end, scale ) {

			scale = scale || 1;

			getWorldCoordinates( object, objectWorld );
			getWorldCoordinates( camera, cameraWorld );

			v0.subVectors( objectWorld, cameraWorld );
			v1.subVectors( start, cameraWorld );
			v2.subVectors( end, cameraWorld );

			s0.setFromVector3( v0 );
			s1.setFromVector3( v1 );
			s2.setFromVector3( v2 );

			s0.phi += scale * ( s2.phi - s1.phi );
			s0.theta += scale * ( s2.theta - s1.theta );

			objectWorld.setFromSpherical( s0 );
			objectWorld.add( cameraWorld );
			setWorldCoordinates( object, objectWorld );

			return true;

		}


		//
		// event callbacks - update the camera state
		//

		var tempV2 = new THREE.Vector2();

		this.mousedownHandler = function ( event, targets ) {

			if ( targets.length === 0 ) {

				scope.target = null;

			} else {

				var spot = targets[ 0 ];
				scope.target = spot.object;
				tempV2.set( event.clientX, event.clientY );
				startPos.copy( screenCoordsToWorld( tempV2, scope.camera, scope.renderer ) );

			}

			return false;

		};


		this.mousemoveHandler = function ( event, targets ) {

			if ( targets.length === 0 ) {

				scope.target = null;

			} else {

				var spot = targets[ 0 ];
				if ( spot.object === scope.target ) {

					tempV2.set( event.clientX, event.clientY );
					endPos.copy( screenCoordsToWorld( tempV2, scope.camera, scope.renderer ) );

					if ( changeDirection( scope.camera, scope.target, startPos, endPos ) ) {

						startPos.copy( endPos );
						scope.dispatchEvent( changeEvent );

					}

				} else {

					// new target
					scope.target = spot.object;
					tempV2.set( event.clientX, event.clientY );
					startPos.copy( screenCoordsToWorld( tempV2, scope.camera, scope.renderer ) );

				}

			}

			return false;

		};

		this.mouseupHandler = function ( event ) {

			scope.target = null;

			return false;

		};


		this.touchstartHandler = function ( event, targets ) {

			if ( targets.length === 0 ) {

				scope.target = null;

			} else {

				var spot = targets[ 0 ];
				scope.target = spot.object;

				tempV2.set( event.touches[ 1 ].clientX, event.touches[ 1 ].clientY );

				startPos.copy( screenCoordsToWorld( tempV2, scope.camera, scope.renderer ) );

			}

			return false;

		};


		this.touchmoveHandler = function ( event, targets ) {

			if ( targets.length === 0 ) {

				scope.target = null;

			} else {

				var spot = targets[ 0 ];

				if ( spot.object === scope.target ) {

					tempV2.set( event.touches[ 1 ].pageX,
								event.touches[ 1 ].pageY );
					endPos.copy( screenCoordsToWorld( tempV2, scope.camera, scope.renderer ) );

					if ( changeDirection( scope.camera, scope.target,
										  startPos, endPos, 2 ) ) {

						startPos.copy( endPos );
						scope.dispatchEvent( changeEvent );

					}

				} else {

					// new target
					scope.target = spot.object;

					tempV2.set( event.touches[ 1 ].clientX, event.touches[ 1 ].clientY );
					startPos.copy( screenCoordsToWorld( tempV2, scope.camera, scope.renderer ) );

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

export default DirectionControl;
