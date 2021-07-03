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
		'3d/planetarium/videos': [
			'mercury-settings.png',
		],
		'3d/planetarium/videos/intro-3.0': [
			'intro-3.0.mp4',
			'intro-3.0.webm',
		],
		'3d/planetarium/videos/stargazing-3.0': [
			'stargazing-3.0.mp4',
			'stargazing-3.0.webm',
		],
		'3d/planetarium/videos/jaunt-3.0': [
			'jaunt-3.0.mp4',
			'jaunt-3.0.webm',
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
