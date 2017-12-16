
import ObjectControl from './ObjectControl';
import SWLUtils from './SWLUtils';


/**
 * @author doguleez / http://www.doguleez.com
 */
class DistanceControl extends ObjectControl {

	constructor( camera ) {

		super();

		this.camera = camera;

		this.raycaster = new THREE.Raycaster();

		// Set to false to disable this control
		this.enabled = true;

		//
		// internals
		//

		this._startPos = new THREE.Vector2();
		this._endPos = new THREE.Vector2();

		this._v1 = new THREE.Vector3();

		this._objectWorld = new THREE.Vector3();
		this._cameraWorld = new THREE.Vector3();
		this._stretchVector = new THREE.Vector3();
		//this._diffVector = new THREE.Vector3();
		this._newPoint = new THREE.Vector3();
		this._newPosition = new THREE.Vector3();
		this._frustum = new THREE.Frustum();
		this._temp2 = new THREE.Vector2();

	}

	changeDistance( object, point, start, end, rate ) {

		rate = rate || 1;
		this._v1.subVectors( end, start );

		if ( this._v1.y !== 0 ) {

			let scale = this.getScale( rate );
			if ( this._v1.y > 0 ) scale = 1 / scale;
			this.stretchDistance( object, point, scale );

			return true;

		}

		return false;

	}


	/**
	 *  Multiply the vector from the camera to
	 *  <code>object.position</code> by the given <code>factor</code>
	 *  and move <code>object</code> to the corresponding new
	 *  position.  But only do this if the position given by
	 *  <code>point</code> on <code>object</code> is moved to a new
	 *  position that is still in the camera frustum.  (This
	 *  limitation is to prevent the object from being moved to a
	 *  position where a raycaster will no longer find it and it can
	 *  no longer be controlled.)
	 *
	 *  @param {THREE.Object3D} object - object to move.
	 *  @param {number} factor - scalar factor by which to multiply
	 *  the vector from camera to <code>object</code>.
	 *  @param {THREE.Vector3} point - a point in world coordinates.
	 *  If the stretch would move this point, relative to the
	 *  <code>object</code> position, to a point outside the camera
	 *  frustum, the stretch will not be performed.
	 */
	stretchDistance( object, point, factor ) {

		// Convert to world coords; point is already in world coords.
		SWLUtils.getWorldCoordinates( object, this._objectWorld );
		SWLUtils.getWorldCoordinates( this.camera, this._cameraWorld );
		this._stretchVector.subVectors( this._objectWorld, this._cameraWorld );
		this._stretchVector.multiplyScalar( factor );


		// New position of object.
		this._newPosition.addVectors( this._stretchVector, this._cameraWorld );

		// The position to which the raycaster point will be moved.
		this._newPoint.subVectors( point, this._objectWorld );
		this._newPoint.add( this._newPosition );

		SWLUtils.computeCameraFrustum( this.camera, this._frustum );
		if ( this._frustum.containsPoint( this._newPoint ) && this._frustum.containsPoint( this._newPosition ) ) {

			SWLUtils.setWorldCoordinates( object, this._newPosition );
			this.dispatchEvent( { type: 'change', objects: [ object ] } );

		}

	}


	/**
	 *  @returns the amount to scale at the given rate (0.95^{rate},
	 *  empirically determined.
	 */
	getScale( rate ) {

		rate = rate || 1.0;
		return Math.pow( 0.95, rate );

	}

	/**
	 *  Set the target to <code>null</code> on leaving the control.
	 */
	endHandler() {

		this._target = null;

	}

}


/**
 *  Control the distance of a target object from the camera using
 *  mouse movement.  If the mouse moves up, the object moves closer
 *  (and gets bigger) until the mouse is no longer on the target.  If
 *  the mouse moves down, the object moves away and get smaller.
 */
class DistanceMouseControl extends DistanceControl {

	/**
	 *  Constructor.
	 *
	 *  @param {THREE.PerspectiveCamera} camera The camera toward or
	 *  away from which the control will move the target object.
	 */
	constructor( camera ) {

		super( camera );

	}

	/**
	 *  If this control is not enabled, do nothing.  Otherwise, set
	 *  the object in the first intersection as the target.  Record
	 *  the mouse position on screen as the starting point for a
	 *  future change event.  Emit a start event for the target.
	 *
	 *  @param {MouseEvent} A mouse event.
	 *  @param {Object[]} An array or raycaster intersections
	 *  indicating the controllable objects under the mouse.  Must be
	 *  defined and nonempty.
	 */
	startHandler( event, intersections ) {

		if ( ! this.enabled ) return;

		let spot = intersections[ 0 ];
		this._target = spot.object;

		this._startPos.set( event.clientX, event.clientY );

		this.dispatchEvent( { type: 'start', objects: [ this._target ] } );

		return false;

	}

	/**
	 *  If this control is not enabled, do nothing.  Otherwise:
	 *
	 *  <ul>
	 *
	 *    <li> If the object in the first intersection is the same as
	 *    the target, scale the vector from the camera to the target
	 *    by the square of the standard factor, either down (toward)
	 *    if the mouse movement was up (y coordinate increased) or up
	 *    (away) if the mouse movement was down (y coordinate
	 *    decreased).  Record the current mouse position as the
	 *    starting point for the next change event.  Emit a change
	 *    event for the target.
	 *
	 *    <li>Otherwise set the object in the first intersection as
	 *    the new target.  Emit an end event for the old target and a
	 *    start event for the new one.  Record the current mouse
	 *    position as the starting point for the next change event.
	 *
	 *  </ul>
	 *
	 *  @param {MouseEvent} A mouse move event.
	 *  @param {Object[]} An array or raycaster intersections
	 *  indicating the controllable objects under the mouse.  Must be
	 *  defined and nonempty.
	 */
	changeHandler( event, intersections ) {

		if ( ! this.enabled ) return;

		let spot = intersections[ 0 ];

		if ( spot.object === this._target ) {

			this._endPos.set( event.clientX, event.clientY );

			if ( this.changeDistance( this._target, spot.point, this._startPos, this._endPos, 2 ) ) {

				this._startPos.copy( this._endPos );
				this.dispatchEvent( { type: 'change', objects: [ this._target ] } );

			}

		} else {

			// new target
			this.dispatchEvent( { type: 'end', objects: [ this._target ] } );

			this._target = spot.object;
			this._startPos.set( event.clientX, event.clientY );
			this.dispatchEvent( { type: 'start', objects: [ this._target ] } );

		}

		return false;

	}

}


/**
 *  A control that scales the distance between the camera and a target
 *  object based on a pinch gesture.  Requires at least a two-finger
 *  touch to use and only the first two fingers matter if there are
 *  more.
 */
class DistanceTouchControl extends DistanceControl {

	constructor( camera ) {

		super( camera );

	}


	/**
	 *  It this control is not enabled, do nothing.  Otherwise, set
	 *  the object in the first (zero-th) intersection as the target
	 *  and remember the distance between the first two touches as the
	 *  starting distance for a future scaling.  Send a start event
	 *  for the new target.
	 *
	 *  @param {TouchEvent} event Must be a touch event with at least
	 *  two touches.
	 *
	 *  @param {Object[]} intersections Array of raycaster
	 *  intersections for possible target objects.  Must be defined
	 *  and nonempty.
	 */
	startHandler( event, intersections ) {

		if ( ! this.enabled ) return;

		const spot = intersections[ 0 ];
		this._target = spot.object;

		this._temp2.set( event.touches[ 0 ].pageX - event.touches[ 1 ].pageX,
						 event.touches[ 0 ].pageY - event.touches[ 1 ].pageY );

		this._startPos.set( 0, - this._temp2.length() );

		this.dispatchEvent( { type: 'start', objects: [ this._target ] } );

		return false;

	}

	/**
	 *  If this control is not enabled, do nothing.  Otherwise:
	 *
	 *  If the object in the first intersection is not the same as the
	 *  current target, send an end event for the old target and then
	 *  proceed as in <code>startHandler</code>.
	 *
	 *  If the object in the first intersection is the same as the
	 *  current target, find the distance between the first two
	 *  touches and scale the distance from the camera either up or
	 *  down, depending on whether the distance between touches has
	 *  increased or decreased.  Emit a change event.
	 *
	 *  @param {TouchEvent} event Must be a touch event with at least
	 *  two touches.
	 *
	 *  @param {Object[]} intersections Array of raycaster
	 *  intersections for possible target objects.  Must be defined
	 *  and nonempty.
	 */
	changeHandler( event, intersections ) {

		if ( ! this.enabled ) return;

		const spot = intersections[ 0 ];

		if ( spot.object === this._target ) {

			this._temp2.set( event.touches[ 0 ].pageX - event.touches[ 1 ].pageX,
							 event.touches[ 0 ].pageY - event.touches[ 1 ].pageY );
			this._endPos.set( 0, - this._temp2.length() );

			if ( this.changeDistance( this._target, spot.point, this._startPos, this._endPos, 1.5 ) ) {

				this._startPos.copy( this._endPos );
				this.dispatchEvent( { type: 'change', objects: [ this._target ] } );

			}

		} else {

			this.dispatchEvent( { type: 'end', objects: [ this._target ] } );

			// new target
			this._target = spot.object;
			this._startPos.set( event.touches[ 0 ].clientX, event.touches[ 0 ].clientY );

			this.dispatchEvent( { type: 'start', objects: [ this._target ] } );

		}

		return false;

	}

}


/**
 *  Control to scale the distance between its target object and the
 *  camera using mouse wheel events..
 */
class DistanceWheelControl extends DistanceControl {

	/**
	 *  Constructor.  Just calls the constructor for DistanceControl.
	 *
	 *  @param {THREE.PerspectiveCamera} camera The camera relative to
	 *  which we scale distance.
	 */
	constructor( camera ) {

		super( camera );

	}

	/**
	 *  Same as <code>changeHandler</code>.
	 */
	startHandler( event, intersections ) {

		if ( ! this.enabled ) return;

		this.changeHandler( event, intersections );

	}

	/**
	 *  Scale the vector from the camera to the object in the first
	 *  intersection up or down by the value returned by
	 *  <code>getScale</code>, provided that the stretch leaves the
	 *  intersection point inside the camera frustum.
	 *
	 *  @param {WheelEvent} event  A mouse wheel event.
	 *  @param {Object[]} intersections An array of raycaster
	 *  intersections indicating the controllable objects under the
	 *  mouse position.  The array must be defined and nonempty.
	 */
	changeHandler( event, intersections ) {

		if ( ! this.enabled ) return;

		let intersection = intersections[ 0 ];

		if ( event.deltaY !== 0 ) {

			let scale = this.getScale();
			if ( event.deltaY < 0 ) scale = 1 / scale;
			this.stretchDistance( intersection.object, intersection.point, scale );

		}

		return false;

	}

}

export { DistanceMouseControl, DistanceTouchControl, DistanceWheelControl };
