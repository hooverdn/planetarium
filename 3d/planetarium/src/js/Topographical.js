
import {
	Spherical,
} from 'three';

import Geometry from './Geometry.js';
import phobosVals from './PhobosTopographicalData.js';

function topographical( f ) {

	let sph = new Spherical();
	return function ( u, v, pos ) {

		u = u + 0.5;
		u = u >= 1 ? u - 1 : u;

		sph.phi = v * Math.PI;
		sph.theta = u * 2 * Math.PI;
		sph.radius = - f( u, v ) / 10.2;

		pos.setFromSpherical( sph );

		//console.log( u, v, sph.radius );

	};

}


let phobosParam = topographical( Geometry.parameterizeArray( phobosVals ) );

export { phobosParam };
