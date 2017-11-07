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


THREE.MultiDistanceControl = function ( camera, domElement, objects ) {

    this.camera = camera;
    this.domElement = ( domElement !== undefined ) ? domElement : document;
    this.objects = objects;
    
    this.raycaster = new THREE.Raycaster();
    
    // Set to false to disable this control
    this.enabled = true;

    // Mouse buttons
    this.mouseButton = THREE.MOUSE.MIDDLE;

    var scope = this;

    //
    // public methods
    //

    this.dispose = function () {

        scope.domElement.removeEventListener( 'mousedown', onMouseDown, false );
        scope.domElement.removeEventListener( 'wheel', onMouseWheel, false );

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

        stretchVector.subVectors( object.position, camera.position );
        stretchVector.multiplyScalar( factor );
        object.position.addVectors( stretchVector, camera.position );
        scope.dispatchEvent( changeEvent );
    }
    
    //
    // event callbacks - update the camera state
    //

    function handleMouseDown( event ) {

        //console.log( 'handleMouseDownRotate' );
        var spot = getTarget( event.clientX, event.clientY );
        scope.target = spot ? spot.object : null;

        if ( scope.target != null ) {
            
            rotateStart.set( event.clientX, event.clientY );

        }
    }

    function handleMouseMove( event ) {

        //console.log( 'handleMouseMoveRotate' );
        var spot = getTarget( event.clientX, event.clientY );
        if ( spot === null ) {

            scope.target = null;
            rotateStart.set( 0, 0 );

        } else if ( spot.object === scope.target ) {

            rotateEnd.set( event.clientX, event.clientY );

            var element = scope.domElement === document
                ? scope.domElement.body
                : scope.domElement;

            // rotating across whole screen goes 360 degrees around
            if ( changeDistance( scope.target, rotateStart, rotateEnd, 2 ) ) {

                rotateStart.copy( rotateEnd );
                //scope.update();
                scope.dispatchEvent( changeEvent );

            }
            
        } else {
            
            // new rotation target - like handleMouseDownRotate
            scope.target = spot.object;            
            rotateStart.set( event.clientX, event.clientY );

        }

    }

    function handleMouseUp( event ) {

        scope.target = null;
        // console.log( 'handleMouseUp' );

    }

    var temp2 = new THREE.Vector2();
    function handleTouchStart( event ) {

        //console.log( 'handleTouchStartRotate' );

        var spot = getTarget( event.touches[ 0 ].pageX,
                              event.touches[ 0 ].pageY );
        scope.target = spot ? spot.object : null;

        if ( scope.target != null ) {

            temp2.set( event.touches[ 0 ].pageX - event.touches[ 1 ].pageX,
                       event.touches[ 0 ].pageY - event.touches[ 1 ].pageY );
            
            rotateStart.set( 0, - temp2.length() );

        }
    }

    function handleTouchMove( event ) {

        //console.log( 'handleTouchMoveRotate' );

        var spot = getTarget( event.touches[ 0 ].pageX,
                              event.touches[ 0 ].pageY );
        if ( spot === null ) {

            scope.target = null;
            rotateStart.set( 0, 0 );

        } else if ( spot.object === scope.target ) {

            temp2.set( event.touches[ 0 ].pageX - event.touches[ 1 ].pageX,
                       event.touches[ 0 ].pageY - event.touches[ 1 ].pageY );
            rotateEnd.set( 0, - temp2.length() );
           
            var element = scope.domElement === document
                ? scope.domElement.body
                : scope.domElement;

            // rotating across whole screen goes 360 degrees around
            if ( changeDistance( scope.target, rotateStart, rotateEnd ) ) {

                rotateStart.copy( rotateEnd );
                //scope.update();
                scope.dispatchEvent( changeEvent );

            }

        } else {
            
            // new rotation target - like handleMouseDownRotate
            scope.target = spot.object;            
            rotateStart.set( event.touches[ 0 ].clientX, event.touches[ 0 ].clientY );

        }

    }

    function handleTouchEnd( event ) {

        //console.log( 'handleTouchEnd' );

    }

    function getIntersection( raycaster, objects ) {

        var intersections = raycaster.intersectObjects( objects, false );
        
        if ( intersections.length > 0 ) {

            var object = intersections[0].object;
            var point = intersections[0].point;
            object.parent.worldToLocal( point );

            return {

                object: object,
                point: point

            };

        } else {

            return null;
        
        }

    }

    var mouse = new THREE.Vector2();

    function getTarget( clientX, clientY ) {

        var element = scope.domElement === document ? scope.domElement.body : scope.domElement;
        var rect = element.getBoundingClientRect();

        mouse.x = ( ( clientX - rect.left ) / rect.width ) * 2 - 1;
        mouse.y = - ( ( clientY - rect.top ) / rect.height ) * 2 + 1;

        scope.raycaster.setFromCamera(mouse, scope.camera);

        var intersectionData;

        // if there is an old target and we still intersect it, keep it
        // should we? or just go to whatever we intersect now?
        // if ( scope.target ) {

        //     intersectionData = getIntersection( scope.raycaster,
        //                                         [ scope.target ] );
        //     if ( intersectionData ) {

        //         return intersectionData;
                
        //     }

        // }
                
        return getIntersection( scope.raycaster, objects );
        
    }

    
    function getScale( rate ) {
        
        rate = rate || 1.0; // scope.zoomSpeed;
		return Math.pow( 0.95, rate );

	}


    function onMouseWheel( event ) {

		if ( scope.enabled === false ||
             controlActive ) return;

        var target = getTarget( event.clientX, event.clientY )
        if ( !target ) return;

        event.preventDefault();
		event.stopPropagation();

        if ( event.deltaY !== 0 ) {

            var scale = getScale();
            if ( event.deltaY > 0 ) scale = 1 / scale;
            stretchDistance( target.object, scale );

        }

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
            handleMouseDown( event );

            document.addEventListener( 'mousemove', onMouseMove, false );
            document.addEventListener( 'mouseup', onMouseUp, false );
            scope.dispatchEvent( startEvent );

        }

    }

    function onMouseMove( event ) {

        if ( scope.enabled === false ) return;

        event.preventDefault();

        if ( controlActive ) {

            handleMouseMove( event );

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

            case 2: // two-fingered touch: change distance

                event.preventDefault();
                event.stopPropagation();
            
                handleTouchStart( event );
                controlActive = true;
                scope.dispatchEvent( startEvent );

                break;

            default:

                controlActive = false;

        }

    }

    function onTouchMove( event ) {

        if ( scope.enabled === false ) return;

        switch ( event.touches.length ) {

            case 2: // one-fingered touch: change distance

                event.preventDefault();
                event.stopPropagation();
            
                if ( !controlActive ) return; // is this needed?...

                handleTouchMove( event );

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

    scope.domElement.addEventListener( 'mousedown', onMouseDown, false );
    scope.domElement.addEventListener( 'wheel', onMouseWheel, false );

    scope.domElement.addEventListener( 'touchstart', onTouchStart, false );
    scope.domElement.addEventListener( 'touchend', onTouchEnd, false );
    scope.domElement.addEventListener( 'touchmove', onTouchMove, false );

};

THREE.MultiDistanceControl.prototype = Object.create( THREE.EventDispatcher.prototype );
THREE.MultiDistanceControl.prototype.constructor = THREE.MultiDistanceControl;

