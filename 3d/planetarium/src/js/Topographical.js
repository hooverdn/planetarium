
import {
	Spherical,
} from 'three';

import Geometry from './Geometry.js';
import phobosVals from './PhobosTopographicalData.js';
import deimosVals from './DeimosTopographicalData.js';
import proteusVals from './ProteusTopographicalData.js';
import amaltheaVals from './AmaltheaTopographicalData.js';
import { moonInfo } from './Planet.js';

function topographical( radius, f ) {

	console.log( radius );
	let sph = new Spherical();
	return function ( u, v, pos ) {

		u = u + 0.5;
		u = u >= 1 ? u - 1 : u;

		sph.phi = v * Math.PI;
		sph.theta = u * 2 * Math.PI;
		sph.radius = - f( u, v ) / radius;

		pos.setFromSpherical( sph );

		//console.log( u, v, sph.radius );

	};

}

let phobosParam = topographical(
	moonInfo.phobos.diamKM / 2,
	Geometry.parameterizeArray( phobosVals )
);
let deimosParam = topographical(
	moonInfo.deimos.diamKM / 2,
	Geometry.parameterizeArray( deimosVals )
);
let proteusParam = topographical(
	moonInfo.proteus.diamKM / 2,
	Geometry.parameterizeArray( proteusVals )
);
let amaltheaParam = topographical(
	moonInfo.amalthea.diamKM / 2,
	Geometry.parameterizeArray( amaltheaVals )
);

export { phobosParam, deimosParam, proteusParam, amaltheaParam };
