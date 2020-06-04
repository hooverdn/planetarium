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


import {

	Box2,
	Euler,
	Frustum,
	Quaternion,
	Raycaster,
	Spherical,
	Vector2,
	Vector3,
	Vector4,

} from 'three';

let raycaster = new Raycaster();
let ncoords = new Vector2();
let v3tmp = new Vector3();

class Utils {

	static setLatLong( obj, latitude, longitude ) {

		let phi = Utils.radians( latitude ) - Math.PI / 2;
		let theta = Utils.radians( longitude );

		let euler =
            new THREE.Euler( 0, theta, phi );

		obj.setRotationFromEuler( euler );

	}

	static rotate( obj, elevation, rotation, roll ) {

		// console.log(
		// 	'elevation', elevation,
		// 	'rotation', rotation,
		// 	'roll', roll
		// );
		if ( roll === undefined ) roll = 0;

		// The - is because XYZ forms a left hand system (because the
		// Z-axis points "in", away from the viewer).  The extra PI/2
		// is because the "direction" of an object at rest is along
		// its positive Z-axis.  The PI/2 turns it onto its X-axis.  I
		// would have thought removint the Math.PI/2 and moving
		// elevation to the Z value would give the same result, but it
		// doesn't.
		let euler =
			new THREE.Euler(
				elevation,
			    rotation,
				roll,
				'YXZ'
			);

		// let q = new Quaternion();
		// console.log( 'elev', elevation, 'rotation', rotation );
		// console.log(
		// 	'euler', euler,
		// 	q.setFromEuler( euler )
		// );
		// console.log(
		// 	'euler2', euler.set( 0, - rotation, elevation, 'XYZ' ),
		// 	q.setFromEuler( euler )
		// );
		// console.log(
		// 	'euler3', euler.set( 0, rotation, elevation, 'XYZ' ),
		// 	q.setFromEuler( euler )
		// );

		// assumes center at origin (?)
		obj.setRotationFromEuler( euler );

	}

	/**
	 *  Given a obj-local position pos, return a unit vector from
	 *  world position of obj toward world position of pos.  The
	 *  vector returned will be in target, if provided.
	 */
	static getWorldDirection( obj, obj2, target ) {

		target = target || new Vector3();
		Utils.getWorldCoordinates( obj2, target );
		let worldPos = new Vector3();
		target.sub( Utils.getWorldCoordinates( obj, worldPos ) );
		target.normalize();

		console.log( 'getWorldDirection',
					 Utils.vectorToString( Utils.roundVectorTo4( target ) ) );
		return target;

	}

	static directionToWorld( obj, dir, target ) {

		target = target || new Vector3();
		Utils.getWorldCoordinates( obj, target );
		let worldPos = new Vector3();
		target.sub( Utils.getWorldCoordinates( obj, worldPos ) );
		target.normalize();

		console.log( 'directionToWorld',
					 Utils.vectorToString( Utils.roundVectorTo4( target ) ) );
		return target;

	}

 	static quaternionToObject( q ) {

		return { x: q.x, y: q.y, z: q.z, w: q.w };

	}

	static quaternionToDirection( q, dir ) {

		dir = dir || new Vector3();

		dir.copy( Utils.zaxis ).applyQuaternion( q );
		dir.multiplyScalar( - 1 );
		return dir;

	}

	static rotateQuaternionToDirection( q, dir ) {

		let qdir = Utils.quaternionToDirection( q, new Vector3() );
		qdir.multiplyScalar( - 1 );
		q.premultiply( new Quaternion().setFromUnitVectors( qdir, dir ) );
		return q;

	}

	static worldDirectionToLocal( obj, worldDir ) {

		let parentWorldQ = new Quaternion();
		obj.parent.getWorldQuaternion( parentWorldQ );
		worldDir.applyQuaternion( parentWorldQ.inverse() );

		return worldDir;

	}

	static localDirectionToWorld( obj, dir ) {

		let parentWorldQ = new Quaternion();
		obj.parent.getWorldQuaternion( parentWorldQ );
		dir.applyQuaternion( parentWorldQ );

		return dir;

	}

	/**
	 *  Convert <code>Vector3</code> <code>v</code> to spherical
	 *  coordinates for a sphere with north pole <code>pole</code> and
	 *  point <code>long0</code> on the equator with longitude 0.
	 */
	static toSpherical( pole, long0, v, target ) {

		target = target || new Spherical();

		let radius = v.length();

		// project v onto equatorial plane
		let w = v.clone();
		w.projectOnPlane( pole );

		if ( w.length() === 0 ) {

			target.set( radius, 0, 0 );

		} else {

			let phi = Math.acos( v.dot( pole ) );

			w.normalize();
			let theta = Math.acos( w.dot( long0 ) );
			if ( w.cross( long0 ).dot( pole ) < 0 ) {

				theta *= - 1;

			}
			target.set( radius, phi, theta );

		}
		return target;

	}

	/**
	 *  Rotate the object around the given point using the unit quaternion.
	 */
	static rotateAroundQuaternion( obj, q, p ) {

		let pos = p || obj.position.clone();
		obj.position.sub( pos );

		// do we want to premultiply here instead?
		obj.setRotationFromQuaternion( q );
		//obj.quaternion.multiply(q);
		obj.position.add( pos );

	}

	/**
	 *  Rotate the object around the given point using the given angle and axis.
	 */
	static rotateAroundAxisAngle( obj, axis, angle, p ) {

		let pos = p || obj.position.clone();
		obj.position.sub( pos );
		obj.setRotationFromAxisAngle( axis, angle );
		//obj.rotateOnAxis(axis, angle);
		obj.position.add( pos );

	}

	static quaternionToEuler( q, order ) {

		order = order || 'XYZ';
		let euler = new Euler( 0, 0, 0, order );
		euler.setFromQuaternion( q );
		return euler;

	}

	static getQuaternion( ctr, start, end, q ) {

		let v1 = new Vector3().subVectors( start, ctr );
		v1.normalize();

		let v2 = new Vector3().subVectors( end, ctr );
		v2.normalize();

		q = q || new Quaternion();

		return q.setFromUnitVectors( v1, v2 );

	}

	static radians( degrees ) {

		return Math.PI * ( degrees / 180 );

	}

	static degrees( radians ) {

		return 180 * ( radians / Math.PI );

	}


	// cos, sin, etc. in degrees
	static cosd( degrees ) {

		return Math.cos( Utils.radians( degrees ) );

	}

	static sind( degrees ) {

		return Math.sin( Utils.radians( degrees ) );

	}

	static acosd( x ) {

		return Utils.degrees( Math.acos( x ) );

	}

	static asind( y ) {

		return Utils.degrees( Math.asin( y ) );

	}


	static roundTo1( num ) {

		return Math.round( num * 10 ) / 10;

	}

	static roundTo2( num ) {

		return Math.round( num * 100 ) / 100;

	}

	static roundTo4( num ) {

		return Math.round( num * 10000 ) / 10000;

	}

	static roundToN( n, num ) {

		const denom = Math.pow( 10, n );
		return Math.round( num * denom ) / denom;

	}

	static roundToStepAsString( num, step ) {

		// putting in a decimal point that is not strictly needed
		// causes problems with editing number boxes.
		if ( num === Math.round( num ) ) return num.toFixed( 0 );

		// We assume that the step is of the form 10^{-digits}.
		let digits = Math.round( Math.log( 1 / step ) / Math.LN10 );
		//console.log( 'roundToStepAsString', num, step, digits, num.toFixed( digits ) );
		let str = num.toFixed( digits );
		let dotIndex = str.indexOf( '.' );
		let allZeros = true;
		for ( let idx = dotIndex + 1; allZeros && idx < str.length; idx ++ ) {

			allZeros = str.charAt( idx ) === '0';

		}

		return allZeros ? str.substring( 0, dotIndex ) : str;

	}

	static roundVectorTo4( vtr ) {

		vtr.x = Utils.roundTo4( vtr.x );
		vtr.y = Utils.roundTo4( vtr.y );
		vtr.z = Utils.roundTo4( vtr.z );

		return vtr;

	}

	static clamp( x, min, max ) {

		if ( x === undefined ) return undefined;

		return x < min ? min : ( x > max ? max : x );

	}

	/*
	 *  From https://stackoverflow.com/questions/27409074/converting-3d-position-to-2d-screen-position-r69
	 */

	static getWorldCoordinates( obj, vector ) {

		vector = vector || new Vector3();

		obj.updateWorldMatrix( true );
		vector.setFromMatrixPosition( obj.matrixWorld );

		return vector;

	}

	static getProjectedCoordinates( obj, camera, vector ) {

		vector = Utils.getWorldCoordinates( obj, vector );
		vector.project( camera );

		return vector;

	}

	static toScreenPosition( obj, camera, renderer, vector, vector2 ) {

		vector = vector || new Vector3();
		Utils.getProjectedCoordinates( obj, camera, vector );
		return Utils.projectedCoordinatesToScreen( vector, renderer, vector2 );

	}

	static worldCoordsToScreen( vector, camera, renderer, vector2 ) {

		//camera.updateMatrix();
		//camera.updateMatrixWorld();
		//camera.matrixWorldInverse.getInverse( camera.matrixWorld );

		vector.project( camera );

		return Utils.projectedCoordinatesToScreen( vector, renderer, vector2 );

	}

	static projectedCoordinatesToScreen( vector, renderer, vector2 ) {

		let widthHalf = 0.5 * renderer.getContext().canvas.width;
		let heightHalf = 0.5 * renderer.getContext().canvas.height;

		vector2 = vector2 || new Vector2();
		vector2.set( ( vector.x * widthHalf ) + widthHalf,
					 - ( vector.y * heightHalf ) + heightHalf );

		if ( vector2.x >= 0 && vector2.y >= 0 &&
			 vector2.x < 2 * widthHalf && vector2.y < 2 * heightHalf ) {

			return vector2;

		} else {

			return null;

		}

	}

	static screenCoordsToWorld( coords, camera, renderer, vector ) {

		vector = vector || new Vector3();
		vector = Utils.screenCoordinatesToProjected( coords, renderer, vector );

		vector.z = 0.5;
		vector.unproject( camera );
		//console.log( 'unprojected', vector );

		return vector;

	}

	static screenCoordsToWorldDirection( camera, renderer, coords, direction, nCoords ) {

		nCoords = nCoords || ncoords;
		direction = direction || new Vector3();
		Utils.normalizeCoords( coords, renderer, nCoords );
		raycaster.setFromCamera( nCoords, camera );
		direction.copy( raycaster.ray.direction );
		return direction;

	}

	static normalizeCoords( coords, renderer, nCoords ) {

		let rect = renderer.domElement.getBoundingClientRect();

		nCoords.x = ( ( coords.x - rect.left ) / rect.width ) * 2 - 1;
		nCoords.y = - ( ( coords.y - rect.top ) / rect.height ) * 2 + 1;

		return nCoords;

	}

	static screenCoordinatesToProjected( coords, renderer, vector ) {

		let widthHalf = 0.5 * renderer.domElement.clientWidth;
		let heightHalf = 0.5 * renderer.domElement.clientHeight;

		vector = vector || new Vector2();
		vector.set(

			( coords.x - widthHalf ) / widthHalf,
			- ( coords.y - heightHalf ) / heightHalf

		);

		return vector;

	}

	/**
	 *  Find a world unit vector that points "up" on the screen.
	 */
	static findScreenUpDirection( camera, renderer, end ) {

		end = end || new Vector3();
		let start = v3tmp;

		Utils.screenCoordsToWorld( { x: 100, y: 200 }, camera, renderer, start );
		Utils.screenCoordsToWorld( { x: 100, y: 100 }, camera, renderer, end );

		return end.sub( start ).normalize();

	}

	static getCameraFrustum( camera, frustum ) {

		frustum = frustum || new Frustum();
		frustum.setFromMatrix(
			new THREE.Matrix4().multiplyMatrices(
				camera.projectionMatrix,
				camera.matrixWorldInverse
			)
		);

		return frustum;

	}

	static makeBox( x, y, w, h, box ) {

		box = box || new Box2();
		box.min.x = x;
		box.min.y = y;
		box.max.x = x + w;
		box.max.y = y + h;
		return box;

	}


	/**
	 *  Return a random integer in [0, n).
	 */
	static randomInt( n ) {

		return n === 1 ? 0 : Math.floor( n * Math.random() );

	}

	static vectorToString( v ) {

		let str = '(';
		str += Utils.roundTo2( v.x );
		str += ', ';
		str += Utils.roundTo2( v.y );
		if ( v.z !== undefined ) {

			str += ', ';
			str += Utils.roundTo2( v.z );

		}
		if ( v.w !== undefined ) {

			str += ', ';
			str += Utils.roundTo2( v.w );

		}
		str += ')';

		return str;

	}

	static printQuaternion( q ) {

		return '(' +
			Utils.roundTo2( q.w ) + ', ' +
			Utils.roundTo2( q.x ) + ', ' +
			Utils.roundTo2( q.y ) + ', ' +
			Utils.roundTo2( q.z ) +
			')';

	}

	// For debugging, mainly
	static printWorldOrientationAndPosition( obj, name ) {

		obj.parent.updateMatrixWorld();
		let wpos = new Vector3();
		obj.getWorldPosition( wpos );
		let wq = new Quaternion();
		obj.getWorldQuaternion( wq );
		let yaxis = Utils.yaxis.clone();
		yaxis.applyQuaternion( wq );

		let ws = new Spherical().setFromVector3( yaxis );

		let msg = name ? name + ': ' : '';
		msg += 'world position: (' +
			Utils.roundTo2( wpos.x ) + ', ' +
			Utils.roundTo2( wpos.y ) + ', ' +
			Utils.roundTo2( wpos.z ) + '), ' +
			'axis: RA ' + Utils.degrees( ws.theta ) +
			', D ' + ( 90 - Utils.degrees( ws.phi ) );
		console.log( msg );

	}

	/**
	 *  Convert astronomical coordinates to spherical as used in three.js.
	 *
	 *  @param sph The Spherical object to set.  If undefined, a new
	 *  one will be created and returned.
	 *
	 *  @param dist Distance in whatever units.
	 *  @param decl Declination in degrees.
	 *  @param ra  Right ascendence in degrees.
	 *  @returns The spherical object that has been set.
	 */
	static astroToSpherical( dist, decl, ra, sph ) {

		sph = sph || new Spherical();
		sph.set( dist,
				 Math.PI / 2 - Utils.radians( decl ),
				 Utils.radians( ra ) - Math.PI / 2 );
		return sph;

	}

	static astroApplyQuaternion( decl, ra, q, out ) {

		out = out || {};
		let sph = Utils.astroToSpherical( 1, decl, ra, new Spherical() );
		let pos = new Vector3().setFromSpherical( sph );
		pos.applyQuaternion( q );
		sph.setFromVector3( pos );
		out.ra = Utils.degrees( sph.theta ) + 90;
		out.decl = 90 - Utils.degrees( sph.phi );

		return out;

	}

	static localToWorld( obj, vtr ) {

		if ( obj.parent ) {

			obj.parent.updateMatrixWorld();
			obj.localToWorld( vtr );

		}
		// else no change
		return vtr;

	}

	static worldToLocal( obj, vtr ) {

		if ( obj.parent ) {

			obj.parent.updateMatrixWorld();
			obj.worldToLocal( vtr );

		}
		// else no change
		return vtr;

	}

}

// Constants

Utils.sqrt2 = Math.sqrt( 2 );

Utils.origin = new Vector3( 0, 0, 0 );

Utils.xaxis = new Vector3( 1, 0, 0 );
Utils.yaxis = new Vector3( 0, 1, 0 );
Utils.zaxis = new Vector3( 0, 0, 1 );
Utils.xaxis4 = new Vector4( 1, 0, 0, 0 );
Utils.yaxis4 = new Vector4( 0, 1, 0, 0 );
Utils.zaxis4 = new Vector4( 0, 0, 1, 0 );

Utils.applyM4ToDirection = function () {

	let vec4 = new Vector4();
	return function ( m4, dir ) {

		vec4.set( dir.x, dir.y, dir.z, 0 );
		vec4.applyMatrix4( m4 );
		if ( vec4.w !== 0 ) {

			console.log( 'vec4.w unexpectedly nonzero', vec4 );

		}
		dir.set( vec4.x, vec4.y, vec4.z );
		return dir;

	};

}();

Utils.worldQuaternionToLocal = function () {

	let objWorldQ = new Quaternion();
	return function ( obj, worldQ, target ) {

		target = target || new Quaternion();
		obj.getWorldQuaternion( objWorldQ );
		target.multiplyQuaternions( objWorldQ.conjugate(), worldQ );
		target.normalize();

		return target;

	};

}();

Utils.localQuaternionToWorld = function () {

	let objWorldQ = new Quaternion();
	return function ( obj, localQ, target ) {

		target = target || new Quaternion();
		obj.getWorldQuaternion( objWorldQ );
		target.multiplyQuaternions( objWorldQ, localQ );
		target.normalize();

		return target;

	};

}();

export default Utils;
