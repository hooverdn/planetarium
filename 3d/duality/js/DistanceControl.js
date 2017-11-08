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


THREE.DistanceControl = function ( camera ) {

    this.camera = camera;
    
    this.raycaster = new THREE.Raycaster();
    
    // Set to false to disable this control
    this.enabled = true;

    var scope = this;

    //
    // internals
    //

    var scope = this;

    var changeEvent = { type: 'change' };
    var startEvent = { type: 'start' };
    var endEvent = { type: 'end' };

    var controlActive = false;

    var rotateStart = new THREE.Vector2();
    var rotateEnd = new THREE.Vector2();

    var v1 = new THREE.Vector3();
    
    function changeDistance( object, start, end, rate ) {

        rate = rate || 1;
        v1.subVectors( end, start );

        if ( v1.y !== 0 ) {

            var scale = getScale( rate );
            if ( v1.y > 0 ) scale = 1 / scale;
            stretchDistance( object, scale );

            return true;

        }

        return false;

    }

    var stretchVector = new THREE.Vector3();
    function stretchDistance( object, factor ) {

        stretchVector.subVectors( object.position, scope.camera.position );
        stretchVector.multiplyScalar( factor );
        object.position.addVectors( stretchVector, scope.camera.position );
        scope.dispatchEvent( changeEvent );
    }
    
    //
    // event callbacks - update the camera state
    //

    this.mousedownHandler = function ( event, targets ) {

        if ( targets.length === 0 ) {

            scope.target = null;

        } else {
            
            var spot = targets[ 0 ];
            scope.target = spot.object;

            rotateStart.set( event.clientX, event.clientY );

        }
    }

    this.mousemoveHandler = function ( event, targets ) {

        if ( targets.length === 0 ) {

            scope.target = null;

        } else {

            var spot = targets[ 0 ];
        
            if ( spot.object === scope.target ) {

                rotateEnd.set( event.clientX, event.clientY );

                if ( changeDistance( scope.target, rotateStart, rotateEnd, 2 ) ) {

                    rotateStart.copy( rotateEnd );
                    scope.dispatchEvent( changeEvent );

                }
            
            } else {
            
                // new target
                scope.target = spot.object;            
                rotateStart.set( event.clientX, event.clientY );

            }

        }

    }

    this.mouseupHandler = function ( event ) {

        scope.target = null;

    }

    var temp2 = new THREE.Vector2();
    this.touchstartHandler = function ( event, targets ) {

        if ( targets.length === 0 ) {

            scope.target = null;

        } else {

            var spot = targets[ 0 ];
            scope.target = spot.object;

            temp2.set( event.touches[ 0 ].pageX - event.touches[ 1 ].pageX,
                       event.touches[ 0 ].pageY - event.touches[ 1 ].pageY );
            
            rotateStart.set( 0, - temp2.length() );

        }
    }


    this.touchmoveHandler = function ( event, targets ) {

        if ( targets.length === 0 ) {

            scope.target = null;

        } else {

            var spot = targets[ 0 ];
            
            if ( spot.object === scope.target ) {

                temp2.set( event.touches[ 0 ].pageX - event.touches[ 1 ].pageX,
                           event.touches[ 0 ].pageY - event.touches[ 1 ].pageY );
                rotateEnd.set( 0, - temp2.length() );
           
                if ( changeDistance( scope.target, rotateStart, rotateEnd ) ) {

                    rotateStart.copy( rotateEnd );
                    scope.dispatchEvent( changeEvent );

                }

            } else {
            
                // new target
                scope.target = spot.object;            
                rotateStart.set( event.touches[ 0 ].clientX,
                                 event.touches[ 0 ].clientY );

            }

        }

    }


    this.touchendHandler = function ( event ) {

        scope.target = null;

    }

    
    function getScale( rate ) {
        
        rate = rate || 1.0; // scope.zoomSpeed;
		return Math.pow( 0.95, rate );

	}

    this.mousewheelHandler = function ( event, targets ) {

        if ( targets.length === null ) return;

        var target = targets[ 0 ];
        
        if ( event.deltaY !== 0 ) {

            var scale = getScale();
            if ( event.deltaY > 0 ) scale = 1 / scale;
            stretchDistance( target.object, scale );

        }

    };    

};

THREE.DistanceControl.prototype = Object.create( THREE.EventDispatcher.prototype );
THREE.DistanceControl.prototype.constructor = THREE.DistanceControl;

