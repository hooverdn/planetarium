/**
 * @author doguleez / http://www.doguleez.com
 */

import SWLUtils from './SWLUtils';

/**
 *  Control to change an object's position by rotating it around the
 *  camera, without changing the distance.
 */
class DirectionControl extends THREE.EventDispatcher {

	constructor( camera, renderer ) {

		super();

		this.camera = camera;
		this.renderer = renderer;

		// Set this variable to false to disable this control
		this.enabled = true;

		//
		// Internals
		//

		this._target = null;
		this._startPos = new THREE.Vector3();

		// Temporaries created once here so we don't need to create
		// them everytime we need to use them.
		this._endPos = new THREE.Vector3();

		this._v0 = new THREE.Vector3();
		this._v1 = new THREE.Vector3();
		this._v2 = new THREE.Vector3();
		this._s0 = new THREE.Spherical();
		this._s1 = new THREE.Spherical();
		this._s2 = new THREE.Spherical();
		//this._tempV2 = new THREE.Vector2();

		this._objectWorld = new THREE.Vector3();
		this._cameraWorld = new THREE.Vector3();

	}

	/**
	 *  Draw a ray from the <code>camera</code> through the point
	 *  <code>start</code> to the <code>object</code>.  Move
	 *  <code>object<code> so that the ray from the
	 *  <code>camera</code> through <code>start</code> to some point
	 *  <code>p</code> on <code>object</code> goes through
	 *  <code>end</code> instead of <code>start</code>.  The rotation
	 *  of <code>object</code> and its distance from the
	 *  <code>camera</code> do not change.
	 *
	 *  @param camera {THREE.PerspectiveCamera} - we change the
	 *  direction to the <code>object</code> from the camera.
	 *  @param object {THREE.Object3D} - the object to move.
	 *  @param start {THREE.Vector3} - the starting direction from the
	 *  <code>camera</code> to the <code>object</code>, in world
	 *  coordinates.
	 *  @param end {THREE.Vector3} - the ending direction from the
	 *  <code>camera</code> to the <code>object</code>, in world
	 *  coordinates.
	 */
	_changeDirection( camera, object, start, end, scale ) {

		scale = scale || 1;

		SWLUtils.getWorldCoordinates( object, this._objectWorld );
		SWLUtils.getWorldCoordinates( camera, this._cameraWorld );

		this._v0.subVectors( this._objectWorld, this._cameraWorld );
		this._v1.subVectors( start, this._cameraWorld );
		this._v2.subVectors( end, this._cameraWorld );

		this._s0.setFromVector3( this._v0 );
		this._s1.setFromVector3( this._v1 );
		this._s2.setFromVector3( this._v2 );

		this._s0.phi += scale * ( this._s2.phi - this._s1.phi );
		this._s0.theta += scale * ( this._s2.theta - this._s1.theta );

		this._objectWorld.setFromSpherical( this._s0 );
		this._objectWorld.add( this._cameraWorld );
		SWLUtils.setWorldCoordinates( object, this._objectWorld );

		return true;

	}

	mousedownHandler( event, targets ) {

		if ( ! this.enabled ) return false;

		let spot = targets[ 0 ];
		this._target = spot.object;
		//this._tempV2.set( event.clientX, event.clientY );
		//SWLUtils.screenCoordsToWorld( this._tempV2, this.renderer, this.camera, this._startPos );
		this._startPos.copy( spot.point );

		this.dispatchEvent( { type: 'start', objects: [ this._target ] } );
		return false;

	}

	mousemoveHandler( event, targets ) {

		let spot = targets[ 0 ];
		if ( spot.object === this._target ) {

			//this._tempV2.set( event.clientX, event.clientY );
			//SWLUtils.screenCoordsToWorld( this._tempV2, this.renderer, this.camera, this._endPos );
			this._endPos.copy( spot.point );

			if ( this._changeDirection( this.camera, this._target, this._startPos, this._endPos ) ) {

				this._startPos.copy( this._endPos );
				this.dispatchEvent( { type: 'change', objects: [ this._target ] } );

			}

		} else {

			if ( this._target ) {

				this.dispatchEvent( { type: 'end', objects: [ this._target ] } );

			}

			// new target
			this._target = spot.object;
			//this._tempV2.set( event.clientX, event.clientY );
			//SWLUtils.screenCoordsToWorld( this._tempV2, this.renderer, this.camera, this._startPos );
			this._startPos.copy( spot.point );

			this.dispatchEvent( { type: 'start', objects: [ this._target ] } );

		}

		return false;

	}


	mouseupHandler( event, targets ) {

		return this.mousedownHandler( event, targets );

	}


	touchstartHandler( event, targets ) {

		return this.touchstartHandler( event, targets );

	}


	touchmoveHandler( event, targets ) {

		return this.mousemoveHandler( event, targets );

	}


	touchendHandler( event, targets ) {

		return this.touchstartHandler( event, targets );

	}

	/**
	 *  Called when this control is in a control set that becomes
	 *  inactive due to a change of mouse buttons or touches.
	 *
	 *  <code>The currently controlled object and the rotation
	 *  starting point are cleared. An "end" event for the controlled
	 *  object is dispatched.
	 */
	reset() {

		if ( this._target ) {

			this.dispatchEvent( { type: 'end', objects: [ this._target ] } );

		}

		this._target = null;
		this._startPos.set( 0, 0, 0 );

	}

}

export default DirectionControl;
