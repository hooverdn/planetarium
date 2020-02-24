var fs = require( 'fs.extra' );
var path = require( 'path' );


var destDir = process.argv[ 2 ];

if ( destDir[ destDir.length - 1 ] !== '/' ) {

    destDir += '/';

}

fs.mkdirs( destDir, function ( err ) {

	if ( err ) {

		console.error( err );
		return;

	}

	var tree = {
		'.' : [ 'index.html' ],
		'3d': [ 'index.html' ],
		'css': [ 'text.css', 'text-mobile.css' ],
		'images': [ 'dogtooth-55-50.png' ],
		'3d/duality': [ 'LICENSE', 'examples/index.html', 'examples/duality.html' ],
		'3d/duality/js': [ '../build/js/object-controls.min.js', '../build/js/duality-main.min.js' ],
		'3d/duality/js/three.js': [ '../../examples/js/three.js/Detector.js' ],
		'3d/planetarium': [ 'LICENSE', 'heliocentric.html',
							'index.html',
							'stargazing-tutorial.html', 'stargazer-eclipse.html',
							'spacetravel-tutorial.html', 'spacetraveler-tour.html',
							'controlpanel-tutorial.html',
							'pointing-devices.html',
							'technical.html',
							'quickstart.html',
						  ],
		'3d/planetarium/css': [ 'controlstyle.css', 'text.css' ],
		'3d/planetarium/js': [ 'planetarium.min.js', 'screenfull.min.js' ],
		'3d/planetarium/js/three.js/fonts': [ '../../../js/three.js/fonts/helvetiker_regular.typeface.json' ],
		'3d/planetarium/js/numericjs': [ 'numeric.js' ],
		'3d/planetarium/images': [ 'mercurymap.jpg', 'land_ocean_ice_cloud_2048.jpg', 'moon_color.jpg',
								   'mars_1k_color.jpg', 'mars_1k_normal.jpg', 'jupiter_rgb_cyl_www_quarter.jpg', 'saturnmap.jpg',
								   'saturnringcolor.jpg', 'saturnringpattern.gif',
								   'uranusmap.jpg',
								   'uranusringcolour.jpg', 'uranusringtrans.gif',
								   'neptunemap.jpg', 'canismajor.png',
								   'dogtooth-55-50.png' ],
		'3d/planetarium/videos': [ 'eclipse-earth.mkv', 'eclipse-moon.mkv',
								   'three-tours.mkv',
								 ],
		'3d/planetarium/videos/controlpanel-tutorial': [
			'1-control-panel.mp4',
			'1-control-panel.webm',
			'2-location-sg.mp4',
			'2-location-sg.webm',
			'3-location-st.mp4',
			'3-location-st.webm',
			'4-view-sg.mp4',
			'4-view-sg.webm',
			'5-view-st.mp4',
			'5-view-st.webm',
			'6-date-time.mp4',
			'6-date-time.webm',
			'7-planets-sg.mp4',
			'7-planets-sg.webm',
			'8-planets-st.mp4',
			'8-planets-st.webm',
			'9-stars.mp4',
			'9-stars.webm',
			'10-screen-deco.mp4',
			'10-screen-deco.webm',
			'11-modes.mp4',
			'11-modes.webm',
			'12-all-defaults.mp4',
			'12-all-defaults.webm',
		],
		'3d/planetarium/videos/spacetravel-tutorial': [
			'1-change-mode.mp4',
			'1-change-mode.webm',
			'2-roll-drag.mp4',
			'2-roll-drag.webm',
			'3-altitude.mp4',
			'3-altitude.webm',
			'4-turn-over.mp4',
			'4-turn-over.webm',
			'5-fixed-float.mp4',
			'5-fixed-float.webm',
			'6-look-down.mp4',
			'6-look-down.webm',
			'7-view-planet.mp4',
			'7-view-planet.webm',
			'8-track-stars.mp4',
			'8-track-stars.webm',
			'9-track-planet.mp4',
			'9-track-planet.webm',
			'10-home-planet.mp4',
			'10-home-planet.webm',
		],
		'3d/planetarium/videos/stargazing-tutorial': [
			'1-first-time.mp4',
			'1-first-time.webm',
			'2-location.mp4',
			'2-location.webm',
			'3-looking-around.mp4',
			'3-looking-around.webm',
			'4-labels.mp4',
			'4-labels.webm',
			'5-label-colors.mp4',
			'5-label-colors.webm',
			'6-info-bars.mp4',
			'6-info-bars.webm',
			'7-zooming.mp4',
			'7-zooming.webm',
			'8-lines.mp4',
			'8-lines.webm',
			'9-view-planet.mp4',
			'9-view-planet.webm',
			'10-date-time.mp4',
			'10-date-time.webm',
		],
	};

	function copyFiles( err ) {

		var key = this;

		if (err) {

			console.log( 'error ' + err );
			return;
		}

		var files = tree[ key ];
		if ( key[ key.length - 1 ] !== '/' ) {

			key += '/';

		}

		for ( idx = 0; idx < files.length; idx++ ) { 

			var filePath = path.resolve( key + files[ idx ] );
			fs.copy( filePath, destDir + key + path.basename( filePath ),
					 { replace: true, preserveTimestamps: true },
					 (err) => {
						 if (err) {
							 console.log( 'error ' + err + ' copying ' + files[idx] + '\n' +
										  'destDir ' + destDir + ', key ' + key +
										  ', resolved ' + path.resolve( destDir + key ) );
						 }
					 }
				   );

		}
	}


	var key, idx;
	for ( key in tree ) {
		if ( tree.hasOwnProperty( key ) ) {

			fs.mkdirp( destDir + key, copyFiles.bind( key ) );


		}
	}

});
