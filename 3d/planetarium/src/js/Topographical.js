
import {
	Spherical,
} from '../../js/three.js/three.module.js';

//import Geometry from './Geometry.js';
//import phobosVals from './PhobosTopographicalData.js';
import deimosVals from './DeimosTopographicalData.js';
//import proteusVals from './ProteusTopographicalData.js';
//import amaltheaVals from './AmaltheaTopographicalData.js';
import { moonInfo } from './Planet.js';


// function topographical( min, radius, f, doLogging ) {


// 	let sph = new Spherical();
// 	return function ( u, v, pos ) {

// 		//console.log( u, v );
// 		//if ( ! isPhobos ) {

// 		u = u + 0.5 + min;
// 		u = u > 1 ? u - 1 : u;

// 		//}
// 		sph.phi = ( 1 - v ) * Math.PI;
// 		sph.theta = u * 2 * Math.PI;
// 		sph.radius = f( u, v ) / radius;

// 		pos.setFromSpherical( sph );
// 		// if ( v === 0 || v === 1 ) {

// 		// 	pos.x = 0;
// 		// 	pos.z = 0;

// 		// }
// 		if ( doLogging ) {

// 			console.log(
// 				u * 360,
// 				90 - v * 180,
// 				f( u, v ),
// 				pos
// 			);

// 		}

// 	};

// }

// function phobosParam( min ) {

// 	return topographical(
// 		min,
// 		moonInfo.phobos.diamKM / 2,
// 		Geometry.parameterizeArray( phobosVals )
// 	);

// }
function deimosParam( min ) {

	let sph = new Spherical();
	// console.log( 'deimos rows', deimosVals.length );
	// for ( let idx = 0; idx < deimosVals.length; idx ++ ) {

	// 	console.log( 'deimos row', idx, 'cols', deimosVals[ idx ].length );

	// }
	return function ( u, v, pos ) {

		u = u + 0.75;
		u = u > 1 ? u - 1 : u;
		//v = 1 - v;
		sph.radius =
			( deimosVals[ Math.round( v * 37 - 0.1 ) ][ Math.round( u * 72 ) % 72 ] /
				( moonInfo.deimos.diamKM / 2 ) );

		sph.phi = v * Math.PI;
		sph.theta = /*Math.PI / 2 -*/ u * 2 * Math.PI;

		pos.setFromSpherical( sph );
		if ( v >= 1 - min / 2 ) {

			pos.x = 0;
			pos.z = 0;

		}
		//console.log( Math.round( u * 72 ), Math.round( v * 37 ), pos );
		// console.log(
		// 	u * 360,
		// 	90 - v * 180,
		// 	deimosVals[ Math.round( v * 37 ) ][ Math.round( u * 72 ) % 71 ],
		// 	pos
		// );

	};

}

// function proteusParam( min ) {

// 	let sph = new Spherical();
// 	// console.log( 'proteus rows', proteusVals.length );
// 	// for ( let idx = 0; idx < proteusVals.length; idx ++ ) {

// 	// 	console.log( 'proteus row', idx, 'cols', proteusVals[ idx ].length );

// 	// }
// 	return function ( u, v, pos ) {

// 		//u = 1 - u;
// 		//v = 1 - v;
// 		sph.radius =
// 			( proteusVals[ Math.round( u * 72 ) ][ Math.round( v * 36 - 0.1 ) ] /
// 				( moonInfo.proteus.diamKM / 2 ) );

// 		if ( ! sph.radius ) {

// 			console.log( 'proteus', u, v, Math.round( u * 72 ),
// 						 Math.round( v * 37 - 0.1 ) );

// 		}

// 		sph.phi = v * Math.PI;
// 		sph.theta = /*Math.PI / 2 -*/ u * 2 * Math.PI;

// 		pos.setFromSpherical( sph );
// 		if ( v >= 1 - min / 2 ) {

// 			pos.x = 0;
// 			pos.z = 0;

// 		}
// 		//console.log( Math.round( u * 72 ), Math.round( v * 37 ), pos );
// 		// console.log(
// 		// 	u * 360,
// 		// 	90 - v * 180,
// 		// 	proteusVals[ Math.round( v * 37 ) ][ Math.round( u * 72 ) % 71 ],
// 		// 	pos
// 		// );

// 	};

// }
// function amaltheaParam( min ) {

// 	let sph = new Spherical();
// 	// console.log( 'amalthea rows', amaltheaVals.length );
// 	// for ( let idx = 0; idx < amaltheaVals.length; idx ++ ) {

// 	// 	console.log( 'amalthea row', idx, 'cols', amaltheaVals[ idx ].length );

// 	// }
// 	return function ( u, v, pos ) {

// 		//u = 1 - u;
// 		//v = 1 - v;
// 		sph.radius =
// 			( amaltheaVals[ Math.round( u * 72 ) ][ Math.round( v * 36 - 0.1 ) ] /
// 			( moonInfo.amalthea.diamKM / 2 ) );

// 		if ( ! sph.radius ) {

// 			console.log( 'amalthea', u, v, Math.round( u * 72 ) % 72,
// 						 Math.round( v * 37 - 0.1 ) );

// 		}

// 		sph.phi = v * Math.PI;
// 		sph.theta = /*Math.PI / 2 -*/ u * 2 * Math.PI;

// 		pos.setFromSpherical( sph );
// 		if ( v >= 1 - min / 2 ) {

// 			pos.x = 0;
// 			pos.z = 0;

// 		}
// 		//console.log( Math.round( u * 72 ), Math.round( v * 37 ), pos );
// 		// console.log(
// 		// 	u * 360,
// 		// 	90 - v * 180,
// 		// 	amaltheaVals[ Math.round( v * 37 ) ][ Math.round( u * 72 ) % 71 ],
// 		// 	pos
// 		// );

// 	};

// }

export { deimosParam, /* proteusParam, amaltheaParam */ };
