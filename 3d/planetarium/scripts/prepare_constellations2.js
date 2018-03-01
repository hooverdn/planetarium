LocalStorage = require( 'node-localstorage' ).LocalStorage;
localStorage = new LocalStorage( './localstorage.txt' );
let THREE = require( 'three' );
let numeric = require( 'numericjs' );
let planetLib = require( '../js/planetlib2.umd.js' );
let Star = planetLib.Star;
let LabeledStar = planetLib.LabeledStar;
let StarLabel = planetLib.StarLabel
let defaultSettings = planetLib.defaultSettings;
let allStars = planetLib.allStars;
let mainStars = planetLib.mainStars;
let constellations = planetLib.constellations;

let Canvas = require( 'canvas' );
StarLabel.createCanvas = function () {

	return new Canvas();

};

let allStars2 = allStars.slice( 0 );
let mainStars2 = mainStars.slice( 0 );

let group = new THREE.Group();
LabeledStar.initStars(
	defaultSettings.view.zoom,
	defaultSettings.stars.colorlevel,
	defaultSettings.stars.starbrightness,
	defaultSettings.stars.starradius,
	group
);

let len = allStars.length;
for ( let idx = 0; idx < len; idx ++ ) {

	let starData = allStars2[ idx ];
	let star = allStars[ idx ];

	let letterLabel = star.letterLabel;
	starData.letterVtr = new THREE.Vector3();
	starData.letterVtr.copy( letterLabel.vtr );	
	starData.letterOrthogVtr = new THREE.Vector3();
	starData.letterOrthogVtr.copy( letterLabel.orthogVtr );	

	let shortNameLabel = star.shortNameLabel;
	if ( shortNameLabel ) {

		starData.shortNameVtr = new THREE.Vector3();
		starData.shortNameVtr.copy( shortNameLabel.vtr );	
		starData.shortNameOrthogVtr = new THREE.Vector3();
		starData.shortNameOrthogVtr.copy( shortNameLabel.orthogVtr );	

	}

}

let fs = require( 'fs' );

let writer = fs.createWriteStream( process.argv[ 2 ] );

writer.write( 'let colors = [\n\n' );
writer.write( "     'hsl(0,100%,65%)',\n" );
writer.write( "     'hsl(60,100%,65%)',\n" );
writer.write( "     'hsl(120,100%,65%)',\n" );
writer.write( "     'hsl(180,100%,65%)',\n" );
writer.write( "     'hsl(240,100%,65%)',\n" );
writer.write( "     'hsl(300,100%,65%)',\n" );
writer.write( "     'green',\n" );  // for planets
writer.write( "     'grey',\n\n" ); // for stars without constellation
writer.write( '];\n\n' );

writer.write( 'let constellations =\n' );
writer.write( JSON.stringify( constellations, undefined, '\t' ) );
writer.write( ';\n\n' );
writer.write( 'let allStars =\n' );
writer.write( JSON.stringify( allStars2, undefined, '\t' ) );
writer.write( ';\n\n' );
writer.write( 'let mainStars =\n' );
writer.write( JSON.stringify( mainStars2, undefined, '\t' ) );
writer.write( ';\n\n' );
	
writer.write( 'export { colors, constellations, allStars, mainStars };\n' );

writer.end( '' );

writer.on( 'finish', () => { console.log( 'finished ' ); } );

