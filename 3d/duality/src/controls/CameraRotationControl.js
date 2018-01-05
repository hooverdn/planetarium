/**
 * @author doguleez / http://www.doguleez.com
 */

import { Quaternion, Vector2, Vector3 } from 'three.js';
import { TargetlessControl } from './TargetlessControl';
import { SWLUtils } from '../utils/SWLUtils';
import { POINTER } from '../utils/PointerUtils';

/**
 *  Control to rotate the camera based on change of object relative to
 *  the camera based on change in pointer position (position of the
 *  mouse or of the first touch).  It works by rotating
 *  the camera in by the negative in the change in direction to the pointer.
 */
class CameraRotationControl extends TargetlessControl {

	/**
	 *  Constructor.
	 *
	 *  @param {THREE.PerspectiveCamera} camera The camera around
	 *  which the target object will be rotated.
	 */
	constructor( camera, screenWidth, screenHeight, noRoll, noLoop ) {

		super( [ 'mouse' ], true );

		this._camera = camera;
		this._screenWidth = screenWidth;
		this._screenHeight = screenHeight;
		this._noRoll = noRoll === undefined ? true : !! noRoll;
		this._noLoop = noLoop === undefined ? true : !! noLoop;

		//
		// Internals
		//

		// Start position for a move - projection of position of
		// previous event on target.
		this._startPos = new Vector2();

		// End position of a move, world coordinates (projection of
		// event position on target at time of move.
		this._endPos = new Vector2();

	}

	/**
	 *  Find the spherical angles relative to the camera from the
	 *  position of the previous event to the position for this event.
	 *  Move the current target by adding these angles to its current
	 *  spherical angles relative to the camera.
	 */
	// _changeDirection() {

	// 	SWLUtils.getWorldCoordinates( this._target, this._targetWorld );
	// 	SWLUtils.getWorldCoordinates( this._camera, this._cameraWorld );

	// 	this._v0.subVectors( this._endPos, this._startPos );
	// 	this._v1.subVectors( this._targetWorld, this._cameraWorld ).normalize();
	// 	this._v0.projectOnPlane( this._v1 );

	// 	this._v0.multiplyScalar( 1.5 );
	// 	this._cameraWorld.sub( this._v0 );
	// 	SWLUtils.setWorldCoordinates( this._camera, this._cameraWorld );

	// 	return true;

	// }


	/**
	 *  Save the intersection point as the start position for a future
	 *  move.
	 *
	 *  @param {Event} event The event being handled (not used).
	 *  @param {Object} intersection The raycaster intersection of the
	 *  event position with the control target.
	 *
	 *  @return {boolean} Whether the operation succeeded.  Always true.
	 */
	_doStart( event ) {

		POINTER.getEventPosition( event, this._startPos );
		return true;

	}

	/**
	 *  Rotate the camera by the angle between the vectors
	 *  camera-start point and camera-current point.  Optionally
	 *  restrain the rotation so that the camera is always pointing up
	 *  (no roll) and never goes beyond straight up or straight down.
	 *
	 *  @param {Event} event The event being handled (not used).
	 *  @param {Object} intersection The raycaster intersection
	 *  indicating the point under the mouse on the target object.
	 *
	 *  @return {boolean} Whether a rotation actually took place.
	 */
	_doChange( event ) {


		POINTER.getEventPosition( event, this._endPos );
		let success = this._rotateCamera();

		this._startPos.copy( this._endPos );
		return success;

	}

}

CameraRotationControl.prototype._rotateCamera = function () {

	// Local variables for _rotateCamera - persistent so we don't have
	// to re-create them each time.

	let q = new Quaternion();
	let startUnprojected = new Vector3();
	let endUnprojected = new Vector3();

	return function () {

		SWLUtils.screenCoordinatesToWorld(

			this._startPos,
			this._screenWidth,
			this._screenHeight,
			this._camera,
			startUnprojected

		);

		SWLUtils.screenCoordinatesToWorld(

			this._endPos,
			this._screenWidth,
			this._screenHeight,
			this._camera,
			endUnprojected

		);

		SWLUtils.worldCoordinatesToLocal(

			this._camera,
			startUnprojected,
			startUnprojected

		);

		SWLUtils.worldCoordinatesToLocal(

			this._camera,
			endUnprojected,
			endUnprojected

		);

		startUnprojected.sub( this._camera.position ).normalize();
		endUnprojected.sub( this._camera.position ).normalize();
		q.setFromUnitVectors( endUnprojected, startUnprojected );

		this._camera.quaternion.premultiply( q );

		// keep camera pointing up by eliminating roll
		// XXX: should this be optional?
		if ( this._noRoll ) {

			this._camera.rotation.z = 0;

		}
		if ( this._noLoop ) {

			let rx = this._camera.rotation.x;
			this._camera.rotation.x =
				Math.min( Math.max( rx, - 0.999 * Math.PI / 2 ), 0.999 * Math.PI / 2 );

		}

		return true;

	};

}();



export { CameraRotationControl };
