
import { SingleObjectControl } from './SingleObjectControl';
import { SWLUtils } from './SWLUtils';


/**
 * @author doguleez / http://www.doguleez.com
 */
class CameraDistanceControl extends SingleObjectControl {

	constructor( camera ) {

		super( true );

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

	_changeDistance( object, point, start, end, rate ) {

		rate = rate || 1;
		this._v1.subVectors( end, start );

		if ( this._v1.y !== 0 ) {

			let scale = this.getScale( rate );
			if ( this._v1.y > 0 ) scale = 1 / scale;
			this._stretchDistance( object, point, scale );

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
	_stretchDistance( object, point, factor ) {

		// Convert to world coords; point is already in world coords.
		SWLUtils.getWorldCoordinates( object, this._objectWorld );
		SWLUtils.getWorldCoordinates( this.camera, this._cameraWorld );
		this._stretchVector.subVectors( this._objectWorld, this._cameraWorld );
		this._stretchVector.multiplyScalar( factor );


		// New position of camera.
		this._newPosition.addVectors( this._stretchVector, this._objectWorld );

		// The position to which the raycaster point will be moved.
		this._newPoint.subVectors( point, this._objectWorld );
		this._newPoint.add( this._newPosition );

		SWLUtils.computeCameraFrustum( this.camera, this._frustum );
		if ( this._frustum.containsPoint( this._newPoint ) && this._frustum.containsPoint( this._newPosition ) ) {

			this._cameraWorld.subVectors( this._objectWorld, this._stretchVector );
			SWLUtils.setWorldCoordinates( this.camera, this._cameraWorld );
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
	_doStart( event ) {

		console.log( 'doStart' );
		this._startPos.set( event.clientX, event.clientY );

		return true;

	}

	/**
	 *  If this control is not enabled, do nothing.
	 *
	 *  <p>Otherwise, if the object in the first intersection is the same
	 *  as the target, scale the vector from the camera to the target
	 *  by the square of the standard factor, either down (toward) if
	 *  the mouse movement was up (y coordinate increased) or up
	 *  (away) if the mouse movement was down (y coordinate
	 *  decreased).  Record the current mouse position as the starting
	 *  point for the next change event.  Emit a change event for the
	 *  target.
	 *
	 *  <p>Otherwise call the end handler.
	 *
	 *  @param {MouseEvent} A mouse move event.
	 *  @param {Object[]} An array or raycaster intersections
	 *  indicating the controllable objects under the mouse.  Must be
	 *  defined and nonempty.
	 */
	_doChange( event, intersection ) {

		console.log( 'doChange' );
		this._endPos.set( event.clientX, event.clientY );

		if ( this._changeDistance( this._target, intersection.point, this._startPos, this._endPos, 2 ) ) {

			this._startPos.copy( this._endPos );
			return true;

		} else {

			return false;

		}

	}

}

export { CameraDistanceControl };
