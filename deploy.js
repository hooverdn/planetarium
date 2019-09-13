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
							'index.html', 'index2.html',
							'stargazer-basics.html', 'stargazer-eclipse.html',
							'spacetraveler-basics.html', 'spacetraveler-tour.html',
							'controlpanel-video.html',
						  ],
		'3d/planetarium/css': [ 'controlstyle.css', 'text.css' ],
		'3d/planetarium/js': [ 'planetarium.min.js', 'screenfull.min.js' ],
		'3d/planetarium/js/three.js': [ '../../js/three.js/Detector.js' ],
		'3d/planetarium/js/three.js/fonts': [ '../../../js/three.js/fonts/helvetiker_regular.typeface.json' ],
		'3d/planetarium/js/numericjs': [ 'numeric.js' ],
		'3d/planetarium/images': [ 'mercurymap.jpg', 'land_ocean_ice_cloud_2048.jpg', 'moon_color.jpg',
								   'mars_1k_color.jpg', 'mars_1k_normal.jpg', 'jupiter_rgb_cyl_www_quarter.jpg', 'saturnmap.jpg',
								   'saturnringcolor.jpg', 'saturnringpattern.gif',
								   'uranusmap.jpg',
								   'uranusringcolour.jpg', 'uranusringtrans.gif',
								   'neptunemap.jpg', 'canismajor.png',
								   'dogtooth-55-50.png' ],
		'3d/planetarium/videos': [ 'stargazer-basics.mkv', 'stargazer-eclipse.mkv',
								   'space-travel-basics.mkv', 'space-travel-tour.mkv',
								   'controlpanel.mkv',
								 ]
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
					 { replace: true },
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
