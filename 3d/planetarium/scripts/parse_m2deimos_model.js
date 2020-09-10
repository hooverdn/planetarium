/*
 * (MIT License)
 * Copyright © 2017-2019  Douglas N. Hoover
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

THREE = require( 'three' );
let LineByLineReader = require('line-by-line');
let lr = new LineByLineReader(process.argv[3]); // 'm2deimos.tab'

console.log(
	'let ' +
		process.argv[2] + // model name
		' = {\n\n\tvertices: ['
);


let row = 0;
let col = 0;

lr.on('error', function (err) {
	// 'err' contains error object
    console.error( JSON.stringify( err ) );
});

const vertices = [];
let minus90done = false;
let plus90done = false;
let tmp = new THREE.Vector3();
let sph = new THREE.Spherical();
let lineCt = 0;

lr.on('line', function (line) {

	lineCt ++;
	const pieces = line.split( /\s+/ ).map( parseFloat );
	//console.log( line, pieces );
	// skip 360 - same as 0
	if ( pieces[ 2 ] === 360 ) return;
	if ( pieces[ 1 ] === -90 ) {

		if ( minus90done ) return;
		else minus90done = true;

	} else if ( pieces[ 1 ] === 90 ) {

		if ( plus90done ) return;
		else plus90done = true;

	}

	sph.phi = Math.PI / 2 - ( pieces[ 1 ] / 180 )* Math.PI;
	sph.theta = - ( pieces[ 2 ] / 180 ) * Math.PI;  // May need to reverse this.
	sph.radius = pieces[ 3 ] / 6.2;  // Radius of Deimos in km.

	tmp.setFromSpherical( sph );

	console.log( '\t\t' + tmp.x + ', ' + tmp.y + ', ' + tmp.z + ', // ' + line );

	vertices.push( tmp.clone() );

});

lr.on('end', function () {

	console.log( '\t],\n\n' );

	console.log( '\tfaces: [\n' );
	writeSphereIndices( 37, 72 );

	console.log( '\t],\n\n\tuvs: [' );
	const sph = new THREE.Spherical();

	console.log( 0.5 + ', ' + 0 + ',' );
	for ( let h = 1; h < 38; h ++ ) {

		for ( let w = 0; w < 72; w ++ ) {

			let u = 1 - w / 72 + 0.5;
			u = u >= 1 ? u - 1 : u;
			console.log( '\t\t' + u + ', ' + ( h / 38 )  + ',' );

		}

	}

	console.log( '\t],\n\n}\n' );
	console.log( 'export default', process.argv[ 2 ] + ';\n' );

});

/**
 *  Substantially copying three.js SphereGeometry.js
 */
function writeSphereIndices( height, width ) {

	const grid = createGrid( height, width );

	for ( let iy = 0; iy < height - 1; iy ++ ) {

			for ( let ix = 0; ix < width; ix ++ ) {

				const a = grid[ iy ][ ( ix + 1 ) % width ];
				const b = grid[ iy ][ ix ];
				const c = grid[ ( iy + 1 ) ][ ix ];
				const d = grid[ ( iy + 1 ) ][ ( ix + 1 ) % width ];

				if ( iy !== 0 ) console.log( '\t\t' + a + ', ' + b + ', ' + d + ',');
				if ( iy !== height - 2 ) console.log( '\t\t' + b + ', ' + c + ', ' + d + ',' );

			}

		}

}

function createGrid( v, h ) {

	ct = 0;
	let grid = [];
	let row = [];

	for ( let idx = 0; idx < h; idx ++ ) {

		row.push( ct );

	}
	grid.push( row );
	ct ++;

	for ( let jdx = 0; jdx < v - 2; jdx ++ ) {

		row = [];
		for ( let idx = 0; idx < h; idx ++ ) {

			row.push( ct ++ );

		}
		grid.push( row );

	}

	row = [];
	for ( let idx = 0; idx < h; idx ++ ) {

		row.push( ct );

	}
	grid.push( row );

	return grid;

}
