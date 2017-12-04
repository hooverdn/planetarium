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

import SWLUtils from './SWLUtils';

class RotationControl extends THREE.EventDispatcher {

	constructor() {

		super();

		// Set to false to disable this control
		this.enabled = true;

		//
		// internals
		//

		this._rotateStart = new THREE.Vector3();
		this._rotateEnd = new THREE.Vector3();

		// these are essentially temporary variables so we don't
		// always have to create and destroy them
		this._startLocal = new THREE.Vector3();
		this._endLocal = new THREE.Vector3();
		this._v1 = new THREE.Vector3();
		this._v2 = new THREE.Vector3();
		this._q = new THREE.Quaternion();

	}

	// internal

	_rotate( object, start, end ) {

		let pos = object.position;

		// convert start and end to object-local
		SWLUtils.worldCoordinatesToLocal( object, start, this._startLocal );
		SWLUtils.worldCoordinatesToLocal( object, end, this._endLocal );

		this._v1.subVectors( this._startLocal, pos );
		this._v1.normalize();
		this._v2.subVectors( this._endLocal, pos );
		this._v2.normalize();

		this._q.setFromUnitVectors( this._v1, this._v2 );
		var sinHalfAngle = Math.sqrt( 1 - this._q.w * this._q.w );
		if ( sinHalfAngle > 1 / ( 2 << 62 ) ) {

			object.quaternion.premultiply( this._q );
			return true;

		}

		return false;

	}


	mousedownHandler( event, targets ) {

		if ( ! this.enabled ) return false;

		var spot = targets[ 0 ];
		this._target = spot.object;

		if ( this._target != null ) {

			this._rotateStart.copy( spot.point );

		}

		this.dispatchEvent( { type: 'start', objects: [ this._target ] } );
		return false;

	}


	mousemoveHandler( event, targets ) {

		if ( targets.length === 0 ) {

			this._target = null;

		} else {

			var spot = targets[ 0 ];
			if ( spot.object === this._target ) {

				this._rotateEnd.copy( spot.point );

				if ( this._rotate( this._target, this._rotateStart, this._rotateEnd ) ) {

					this._rotateStart.copy( this._rotateEnd );
					this.dispatchEvent( { type: 'change', objects: [ this._target ] } );

				}

			} else {

				this._target = spot.object;
				this._rotateStart.copy( spot.point );

			}

		}

		return false;

	}

	/**
	 *  Same as <code>mousedownHandler</code>.
	 */
	mouseupHandler( event ) {

		return this.mousedownHandler( event );

	}


	touchstartHandler( event, targets ) {

		if ( targets.length > 0 ) {

			this._target = targets[ 0 ].object;
			this._rotateStart.copy( targets[ 0 ].point );

		}

		return false;

	}


	touchmoveHandler( event, targets ) {

		if ( targets.length === 0 ) {

			this._target = null;

		} else {

			var spot = targets[ 0 ];

			if ( spot.object === this._target ) {

				this._rotateEnd.copy( spot.point );

				// rotating across whole screen goes 360 degrees around
				if ( this._rotate( this._target, this._rotateStart, this._rotateEnd ) ) {

					this._rotateStart.copy( this._rotateEnd );
					this.notify( 'change ', this._targets[ 0 ] );

				}

			} else {

				// new target
				this._target = spot.object;
				this._rotateStart.copy( spot.point );

			}

		}

		return false;

	}


	touchendHandler( event ) {

		return this.touchstartHandler( event );

	}

	reset() {

		this._target = null;
		this._rotateStart.set( 0, 0, 0 );
		this._rotateEnd.set( 0, 0, 0 );

	}

}

export default RotationControl;
