/**
 *  Class to wrap a group we want to rotate its position.
 * 
 *  We put a transparent sphere of a given radius around the object
 *  and position that we can use with a raycaster to rotate it with a
 *  mouse or touch.
 */

var Rotatable = function ( group, radius ) {

    this.group = group;

    var sphereGeometry = new THREE.SphereBufferGeometry( radius, 64, 64 );
    this.sphere = new THREE.Mesh( sphereGeometry, this.material );

    group.add( this.sphere );
    
};

Rotatable.prototype.constructor = Rotatable;

Rotatable.prototype.material =
    new THREE.MeshBasicMaterial( { transparent: true, opacity: 0.0 } );
    
