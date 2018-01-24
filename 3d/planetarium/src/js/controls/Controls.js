
import CameraControl from './CameraControl.js';
import ZoomControl from './ZoomControl.js';

import {
	ssettings,
} from '../settingsControl.js';


class Controls {

	constructor( camera, renderer ) {

		let cameraControl = new CameraControl( camera, renderer );

		cameraControl.startCallback = function () {

			let angles = {};
			angles.elevation = ssettings.get( 'view', 'elevation' );
			angles.rotation = ssettings.get( 'view', 'rotation' );
			return angles;

		};

		cameraControl.changeCallback = function ( elevation, rotation ) {

			if ( elevation > 89 ) {

				elevation = 89;

			} else if ( elevation < - 89 ) {

				elevation = - 89;

			} else {

				elevation = Math.round( elevation * 10 ) / 10;

			}
			rotation = ( Math.round( rotation * 10 ) / 10 );
			if ( rotation > 180 ) {

				rotation -= 360;

			} else if ( rotation < - 180 ) {

				rotation += 360;

			}
			ssettings.set( 'view', 'elevation', elevation );
			ssettings.set( 'view', 'rotation', rotation );

		};

		let zoomControl = new ZoomControl( renderer.domElement );

		zoomControl.zoomCallback = function ( scale ) {

			var zoom = scale * ssettings.get( 'view', 'zoom' );
			zoom = Math.max( Math.min( zoom, 50 ), 0.5 );
			ssettings.set( 'view', 'zoom', zoom );

		};

		this._cameraControl = cameraControl;
		this._zoomControl = zoomControl;

	}

	enable() {

		this._cameraControl.enable();
		this._zoomControl.enable();

	}

	disable() {

		this._cameraControl.disable();
		this._zoomControl.disable();

	}

}


export default Controls;
