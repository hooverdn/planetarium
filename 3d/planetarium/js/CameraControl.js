/**
 *  Based on TrackballControls in three.js, but the aim is find how to
 *  rotate the camera horizontally or vertically about its own
 *  position so that the point at the start of a mouse drag will move
 *  to the point where the drag ends.
 *
 *  @author Doguleez / http://www.doguleez.com
 */

var CameraControl = function ( camera, renderer ) {
    this.camera = camera;
    this.renderer = renderer;
    this.enabled = true;
    this.startX = 0;
    this.startY = 0;
    this.startElevation = 0;
    this.startRotation = 0;
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.enabled = true;
    this.callback = null;
    document.addEventListener( 'mousedown', mousedown, { passive: false } );
    document.addEventListener( 'touchstart', touchstart, { passive: false } );

    _this = this;
    this.dispose = function() {
        document.removeEventListener( 'mousedown', mousedown, { passive: false } );
        document.removeEventListener( 'mousemove', mousemove, { passive: false } );
        document.removeEventListener( 'mouseup', mouseup, { passive: false } );
        document.removeEventListener( 'touchstart', touchstart, { passive: false } );
        document.removeEventListener( 'touchmove', touchmove, { passive: false } );
        document.removeEventListener( 'touchend', touchend, { passive: false } );
    };

    function mousedown( event ) {
        if ( _this.enabled === false ) return;
        if ( event.button != THREE.MOUSE.LEFT ) return;

        event.preventDefault();
        event.stopPropagation();

        _this.startX = event.pageX;
        _this.startY = event.pageY;

        var angles = _this.startCallback();
        _this.startElevation = angles.elevation;
        _this.startRotation = angles.rotation;

        document.addEventListener( 'mousemove', mousemove, { passive: false } );
	    document.addEventListener( 'mouseup', mouseup, { passive: false } );
    }

    function touchstart( event ) {
        if ( _this.enabled === false ) return;

        switch ( event.touches.length ) {

        case 1:
            _this.startX = event.touches[ 0 ].pageX;
            _this.startY = event.touches[ 0 ].pageY;

            var angles = _this.startCallback();
            _this.startElevation = angles.elevation;
            _this.startRotation = angles.rotation;

            document.addEventListener( 'touchmove', touchmove, { passive: false } );
	        document.addEventListener( 'touchend', touchend, { passive: false } );

            break;

        default:
            break;
        }
    }
    
    function reportChange( x, y ) {
        if (_this.changeCallback) {
            var angles = _this.getAngleChange( x, y );
            _this.startElevation += angles.elevation;
            _this.startElevation = Math.max( Math.min( _this.startElevation, 89 ), 0 );
            _this.startRotation += angles.rotation;
            _this.startRotation %= 360;
            _this.changeCallback( _this.startElevation, _this.startRotation );
        }
    }

	function mouseup( event ) {
		if ( _this.enabled === false ) return;
        if ( event.button != THREE.MOUSE.LEFT ) return;

		event.preventDefault();

        // IE needs the parameter for remove to work.
		document.removeEventListener( 'mousemove', mousemove, { passive: false } );
		document.removeEventListener( 'mouseup', mouseup, { passive: false } );
	}

	function touchend( event ) {
		if ( _this.enabled === false ) return;

		document.removeEventListener( 'touchmove', touchmove, { passive: false } );
		document.removeEventListener( 'touchend', touchend, { passive: false } );
	}

    function mousemove( event ) {
        if ( _this.enabled === false ) return;
        if ( event.button != THREE.MOUSE.LEFT ) return;

		event.preventDefault();
		event.stopPropagation();

        reportChange( event.pageX, event.pageY );

    }

    function touchmove( event ) {
        if ( _this.enabled === false ) return;

        switch ( event.touches.length ) {

        case 1:
            event.preventDefault();
            //event.stopPropagation();

            reportChange( event.touches[ 0 ].pageX, event.touches[ 0 ].pageY );
            break;

        default:
            break;
        }
    }

    this.disable = function () {
        this.enabled = false;
		document.removeEventListener( 'mousemove', mousemove, { passive: false } );
		document.removeEventListener( 'mouseup', mouseup, { passive: false } );
		document.removeEventListener( 'touchmove', touchmove, { passive: false } );
		document.removeEventListener( 'touchend', touchend, { passive: false } );
    }

    this.enable = function () {
        this.enabled = true;
    }
};

CameraControl.prototype.handleResize = function () {
    this.width = window.innerWidth;
    this.width = window.innerHeight;
};

CameraControl.prototype.getAngleChange = function (currX, currY) {

    this.camera.helper.position.copy( this.camera.position );
    this.camera.helper.position.multiplyScalar( 10000 );
    var vector = toScreenPosition( this.camera.helper, this.camera, this.renderer );
    
    deltaAngle = {
        elevation: (currY - this.startY)*this.camera.fov/this.height,
        rotation: - (currX - this.startX)*this.camera.fov/this.height,
    };
    if ( vector !== null && vector.y > ( currY + this.startY ) / 2 ) {

        deltaAngle.rotation *= -1;

    }
    this.startX = currX;
    this.startY = currY;

    return deltaAngle;

};

