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


THREE.MultiRotationControl = function ( camera, domElement, rotatables ) {

    this.camera = camera;
    this.domElement = ( domElement !== undefined ) ? domElement : document;
    this.rotatables = rotatables;
    
    this.raycaster = new THREE.Raycaster();
    
    // Set to false to disable this control
    this.enabled = true;

    // Mouse buttons
    this.mouseButton = THREE.MOUSE.LEFT;

    //
    // public methods
    //

    this.dispose = function () {

        scope.domElement.removeEventListener( 'mousedown', onMouseDown, false );

        scope.domElement.removeEventListener( 'touchstart', onTouchStart, false );
        scope.domElement.removeEventListener( 'touchend', onTouchEnd, false );
        scope.domElement.removeEventListener( 'touchmove', onTouchMove, false );

        document.removeEventListener( 'mousemove', onMouseMove, false );
        document.removeEventListener( 'mouseup', onMouseUp, false );

    };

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
    
    function rotate( rotatable, start, end ) {

        var pos = rotatable.group.position;

        v1.subVectors( start, pos );
        v1.normalize();
        v2.subVectors( end, pos );
        v2.normalize();

        q.setFromUnitVectors( v1, v2 );
        var sinHalfAngle = Math.sqrt( 1 - q.w * q.w );
        if (sinHalfAngle > 1/(2 << 62)) {
        
            rotatable.group.quaternion.premultiply( q );
            return true;
        
        }

        return false;

    }

    //
    // event callbacks - update the camera state
    //

    function handleMouseDownRotate( event ) {

        //console.log( 'handleMouseDownRotate' );
        var spot = getRotationTarget( event.clientX, event.clientY );
        scope.rotationTarget = spot ? spot.target : null;

        if ( scope.rotationTarget != null ) {
            
            rotateStart.copy( spot.point );

        }
    }

    function handleMouseMoveRotate( event ) {

        //console.log( 'handleMouseMoveRotate' );
        var spot = getRotationTarget( event.clientX, event.clientY );
        if ( spot === null ) {

            scope.rotationTarget = null;
            rotateStart.set( 0, 0, 0 );

        } else if ( spot.target === scope.rotationTarget ) {

            rotateEnd.copy( spot.point );

            var element = scope.domElement === document
                ? scope.domElement.body
                : scope.domElement;

            // rotating across whole screen goes 360 degrees around
            if ( rotate( scope.rotationTarget, rotateStart, rotateEnd ) ) {

                rotateStart.copy( rotateEnd );
                //scope.update();
                scope.dispatchEvent( changeEvent );

            }
            
        } else {
            
            // new rotation target - like handleMouseDownRotate
            scope.rotationTarget = spot.target;            
            rotateStart.copy( spot.point );

        }

    }

    function handleMouseUp( event ) {

        scope.rotationTarget = null;
        // console.log( 'handleMouseUp' );

    }

    function handleTouchStartRotate( event ) {

        //console.log( 'handleTouchStartRotate' );

        var spot = getRotationTarget( event.touches[ 0 ].pageX,
                                      event.touches[ 0 ].pageY );
        scope.rotationTarget = spot ? spot.target : null;

        if ( scope.rotationTarget != null ) {
            
            rotateStart.copy( spot.point );

        }
    }

    function handleTouchMoveRotate( event ) {

        //console.log( 'handleTouchMoveRotate' );

        var spot = getRotationTarget( event.touches[ 0 ].pageX,
                                      event.touches[ 0 ].pageY );
        if ( spot === null ) {

            scope.rotationTarget = null;
            rotateStart.set( 0, 0, 0 );

        } else if ( spot.target === scope.rotationTarget ) {

            rotateEnd.copy( spot.point );
           
            var element = scope.domElement === document
                ? scope.domElement.body
                : scope.domElement;

            // rotating across whole screen goes 360 degrees around
            if ( rotate( scope.rotationTarget, rotateStart, rotateEnd ) ) {

                rotateStart.copy( rotateEnd );
                //scope.update();
                scope.dispatchEvent( changeEvent );

            }

        } else {
            
            // new rotation target - like handleMouseDownRotate
            scope.rotationTarget = spot.target;            
            rotateStart.copy( spot.point );

        }

    }

    function handleTouchEnd( event ) {

        //console.log( 'handleTouchEnd' );

    }

    function getIntersection( raycaster, rotatable ) {

        var intersection, pos;
        var intersections = raycaster.intersectObject( rotatable.sphere, false );
        
        if ( intersections.length > 0 ) {

            var point = intersections[0].point;
            rotatable.group.parent.worldToLocal( point );

            return {
                target: rotatable,
                point: point
            };

        } else {

        return null;
        
        }

    }

    var mouse = new THREE.Vector2();

    function getRotationTarget( clientX, clientY ) {

        var element = scope.domElement === document ? scope.domElement.body : scope.domElement;
        var rect = element.getBoundingClientRect();

        mouse.x = ( ( clientX - rect.left ) / rect.width ) * 2 - 1;
        mouse.y = - ( ( clientY - rect.top ) / rect.height ) * 2 + 1;

        scope.raycaster.setFromCamera(mouse, scope.camera);

        var intersectionData;

        // if there is an old target and we still intersect it, keep it
        if ( scope.rotationTarget ) {

            intersectionData = getIntersection( scope.raycaster, scope.rotationTarget );
            if ( intersectionData ) {

                return intersectionData;
                
            }

        }
        
        for ( var idx = 0; idx < scope.rotatables.length; idx++ ) {

            var rotatable = scope.rotatables[idx];
            // already tried current rotation target, skip it here
            if ( rotatable !== scope.rotationTarget ) {
                
                intersectionData = getIntersection( scope.raycaster, rotatable );
                if ( intersectionData ) {

                    return intersectionData;

                }
                
            }

        }

        return null;
        
    }


    //
    // event handlers - FSM: listen for events and reset state
    //

    function onMouseDown( event ) {

        if ( scope.enabled === false ) return;

        event.preventDefault();

        if ( event.button == scope.mouseButton ) {

            event.stopPropagation();
            controlActive = true;
            handleMouseDownRotate( event );

            document.addEventListener( 'mousemove', onMouseMove, false );
            document.addEventListener( 'mouseup', onMouseUp, false );
            scope.dispatchEvent( startEvent );

        }

    }

    function onMouseMove( event ) {

        if ( scope.enabled === false ) return;

        event.preventDefault();

        if ( controlActive ) {

            handleMouseMoveRotate( event );

        }

    }

    function onMouseUp( event ) {

        if ( scope.enabled === false ) return;

        handleMouseUp( event );

        document.removeEventListener( 'mousemove', onMouseMove, false );
        document.removeEventListener( 'mouseup', onMouseUp, false );

        scope.dispatchEvent( endEvent );

        controlActive = false;

    }


    function onTouchStart( event ) {

        if ( scope.enabled === false ) return;

        switch ( event.touches.length ) {

            case 1: // one-fingered touch: rotate

                handleTouchStartRotate( event );
                controlActive = true;
                scope.dispatchEvent( startEvent );

                break;

            default:

                controlActive = false;

        }

    }

    function onTouchMove( event ) {

        if ( scope.enabled === false ) return;

        event.preventDefault();
        event.stopPropagation();

        switch ( event.touches.length ) {

            case 1: // one-fingered touch: rotate

                if ( !controlActive ) return; // is this needed?...

                handleTouchMoveRotate( event );

                break;

            default:

                controlActive = false;

        }

    }

    function onTouchEnd( event ) {

        if ( scope.enabled === false ) return;

        handleTouchEnd( event );

        scope.dispatchEvent( endEvent );

        controlActive = false;

    }

    function onContextMenu( event ) {

        event.preventDefault();

    }

    //

    scope.domElement.addEventListener( 'contextmenu', onContextMenu, false );

    scope.domElement.addEventListener( 'mousedown', onMouseDown, false );

    scope.domElement.addEventListener( 'touchstart', onTouchStart, false );
    scope.domElement.addEventListener( 'touchend', onTouchEnd, false );
    scope.domElement.addEventListener( 'touchmove', onTouchMove, false );

    // force an update at start

    //this.update();

};

THREE.MultiRotationControl.prototype = Object.create( THREE.EventDispatcher.prototype );
THREE.MultiRotationControl.prototype.constructor = THREE.MultiRotationControl;

