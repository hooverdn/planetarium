
import SWLUtils from './SWLUtils';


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
		this._newPoint.subVectors( point, this._objectWorld);
		this._newPoint.add( this._newPosition );

		SWLUtils.computeCameraFrustum( this.camera, this._frustum );
		if ( this._frustum.containsPoint( this._newPoint ) && this._frustum.containsPoint( this._newPosition ) ) {

			SWLUtils.setWorldCoordinates( object, this._newPosition );
			this.dispatchEvent( { type: 'change', objects: [ object ] } );

		}

	}

	//
	//  Mouse event handlers
	//

	mousedownHandler( event, targets ) {

		let spot = targets[ 0 ];
		this._target = spot.object;

		this._startPos.set( event.clientX, event.clientY );

		return false;

	}

	mousemoveHandler( event, targets ) {

		let spot = targets[ 0 ];

		if ( spot.object === this._target ) {

			this._endPos.set( event.clientX, event.clientY );

			if ( this.changeDistance( this._target, spot.point, this._startPos, this._endPos, 2 ) ) {

				this._startPos.copy( this._endPos );
				this.dispatchEvent( { type: 'change', objects: [ this._target ] } );

			}

		} else {

			// new target
			this._target = spot.object;
			this._startPos.set( event.clientX, event.clientY );

		}

		return false;

	}


	mouseupHandler( event ) {

		this._target = null;

		return false;

	}

	//
	// Touch event handlers
	//

	touchstartHandler( event, targets ) {

		if ( targets.length === 0 ) {

			this._target = null;

		} else {

			let spot = targets[ 0 ];
			this._target = spot.object;

			this._temp2.set( event.touches[ 0 ].pageX - event.touches[ 1 ].pageX,
							 event.touches[ 0 ].pageY - event.touches[ 1 ].pageY );

			this._startPos.set( 0, - this._temp2.length() );

		}

		return false;

	}


	touchmoveHandler( event, targets ) {

		let spot = targets[ 0 ];

		if ( spot.object === this._target ) {

			this._temp2.set( event.touches[ 0 ].pageX - event.touches[ 1 ].pageX,
							 event.touches[ 0 ].pageY - event.touches[ 1 ].pageY );
			this._endPos.set( 0, - this._temp2.length() );

			if ( this.changeDistance( this._target, spot.point, this._startPos, this._endPos, 1.5 ) ) {

				this._startPos.copy( this._endPos );
				this.dispatchEvent( { type: 'change', objects: [ this._target ] } );

			}

		} else {

			// new target
			this._target = spot.object;
			this._startPos.set( event.touches[ 0 ].clientX, event.touches[ 0 ].clientY );

		}

		return false;

	}


	touchendHandler( event, targets ) {

		return touchstartHandler( event, targets );

	}


	/**
	 *  @returns the amount to scale at the given rate (0.95^{rate},
	 *  empirically determined.
	 */
	getScale( rate ) {

		rate = rate || 1.0;
		return Math.pow( 0.95, rate );

	}


	//
	// Wheel event handler
	//
	
	wheelHandler( event, targets ) {

		if ( targets.length === null ) return;

		let target = targets[ 0 ];

		if ( event.deltaY !== 0 ) {

			let scale = this.getScale();
			if ( event.deltaY < 0 ) scale = 1 / scale;
			this.stretchDistance( target.object, target.point, scale );

		}

		return false;

	}

	reset() {

		this._target = null;

	}


}

export default DistanceControl;
