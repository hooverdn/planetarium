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


THREE.RotationControl = function () {

    // Set to false to disable this control
    this.enabled = true;

    //
    // public methods
    //

    //
    // internals
    //

    var scope = this;

    var changeEvent = { type: 'change' };
    var startEvent = { type: 'start' };
    var endEvent = { type: 'end' };

    var controlActive = false;

    var rotateStart = new THREE.Vector3();
    var rotateEnd = new THREE.Vector3();

    var v1 = new THREE.Vector3();
    var v2 = new THREE.Vector3();
    var q = new THREE.Quaternion();
    
    function rotate( object, start, end ) {

        var pos = object.position;

        v1.subVectors( start, pos );
        v1.normalize();
        v2.subVectors( end, pos );
        v2.normalize();

        q.setFromUnitVectors( v1, v2 );
        var sinHalfAngle = Math.sqrt( 1 - q.w * q.w );
        if (sinHalfAngle > 1/(2 << 62)) {
        
            object.quaternion.premultiply( q );
            return true;
        
        }

        return false;

    }

    //
    // event callbacks - update the camera state
    //

    this.mousedownHandler = function ( event, targets ) {

        var spot = targets[ 0 ];
        scope.rotationTarget = spot.object;

        if ( scope.rotationTarget != null ) {
            
            rotateStart.copy( spot.point );

        }
    }

    this.mousemoveHandler = function ( event, targets ) {

        if ( targets.length === 0 ) {

            scope.rotationTarget = null;

        } else {

            var spot = targets[ 0 ];
            if ( spot.object === scope.rotationTarget ) {

                rotateEnd.copy( spot.point );

                if ( rotate( scope.rotationTarget, rotateStart, rotateEnd ) ) {

                    rotateStart.copy( rotateEnd );
                    //scope.update();
                    scope.dispatchEvent( changeEvent );

                }
            
            } else {
            
                scope.rotationTarget = spot.object;            
                rotateStart.copy( spot.point );

            }

        }

    }

    this.mouseupHandler = function ( event ) {

        scope.rotationTarget = null;

    }

    this.touchstartHandler = function ( event, targets ) {

        if ( targets.length > 0 && scope.rotationTarget != null ) {
            
            rotateStart.copy( targets[ 0 ].point );

        }

    }

    this.touchmoveHandler = function ( event, targets ) {

        if ( targets.length === 0 ) {

            scope.rotationTarget = null;

        } else {

            var spot = targets[ 0 ];
            
            if ( spot.object === scope.rotationTarget ) {

                rotateEnd.copy( spot.point );
           
                // rotating across whole screen goes 360 degrees around
                if ( rotate( scope.rotationTarget, rotateStart, rotateEnd ) ) {

                    rotateStart.copy( rotateEnd );
                    //scope.update();
                    scope.dispatchEvent( changeEvent );

                }

            } else {
            
                // new target
                scope.rotationTarget = spot.object;            
                rotateStart.copy( spot.point );

            }

        }

    }

    this.touchendHandler = function ( event ) {

        scope.target = null;

    }

};

THREE.RotationControl.prototype = Object.create( THREE.EventDispatcher.prototype );
THREE.RotationControl.prototype.constructor = THREE.MultiRotationControl;

