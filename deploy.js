var fs = require( 'fs.extra' );


var destDir = process.argv[ 2 ];

if ( destDir[ destDir.length - 1 ] !== '/' ) {

    destDir += '/';

}


var tree = {
    '.' : [ 'index.html' ],
    '3d': [ 'index.html' ],
    'css': [ 'text.css', 'text-mobile.css' ],
    'images': [ 'dogtooth-55-50.png' ],
    '3d/duality': [ 'duality.html', 'duality2.html' ],
    '3d/duality/js': [ 'DualPair.js', 'MultiObjectControl.js', 'Rotatable.js',
    'DirectionControl.js', 'DistanceControl.js', 'RotationControl.js', 'main.js', 'utils.js' ],
    '3d/planetarium': [ 'heliocentric.html', 'heliocentric-mobile.html', 'intro.html' ],
    '3d/planetarium/css': [ 'controlstyle.css', 'controlstyle-mobile.css' ],
    '3d/planetarium/js': [ 'CameraControl.js', 'ConstellationDisplay.js', 'constellations.js',
                           'contextmenu.js', 'contextmenu-mobile.js',
                           'geometry.js', 'MoonRealOrbit.js', 'planetarium.js',
                           'planets.js', 'screenfull.min.js', 'settings.js',
                           'settingsControl.js', 'stars.js', 'text.js', 'time.js',
                           'utils.js', 'ZoomControl.js' ]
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

        fs.copy( key + files[ idx ], destDir + key + files[ idx ], { replace: true },
                 (err) => {
                     if (err) {
                         console.log( 'error ' + err + ' copying ' + files[idx]);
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
