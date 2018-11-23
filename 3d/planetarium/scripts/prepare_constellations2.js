/*
 * (MIT License)
 * Copyright 2017,2018  Douglas N. Hoover
 *
 * Permission is hereby granted, free of charge, to any person obtaining
 * a copy of this software and associated documentation files (the
 * "Software"), to deal in the Software without restriction, including
 * without limitation the rights to use, copy, modify, merge, publish,
 * distribute, sublicense, and/or sell copies of the Software, and to
 * permit persons to whom the Software is furnished to do so, subject to
 * the following conditions:
 *
 * The above copyright notice and this permission notice shall be
 * included in all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
 * MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
 * LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
 * OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
 * WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
 */

const LocalStorage = require( 'node-localstorage' ).LocalStorage;
// SSettings.js needs localStorage to be global.
localStorage = new LocalStorage( './localstorage.txt' );
// SettingsControl needs navigator to be global
navigator = {};


const THREE = require( 'three' );
const numeric = require( 'numericjs' );
const planetLib = require( '../js/planetlib2.umd.js' );
const Utils = planetLib.Utils;
const Star = planetLib.Star;
const LabeledStar = planetLib.LabeledStar;
const StarLabel = planetLib.StarLabel;
const LabelManager = planetLib.LabelManager;
const defaultSettings = planetLib.defaultSettings;
const allStars = planetLib.allStars;
const mainStars = planetLib.mainStars;
const constellations = planetLib.constellations;

const fs = require( 'fs' );
// In order to wait for debugger to attach; Ctrl-D to continue.
// fs.readFileSync( '/dev/stdin' );

const Canvas = require( 'canvas' );
StarLabel.createCanvas = function () {

	return new Canvas();

};

const allStars2 = allStars.slice( 0 );
const mainStars2 = mainStars.slice( 0 );

let zoom = defaultSettings.view.zoom;
let colorlevel = defaultSettings.stars.colorlevel;
let baseBrightness = defaultSettings.stars.starbrightness;
let baseRadius = 1000 * defaultSettings.stars.starradius;

const group = new THREE.Group();
LabeledStar.initStars(
	group,
	zoom,
	colorlevel,
	baseBrightness,
	baseRadius,
	true
);
new LabelManager().addConstellationLabels( zoom );

const len = allStars.length;
for ( let idx = 0; idx < len; idx ++ ) {

	const starData = allStars2[ idx ];
	const star = allStars[ idx ];

	const letterLabel = star.letterLabel;

	// Because the stars don't yet have label vectors, this command
	// will create them.
	createLabelData( starData, 'letterLabel', letterLabel );

	const shortNameLabel = star.shortNameLabel;
	if ( shortNameLabel ) {

		createLabelData( starData, 'shortNameLabel', shortNameLabel );

	}

}

function createLabelData( starData, labelName, label ) {

	if ( label && label.vtr ) {

		starData[ labelName ] = starData[ labelName ] || {};
		starData[ labelName ].vtr = new THREE.Vector3().copy( label.vtr );
		starData[ labelName ].orthogVtr = new THREE.Vector3().copy( label.orthogVtr );

	}
	return starData;

}

let up = new THREE.Vector3( 0, 1, 0 );
let tmp = new THREE.Vector3();
let found = true;
LabeledStar.shadows = [];

// find min zoom at which each label will become visible
for ( let tenZoom = 5; tenZoom < 500 && found; tenZoom ++ ) {

	zoom = tenZoom / 10;
	LabeledStar.updateStars( group, zoom, colorlevel, baseBrightness, baseRadius );
	
	found = false;
	for ( let idx = 0; idx < allStars.length; idx ++ ) {

		let star = allStars[ idx ];
		let starData = allStars2[ idx ];
		if ( star.main ) {

			star.setLabelPosition( zoom, tmp, up, true );

			if ( typeof starData.shortNameLabel.minZoom === 'undefined' ) {

				found = true;
				if ( star.setLabelVisibility( true, zoom ) ) {

					starData.shortNameLabel.minZoom = zoom;

				}

			}

		}
		if ( star.letterLabel && star.letterLabel.vtr ) {

			if ( star.getLabel() || zoom >= 1.8 ) {

				star.setLabelPosition( zoom, tmp, up, false );

				if ( typeof starData.letterLabel.minZoom === 'undefined' ) {

					found = true;
					if ( star.setLabelVisibility( false, zoom ) ) {

						starData.letterLabel.minZoom = zoom;

					}

				}

			}

		}

	}

}

// Remove labelObjs from constellations, because they won't JSON.stringify().
for ( let constell in constellations ) {

	if ( constellations.hasOwnProperty( constell ) ) {

		constellations[ constell ].labelObjs = undefined;

	}

}

let writer = fs.createWriteStream( process.argv[ 2 ] );

writer.write( 'let constellations =\n' );
writer.write( JSON.stringify( constellations, undefined, '\t' ) );
writer.write( ';\n\n' );
writer.write( 'let allStars =\n' );
writer.write( JSON.stringify( allStars2, undefined, '\t' ) );
writer.write( ';\n\n' );
writer.write( 'let mainStars =\n' );
writer.write( JSON.stringify( mainStars2, undefined, '\t' ) );
writer.write( ';\n\n' );
	
writer.write( 'export { constellations, allStars, mainStars };\n' );

writer.end( '' );

writer.on( 'finish', () => { console.log( 'finished ' ); } );

