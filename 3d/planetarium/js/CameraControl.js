/**
 *  Based on TrackballControls in three.js, but the aim is find how to
 *  rotate the camera horizontally or vertically about its own
 *  position so that the point at the start of a mouse drag will move
 *  to the point where the drag ends.
 *
 *  @author Doguleez / http://www.doguleez.com
 */

var CameraControl = function ( camera, settings ) {
    this.camera = camera;
    this.settings = settings;
    this.enabled = true;
    this.startX = 0;
    this.startY = 0;
    this.startElevation = 0;
    this.startRotation = 0;
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.enabled = true;
    this.callback = null;
    window.addEventListener( 'mousedown', mousedown, false );
    window.addEventListener( 'touchstart', touchstart, false );

    _this = this;
    this.dispose = function() {
        window.removeEventListener( 'mousedown', mousedown, false );
        window.removeEventListener( 'mousemove', mousemove, false );
        window.removeEventListener( 'mouseup', mouseup, false );
        window.removeEventListener( 'touchstart', touchstart, false );
        window.removeEventListener( 'touchmove', touchmove, false );
        window.removeEventListener( 'touchend', touchend, false );
    };

    function mousedown( event ) {
        if ( _this.enabled === false ) return;

        event.preventDefault();
        event.stopPropagation();

        _this.startX = event.pageX;
        _this.startY = event.pageY;

        var angles = _this.startCallback();
        _this.startElevation = angles.elevation;
        _this.startRotation = angles.rotation;
        
        document.addEventListener( 'mousemove', mousemove, false );
	    document.addEventListener( 'mouseup', mouseup, false );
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
        
            document.addEventListener( 'touchmove', touchmove, false );
	        document.addEventListener( 'touchend', touchend, false );

		    event.preventDefault();
		    event.stopPropagation();
            break;

        default:
            break;
        }
    }
    
    function reportChange( x, y ) {
        if (_this.changeCallback) {
            var angles = _this.getAngleChange( x, y );
            _this.changeCallback(angles.elevation + _this.startElevation,
                                 angles.rotation + _this.startRotation);
        }
    }
    
	function mouseup( event ) {
		if ( _this.enabled === false ) return;

		event.preventDefault();
		event.stopPropagation();

		document.removeEventListener( 'mousemove', mousemove );
		document.removeEventListener( 'mouseup', mouseup );
	}

	function touchend( event ) {
		if ( _this.enabled === false ) return;

		event.preventDefault();

		document.removeEventListener( 'touchmove', touchmove );
		document.removeEventListener( 'touchend', touchend );
	}

    function mousemove( event ) {
        if ( _this.enabled === false ) return;

		event.preventDefault();
		event.stopPropagation();

        reportChange( event.pageX, event.pageY );
    }

    function touchmove( event ) {
        if ( _this.enabled === false ) return;

		event.preventDefault();
		event.stopPropagation();

        switch ( event.touches.length ) {

        case 1:
            reportChange( event.touches[ 0 ].pageX, event.touches[ 0 ].pageY );
            break;

        default:
            break;
        }
    }

    this.disable = function () {
        this.enabled = false;
		document.removeEventListener( 'mousemove', mousemove );
		document.removeEventListener( 'mouseup', mouseup );
		document.removeEventListener( 'touchmove', touchmove );
		document.removeEventListener( 'touchend', touchend );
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
    return {
        elevation: (currY - this.startY)*this.camera.fov/this.height,
        rotation: - (currX - this.startX)*this.camera.fov/this.height,
    };
};

