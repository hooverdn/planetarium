/**
 * @author doguleez / http://www.doguleez.com
 */

// doguleez: This control is meant as a replacement for the rotation
// control in OrbitControls.js in case you want to rotate a number of
// individual objects individually instead of orbiting the camera
// around a target.  The handling of listeners is considerably boiled
// down from what OrbitControls.js does, since we only have one
// control.  If you want to use the panning and dollying/zooming
// aspect of OrbitControls in connection with this control, you can -
// just OrbitControls.enableRotate to false.

// Possibly OrbitControls could be made into a framework into which
// one can plug controls like this one, indicating which mouse and
// touch events they should use, the framework signaling overall
// updates.


THREE.DirectionControl = function ( camera, renderer ) {

    this.camera = camera;
    this.renderer = renderer;
    
    // Set to false to disable this control
    this.enabled = true;

    //
    // internals
    //

    var scope = this;

    var changeEvent = { type: 'change' };
    var startEvent = { type: 'start' };
    var endEvent = { type: 'end' };

    var rotateStart = new THREE.Vector3();
    var rotateEnd = new THREE.Vector3();

    var v0 = new THREE.Vector3();
    var v1 = new THREE.Vector3();
    var v2 = new THREE.Vector3();
    var s0 = new THREE.Spherical();
    var s1 = new THREE.Spherical();
    var s2 = new THREE.Spherical();
    
    function changeDirection( camera, object, start, end, scale ) {

        scale = scale || 1;
        var pos = camera.position;

        v0.subVectors( object.position, pos );
        v1.subVectors( start, pos );
        v2.subVectors( end, pos );

        s0.setFromVector3( v0 );
        s1.setFromVector3( v1 );
        s2.setFromVector3( v2 );

        s0.phi += scale * ( s2.phi - s1.phi );
        s0.theta += scale * ( s2.theta - s1.theta );

        object.position.setFromSpherical( s0 );
        object.position.add( pos );

        return true;

    }


    //
    // event callbacks - update the camera state
    //
    var tempV2 = new THREE.Vector2();

    this.mousedownHandler = function ( event, targets ) {

        if ( targets.length === 0 ) {

            scope.target = null;

        } else {
            
            var spot = targets[ 0 ];
            scope.target = spot.object;
            tempV2.set( event.clientX, event.clientY );
            rotateStart.copy( screenCoordsToWorld( tempV2, scope.camera, scope.renderer ) );

        }
    };

    this.mousemoveHandler = function ( event, targets ) {

        if ( targets.length === 0 ) {

            scope.target = null;

        } else {

            var spot = targets[ 0 ];
            if ( spot.object === scope.target ) {

                tempV2.set( event.clientX, event.clientY );
                rotateEnd.copy( screenCoordsToWorld( tempV2, scope.camera, scope.renderer ) );

                // rotating across whole screen goes 360 degrees around
                if ( changeDirection( scope.camera, scope.target, rotateStart, rotateEnd ) ) {

                    rotateStart.copy( rotateEnd );
                    scope.dispatchEvent( changeEvent );

                }
            
            } else {
            
                // new rotation target
                scope.target = spot.object;            
                tempV2.set( event.clientX, event.clientY );
                rotateStart.copy( screenCoordsToWorld( tempV2, scope.camera, scope.renderer ) );

            }

        }

    };

    this.mouseupHandler = function ( event ) {

        scope.target = null;

    };


    this.touchstartHandler = function ( event, targets ) {

        if ( targets.length === 0 ) {

            scope.target = null;

        } else {

            var spot = targets[ 0 ];
            scope.target = spot.object;
 
            tempV2.set( event.touches[ 1 ].clientX, event.touches[ 1 ].clientY );

            rotateStart.copy( screenCoordsToWorld( tempV2, scope.camera, scope.renderer ) );

        }

    };


    this.touchmoveHandler = function ( event, targets ) {

        if ( targets.length === 0 ) {

            scope.target = null;

        } else {

            var spot = targets[ 0 ];
            
            if ( spot.object === scope.target ) {

                tempV2.set( event.touches[ 1 ].pageX,
                            event.touches[ 1 ].pageY );
                rotateEnd.copy( screenCoordsToWorld( tempV2, scope.camera, scope.renderer ) );
           
                if ( changeDirection( scope.camera, scope.target,
                                      rotateStart, rotateEnd, 2 ) ) {

                    rotateStart.copy( rotateEnd );
                    scope.dispatchEvent( changeEvent );

                }

            } else {
            
                // new target
                scope.target = spot.object;            

                tempV2.set( event.touches[ 1 ].clientX, event.touches[ 1 ].clientY );
                rotateStart.copy( screenCoordsToWorld( tempV2, scope.camera, scope.renderer ) );

            }

        }

    };


    this.touchendHandler = function ( event ) {

        scope.target = null;

    };

};

THREE.DirectionControl.prototype = Object.create( THREE.EventDispatcher.prototype );
THREE.DirectionControl.prototype.constructor = THREE.DirectionControl;

