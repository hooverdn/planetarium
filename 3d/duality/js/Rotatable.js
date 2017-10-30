/**
 *  Class to wrap a group we want to rotate its position.
 * 
 *  We put a transparent sphere of a given radius around the object
 *  and position that we can use with a raycaster to rotate it with a
 *  mouse or touch.
 */

function getWorldCoordinates( obj, vector ) {

    vector = vector || new THREE.Vector3();

    obj.updateMatrixWorld();
    vector.setFromMatrixPosition(obj.matrixWorld);

    return vector;

}


var Rotatable = function ( rotated, radius ) {

    this.rotated = rotated;

    var sphereGeometry = new THREE.SphereBufferGeometry( radius, 64, 64 );
    this.sphere = new THREE.Mesh( sphereGeometry, this.material );
    this.sphere.position.copy( rotated.position );

    var sphere = this.sphere;
    function onQuaternionChange() {

        rotated.quaternion.copy( sphere.quaternion );

    }

    this.sphere.quaternion.onChange( onQuaternionChange );

    rotated.parent.add( this.sphere );

    
};

Rotatable.prototype.constructor = Rotatable;

Rotatable.prototype.material =
    new THREE.MeshBasicMaterial( { transparent: true, opacity: 0.0 } );
    
