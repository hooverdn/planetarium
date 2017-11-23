/**
 *	Class to wrap an object we want to control using one or more of our object
 *	controls, so that the object actually being controlled is a
 *	transparent sphere.
 *
 *  <p>Normally, the object being wrapped will be a group.  That way
 *  all the objects in the group can be controlled together using one
 *  or more object controls.  It can, however, still be useful to wrap
 *  a mesh whose geometry has sharp edges, if you want to use
 *  RotationControl on it, as the sphere will rotate more smoothly.
 *
 *  <p>The center of the sphere will be the position of the object
 *  wrapped.  The caller must give a radius to use for the sphere.
 *  Usually the radius should be chosen so that the sphere contains
 *  the main part of the object, but not necessarily projections that
 *  stick way out.
 *
 *  <p>To use <code>ControlledObjectWrapper</code> with a set object
 *  control, give <code>wrapper.sphere</code> to the supervising
 *  <code>MultiObjectControls</code>.
 */
class ControlledObjectWrapper {

	/**
	 *  Wrap an object, usually, but not necessarily, a group, so that
	 *  a related sphere will be controlled by any object controllers
	 *  that we want to use on the given object.
	 *
	 *  @param {THREE.Object3D} object &ndash; the object to control.  
	 *
	 *  @param {number} radius &ndash; the radius of the transparent
	 *  sphere to create, through which <code>object</code> will be
	 *  controlled.  The center of the sphere will be the position of
	 *  <code>object</code>.
	 */
	constructor( object, radius ) {

		/** @member { THREE.Object32 } &ndash; THREE.Object32 to be controlled. */
		this.object = object;

		var sphereGeometry = new THREE.SphereBufferGeometry( radius, 8, 8 );

		/**
		 *  @member { THREE.Mesh } &ndash; &ndash; The transparent
		 *  sphere that stands as proxy for <code>this.object</code>
		 *  to a control.
		 */
		this.sphere = new THREE.Mesh( sphereGeometry, ControlledObjectWrapper.material );
		this.sphere.position.copy( object.position );

		var sphere = this.sphere;
		
		function copyPositionAndRotation() {

			object.position.copy( sphere.position );
			object.quaternion.copy( sphere.quaternion );

		}

		// Putting the onBeforeRender callback on object should
		// probably work better, but if object is a group or something
		// else that does not actually render, it will not fire.
		this.sphere.onBeforeRender = copyPositionAndRotation;
		//this.object.onBeforeRender = copyPositionAndRotation;

		object.parent.add( this.sphere );

	}

}

/**
 *  Material to use for the transparent spheres.
 */
ControlledObjectWrapper.material =
	new THREE.MeshBasicMaterial( { transparent: true, opacity: 0.0 } );

export default ControlledObjectWrapper;
