/**
 *  Based on TrackballControls in three.js, but the aim is find how to
 *  rotation the camera horizontally or vertically about its own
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

    _this = this;
    this.dispose = function() {
        window.removeEventListener( 'mousedown', mousedown, false );
        window.removeEventListener( 'mousemove', mousemove, false );
        window.removeEventListener( 'mouseup', mouseup, false );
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

    function reportChange( event ) {
        if (_this.changeCallback) {
            var angles = _this.getAngleChange( event.pageX, event.pageY );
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

        //reportChange( event );
	}

    function mousemove( event ) {
        if ( _this.enabled === false ) return;

		event.preventDefault();
		event.stopPropagation();

        reportChange( event );
    }

    this.disable = function () {
        this.enabled = false;
		document.removeEventListener( 'mousemove', mousemove );
		document.removeEventListener( 'mouseup', mouseup );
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

