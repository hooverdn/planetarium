/*
 * (MIT License)
 * Copyright © 2017-2021  Douglas N. Hoover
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

	Color,
	Euler,
	Matrix4,
	Quaternion,
	Raycaster,
	Spherical,
	Vector3,
	Vector4,

} from '../../js/three.js/three.module.js';

class Utils {

}

// Constants


Utils.fixedMode = 0;
Utils.floatingMode = 1;
//Utils.freeMode = 2;

Utils.floatModeNames = [ 'Fixed', 'Floating', 'Free' ];

Utils.sqrt2 = Math.sqrt( 2 );

Utils.origin = new Vector3( 0, 0, 0 );

Utils.xaxis = new Vector3( 1, 0, 0 );
Utils.yaxis = new Vector3( 0, 1, 0 );
Utils.zaxis = new Vector3( 0, 0, 1 );
Utils.yaxisSpherical = new Spherical( 1, 0, 0 );
Utils.zaxisSpherical = new Spherical( 1, Math.PI / 2, 0 );

// useful because it is default direction of camera.
Utils.negZaxis = new Vector3( 0, 0, - 1 );
Utils.xaxis4 = new Vector4( 1, 0, 0, 0 );
Utils.yaxis4 = new Vector4( 0, 1, 0, 0 );
Utils.zaxis4 = new Vector4( 0, 0, 1, 0 );

Utils.white = new Color( 0xffffff );
Utils.black = new Color( 0x000000 );

Utils.setLatLong = function () {

	const euler = new Euler();
	return function ( obj, latitude, longitude ) {

		let phi = Utils.radians( latitude ) - Math.PI / 2;
		let theta = Utils.radians( longitude );

		euler.set( 0, theta, phi );

		obj.setRotationFromEuler( euler );

	};

}();

Utils.rotate = function () {

	const euler = new Euler();
	return function ( obj, elevation, rotation, roll ) {

		if ( roll === undefined ) roll = 0;

		euler.set(
			elevation,
			rotation,
			roll,
			'YXZ'
		);

		// assumes center at origin (?)
		obj.setRotationFromEuler( euler );

	};

}();

/**
 *  Given a obj-local position pos, return a unit vector from
 *  world position of obj toward world position of pos.  The
 *  vector returned will be in target, if provided.
 */
Utils.getWorldDirection = function () {

	const worldPos = new Vector3();
	return function ( obj, obj2, target ) {

		Utils.getWorldCoordinates( obj2, target );
		target.sub( Utils.getWorldCoordinates( obj, worldPos ) );
		target.normalize();

		return target;

	};

}();

Utils.directionToWorld = function () {

	const worldPos = new Vector3();
	return function ( obj, dir ) {

		Utils.localToWorld( obj, dir );
		Utils.getWorldCoordinates( obj, worldPos );
		dir.sub( worldPos );
		dir.normalize();

		return dir;

	};

}();

let pObj = {};
Utils.positionToObject = function ( p ) {

	pObj.x = p.x;
	pObj.y = p.y;
	pObj.z = p.z;

	return pObj;

};

let qObj = {};
Utils.quaternionToObject = function ( q ) {

	qObj.x = q.x;
	qObj.y = q.y;
	qObj.z = q.z;
	qObj.w = q.w;

	return qObj;

};

Utils.quaternionToDirection = function ( q, dir ) {

	dir.copy( Utils.zaxis ).applyQuaternion( q );
	dir.multiplyScalar( - 1 );
	return dir;

};

Utils.rotateQuaternionToDirection = function () {

	const qdir = new Vector3();
	const newq = new Quaternion();
	return function ( q, dir ) {

		Utils.quaternionToDirection( q, qdir );
		qdir.multiplyScalar( - 1 );
		q.premultiply( newq.setFromUnitVectors( qdir, dir ) );
		return q;

	};

}();

Utils.worldDirectionToLocal = function () {

	const parentWorldQ = new Quaternion();
	return function ( obj, worldDir ) {

		obj.parent.getWorldQuaternion( parentWorldQ );
		worldDir.applyQuaternion( parentWorldQ.invert() );

		return worldDir;

	};

}();

Utils.localDirectionToWorld = function () {

	const parentWorldQ = new Quaternion();
	return function ( obj, dir ) {

		obj.parent.getWorldQuaternion( parentWorldQ );
		dir.applyQuaternion( parentWorldQ );

		return dir;

	};

}();

/**
 *  Convert <code>Vector3</code> <code>v</code> to spherical
 *  coordinates for a sphere with north pole <code>pole</code> and
 *  point <code>long0</code> on the equator with longitude 0.
 */
Utils.toSpherical = function () {

	const w = new Vector3();

	return function ( pole, long0, v, target ) {

		let radius = v.length();

		// project v onto equatorial plane
		w.copy( v );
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

	};

}();

/**
 *  Rotate the object around the given point using the unit quaternion.
 */
Utils.rotateAroundQuaternion = function ( obj, q, pos ) {

	obj.position.sub( pos );

	// do we want to premultiply here instead?
	obj.setRotationFromQuaternion( q );
	//obj.quaternion.multiply(q);
	obj.position.add( pos );

};

/**
 *  Rotate the object around the given point using the given angle and axis.
 */
Utils.rotateAroundAxisAngle = function ( obj, axis, angle, pos ) {

	obj.position.sub( pos );
	obj.setRotationFromAxisAngle( axis, angle );
	//obj.rotateOnAxis(axis, angle);
	obj.position.add( pos );

};

Utils.quaternionToEuler = function ( q, order, euler ) {

	order = order || 'XYZ';
	euler.setFromQuaternion( q, order );
	return euler;

};

// Return value is supposed to be read-and-release.
// Too hacky?
Utils.quaternionToEquatorial = function () {

	const euler = new Euler( 'YXZ' );
	const equatorial = {};
	return function ( quaternion ) {

		euler.setFromQuaternion( quaternion );
		let ra = Utils.degrees( Math.PI / 2 + euler.y );
		if ( ra < 0 ) ra += 360;
		if ( ra > 360 ) ra -= 360;
		let decl = Utils.degrees( euler.x );
		if ( decl < - 90 ) decl += 180;
		if ( decl > 90 ) decl -= 180;
		let bearing = Utils.degrees( euler.z );
		if ( bearing < - 180 ) bearing += 360;
		if ( bearing > 180 ) bearing -= 360;

		equatorial.ra = ra;
		equatorial.decl = decl;
		equatorial.bearing = bearing;

		return equatorial;

	};

}();

Utils.equatorialToQuaternionObject = function () {

	const euler = new Euler( 'YXZ' );
	const quaternion = new Quaternion();
	return function ( ra, decl, bearing, obj ) {

		euler.y = Utils.radians( ra - 90 );
		euler.x = Utils.radians( decl );
		euler.z = Utils.radians( bearing );

		quaternion.setFromEuler( euler );
		obj.x = quaternion.x;
		obj.y = quaternion.y;
		obj.z = quaternion.z;
		obj.w = quaternion.w;

		return quaternion;

	};

}();

Utils.getQuaternion = function () {

	const v1 = new Vector3();
	const v2 = new Vector3();

	return function ( ctr, start, end, q ) {

		v1.subVectors( start, ctr );
		v1.normalize();

		v2.subVectors( end, ctr );
		v2.normalize();

		return q.setFromUnitVectors( v1, v2 );

	};

}();

Utils.radians = function ( degrees ) {

	return Math.PI * ( degrees / 180 );

};

Utils.degrees = function ( radians ) {

	return 180 * ( radians / Math.PI );

};


// cos, sin, etc. in degrees
Utils.cosd = function ( degrees ) {

	return Math.cos( Utils.radians( degrees ) );

};

Utils.sind = function ( degrees ) {

	return Math.sin( Utils.radians( degrees ) );

};

Utils.acosd = function ( x ) {

	return Utils.degrees( Math.acos( x ) );

};

Utils.asind = function ( y ) {

	return Utils.degrees( Math.asin( y ) );

};

// If you want the number rounded to a given number of places, do that first.
Utils.formatNumber = function ( num ) {

	let numStr = num.toString();
	let dotIdx = numStr.indexOf( '.' );
	if ( dotIdx === - 1 ) dotIdx = numStr.length;

	// insert commas every three places numbering backwards from the dot.
	let numStr2 = numStr.substring( dotIdx );
	let marker = '';
	for ( let idx = dotIdx; idx > 0; idx -= 3 ) {

		numStr2 = numStr.substring( Math.max( idx - 3, 0 ), idx ) + marker + numStr2;
		marker = ',';

	}

	return numStr2;

};

Utils.roundTo1 = function ( num ) {

	return Math.round( num * 10 ) / 10;

};

Utils.roundTo2 = function ( num ) {

	return Math.round( num * 100 ) / 100;

};

Utils.roundTo4 = function ( num ) {

	return Math.round( num * 10000 ) / 10000;

};

Utils.roundToN = function ( n, num ) {

	const denom = Math.pow( 10, n );
	return Math.round( num * denom ) / denom;

};

Utils.roundToStepAsString = function ( num, step ) {

	// We assume that the step is of the form 10^{-digits}.
	let digits = Math.round( Math.log( 1 / step ) / Math.LN10 );

	let str = num.toFixed( digits );

	// Get rid of "negative 0".
	if ( str === '-0.0' ) str = '0.0';

	return str;

};

Utils.roundVectorTo4 = function ( vtr ) {

	vtr.x = Utils.roundTo4( vtr.x );
	vtr.y = Utils.roundTo4( vtr.y );
	vtr.z = Utils.roundTo4( vtr.z );

	return vtr;

};

Utils.clamp = function ( x, min, max ) {

	if ( x === undefined ) return undefined;

	return x < min ? min : ( x > max ? max : x );

};

let zeros100 =
	'0000000000' +
	'0000000000' +
	'0000000000' +
	'0000000000' +
	'0000000000' +
	'0000000000' +
	'0000000000' +
	'0000000000' +
	'0000000000' +
	'0000000000';
Utils.intDigits = function ( n, digits ) {

	let str = zeros100 + n;
	return str.substring( str.length - digits );

};

/*
 *  From
 *  https://stackoverflow.com/questions/27409074/converting-3d-position-to-2d-screen-position-r69
 */

Utils.getWorldCoordinates = function ( obj, vector ) {

	obj.updateWorldMatrix( true );
	vector.setFromMatrixPosition( obj.matrixWorld );

	return vector;

};

Utils.getProjectedCoordinates = function ( obj, camera, vector ) {

	Utils.getWorldCoordinates( obj, vector );
	vector.project( camera );

	return vector;

};

Utils.toScreenPosition = function ( obj, camera, renderer, vector, vector2 ) {

	Utils.getProjectedCoordinates( obj, camera, vector );
	return Utils.projectedCoordinatesToScreen( vector, renderer, vector2 );

};

Utils.worldCoordsToScreen = function ( vector, camera, renderer, vector2 ) {

	//camera.updateMatrix();
	//camera.updateMatrixWorld();
	//camera.matrixWorldInverse.getInverse( camera.matrixWorld );

	vector.project( camera );

	return Utils.projectedCoordinatesToScreen( vector, renderer, vector2 );

};

Utils.projectedCoordinatesToScreen = function ( vector, renderer, vector2 ) {

	let widthHalf = 0.5 * renderer.getContext().canvas.width;
	let heightHalf = 0.5 * renderer.getContext().canvas.height;

	vector2.set( ( vector.x * widthHalf ) + widthHalf,
				 - ( vector.y * heightHalf ) + heightHalf );

	if ( vector2.x >= 0 && vector2.y >= 0 &&
		 vector2.x < 2 * widthHalf && vector2.y < 2 * heightHalf ) {

		return vector2;

	} else {

		return null;

	}

};

Utils.screenCoordsToWorld = function ( coords, camera, renderer, vector ) {

	vector = Utils.screenCoordinatesToProjected( coords, renderer, vector );

	vector.z = 0.5;
	vector.unproject( camera );
	//console.log( 'unprojected', vector );

	return vector;

};

Utils.screenCoordsToWorldDirection = function () {

	const raycaster = new Raycaster();
	return function ( camera, renderer, coords, direction, nCoords ) {

		Utils.normalizeCoords( coords, renderer, nCoords );
		raycaster.setFromCamera( nCoords, camera );
		direction.copy( raycaster.ray.direction );
		return direction;

	};

}();

Utils.normalizeCoords = function ( coords, renderer, nCoords ) {

	let rect = renderer.domElement.getBoundingClientRect();

	nCoords.x = ( ( coords.x - rect.left ) / rect.width ) * 2 - 1;
	nCoords.y = - ( ( coords.y - rect.top ) / rect.height ) * 2 + 1;

	return nCoords;

};

Utils.screenCoordinatesToProjected = function ( coords, renderer, vector ) {

	let widthHalf = 0.5 * renderer.domElement.clientWidth;
	let heightHalf = 0.5 * renderer.domElement.clientHeight;

	vector.set(
		( coords.x - widthHalf ) / widthHalf,
		- ( coords.y - heightHalf ) / heightHalf
	);

	return vector;

};

/**
 *  Find a world unit vector that points "up" on the screen.
 */
Utils.findScreenUpDirection = function () {

	const wq = new Quaternion();
	return function ( camera, end ) {

		camera.getWorldQuaternion( wq );
		// Y-axis, not camera.up.  The latter apparently only for lookAt.
		end.copy( Utils.yaxis ).applyQuaternion( wq );
		return end;

	};

}();

Utils.getCameraFrustum = function () {

	const matrix = new Matrix4();
	return function ( camera, frustum ) {

		frustum.setFromProjectionMatrix(
			matrix.multiplyMatrices(
				camera.projectionMatrix,
				camera.matrixWorldInverse
			)
		);

		return frustum;

	};

}();

Utils.makeBox = function ( x, y, w, h, box ) {

	box.min.x = x;
	box.min.y = y;
	box.max.x = x + w;
	box.max.y = y + h;
	return box;

};


/**
 *  Return a random integer in [0, n).
 */
Utils.randomInt = function ( n ) {

	return n === 1 ? 0 : Math.floor( n * Math.random() );

};

Utils.vectorToString = function ( v ) {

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

};

Utils.printQuaternion = function ( q ) {

	return '(' +
		Utils.roundTo2( q.w ) + ', ' +
		Utils.roundTo2( q.x ) + ', ' +
		Utils.roundTo2( q.y ) + ', ' +
		Utils.roundTo2( q.z ) +
		')';

};

// For debugging, mainly
Utils.printWorldOrientationAndPosition = function () {


	const wpos = new Vector3();
	const wq = new Quaternion();
	const yaxis = Utils.yaxis.clone();
	const ws = new Spherical();
	return function ( obj, name ) {

		obj.parent.updateMatrixWorld();
		obj.getWorldPosition( wpos );
		obj.getWorldQuaternion( wq );
		yaxis.applyQuaternion( wq );

		ws.setFromVector3( yaxis );

		let msg = name ? name + ': ' : '';
		msg += 'world position: (' +
			Utils.roundTo2( wpos.x ) + ', ' +
			Utils.roundTo2( wpos.y ) + ', ' +
			Utils.roundTo2( wpos.z ) + '), ' +
			'axis: RA ' + Utils.degrees( ws.theta ) +
			', D ' + ( 90 - Utils.degrees( ws.phi ) );
		console.log( msg );

	};

}();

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
Utils.astroToSpherical = function ( dist, decl, ra, sph ) {

	sph.set( dist,
			 Math.PI / 2 - Utils.radians( decl ),
			 Utils.radians( ra ) - Math.PI / 2 );
	return sph;

};

Utils.sphericalToAstro = function ( sph, raan, astro ) {

	let ra = Utils.degrees( sph.theta - Math.PI / 2 ) - raan;
	let decl = 90 - Utils.degrees( sph.phi );
	if ( ra < 0 ) ra += 360;
	else if ( ra > 360 ) ra -= 360;

	astro.ra = ra;
	astro.decl = decl;
	astro.distance = sph.radius;//distance;

};

Utils.astroApplyQuaternion = function () {

	const sph = new Spherical();
	const pos = new Vector3();
	return function ( decl, ra, q, out ) {

		Utils.astroToSpherical( 1, decl, ra, sph );
		pos.setFromSpherical( sph );
		pos.applyQuaternion( q );
		sph.setFromVector3( pos );
		out.ra = Utils.degrees( sph.theta ) + 90;
		out.decl = 90 - Utils.degrees( sph.phi );

		return out;

	};

}();

Utils.localToWorld = function ( obj, vtr ) {

	if ( obj.parent ) {

		obj.parent.updateMatrixWorld();
		obj.localToWorld( vtr );

	}

	// else no change
	return vtr;

};

Utils.worldToLocal = function ( obj, vtr ) {

	if ( obj.parent ) {

		obj.parent.updateMatrixWorld();
		obj.worldToLocal( vtr );

	}

	// else no change
	return vtr;

};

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

		obj.getWorldQuaternion( objWorldQ );
		target.multiplyQuaternions( objWorldQ.conjugate(), worldQ );
		target.normalize();

		return target;

	};

}();

Utils.localQuaternionToWorld = function () {

	let objWorldQ = new Quaternion();
	return function ( obj, localQ, target ) {

		obj.getWorldQuaternion( objWorldQ );
		target.multiplyQuaternions( objWorldQ, localQ );
		target.normalize();

		return target;

	};

}();

Utils.getWDirectionToWPos = function () {

	const worldPos = new Vector3();
	return function ( obj, wPos, direction ) {

		obj.getWorldPosition( worldPos );
		direction.subVectors( wPos, worldPos ).normalize();

		return direction;

	};

}();

Utils.getWDirectionToObj = function () {

	const destWPos = new Vector3();
	return function ( obj, destObj, direction ) {

		destObj.getWorldPosition( destWPos );
		return Utils.getWDirectionToWPos( obj, destWPos, direction );

	};

}();

Utils.getLocalDirectionToWPos = function () {

	return function ( obj, wPos, direction ) {

		direction.copy( wPos );
		obj.worldToLocal( direction );

		return direction.normalize();

	};

}();

Utils.dropOldEvents = function () {

	let time1 = undefined;
	let ts1 = undefined;

	return function ( handler ) {

		return function ( event, limit ) {

			limit = limit || 250;
			let now = Date.now();
			if ( time1 === undefined ) {

				time1 = now;
				ts1 = event.timeStamp;

			} else {

				if ( ( now - time1 ) - ( event.timeStamp - ts1 ) > limit ) {

					// console.log( 'Drop event', event.type, event.timeStamp, ts1, now, time1,
					// 			 event.timeStamp - ts1, now - time1, ratio, ratio * ( now - time1 ),
					// 			 ( event.timeStamp - ts1 ) - ratio * ( now - time1 ), limit );
					time1 = now;
					return;

				}

				//ratio = ( event.timeStamp - ts1 ) / ( now - time1 );
				// console.log( event.type, event.timeStamp, ts1, now, time1,
				// 			 ( event.timeStamp - ts1 ), ( now - time1 ),
				// 			 ( event.timeStamp - ts1 ) - ( now - time1 )
				// 		   );


			}

			handler( event );

		};

	};

}();

/**
 *  Reflect the second unit vector in the first and return it.
 *
 *  That actually means rotate the second vector by twice
 *   the rotation from it to the first.
 */
Utils.reflectDirection = function () {

	let q = new Quaternion();

	return function ( dir1, dir2 ) {

		q.setFromUnitVectors( dir2, dir1 );
		dir2.copy( dir1 );
		dir2.applyQuaternion( q );

		return dir2;

	};

}();


Utils.floatRgbToHsl = function ( rr, gg, bb, hsl ) {

	let c_max = Math.max( rr, gg, bb );
	let c_min = Math.min( rr, gg, bb );
	let delta = c_max - c_min;

	hsl.lum = ( c_max + c_min ) / 2;

	if ( delta === 0 ) {

		hsl.sat = 0;
		hsl.hue = 0; // doesn't matter

	} else {

		hsl.hue = 60 *
			( c_max === rr ? ( ( gg - bb ) / delta ) % 6 :
			  c_max === gg ? ( bb - rr ) / delta + 2 :
			  ( rr - gg ) / delta + 4 );
		if ( hsl.hue < 0 ) hsl.hue += 360;

		hsl.sat = delta / ( 1 - Math.abs( 2 * hsl.lum - 1 ) );

	}

	if ( hsl.sat < 0 ) {

		// for debugging
		console.log( 'sat < 0', rr, gg, bb, hsl );

	}

	hsl.sat = Utils.clamp( hsl.sat, 0, 1 );

	return hsl;

};

Utils.intRgbToHsl = function ( rr, gg, bb, hsl ) {

	return Utils.floatRgbToHsl( rr / 255, gg / 255, bb / 255, hsl );

};

Utils.floatRgbToHsv = function ( rr, gg, bb, hsv ) {

	let c_max = Math.max( rr, gg, bb );
	let c_min = Math.min( rr, gg, bb );
	let delta = c_max - c_min;

	hsv.val = c_max;

	if ( delta === 0 ) {

		hsv.hue = 0;

	} else {

		hsv.hue = 60 *
			( c_max === rr ? ( ( gg - bb ) / delta ) % 6 :
			  c_max === gg ? ( bb - rr ) / delta + 2 :
			  ( rr - gg ) / delta + 4 );
		if ( hsv.hue < 0 ) hsv.hue += 360;

	}

	hsv.sat = c_max === 0 ? 0 : delta / c_max;

	if ( hsv.sat < 0 ) {

		// for debugging
		// sat < 0 can happen due to roundoff when exact sat is small.
		//console.log( 'sat < 0', rr, gg, bb, hsv );
		hsv.sat = 0;

	}

	return hsv;

};

Utils.intRgbToHsv = function ( rr, gg, bb, hsl ) {

	return Utils.floatRgbToHsv( rr / 255, gg / 255, bb / 255, hsl );

};

Utils.floatRgbToHsi = function ( rr, gg, bb, hsi ) {

	let c_max = Math.max( rr, gg, bb );
	let c_min = Math.min( rr, gg, bb );
	let delta = c_max - c_min;

	// val == intensity
	// Second formula gives a brighter sound.
	hsi.val = ( rr + gg + bb ) / 3;
	//hsi.val = 0.2627 * rr + 0.6780 * gg + 0.0593 * bb;

	if ( delta === 0 ) {

		hsi.hue = 0;

	} else {

		hsi.hue = 60 *
			( c_max === rr ? ( ( gg - bb ) / delta ) % 6 :
			  c_max === gg ? ( bb - rr ) / delta + 2 :
			  ( rr - gg ) / delta + 4 );
		if ( hsi.hue < 0 ) hsi.hue += 360;

	}

	//hsi.sat = c_max === 0 ? 0 : delta / c_max;
	hsi.sat = c_max === 0 ? 0 : 1 - c_min / hsi.val;

	if ( hsi.sat < 0 ) {

		// for debugging
		//console.log( 'sat < 0', rr, gg, bb, hsi );
		hsi.sat = 0;

	}

	return hsi;

};

/**
 *  Sigmoid function [0, 1]-> [0, 1].
 */
Utils.smoother = function ( start, stop ) {

	const min = 1 / ( 1 + Math.exp( - start ) );
	const max = 1 / ( 1 + Math.exp( - stop ) );
	const maxMinusMin = max - min;
	const stopMinusStart = stop - start;

	return function ( num ) {

		//return num;
		// Wrong? Should it be start and stop?
		if ( num === 0.0 || num === 1.0 ) return num;

		num = stopMinusStart * num + start;
		return ( 1 / ( 1 + Math.exp( - num ) ) - min ) / maxMinusMin;

	};

};


export default Utils;
