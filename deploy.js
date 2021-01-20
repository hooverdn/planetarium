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
							'stargazing-tutorial.html',
							'spacetravel-tutorial.html', 'three-tours.html',
							'eclipse-earth.html', 'eclipse-moon.html',
							'mercury-perihelion-sunset.html',
							'controlpanel-tutorial.html',
							'requirements.html',
							'technical.html',
							'quickstart.html',
						  ],
		'3d/planetarium/css': [ 'controlstyle.css', 'text.css' ],
		'3d/planetarium/js': [ 'planetarium.module.min.js', 'datalib.js', 'VideoControl.js' ],
		'3d/planetarium/js/three.js/fonts': [ '../../../js/three.js/fonts/helvetiker_regular.typeface.json' ],
		'3d/planetarium/images': [ 'mercurymap.jpg', 'land_ocean_ice_cloud_2048.jpg',
								   'lroc_color_poles_2k.jpg', 'ldem_3_8bit.jpg',
								   'mars_1k_color.jpg', 'mars_1k_normal.jpg', 'jupiter_rgb_cyl_www_quarter.jpg', 'saturnmap.jpg',
								   'saturnringcolor.jpg', 'saturnringpattern.gif',
								   'Backlit_Saturn_Ring_Section2.jpg',
								   'uranusmap.jpg',
								   'uranusringcolour.jpg', 'uranusringtrans.gif',
								   'uranus-rings-fwd.png',
								   'neptunemap.jpg', 'canismajor.png',
								   'dogtooth-55-50.png' ],
		'3d/planetarium/images/usgs': [
			'venuscyl4.jpg', 'moonmap1.jpg',
			'phoboscyl1a.jpg', 'deimoscyl2a.jpg',
			'IoColor.jpg', 'ganymedecyl2.jpg', 'europacyl2.jpg', 'callistocyl2.jpg',
			'titancyl-yellow.jpg', 'rhea_PIA12803.jpg', 'dione-PIA12814.jpg',
			'tethyscyl1.jpg', 'iapetuscyl2.jpg', 'enceladuscyl2.jpg',
			'mirandacyl1a.jpg', 'arielcyl1a.jpg', 'umbrielcyl1a.jpg',
			'titaniacyl1a.jpg', 'oberoncyl1a.jpg',
			'tritoncyl1b.jpg', 'grey.jpg', 'prometh2a.jpg',
			'Pandora-PIA07632-color.jpg', 'mimascyl1.jpg',
		],
		'3d/planetarium/videos': [
			'three-tours.mp4',
			'three-tours.webm',
			'mercury-settings.png',
		],
		'3d/planetarium/videos/controlpanel-tutorial': [
			'1-basics.mp4',
			'1-basics.webm',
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
			'4-look-down.mp4',
			'4-look-down.webm',
			'5-turn-over.mp4',
			'5-turn-over.webm',
			'6-fixed-float.mp4',
			'6-fixed-float.webm',
			'7-view-planet.mp4',
			'7-view-planet.webm',
			'8-track-stars.mp4',
			'8-track-stars.webm',
			'9-track-planet.mp4',
			'9-track-planet.webm',
			'10-home-planet.mp4',
			'10-home-planet.webm',
			'11-summary.mp4',
			'11-summary.webm',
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
		'3d/planetarium/videos/eclipse-earth': [
			'1-location.mp4',
			'1-location.webm',
			'2-initial-time.mp4',
			'2-initial-time.webm',
			'3-real-size.mp4',
			'3-real-size.webm',
			'4-final-setup.mp4',
			'4-final-setup.webm',
			'5-watch-eclipse.mp4',
			'5-watch-eclipse.webm',
		],
		'3d/planetarium/videos/eclipse-moon': [
			'1-to-moon.mp4',
			'1-to-moon.webm',
			'2-date-time.mp4',
			'2-date-time.webm',
			'3-view-location.mp4',
			'3-view-location.webm',
			'4-sun-earth-mag.mp4',
			'4-sun-earth-mag.webm',
			'5-clean-up-view.mp4',
			'5-clean-up-view.webm',
			'6-eclipse-moon.mp4',
			'6-eclipse-moon.webm',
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
