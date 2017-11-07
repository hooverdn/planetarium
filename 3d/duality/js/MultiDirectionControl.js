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


THREE.MultiDirectionControl = function ( camera, renderer, objects ) {

    this.camera = camera;
    this.renderer = renderer;
    this.domElement = renderer.domElement;
    this.objects = objects;
    
    this.raycaster = new THREE.Raycaster();
    
    // Set to false to disable this control
    this.enabled = true;

    // Mouse buttons
    this.mouseButton = THREE.MOUSE.RIGHT;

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

    function handleMouseDown( event ) {

        var spot = getTarget( event.clientX, event.clientY );
        scope.target = spot ? spot.target : null;

        if ( scope.target != null ) {

            tempV2.set( event.clientX, event.clientY );
            rotateStart.copy( screenCoordsToWorld( tempV2, scope.camera, scope.renderer ) );

        }
    }

    function handleMouseMove( event ) {

        var spot = getTarget( event.clientX, event.clientY );
        if ( spot === null ) {

            scope.target = null;
            rotateStart.set( 0, 0, 0 );

        } else if ( spot.target === scope.target ) {

            tempV2.set( event.clientX, event.clientY );
            rotateEnd.copy( screenCoordsToWorld( tempV2, scope.camera, scope.renderer ) );

            var element = scope.domElement === document
                ? scope.domElement.body
                : scope.domElement;

            // rotating across whole screen goes 360 degrees around
            if ( changeDirection( scope.camera, scope.target, rotateStart, rotateEnd ) ) {

                rotateStart.copy( rotateEnd );
                //scope.update();
                scope.dispatchEvent( changeEvent );

            }
            
        } else {
            
            // new rotation target - like handleMouseDownRotate
            scope.target = spot.target;            
            tempV2.set( event.clientX, event.clientY );
            rotateStart.copy( screenCoordsToWorld( tempV2, scope.camera, scope.renderer ) );

        }

    }

    function handleMouseUp( event ) {

        scope.target = null;

    }

    function handleTouchStart( event ) {

        var spot = getTarget( event.touches[ 1 ].pageX,
                              event.touches[ 1 ].pageY );
        scope.target = spot ? spot.target : null;

        if ( scope.target != null ) {
            
            tempV2.set( event.touches[ 1 ].clientX, event.touches[ 1 ].clientY );
            rotateStart.copy( screenCoordsToWorld( tempV2, scope.camera, scope.renderer ) );

        }
    }

    function handleTouchMove( event ) {

        var spot = getTarget( event.touches[ 1 ].pageX,
                              event.touches[ 1 ].pageY );
        if ( spot === null ) {

            scope.target = null;
            rotateStart.set( 0, 0, 0 );

        } else if ( spot.target === scope.target ) {

            tempV2.set( event.touches[ 1 ].pageX,
                        event.touches[ 1 ].pageY );
            rotateEnd.copy( screenCoordsToWorld( tempV2, scope.camera, scope.renderer ) );
           
            var element = scope.domElement === document
                ? scope.domElement.body
                : scope.domElement;

            // rotating across whole screen goes 360 degrees around
            if ( changeDirection( scope.camera, scope.target,
                                  rotateStart, rotateEnd, 2 ) ) {

                rotateStart.copy( rotateEnd );
                //scope.update();
                scope.dispatchEvent( changeEvent );

            }

        } else {
            
            // new rotation target - like handleMouseDownRotate
            scope.target = spot.target;            

            tempV2.set( event.touches[ 1 ].clientX, event.touches[ 1 ].clientY );
            rotateStart.copy( screenCoordsToWorld( tempV2, scope.camera, scope.renderer ) );

        }

    }

    function handleTouchEnd( event ) {

    }

    function getIntersection( raycaster, objects ) {

        var intersections = raycaster.intersectObjects( objects, false );
        
        if ( intersections.length > 0 ) {

            var object = intersections[0].object;
            var point = intersections[0].point;
            object.parent.worldToLocal( point );

            return {

                target: object,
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
                
        return getIntersection( scope.raycaster, objects );
        
    }


    //
    // event handlers - FSM: listen for events and reset state
    //

    function onMouseDown( event ) {

        if ( scope.enabled === false ) return;


        if ( event.button == scope.mouseButton ) {

            event.preventDefault();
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

        if ( controlActive ) {

            event.preventDefault();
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

            case 3: // three-fingered touch: move
                console.log( 'onTouchStart, touches ' + event.touches.length );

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
        console.log( 'onTouchMove, touches ' + event.touches.length );
        switch ( event.touches.length ) {

            case 3: // one-fingered touch: rotate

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

    scope.domElement.addEventListener( 'touchstart', onTouchStart, false );
    scope.domElement.addEventListener( 'touchend', onTouchEnd, false );
    scope.domElement.addEventListener( 'touchmove', onTouchMove, false );

};

THREE.MultiDirectionControl.prototype = Object.create( THREE.EventDispatcher.prototype );
THREE.MultiDirectionControl.prototype.constructor = THREE.MultiDirectionControl;

