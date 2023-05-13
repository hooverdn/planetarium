/*
 * (MIT License)
 * Copyright © 2018-2023  Douglas N. Hoover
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

import {
	Vector3
} from '../../js/three.js/three.module.js';

import { amaltheaShadowMap } from './AmaltheaShadowMap.js';
import { thebeShadowMap } from './ThebeShadowMap.js';
//import { ioShadowMap } from './IoShadow.js';

const moonShadowMaps = {
	amalthea: amaltheaShadowMap,
	thebe: thebeShadowMap,
	//io: ioShadowMap,
};

function copyMap( shade, target ) {

	if ( ! target ) target = [];
	else target.length = 0;

	for ( let idx = 0; idx < shade.length; idx ++ ) {

		if ( target[ idx ] === undefined ) target[ idx ] = [];

		for ( let jdx = 0; jdx < shade[ idx ].length; jdx ++ )
			target[ idx ][ jdx ] = shade[ idx ][ jdx ];

	}

	return target;

}

function copyMapToArray( shade, target ) {

	if ( ! target ) target = [];
	else target.length = 0;

	let kdx = 0;
	for ( let idx = 0; idx < shade.length; idx ++ ) {

		for ( let jdx = 0; jdx < shade[ idx ].length; jdx ++ )
			target[ kdx ++ ] = shade[ idx ][ jdx ];

	}

	return target;

}

function copyMapToImageData( shade, target ) {

	if ( ! target ) target = [];
	else target.length = 0;

	let kdx = 0;
	for ( let idx = 0; idx < shade.length; idx ++ ) {

		for ( let jdx = 0; jdx < shade[ idx ].length; jdx ++ )
			target[ kdx ++ ] = 255 * shade[ idx ][ jdx ];

	}

	return target;

}

function lerpMaps( t, shade1, shade2, target ) {

	if ( ! target ) target = [];
	else target.length = 0;

	for ( let idx = 0; idx < shade1.length; idx ++ ) {

		if ( target[ idx ] === undefined ) target[ idx ] = [];

		for ( let jdx = 0; jdx < shade1[ idx ].length; jdx ++ ) {

			target[ idx ][ jdx ] =
				( 1 - t ) * shade1[ idx ][ jdx ] + t * shade2[ idx ][ jdx ];

		}

	}

	return target;

}

function lerpMapsToArray( t, shade1, shade2, target ) {

	if ( ! target ) target = [];
	else target.length = 0;

	let kdx = 0;
	for ( let idx = 0; idx < shade1.length; idx ++ ) {

		for ( let jdx = 0; jdx < shade1[ idx ].length; jdx ++ ) {

			target[ kdx ++ ] =
				( 1 - t ) * shade1[ idx ][ jdx ] + t * shade2[ idx ][ jdx ];

		}

	}

	return target;

}

function lerpMapsToImageData( t, shade1, shade2, target ) {

	if ( ! target ) target = [];
	else target.length = 0;

	let kdx = 0;
	for ( let idx = 0; idx < shade1.length; idx ++ ) {

		for ( let jdx = 0; jdx < shade1[ idx ].length; jdx ++ ) {

			target[ kdx ++ ] =
				255 * ( ( 1 - t ) * shade1[ idx ][ jdx ] + t * shade2[ idx ][ jdx ] );

		}

	}

	return target;

}

function getShadowMap( name, angle, target ) {

	if ( name in moonShadowMaps ) {

		let angles = moonShadowMaps[ name ].angles;
		let shades = moonShadowMaps[ name ].shades;
		if ( angle > angles[ 0 ] || angle < angles[ angles.length - 1 ] ) {

			const shade = shades[ 0 ];
			if ( ! target ) target = [];

			for ( let idx = 0; idx < shade.length; idx ++ ) {

				if ( target[ idx ] === undefined ) target[ idx ] = [];

				for ( let jdx = 0; jdx < shade[ idx ].length; jdx ++ )
					target[ idx ][ jdx ] = 0;

			}

			return target;

		} else {

			for ( let idx = 0; idx < angles.length; idx ++ ) {

				if ( angle === angles[ idx ] ) {

					return copyMap( shades[ idx ], target );

				} else if ( angle > angles[ idx ] ) {

					let b = angles[ idx - 1 ];
					let a = angles[ idx ];
					let t = ( b - angle ) / ( b - a );
					return lerpMaps( t, shades[ idx - 1 ], shades[ idx ], target );

				}

			}

		}

	}

	return null;

}

function getShadowArray( name, angle, target ) {

	if ( name in moonShadowMaps ) {

		const angles = moonShadowMaps[ name ].angles;
		const shades = moonShadowMaps[ name ].shades;

		if ( angle > angles[ 0 ] || angle < angles[ angles.length - 1 ] ) {

			const shade = shades[ 0 ];
			if ( ! target ) target = [];

			let kdx = 0;
			for ( let idx = 0; idx < shade.length; idx ++ ) {

				for ( let jdx = 0; jdx < shade[ idx ].length; jdx ++ )
					target[ kdx ++ ] = 0;

			}

			return target;

		} else {

			for ( let idx = 0; idx < angles.length; idx ++ ) {

				if ( angle === angles[ idx ] ) {

					return copyMapToArray( shades[ idx ], target );

				} else if ( angle > angles[ idx ] ) {

					let b = angles[ idx - 1 ];
					let a = angles[ idx ];
					let t = ( b - angle ) / ( b - a );
					return lerpMapsToArray( t, shades[ idx - 1 ], shades[ idx ], target );

				}

			}

		}

	}

	return null;

}

function getShadowImageData( name, angle, target ) {

	if ( name in moonShadowMaps ) {

		const angles = moonShadowMaps[ name ].angles;
		const shades = moonShadowMaps[ name ].shades;

		//console.log( name, angles[ 0 ], angle, angles[ angles.length - 1 ] );
		if ( angle >= angles[ 0 ] && angle <= angles[ angles.length - 1 ] ) {

			// const shade = shades[ 0 ];
			// if ( ! target ) target = [];

			// let kdx = 0;
			// for ( let idx = 0; idx < shade.length; idx ++ ) {

			// 	for ( let jdx = 0; jdx < shade[ idx ].length; jdx ++ )
			// 		target[ kdx ++ ] = 0;

			// }

			// return target;

			//} else {

			for ( let idx = 0; idx < angles.length; idx ++ ) {

				if ( angle === angles[ idx ] ) {

					return copyMapToImageData( shades[ idx ], target );

				} else if ( angle < angles[ idx ] ) {

					let b = angles[ idx ];
					let a = angles[ idx - 1 ];
					let t = ( angle - a ) / ( b - a );
					//console.log( name, 'angle', angle, a, b, t, ( 1 - t ) * a + t * b );
					return lerpMapsToImageData( t, shades[ idx - 1 ], shades[ idx ], target );

				}

			}

		}

	}

	return null;

}

function getShadowValue1( idx, jdx, shade ) {

	if ( jdx > 2 * idx + 1 ) return undefined;

	const kdx = idx * idx + jdx;

	if ( kdx >= shade.length ) return 0;

	return shade[ kdx ];

}

function getIndex( ct, theta ) {

	const angleIncrem = Math.PI / ct;
	theta -= angleIncrem;
	if ( theta < 0 ) theta += 2 * Math.PI;

	return theta / ( 2 * angleIncrem );

}

function getLerpValue( theta, array, start, ct ) {

	const idx = getIndex( ct, theta );
	const idxFloor = Math.floor( idx );
	const idxCeil = Math.ceil( idx );
	if ( idxCeil === ct ) idxCeil = 0;

	const t = idx - idxFloor;

	//console.log( 'getLerpValue', theta, start, ct, idx, idxFloor, idxCeil, t,
	//			 ( 1 - t ) * array[ start + idxFloor ] + t * array[ start + idxCeil ] );

	return ( 1 - t ) * array[ start + idxFloor ] + t * array[ start + idxCeil ];

}

function getShadowValue( layer, theta, shade ) {

	const layerCt = Math.sqrt( shade.length );
	const layer1 = Math.floor( layer );
	const start1 = layer1 * layer1;
	const ct1 = 2 * layer1 + 1;

	const val1 = getLerpValue( theta, shade, start1, ct1 );
	if ( layer1 === layer ) return val1;

	const layer2 = Math.ceil( layer );
	const start2 = layer2 * layer2;
	const ct2 = 2 * layer2 + 1;

	const val2 = getLerpValue( theta, shade, start2, ct2 );

	const t = layer - layer1;

	//console.log( 'getShadowValue', layer, theta, ( 1 - t ) * val1 + t * val2 );
	return ( 1 - t ) * val1 + t * val2;

}

const getShadowAtPoint = function () {

	const offset = new Vector3();

	return function ( ctr, normal, u, v, radiusIncrem, pt, shade ) {

		offset.subVectors( pt, ctr );
		offset.projectOnPlane( normal );
		const r = offset.length();
		const layer = r / radiusIncrem;

		const theta = Math.acos( offset.dot( v ) / r );

		return getShadowValue( layer, theta, shade );

	};

};


function check() {

	const angles = moonShadowMaps.amalthea.angles;
	const shades = moonShadowMaps.amalthea.shades;
	console.log( 'angles', angles.length, 'shade', shades.length );

	shades.forEach( x => {

		//console.log( x.length );
		let str = '';
		x.forEach( n => str += n.length + ' ' );
		console.log( str, '\n' );

	} );

}

// console.log( getShadowMap( 'amalthea', - 0.0025101919227997045, [] ) );
// const array = getShadowArray( 'amalthea', - 0.0025101919227997045, [] );

// console.log( 4, 10, getShadowValue( 4, 10, array ) );
// console.log( 10, 4, getShadowValue( 10, 4, array ) );

//check();

export { getShadowImageData };
