/**
 * @author doguleez / http://www.doguleez.com
 */

import ObjectControl from './ObjectControl';
import SWLUtils from './SWLUtils';

/**
 *  Control to move a target object relative to the camera based on
 *  change in pointer position (position of the mouse or of the first
 *  touch).  It works by changing the direction from the camera to the
 *  target according to how the pointer moves.
 */
class DirectionControl extends ObjectControl {

	/**
	 *  Constructor.
	 *
	 *  @param {THREE.PerspectiveCamera} camera The camera around
	 *  which the target object will be rotated.
	 */
	constructor( camera ) {

		super();

		this._camera = camera;

		// Set this variable to false to disable this control
		this.enabled = true;

		//
		// Internals
		//

		// Target object
		this._target = null;

		// Start position for a move - projection of position of
		// previous event on target.
		this._startPos = new THREE.Vector3();

		// Temporaries created once here so we don't need to create
		// them everytime we need to use them.

		// End position of a move, world coordinates (projection of
		// event position on target at time of move.
		this._endPos = new THREE.Vector3();

		// Vector from camera to target, move start position, and move
		// end position, world coordinatese.
		this._v0 = new THREE.Vector3();
		this._v1 = new THREE.Vector3();
		this._v2 = new THREE.Vector3();

		// Spherical coordinates for _v1, _v2, _v3.
		this._s0 = new THREE.Spherical();
		this._s1 = new THREE.Spherical();
		this._s2 = new THREE.Spherical();

		// World coordinates of target and camera.
		this._targetWorld = new THREE.Vector3();
		this._cameraWorld = new THREE.Vector3();

	}

	/**
	 *  Find the spherical angles relative to the camera from the
	 *  position of the previous event to the position for this event.
	 *  Move the current target by adding these angles to its current
	 *  spherical angles relative to the camera.
	 */
	_changeDirection() {

		SWLUtils.getWorldCoordinates( this._target, this._targetWorld );
		SWLUtils.getWorldCoordinates( this._camera, this._cameraWorld );

		this._v0.subVectors( this._targetWorld, this._cameraWorld );
		this._v1.subVectors( this._startPos, this._cameraWorld );
		this._v2.subVectors( this._endPos, this._cameraWorld );

		this._s0.setFromVector3( this._v0 );
		this._s1.setFromVector3( this._v1 );
		this._s2.setFromVector3( this._v2 );

		this._s0.phi += this._s2.phi - this._s1.phi;
		this._s0.theta += this._s2.theta - this._s1.theta;

		this._targetWorld.setFromSpherical( this._s0 );
		this._targetWorld.add( this._cameraWorld );
		SWLUtils.setWorldCoordinates( this._target, this._targetWorld );

		return true;

	}

	/**
	 *  It this control is enabled, set the object in the first
	 *  (zero-th) intersection as the target and set the intersection
	 *  point as the start position for a future move.  Send a start
	 *  event for this new target.
	 *
	 *  @param {Object[]} intersections Array of raycaster
	 *  intersections for possible target objects.  Must be defined
	 *  and nonempty.
	 */
	startHandler( event, intersections ) {

		if ( ! this.enabled ) return;

		let spot = intersections[ 0 ];
		this._target = spot.object;

		this._startPos.copy( spot.point );

		this.dispatchEvent( { type: 'start', objects: [ this._target ] } );

	}

	/**
	 *  If this control is enabled:
	 *
	 *  <ul>
	 *
	 *    <li>If the object in the first intersection is not same as
	 *    the current target, set that object as the current target
	 *    and set the intersection point as the start position, as in
	 *    <code>startHandler</code>.  Emit an end event for the old
	 *    target and a start event for the new one.
	 *
	 *    <li>If the object in the first intersection is the same as
	 *    the target, rotate it around the camera by the angle between
	 *    the vector from the camera to the start position and the
	 *    vector from the camera to this new intersection point.  Emit
	 *    a change event for the target.
	 *
	 *  </ul>
	 *
	 *  @param {Object[]} intersections Array of raycaster
	 *  intersections for possible target objects.  Must be defined
	 *  and nonempty.
	 */
	changeHandler( event, intersections ) {

		if ( ! this.enabled ) return;

		let spot = intersections[ 0 ];
		if ( spot.object === this._target ) {

			this._endPos.copy( spot.point );

			if ( this._changeDirection() ) {

				this._startPos.copy( this._endPos );
				this.dispatchEvent( { type: 'change', objects: [ this._target ] } );

			}

		} else {

			if ( this._target ) {

				this.dispatchEvent( { type: 'end', objects: [ this._target ] } );

			}

			// new target
			this._target = spot.object;
			this._startPos.copy( spot.point );

			this.dispatchEvent( { type: 'start', objects: [ this._target ] } );

		}

	}


	/**
	 *  Called when this control is in a control set that becomes
	 *  inactive due to a change of mouse buttons or touches.
	 *
	 *  <code>The currently controlled object and the rotation
	 *  starting point are cleared. An "end" event for the controlled
	 *  object is dispatched.
	 */
	endHandler() {

		if ( ! this.enabled ) return;

		if ( this._target ) {

			this.dispatchEvent( { type: 'end', objects: [ this._target ] } );

		}

		this._target = null;
		this._startPos.set( 0, 0, 0 );

	}

}

export default DirectionControl;
