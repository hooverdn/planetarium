/*
 * (MIT License)
 * Copyright © 2017-2020  Douglas N. Hoover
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
document = null;

THREE = require( 'three' );
const planetLib = require( '../js/planetlib2.umd.js' );
const Utils = planetLib.Utils;
const StarData = planetLib.StarData;
const LabeledStar = planetLib.LabeledStar;
const StarLabel = planetLib.StarLabel;
const LabelManager = planetLib.LabelManager;
const defaultSettings = planetLib.defaultSettings;
const allStars = planetLib.allStars;
const constellations = planetLib.constellations;

const fs = require( 'fs' );
// In order to wait for debugger to attach; Ctrl-D to continue.
// fs.readFileSync( '/dev/stdin' );

const { createCanvas } = require( 'canvas' );
StarLabel.createCanvas = createCanvas;


const presetDegrees = {
	'1142': 315,  // 17 Tau, Electra
	'1149': 154,  // 20 Tau, Maia
	'1151': 86,   // 21 Tau, Asterope
	'1152': 140,  // 22 Tau, Sterope
	'1156': 295,  // 23 Tau,  V971, Merope
	'1165': 295,  // eta Tau, Alcyone
	'1180': 160,  // 28 Tau, BU, Pleione
};

for ( let idx = 0; idx < allStars.length; idx ++ ) {

	let preset = presetDegrees[ '' + allStars[ idx ][ StarData.hr ] ];
	if ( preset !== undefined )
		allStars[ idx ][ StarData.labelDegrees ] = preset;

}


// Make a copy to retain star data after initStars.
const allStars2 = allStars.slice( 0 );

let zoom = defaultSettings.view.zoom;
let colorlevel = defaultSettings.stars.colorlevel;
let baseBrightness = defaultSettings.stars.starbrightness;
let baseRadius = 1000 * defaultSettings.stars.starradius;

console.log( 'addConstellationLabels' );
const group = new THREE.Group();
new LabelManager().addConstellationLabels( zoom );

console.log( 'init stars' );
LabeledStar.initStars(
	group,
	undefined,
	undefined,
	zoom,
	colorlevel,
	baseBrightness,
	baseRadius,
	true
);

console.log( 'createLabelData' );
const len = allStars.length;
for ( let idx = 0; idx < len; idx ++ ) {

	const starData = allStars2[ idx ];
	const star = allStars[ idx ];

	const label = star.label;

	createLabelData( starData, label );

}

function createLabelData( starData, label ) {

	if ( label && label.degreesDefined() ) {

		starData[ StarData.labelDegrees ] = label.degrees; //[ label.vtr.x, label.vtr.y, label.vtr.z ];
		//starData[ StarData.orthogVtr ] =
		//	[ label.orthogVtr.x, label.orthogVtr.y, label.orthogVtr.z ];

	}
	return starData;

}

let up = new THREE.Vector3( 0, 1, 0 );
let tmp = new THREE.Vector3();
let found = 1;
LabeledStar.shadows = [];

console.log( 'compute label vectors' );
// find min zoom at which each label will become visible
const zooms = [ 1, 2, 5, 10, 20, 40, 60, 80, 100, 200, 300, 500, 750, 1000, 1500, 2000,
				2500, 3000, 3500, 4000, 4500, 5000, 10000, 20000, 30000, 40000, 50000, 200000000 ];
for ( let jdx = 0; jdx < zooms.length; jdx ++ ) {

	found = 0;
	zoom = zooms[ jdx ];

	for ( let idx = 0; idx < allStars.length; idx ++ ) {

		let star = allStars[ idx ];
		if ( star.label ) {

			if ( ! star.label.degreesDefined() ) {

				star.computeLabelVectors( zoom );
				if ( ! star.label.degreesDefined() ) {

					found ++;

				} else {

					const starData = allStars2[ idx ];
					starData[ StarData.labelDegrees ] = star.label.degrees;

				}

			} else if ( idx === 0 ) {

				console.log( star.label.label + ' has degrees.' );

			}

		}

	}
	//if ( tenZoom % 100 === 0 ) {
	//console.error( 'label vectors, tenZoom', zoom, ' found', found );
	console.log( 'label vectors, zoom', zoom, ' found', found );
	//}

}

console.log( '\nNo degrees at end' );
for ( let idx = 0; idx < allStars.length; idx ++ ) {

	let star = allStars[ idx ];
	if ( star.label && ! star.label.degreesDefined() ) {

		console.log( star.getLongName(), star.constell );

	}

}

console.log( '\nfind minzoom' );
found = 1;
for ( let tenZoom = 5; tenZoom < 10000 && found; tenZoom ++ ) {

	if ( tenZoom % 100 === 0 ) {

		//console.error( 'tenZoom', tenZoom, 'found', found );
		console.log( 'tenZoom', tenZoom, 'found', found );

	}
	zoom = tenZoom / 10;
	LabeledStar.updateStars( group, zoom, colorlevel, baseBrightness, baseRadius );
	found = 0;

	for ( let idx = 0; idx < allStars.length; idx ++ ) {

		allStars[ idx ].updateBrightnessAndRadius( zoom, 5 );
		allStars[ idx ].setLabelPosition( zoom, tmp, up );

	}

	for ( let idx = 0; idx < allStars.length; idx ++ ) {

		let star = allStars[ idx ];
		let starData = allStars2[ idx ];
		//if ( star.letterLabel && star.letterLabel.vtr ) {

		if ( star.label && starData[ StarData.minZoom ] === undefined ) {

			if ( star.setLabelVisibility( zoom ) ) {

				if ( starData[ StarData.main ] ) {

					starData[ StarData.minZoom ] = zoom;

				} else {

					//let intensity = Math.pow( 10, - ( star.magnitude + 1.44 ) / 2.5 );
					starData[ StarData.minZoom ] =
						Math.max( 1.3, zoom, Utils.roundTo4( star.magnitude / 2.5 ) );
					//Utils.roundTo4( Math.max( 1.3, zoom, 1 / ( 200 * intensity ) ) );
					// console.log( 'mag', star.magnitude, 'intensity', intensity,
					// 			 'minZoom', starData[ StarData.minZoom ] );

				}
				console.log(
					star.getShortName(), star.constell,
					'zoom', zoom, 'minZoom', starData[ StarData.minZoom ] );

			} else {

				found ++;

			}

		}

	}

	//if ( found <= 9 ) break;

}

console.log( 'zoom at end', zoom );

for ( let idx = 0; idx < allStars.length; idx ++ ) {

	let starData = allStars2[ idx ];
	if ( starData[ StarData.minZoom ] === undefined ) {

		starData[ StarData.minZoom ] = zoom;

	}

}

// Remove labelObjs from constellations, because they won't JSON.stringify().
for ( let constell in constellations ) {

	if ( constellations.hasOwnProperty( constell ) ) {

		constellations[ constell ].labelObjs = undefined;
		constellations[ constell ].neighbors = undefined;
		constellations[ constell ].main = undefined;

	}

}

function quote( str ) {

	if ( str === undefined ) return undefined;

	return '\'' + str + '\'';

}

let writer = fs.createWriteStream( process.argv[ 2 ] );

writer.write( 'let constellations =\n' );
writer.write( JSON.stringify( constellations, undefined, '\t' ) );
writer.write( ';\n\n' );
writer.write( 'let allStars = [\n' );
for ( let idx = 0; idx < allStars2.length; idx ++ ) {

	let star = allStars2[ idx ];
	let str = '\t[ ' +
		star[ StarData.hr ] + ', ' +
		star[ StarData.flamsteed ] + ', ' +
		quote( star[ StarData.bayer ] ) + ', ' +
		star[ StarData.superscript ] + ', ' +
		quote( star[ StarData.otherName ] ) + ', ' +
		quote( star[ StarData.constell ] ) + ', ' +
		quote( star[ StarData.variableStarName ] ) + ', ' +
		star[ StarData.ra ] + ', ' +
		star[ StarData.dec ] + ', ' +
		star[ StarData.mag ] + ', ' +
		star[ StarData.b_v ] + ', ' +
		star[ StarData.main ] + ', ' +
		star[ StarData.labelDegrees ] + ', ' +
		star[ StarData.minZoom ] +
		' ],\n';

	str = str.split( 'undefined' ).join( '' );
	str = str.split( 'null' ).join( '' );

	writer.write( str );

}
writer.write( '];\n\n' );

writer.write( 'export { constellations, allStars };\n' );

writer.end( '' );

writer.on( 'finish', () => console.log( 'finished ' ) );

