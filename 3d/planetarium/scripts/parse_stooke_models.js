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

function roundTo3( x ) {

	return Math.round( x * 1000 ) / 1000;

}

function str( n ) {

	n = roundTo3( n );
	if ( n >= 0 ) return '' + n;
	else return '- ' + ( - n );

}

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

let vertexList = [];
const vertices = [];
const vertexNormals = [];
let minus90done = false;
let plus90done = false;
let tmp = new THREE.Vector3();
let sph = new THREE.Spherical();
let lineCt = 0;

lr.on('line', function (line) {

	lineCt ++;
	const pieces = line.split( /\s+/ ).map( parseFloat );
	pieces.push( line );
	vertexList.push( pieces );

});

function compare( x, y ) {

	//console.log( x, y, x[ 2 ] < y[ 2 ] || ( x[ 2 ] === y[ 2 ] && x[ 1 ] < y[ 1 ] ) );
	return x[ 2 ] !== y[ 2 ] ? x[ 2 ] - y[ 2 ] : x[ 1 ] - y[ 1 ];

}

function parseVertexList() {

	vertexList.sort( compare );
	//console.log( line, pieces );
	// skip 360 - same as 0

	for ( let idx = 0; idx < vertexList.length; idx ++ ) {

		let pieces = vertexList[ idx ];
		sph.phi = Math.PI / 2 - ( pieces[ 2 ] / 180 ) * Math.PI;
		sph.theta = - ( pieces[ 1 ] / 180 ) * Math.PI;
		sph.radius = pieces[ 3 ];

		tmp.setFromSpherical( sph );

		console.log( '\t\t' + str( tmp.x ) + ', ' + str( tmp.y ) + ', ' + str( tmp.z ) + ', // ' + pieces[ 4 ] );

		vertices.push( tmp.clone() );
		vertexNormals.push( new THREE.Vector3() );

	}

	console.log( '\t],\n\n' );

}

lr.on('end', function () {

	parseVertexList();
	console.log( '\tfaces: [' );
	writeSphereIndices( 73, 38 );

	console.log( '\t],\n\n\tvertexNormals: [' );
	writeVertexNormals( 73, 37 );

	console.log( '\t],\n\n\tuvs: [' );

	for ( let h = 0; h <= 36; h ++ ) {

		for ( let w = 0; w <= 72; w ++ ) {

			let u = 1.0 - w / 72;
			console.log( '\t\t' + str( u ) + ', ' + str( h / 36 )  + ',' );

		}

	}

	console.log( '\t],\n\n};\n' );
	console.log( 'export default', process.argv[ 2 ] + ';\n' );

});

/**
 *  Substantially copying three.js SphereGeometry.js
 */
function writeSphereIndices( width, height ) {

	const grid = createGrid( width, height );

	for ( let iy = 0; iy < height - 2; iy ++ ) {

		for ( let ix = 0; ix < width - 1; ix ++ ) {

			const a = grid[ iy ][ ix + 1 ];
			const b = grid[ iy ][ ix ];
			const c = grid[ ( iy + 1 ) ][ ix ];
			const d = grid[ ( iy + 1 ) ][ ix + 1 ];

			if ( iy !== 0 ) {

				accumulateFaceNormal( a, b, d );
				console.log( '\t\t' + a + ', ' + b + ', ' + d + ',');

			}
			if ( iy !== height - 1 ) {

				accumulateFaceNormal( b, c, d );
				console.log( '\t\t' + b + ', ' + c + ', ' + d + ',' );

			}

		}

	}

}

const processVertexNormals = function () {

	const tmp = new THREE.Vector3();

	return function( width, height ) {

		tmp.set( 0, 0, 0 );
		for ( let idx = 0; idx < width; idx ++ ) {

			tmp.add( vertexNormals[ idx ] );

		}
		for ( let idx = 0; idx < width; idx ++ ) {

			vertexNormals[ idx ].copy( tmp );

		}
		let offset = width * ( height - 1 );
		tmp.set( 0, 0, 0 );
		for ( let idx = 0; idx < width; idx ++ ) {

			tmp.add( vertexNormals[ offset + idx ] );

		}
		for ( let idx = 0; idx < width; idx ++ ) {

			vertexNormals[ offset + idx ].copy( tmp );

		}

		offset = width;
		for ( let idx = 1; idx < height; idx ++, offset += width ) {

			vertexNormals[ offset ].add( vertexNormals[ offset + width - 1 ] );
			vertexNormals[ offset + width - 1 ].copy( vertexNormals[ offset ] );

		}

	};

}();

function writeVertexNormals( width, height ) {

	processVertexNormals( width, height );

	for ( let idx = 0; idx < vertexNormals.length; idx ++ ) {

		let vertex = vertexNormals[ idx ].normalize();
		console.log( '\t\t' + str( vertex.x ) + ', ' + str( vertex.y ) + ', ' + str( vertex.z ) + ',' );

	}

}

function createGrid( h, v ) {

	ct = 0;
	let grid = [];
	let row = [];

	for ( let jdx = 0; jdx < v; jdx ++ ) {

		row = [];
		for ( let idx = 0; idx < h; idx ++ ) {

			row.push( ct ++ );

		}
		grid.push( row );

	}

	return grid;

}

let accumulateFaceNormal = function () {

	const tmp1 = new THREE.Vector3();
	const tmp2 = new THREE.Vector3();

	return function ( a, b, c ) {

		tmp1.subVectors( vertices[ b ], vertices[ a ] );
		tmp2.subVectors( vertices[ c ], vertices[ a ] );
		tmp1.cross( tmp2 );

		vertexNormals[ a ].add( tmp1 );
		vertexNormals[ b ].add( tmp1 );
		vertexNormals[ c ].add( tmp1 );

	}

}();
