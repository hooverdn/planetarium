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
let lr = new LineByLineReader(process.argv[3]); // nodel file name
const vertices = [];

console.log(
	'let ' +
		process.argv[2] + // model name
		' = {\n' +
		'\tvertices: ['
);

let row = 0;
let col = 0;

lr.on('error', function (err) {
	// 'err' contains error object
    console.error( JSON.stringify( err ) );
});

let vertexCt;
let faceCt;
let tmp = new THREE.Vector3();
let q1 = new THREE.Quaternion();
let q2 = new THREE.Quaternion();

const xaxis = new THREE.Vector3( 1, 0, 0 );
const yaxis = new THREE.Vector3( 0, 1, 0 );
const zaxis = new THREE.Vector3( 0, 0, 1 );


lr.on('line', function (line) {

	const pieces = line.split( /\s+/ );
	if ( row === 0 ) {

		vertexCt = parseInt( pieces[ 1 ] );
		faceCt = parseInt( pieces[ 2 ] );

	} else if ( row <= vertexCt ) {

		tmp.set(
			parseFloat(  pieces[ 2 ] / 10.2 ),
			parseFloat( pieces[ 3 ] / 10.2 ),
			parseFloat( pieces[ 4 ] / 10.2 )
		);
		tmp.applyAxisAngle( zaxis, Math.PI / 2 );
		tmp.applyAxisAngle( xaxis, - Math.PI / 2 );
		tmp.applyAxisAngle( yaxis, Math.PI );

		console.log(
			'\t\t' + tmp.x + ', ' +
			tmp.y + ', ' +
			tmp.z + ',' +
				' // ' + ( row - 1 )
		);
		vertices.push( tmp.clone() );

	} else if ( row <= vertexCt + faceCt + 1 ) {

		if ( row === vertexCt + 1 ) {

			console.log( '\t],\n\n\tfaces: [' );

		}
		console.log(
			'\t\t' + ( pieces[ 2 ] - 1 ) + ', ' +
				( pieces[ 3 ] - 1 ) + ', ' +
				( pieces[ 4 ] - 1 ) + ',' +
				' // ' + ( row - vertexCt - 1 )
		);

	}
	row ++;

});

lr.on('end', function () {

	console.log( '\t],\n\n\tuvs: [' );
	const sph = new THREE.Spherical();

	for ( let idx = 0; idx < vertices.length; idx++ ) {

		sph.setFromVector3( vertices[ idx ] );
		let u = sph.theta / ( 2 * Math.PI );// + 0.25;
		u = u + 0.5;
		let v = 1 - sph.phi / Math.PI;
		console.log( '\t\t' + u + ', ' + v + ',' );

	}

	console.log( '\t],\n\n\tuvs: [' );

	console.log( 0.5 + ', ' + 0 + ',' );
	for ( let h = 1; h < 38; h ++ ) {

		for ( let w = 0; w < 72; w ++ ) {

			let u = 1.5 - w / 72;
			u = u >= 1 ? u - 1 : u;
			console.log( '\t\t' + u + ', ' + ( h / 38 )  + ',' );

		}

	}

	console.log( '\t]\n\n};\n\n' );
	console.log( 'export default phobosModel;\n' );
	// All lines are read and file is closed.

});

