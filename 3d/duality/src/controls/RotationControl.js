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

import ObjectControl from './ObjectControl';
import SWLUtils from './SWLUtils';

/**
 *  Control to rotate an object by dragging mouse or touch over it.
 *  The goal is to rotate the object so that the same point on the
 *  object stays under the mouse or touch.
 */
class RotationControl extends ObjectControl {

	constructor() {

		super();

		// Set to false to disable this control
		this.enabled = true;

		//
		// internals
		//

		this._target = null;
		this._rotateStart = new THREE.Vector3();

		// these are essentially temporary variables so we don't
		// always have to create and destroy them
		this._rotateEnd = new THREE.Vector3();
		this._startLocal = new THREE.Vector3();
		this._endLocal = new THREE.Vector3();
		this._v1 = new THREE.Vector3();
		this._v2 = new THREE.Vector3();
		this._q = new THREE.Quaternion();

	}

	// internal

	/**
	 *  Rotate the object by the angle between <code>start</code> and
	 *  <code>end</code> positions, in polar coordinates.  The object
	 *  will be rotated so that the unit vector from
	 *  <code>object.position</code> toward <code>start</code> is
	 *  moved to the unit vector from <code>object.position</code>
	 *  toward <code>end</code>.
	 *
	 *  <p>Unless the rotation is too small, in which case it will be
	 *  skipped and this method will return false.  In that case, the
	 *  calling code is expected to save the <code>start</code> point
	 *  and try again later if the desired <code>end</code> point
	 *  changes.
	 *
	 *  @param object {THREE.Object3D} - the object to rotate.
	 *  @param start {THREE.Vector3} - starting point of the rotation.
	 *  @param end {THREE.Vector3} - ending point of the rotation.
	 *
	 *  @returns {boolean} <code>true</code> if the object is actually
	 *  rotated, <code>false</code> if the implied rotation is too
	 *  small to be worth making.
	 */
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


	/**
	 *  Set the first object (object nearest the camera) in an array
	 *  of raycaster intersections as the object to be rotated and use
	 *  the point at which the ray intersects it as the starting point
	 *  of a potential rotation.  Dispatch an event <code>{ type:
	 *  'start', objects: [ object ] }</code> indicating that this
	 *  object is now the targeted object of this control.
	 *
	 *  <p>Does nothing if the control is not enabled.
	 *
	 *  @param event {MouseEvent} - the event being handled.  Not used.
	 *  @param intersections {Object[]} - a nonempty array of raycaster intersections.
	 *
	 *  @returns <code>false</code>.
	 */
	startHandler( event, intersections ) {

		if ( ! this.enabled ) return false;

		var spot = intersections[ 0 ];
		this._target = spot.object;
		this._rotateStart.copy( spot.point );

		this.dispatchEvent( { type: 'start', objects: [ this._target ] } );
		return false;

	}

	/**
	 *  What the control does is determined by the object and point in
	 *  first member of <code>intersections</code>, which is a list of
	 *  raycaster intersections.
	 *
	 *  <ol>

	 *    <li> If the object is the same as the currently controlled
	 *      object, then we attempt to rotate the object from the
	 *      saved starting point to the current point.  If the
	 *      rotation is done, an event of type "change" for this
	 *      object is dispatched and the current point becomes the
	 *      starting point for the next rotation.  If the rotation is
	 *      not done, we leave the starting point unchanged and send
	 *      no events.
	 *
	 *    <li> If the object is different from the one currently
	 *      controlled, then the new object becomes the controlled
	 *      object and the new point the starting point for a future
	 *      rotation.an "end" event is sent for the old object and a
	 *      "start" event for the new one.
	 *
	 *  </ol>
	 *
	 *  @param event {MouseEvent} - the event being handled.  Not used.
	 *  @param intersections {Object[]} - an array of raycaster
	 *  intersections.  The 3-D object in the first (nearest)
	 *  intersection is taken as the object to be controlled and the
	 *  position in that intersection as the point to use as the end
	 *  point of the current rotation or the start point of the next
	 *  one.
	 *
	 *  @returns <code>false</code>.
	 */
	changeHandler( event, intersections ) {

		var spot = intersections[ 0 ];
		if ( spot.object === this._target ) {

			this._rotateEnd.copy( spot.point );

			if ( this._rotate( this._target, this._rotateStart, this._rotateEnd ) ) {

				this._rotateStart.copy( this._rotateEnd );
				this.dispatchEvent( { type: 'change', objects: [ this._target ] } );

			}

		} else {

			if ( this._target ) {

				this.dispatchEvent( { type: 'end', objects: [ this._target ] } );

			}
			this._target = spot.object;
			this._rotateStart.copy( spot.point );
			this.dispatchEvent( { type: 'start', objects: [ this._target ] } );

		}

		return false;

	}


	/**
	 *  Called when this control is in a control set that becomes
	 *  inactive due to a change of mouse buttons or touches.
	 *
	 *  <code>The currently controlled object and the rotation
	 *  starting point are cleared. An "end" event for the controlled
	 *  object is dispatched.
	 */
	endHandler( event ) {

		if ( this._target ) {

			this.dispatchEvent( { type: 'end', objects: [ this._target ] } );

		}

		this._target = null;
		this._rotateStart.set( 0, 0, 0 );

	}

}

export default RotationControl;
