/*
 * (MIT License)
 * Copyright © 2017-2023  Douglas N. Hoover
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
	Line3,
	Quaternion,
	Ray,
	Raycaster,
	Sphere,
	Spherical,
	Vector2,
	Vector3,
} from '../../js/three.js/three.module.js';

//import * as numeric from 'numericjs';
import Utils from './Utils.js';

// Routimes for basic spherical geometry computations

let v2tmp1 = new Vector2();
let v2tmp2 = new Vector2();
let v3tmp1 = new Vector3();
let v3tmp2 = new Vector3();
let v3tmp3 = new Vector3();
let v3tmp4 = new Vector3();

let l3tmp1 = new Line3();

let eclipseTmp = new Vector3();


class Geometry {

	static spheresIntersect( p1, r1, p2, r2 ) {

		let sum = r1 + r2;
		return p1.distanceToSquared( p2 ) <= sum * sum;

	}

	static pointInRectangle( p, r ) {

		v2tmp1.subVectors( p, r[ 0 ] );
		v2tmp2.subVectors( r[ 1 ], r[ 0 ] );
		let dot1 = v2tmp1.dot( v2tmp2 );
		if ( dot1 < 0 ) return false;

		let dot2 = v2tmp2.lengthSq();
		if ( dot1 > dot2 ) return false;

		v2tmp2.subVectors( r[ 3 ], r[ 0 ] );
		dot1 = v2tmp1.dot( v2tmp2 );
		if ( dot1 < 0 ) return false;

		dot2 = v2tmp2.lengthSq();
		if ( dot1 > dot2 ) return false;

		return true;

	}

	static pointOnLineSeg( p, q1, q2 ) {

		v2tmp1.subVectors( p, q1 );
		v2tmp2.subVectors( q2, q1 );

		let dot = v2tmp1.dot( v2tmp2 );
		let normSq = v2tmp2.lengthSq();
		return dot >= 0 && dot <= normSq && v2tmp1.lengthSq() === dot * dot / normSq;

	}

	/**
	 *  Return 0 if p1, p2, p3 are collinear, 1 if they are in
	 *  clockwise order, 2 if counter clockwise.
	 *
	 *  Thanks to https://www.geeksforgeeks.org/check-if-two-given-line-segments-intersect
	 */
	static orientation( p, q, r ) {

		let det = ( q.y - p.y ) * ( r.x - q.x ) - ( q.x - p.x ) * ( r.y - q.y );

		return det === 0 ? 0 : ( det > 0 ? 1 : 2 );

	}

	/**
	 *  Determine whether the line segment from p1 to p2 and the line
	 *  segment from q1 to q2 intersect.  The arguments are planar
	 *  points (Vector2's).
	 */
	static lineSegmentsIntersect( p1, p2, q1, q2 ) {

		// special case: parallel lines
		if ( ( p1.x - p2.x ) * ( q1.y - q2.y ) === ( p1.y - p2.y ) * ( q1.x - q2.x ) ) {

			// one endpoint of one line segment must lie in the other
			return Geometry.pointOnLineSeg( p1, q1, q2 ) ||
				Geometry.pointOnLineSeg( p2, q1, q2 ) ||
				Geometry.pointOnLineSeg( q1, p1, p2 ) ||
				Geometry.pointOnLineSeg( q2, p1, p2 );

		} else {

			// the two lines must cross -- check whether the point is on both segments
			// Writing the p's and q's in column format, solve
			// [                       ] [ lambda ]
			// [ (p2 - p1)  (q2 - q1 ) ] [        ] == p1 - q1
			// [                       ] [    mu  ]

			let o1 = Geometry.orientation( p1, p2, q1 );
			let o2 = Geometry.orientation( p1, p2, q2 );
			let o3 = Geometry.orientation( q1, q2, p1 );
			let o4 = Geometry.orientation( q1, q2, p2 );

			return ( o1 !== o2 ) && ( o3 !== o4 );

		}

	}

	/**
	 *  Determine if two planar rectangles intersect.
	 *
	 *  @param {Vector2} p An array of the four vertices of a rectangle
	 *  (quadrilateral) in either clockwise or counterclockwise order.
	 *  @param {Vector2} q An array of
	 */
	static rectanglesIntersect( p, q ) {

		// Two planar rectangles intersect if one is contained in the
		// other, hence all of its vertices are contained in the
		// other, or one of the edges of one crosses one of the edges
		// of the other.

		if ( Geometry.pointInRectangle( p[ 0 ], q ) ||
			 Geometry.pointInRectangle( q[ 0 ], p ) ) {

			return true;

		}

		// not all vertices in either contained in the other, so check edges.
		for ( let idx = 0; idx < 4; idx ++ ) {

			for ( let jdx = 0; jdx < 4; jdx ++ ) {

				if (
					Geometry.lineSegmentsIntersect(
						p[ idx ], p[ ( idx + 1 ) % 4 ],
						q[ jdx ], q[ ( jdx + 1 ) % 4 ]
					)
				) return true;

			}

		}

		return false;

	}


	/**
	 *  This is really, "does the nearest point to c on the line
	 *  through p1 and p2 lie in the segment between them, and is its
	 *  squared distance to c less than rsq", since we tackle the
	 *  endpoint cases beforehand.
	 */
	static circleIntersectsLineSeg( c, rsq, p1, p2 ) {

		v2tmp1.subVectors( c, p1 );
		v2tmp2.subVectors( p2, p1 );
		let dot1 = v2tmp1.dot( v2tmp2 );
		if ( dot1 < 0 ) return false;

		let dot2 = v2tmp2.lengthSq();
		if ( dot1 > dot2 ) return false;

		let dot3 = v2tmp1.lengthSq();

		return dot3 * ( 1 - dot1 / ( dot2 * dot3 ) ) <= rsq;

	}

	static circleIntersectsRectangle( c, r, p1, p2, p3, p4 ) {

		if ( Geometry.pointInRectangle( c, [ p1, p2, p3, p4 ] ) ) return true;

		let rsq = r * r;

		if ( c.distanceToSquared( p1 ) <= rsq ||
			 c.distanceToSquared( p2 ) <= rsq ||
			 c.distanceToSquared( p3 ) <= rsq ||
			 c.distanceToSquared( p4 ) <= rsq ) {

			return true;

		}

		if ( Geometry.circleIntersectsLineSeg( c, rsq, p1, p2 ) ||
			 Geometry.circleIntersectsLineSeg( c, rsq, p2, p3 ) ||
			 Geometry.circleIntersectsLineSeg( c, rsq, p3, p4 ) ||
			 Geometry.circleIntersectsLineSeg( c, rsq, p4, p1 ) ) {

			return true;

		}

		return false;

	}

	/**
	 *  Given a vector, set two other vectors to be orthogonal to it
	 *  and each other and normalized.
	 */
	static getOrthonormal( normal, v1, v2 ) {

		// If possible, use standard east-north-center orthonormal system.
		// Note that normal, as z-axis is pointing the wrong way.
		if ( normal.distanceToSquared( Utils.yaxis ) > 0.000001 ) {

			v2.copy( Utils.yaxis );

		} else {

			v2.copy( Utils.zaxis );

		}

		v2.projectOnPlane( normal ).normalize();
		// Because in the usual case, normal is pointing out and not in, it goes first.
		v1.crossVectors( normal, v2 );

	}

	/**
	 *  Form an orthonormal system including normal, which must be a unit vector;
	 */
	// static simpleOrthonormal( normal, u, v ) {

	// 	if ( normal.x !== 0 || normal.y !== 0 ) {

	// 		u.set( normal.y, - normal.x, 0 ).normalize();
	// 		v.crossVectors( normal, u ).normalize();

	// 	} else {

	// 		u.set( 1, 0, 0 );
	// 		v.set( 0, 1, 0 );

	// 	}

	// }

	/**
	 *  Find the signed angle from u to v, where u and v are vectors in the plane orthogonal to normal.  Negative if (u x v).normal > 0.
	 */
	static signedAngle( u, v, normal ) {

		// Degenerate case, angle indeterminate.
		if ( ( u.x === 0 && u.y === 0 && u.z === 0 ) ||
			 ( v.x === 0 && v.y === 0 && v.z === 0 ) )
			return 0;

		let theta = u.angleTo( v );
		v3tmp1.crossVectors( u, v );

		if ( v3tmp1.dot( normal ) > 0 ) theta *= - 1;

		return theta;

	}


	// Below are functions relating to preventing constellation labels
	// from overlapping.

	static pushAwayFunction( sigmaSquared ) {

		return function ( dSquared ) {

			return Math.exp( - dSquared / sigmaSquared );

		};

	}

	static pointToLineDistanceSquared( pt, q1, q2 ) {

		let line;
		if ( ! q2 ) {

			line = q1;

		} else {

			line = l3tmp1;
			line.start.copy( q1 );
			line.end.copy( q2 );

		}

		if ( line.start.equals( line.end ) ) {

			v3tmp1.copy( line.start );

		} else {

			line.closestPointToPoint( pt, true, v3tmp1 );

		}

		return pt.distanceToSquared( v3tmp1 );

	}


	/**
	 *  Given vectors u and v, v nonzero, find a scalar x such that
	 *  u + x*v has length dist (>= 0).
	 *
	 *  <p>That means solve
	 *
	 *     dist^2 = || u + x*v ||^2
	 *         = ||u||^2 + 2x*u.v + x^2||v||^2
	 *
	 *  or
	 *
	 *    x^2||v||^2 + 2x*u.v + ||u||^2 - dist^2 = 0
	 *
	 *  Solve with quadratic formula, a = ||v||^2, b = 2*u.v, c =
	 *  ||u||^2 - dist^2.  We want a root with c positive.
	 */
	static projectToDistance( u, v, dist ) {

		let a = v.lengthSq();
		let b = 2 * u.dot( v );
		let c = u.lengthSq() - dist * dist;

		let x = - b + Math.sqrt( b * b - 4 * a * c );
		x /= 2 * a;

		return x;

	}

	/**
	 *  Return t such that ((1-t)*start + t*end).dot(normal) == c.
	 */
	static planeIntersectionParam( normal, c, start, end ) {

		let dotStart = normal.dot( start );
		return ( c - dotStart ) / ( normal.dot( end ) - dotStart );

	}

	/**
	 *  Given two circles of radius r1 and r2, r1 >= r2, with centers
	 *  dist distance apart, find an r1' so that if the first circle's
	 *  radius is increased to r1', then the area not overlapped by
	 *  the second circle will be the same as the original area of
	 *  circle 1.
	 *
	 *  <p> This computation is only a first approximation since
	 *  increasing r1 may increase overlap.  For a more accurate
	 *  answer, we should repeat the process with the original r1 and
	 *  the increased overlap, until there is no further improvement.
	 */
	static overlapCompensatedRadius( r1, r2, dist ) {

		let olap = Geometry.overlap( r1, r2, dist );

		return Math.sqrt( r1 * r1 + olap / Math.PI );

	}

	/**
	 *  Find the area of overlap of two circles of radii r1 and r2 with
	 *  centers distance dist apart.
	 */
	static oldoverlap( r1, r2, dist ) {

		// Imagine that circle 1 has center at vec2( 0, 0 ) and circle 2 has origin at
		// vec2( dist, 0 ).
		if ( r2 - dist >= r1 ) return Math.PI * r1 * r1;
		else if ( r1 - dist >= r2 ) return Math.PI * r2 * r2;

		let x = 0.5 * ( dist + ( r1 * r1 - r2 * r2 ) / dist );
		if ( x < - r1 || x > r1 || ( dist - x ) < - r2 || ( dist - x ) > r2 ) return 0.0;

		let y = Math.sqrt( r1 * r1 - x * x );
		let alpha = Math.acos( x / r1 );
		let beta = Math.acos( ( dist - x ) / r2 );

		return Geometry.areaAboveArc( r1, 2.0 * alpha, x, y ) +
			Geometry.areaAboveArc( r2, 2.0 * beta, dist - x, y );

	}

	/**
	 *  Given angle alpha, 0 <= alpha < 2*PI and radius r, return the area above an arc
	 *  subtended by angle alpha.
	 */
	static areaAboveArc( r, alpha, x, y ) {

		let sectionArea = ( alpha / 2.0 ) * r * r;
		let triangleArea = x * y;

		return sectionArea - triangleArea;

	}

	/**
	 *  Compute what proportion of the sun is eclipsed by a planet, as
	 *  viewed from a given point.
	 */
	static proportionEclipsed(
		pos,
		sunCenter, sunRadius,
		planetCenter, planetRadius
	) {

		// First reduce to a plane orthogonal to the line from pos to
		// sunCenter, with const 1.
		sunCenter.sub( pos );
		let sunDist = sunCenter.length();
		sunCenter.divideScalar( sunDist );
		sunRadius /= sunDist;

		planetCenter.sub( pos );

		eclipseTmp.set( 0, 0, 0 );
		let t =
			Geometry.planeIntersectionParam(
				sunCenter, 1.0, eclipseTmp, planetCenter
			);
		// unless planet and sun are in the same direction, there
		// can't be any eclipse.
		if ( t < 0.0 ) return 0.0;

		planetCenter.multiplyScalar( t );
		planetRadius *= t;

		let dist = eclipseTmp.subVectors( sunCenter, planetCenter ).length();

		return Geometry.overlap( sunRadius, planetRadius, dist ) /
			( Math.PI * sunRadius * sunRadius );

	}

	/**
	 *  Find area of overlap of two planar disks with radii r1 and r2
	 *  and distance dist between their centers.
	 *
	 *  <p>From https://mathworld.wolfram.com/Circle-CircleIntersection.html
	 */
	static overlap( r1, r2, dist ) {

		if ( r1 + r2 <= dist ) return 0;

		let s1 = ( dist * dist + r1 * r1 - r2 * r2 ) / ( 2 * dist * r1 );
		let s2 = ( dist * dist + r2 * r2 - r1 * r1 ) / ( 2 * dist * r2 );
		let s3 =
			( - dist + r1 + r2 ) *
			( dist - r1 + r2 ) *
			( dist + r1 - r2 ) *
			( dist + r1 + r2 );

		let t1 = r1 * r1 * Math.acos( Utils.clamp( s1, - 1, 1 ) );
		let t2 = r2 * r2 * Math.acos( Utils.clamp( s2, - 1, 1 ) );
		let t3 = 0.5 * Math.sqrt( Math.max( 0, s3 ) );

		let A = t1 + t2 - t3;
		return A;

	}


	/**
	 *  Given a disk of radius 1 centered at the origin, return y_0
     *  where (0, y_0 ) is approximately the barycenter of the set of
     *  points (x, y) in the disk with y >= r0, -1 <= r0 <= 1.
	 */
	static getDiskComScalar( r0 ) {

		// Probably we should have an array[0, 200)  mapping idx to
		// the value for idx/100 - 1.

		// This is a very crude approximation - halfway between the
		// bottom and top of the remainder of the disk.
		return ( 1 + r0 ) / 2;

	}

	/**
	 *  Find the proportion of a disk with given center and radius
	 *  that is above a plane with the given upward-pointing normal,
	 *  consisting of all points whose dot with the normal is c.
     */
	static proportionAndComAbovePlane( c, normal, center, radius, com ) {

		// Distance of center above the plane - negative if below.
		let offset = normal.dot( center ) - c;

		if ( offset >= radius ) {

			com.copy( center );
			return 1.0;

		} else if ( offset <= - radius ) {

			com.copy( center );
			return 0.0;

		}

		let cos_alpha = - offset / radius;
		let alpha = Math.acos( cos_alpha );
		let proportion = ( alpha - cos_alpha * Math.sin( alpha ) ) / Math.PI;
		let comScalar = Geometry.getDiskComScalar( - cos_alpha );

		com.copy( normal );
		com.multiplyScalar( radius * comScalar );
		com.add( center );
		return proportion;

	}

	/**
	 *  Given a rectangular array, return a function f( u, v ), 0 <=
	 *  u, v <= 1, that interpolates the values in the array.
	 */
	static parameterizeArray( array ) {

		let height = array.length;
		let width = array[ 0 ].length;

		return function ( u, v ) {

			let uScaled = u * ( width );
			let vScaled = v * ( height - 1 );
			let ufloor = Math.floor( uScaled );
			let uceil = Math.ceil( uScaled );
			let vfloor = Math.floor( vScaled );
			let vceil = Math.ceil( vScaled );

			let lambda = uScaled - ufloor;
			let mu = vScaled - vfloor;

			ufloor %= width;
			uceil %= width;

			return ( 1 - lambda ) * ( 1 - mu ) * array[ vfloor ][ ufloor ] +
				( 1 - lambda ) * mu * array[ vceil ][ ufloor ] +
				lambda * ( 1 - mu ) * array[ vfloor ][ uceil ] +
				lambda * mu * array[ vceil ][ uceil ];

		};

	}

	static sameSideOfPlane( normal, pos1, pos2 ) {

		let dot1 = normal.dot( pos1 );
		let dot2 = normal.dot( pos2 );
		return ( dot1 >= 0 && dot2 >= 0 ) ||
			( dot1 <= 0 && dot2 <= 0 );

	}

}

Geometry.dirAndUpToQuaternion = function () {

	const qTmp = new Quaternion();
	return function ( dir, upDir, q ) {

		dir = dir instanceof Spherical ?
			v3tmp1.setFromSpherical( dir ) :
			dir;
		upDir = upDir instanceof Spherical ?
			v3tmp2.setFromSpherical( upDir ) :
			upDir;
		// default direction of camera
		v3tmp3.copy( Utils.zaxis ).multiplyScalar( - 1 );
		q.setFromUnitVectors( v3tmp3, dir );

		let yaxis = v3tmp4.copy( Utils.yaxis ).applyQuaternion( q );
		upDir.projectOnPlane( dir ).normalize();
		qTmp.setFromUnitVectors( yaxis, upDir );
		q.premultiply( qTmp );

		return q;

	};

}();

Geometry.planeIntersectionParameter = function () {

	let direction = new Vector3();

	return function ( normal, c, start, end ) {

		direction.subVectors( end, start );
		let denom = normal.dot( direction );

		if ( denom === 0.0 ) return 0.0;

		return ( c - normal.dot( start ) ) / denom;

	};

}();

Geometry.proportionShadowed = function () {

	let shadowCenter = new Vector3();

	return function (
		sunPos, sunRadius,
		shadowingPos, shadowingRadius,
		shadowedPos, shadowedRadius
	) {

		let line = new Line3( sunPos, shadowingPos );
		line.closestPointToPoint( shadowedPos, false, shadowCenter );

		let l1 = sunPos.distanceTo( shadowingPos );
		if ( l1 >= sunPos.distanceTo( shadowedPos ) ) return 0;
		let l2 = shadowCenter.distanceTo( shadowingPos );

		// width of penumbra
		let p = sunRadius * l2 / l1;
		// diameter of umbra
		let u = shadowingRadius * ( l1 + l2 ) / l1 - p;
		// radius of umbra
		u /= 2;

		let shadowRadius = p + u;

		let dist = shadowedPos.distanceTo( shadowCenter ) / shadowedRadius;

		let penumbraProportion =
			Geometry.overlap( 1, shadowRadius / shadowedRadius, dist ) / Math.PI;
		let umbraProportion =
			Geometry.overlap( 1, u / shadowedRadius, dist ) / Math.PI;

		return ( penumbraProportion + umbraProportion ) / 2;

	};

}();



Geometry.estimateShadowing = function () {

	let normal = new Vector3();
	let u = new Vector3();
	let v = new Vector3();
	let tmp = new Vector3();
	let direction = new Vector3();
	let raycaster = new Raycaster();
	let raycasterTarget = [];

	return function ( point, moon, sunRadius ) {

		// We assume Sun is at origin.
		normal.copy( point ).normalize();
		Geometry.getOrthonormal( normal, u, v );

		let count = 0;
		const sampleSize = 1000;

		for ( let idx = 0; idx < sampleSize; idx ++ ) {

			let r = Math.random();
			let theta = 2 * Math.PI * Math.random();
			let rSqrt = Math.sqrt( r );

			let x = sunRadius * rSqrt * Math.cos( theta );
			let y = sunRadius * rSqrt * Math.sin( theta );

			direction.set( 0, 0, 0 );
			direction.copy( u ).multiplyScalar( x );
			direction.add( tmp.copy( v ).multiplyScalar( y ) );

			direction.sub( point );
			direction.normalize();

			raycaster.set( point, direction );

			raycasterTarget.length = 0;
			raycaster.intersectObject( moon.mesh, false, raycasterTarget );

			if ( raycasterTarget.length > 0 ) count ++;

		}

		return count / sampleSize;

	};

}();

Geometry.getAngle = function () {

	const u = new Vector3();
	const v = new Vector3();

	return function ( planetPos, moonPos, sunPos ) {

		u.subVectors( moonPos, planetPos );
		v.subVectors( sunPos, planetPos );

		return Geometry.signedAngle( u, v, Utils.yaxis );

	};

}();

Geometry.dumpShadowingMap = function () {

	const sunPos = new Vector3();
	const planetPos = new Vector3();
	const moonPos = new Vector3();
	const direction = new Vector3();
	const sunDirection = new Vector3();
	const sunMoonDirection = new Vector3();
	const u = new Vector3();
	const v = new Vector3();
	const intersectionPoint = new Vector3();
	const currentPoint = new Vector3();
	const ray = new Ray();
	const sphere = new Sphere();

	return function ( planet, moon, sun ) {

		planet.getWorldPosition( planetPos );
		moon.getWorldPosition( moonPos );
		sun.getWorldPosition( sunPos );

		direction.subVectors( moonPos, planetPos );
		direction.normalize();
		Geometry.getOrthonormal( direction, u, v );

		sunDirection.subVectors( sunPos, planetPos );

		// This angle is moon-Sun-planet if Sun is at origin.
		const angle = Geometry.getAngle( planetPos, moonPos, sunPos );

		console.log( '//', planet.name, moon.name, angle * 180 / Math.PI );

		sunMoonDirection.subVectors( moonPos, sunPos ).normalize();
		ray.set( sunPos, sunMoonDirection );
		sphere.set( planetPos, planet.eqRadius );
		const tol = 2.0 * sun.radius / planetPos.distanceTo( sunPos );
		if ( Geometry.intersectionPoint( ray, sphere, tol, intersectionPoint ) ) {

			console.log(
				'[',
				Geometry.estimateShadowing( intersectionPoint, moon, sun.radius ),
				'],'
			);

			let layers = 40;
			let radiusIncrem = 4 * moon.eqRadius2 / layers;
			for ( let idx = 1; idx < layers; idx ++ ) {

				let str = '';
				const ct = 2 * idx + 1;
				const angleIncrem = Math.PI / ct;
				for ( let jdx = 0; jdx < ct; jdx ++ ) {

					currentPoint.copy( intersectionPoint );
					const currentAngle = ( 2 * jdx + 1 ) * angleIncrem;
					const x = radiusIncrem * idx * Math.cos( currentAngle );
					const y = radiusIncrem * idx * Math.sin( currentAngle );
					currentPoint.set(
						currentPoint.x + x * u.x + y * v.x,
						currentPoint.y + x * u.y + y * v.y,
						currentPoint.z + x * u.z + y * v.z,
					);

					let shadowed = Geometry.estimateShadowing( currentPoint, moon, sun.radius );
					str += shadowed + ', ';

				}

				console.log( '[', str, '],' );

			}

		}

	};

}();

Geometry.getShadowMapPoint = function () {

	const relPos = new Vector3();
	const spherical = new Spherical();

	return function ( u, v, radiusIncrem, ctr, vtr, mapPt ) {

		relPos.subVectors( vtr, ctr );
		spherical.setFromCartesianCoords( u.dot( relPos ), 0, v.dot( relPos ) );

		mapPt.layer = spherical.radius / radiusIncrem;
		mapPt.theta = spherical.theta;

	};

}();


/**
 *  Project the difference between u and v onto the plane through the
 *  origin that is orthogonal to the unit vector n, and adjust v so
 *  that it has the new difference.  u and n are not changed.
 *
 *  If n is not given, we use the normalization of n.
 */
Geometry.projectDifference = function () {

	let normal = new Vector3();
	let diff = new Vector3();
	return function ( u, v, n ) {

		if ( ! n ) n = normal.copy( u ).normalize();
		diff.subVectors( u, v );
		diff.projectOnPlane( n );
		v.addVectors( u, diff );

	};

}();

/**
 *  Reflect v in the line containing u1 and u2 and also return the result.
 */
Geometry.reflectInLine = function () {

	const line = new Line3();
	const tmp = new Vector3();

	return function ( u1, u2, v ) {

		line.start.copy( u1 );
		line.end.copy( u2 );
		line.nearestPointToPoint( v, false, tmp );
		v.sub( tmp );
		v.sub( tmp );
		return v;

	};

};

/**
 *  Given a point p and a strictly convex quadrilateral r1, r2, r3, r4, all
 *  points lying in a plane, find whether p lies in the quadrilateral,
 *  including on its boundary.
 *
 *  <p>The vertices are assumed to be in eight clockwise or
 *  counterclockwise order, it doesn't matter which.
 */
Geometry.pointInCvxQuad = function () {

	const ptmp = new Vector3();
	const rtmp1 = new Vector3();
	const rtmp2 = new Vector3();
	const prCross = new Vector3();
	const rCross = new Vector3();

	return function ( p, r1, r2, r3, r4 ) {

		ptmp.subVectors( p, r1 );
		rtmp1.subVectors( r2, r1 );
		rtmp2.subVectors( r4, r1 );

		prCross.crossVectors( rtmp1, ptmp );
		rCross.crossVectors( rtmp1, rtmp2 );
		if ( prCross.dot( rCross ) < 0 ) {

			// from r1, p is reached from r2 by turning
			// in the opposite direction from r4
			return false;

		}

		ptmp.subVectors( p, r2 );
		rtmp1.subVectors( r3, r2 );
		rtmp2.subVectors( r1, r2 );

		prCross.crossVectors( rtmp1, ptmp );
		rCross.crossVectors( rtmp1, rtmp2 );
		if ( prCross.dot( rCross ) < 0 ) {

			return false;

		}

		ptmp.subVectors( p, r3 );
		rtmp1.subVectors( r4, r3 );
		rtmp2.subVectors( r2, r3 );

		prCross.crossVectors( rtmp1, ptmp );
		rCross.crossVectors( rtmp1, rtmp2 );
		if ( prCross.dot( rCross ) < 0 ) {

			return false;

		}

		ptmp.subVectors( p, r4 );
		rtmp1.subVectors( r1, r4 );
		rtmp2.subVectors( r3, r4 );

		prCross.crossVectors( rtmp1, ptmp );
		rCross.crossVectors( rtmp1, rtmp2 );
		if ( prCross.dot( rCross ) < 0 ) {

			return false;

		}

		return true;

	};

}();

Geometry.distPointToQuadrilateralPlanarSq = function ( p, r1, r2, r3, r4 ) {

	if ( Geometry.pointInCvxQuad( p, r1, r2, r3, r4 ) ) return 0;

	return Math.min(
		Geometry.pointToLineDistanceSquared( p, r1, r2 ),
		Geometry.pointToLineDistanceSquared( p, r2, r3 ),
		Geometry.pointToLineDistanceSquared( p, r3, r4 ),
		Geometry.pointToLineDistanceSquared( p, r4, r1 )
	);

};

Geometry.distPointToQuadrilateralPlanar = function ( p, r1, r2, r3, r4 ) {

	return Math.sqrt( Geometry.distPointToQuadrilateralPlanarSq( p, r1, r2, r3, r4 ) );

};


/**
 *  Given a plane and a point p in that plane, project four points
 *  onto that plane and find the distance from p to the quadrilateral formed by
 *  the projected points.
 */
Geometry.distPointToQuadrilateral = function () {

	const rtmp1 = new Vector3();
	const rtmp2 = new Vector3();
	const rtmp3 = new Vector3();
	const rtmp4 = new Vector3();

	return function ( plane, p, r1, r2, r3, r4 ) {

		plane.projectPoint( r1, rtmp1 );
		plane.projectPoint( r2, rtmp2 );
		plane.projectPoint( r3, rtmp3 );
		plane.projectPoint( r4, rtmp4 );

		return Geometry.distPointToQuadrilateralPlanar( p, rtmp1, rtmp2, rtmp3, rtmp4 );

	};

}();

/**
 *  Given a plane, four points forming a convex quadrilateral in that
 *  plane, and a point p, project p into that plane and find the
 *  distance the quadrilateral.
 */
Geometry.distQuadrilateralToPoint = function () {

	const ptmp = new Vector3();

	return function ( plane, r1, r2, r3, r4, p ) {

		plane.projectPoint( p, ptmp );

		return Geometry.distPointToQuadrilateralPlanar( ptmp, r1, r2, r3, r4 );

	};

}();

/**
 *  Determine whether the line segment from p1 to p2 and the line
 *  segment from q1 to q2 cross, not including collinearity.
 */
Geometry.linesApproxCross = function () {

	const o1 = new Vector3();
	const o2 = new Vector3();
	const r = new Vector3();
	const s = new Vector3();

	return function ( p1, p2, q1, q2 ) {

		r.subVectors( p2, p1 );
		s.subVectors( q1, p1 );
		o1.crossVectors( r, s );

		s.subVectors( q2, p1 );
		o2.crossVectors( r, s );

		if ( o1.dot( o2 ) > 0 ) return false;

		r.subVectors( q2, q1 );
		s.subVectors( p1, q1 );
		o1.crossVectors( r, s );

		s.subVectors( p2, q1 );
		o2.crossVectors( r, s );

		if ( o1.dot( o2 ) > 0 ) return false;

		return true;

	};

}();


Geometry.lineDistanceSquared = function () {

	return function ( p1, p2, q1, q2 ) {

		if ( Geometry.linesApproxCross( p1, p2, q1, q2 ) ) return 0;

		return Math.min(
			Geometry.pointToLineDistanceSquared( p1, q1, q2 ),
			Geometry.pointToLineDistanceSquared( p2, q1, q2 ),
			Geometry.pointToLineDistanceSquared( q1, p1, p2 ),
			Geometry.pointToLineDistanceSquared( q2, p1, p2 )
		);

	};

}();


/**
 *  Given a plane four points forming a convex quadraliteral, in that plane,
 *  and four other points forming a convex quadrilateral, project the second four
 *  onto that plane and find the distance between the first quadrilateral and the
 *  projected quadrilateral.
 */
Geometry.distQuadrilateralsSq = function () {

	const r1 = new Vector3();
	const r2 = new Vector3();
	const r3 = new Vector3();
	const r4 = new Vector3();

	return function ( plane, p1, p2, p3, p4, r1in, r2in, r3in, r4in ) {

		plane.projectPoint( r1in, r1 );
		plane.projectPoint( r2in, r2 );
		plane.projectPoint( r3in, r3 );
		plane.projectPoint( r4in, r4 );

		// For the two quadrilaterals to intersect, either one is contained in the other or
		// else two of their sides will intersect.

		if ( Geometry.pointInCvxQuad( p1, r1, r2, r3, r4 ) ||
			 Geometry.pointInCvxQuad( r1, p1, p2, p3, p4 ) )
			return 0;

		return Math.min(
			Geometry.lineDistanceSquared( p1, p2, r1, r2 ),
			Geometry.lineDistanceSquared( p2, p3, r1, r2 ),
			Geometry.lineDistanceSquared( p3, p4, r1, r2 ),
			Geometry.lineDistanceSquared( p4, p1, r1, r2 ),
			Geometry.lineDistanceSquared( p1, p2, r2, r3 ),
			Geometry.lineDistanceSquared( p2, p3, r2, r3 ),
			Geometry.lineDistanceSquared( p3, p4, r2, r3 ),
			Geometry.lineDistanceSquared( p4, p1, r2, r3 ),
			Geometry.lineDistanceSquared( p1, p2, r3, r4 ),
			Geometry.lineDistanceSquared( p2, p3, r3, r4 ),
			Geometry.lineDistanceSquared( p3, p4, r3, r4 ),
			Geometry.lineDistanceSquared( p4, p1, r3, r4 ),
			Geometry.lineDistanceSquared( p1, p2, r3, r1 ),
			Geometry.lineDistanceSquared( p2, p3, r3, r1 ),
			Geometry.lineDistanceSquared( p3, p4, r3, r1 ),
			Geometry.lineDistanceSquared( p4, p1, r3, r1 ),
		);

	};

}();

Geometry.distQuadrilaterals = function ( plane, p1, p2, p3, p4, r1, r2, r3, r4 ) {

	return Math.sqrt( Geometry.distQuadrilateralsSq( plane, p1, p2, p3, p4, r1, r2, r3, r4 ) );

};

/**
 *  Find the point of intersection of <code>ray</code> with
 *  <code>sphere</code> that is nearest the source of the ray,
 *  if there is one.  If there is not, find the point on the
 *  ray that is neareast the sphere, if there is one within
 *  <code>tol</code> of the sphere.
 *
 *  In case of success, store the value in <code>intersection.
 *
 *  @return the point found on success, or <code>null</code> in case
 *  of failure..
 */
Geometry.intersectionPoint = function ( ray, sphere, tol, intersection ) {

	let intn = ray.intersectSphere( sphere, intersection );
	if ( intn ) return intn;

	intn = ray.closestPointToPoint( sphere.center, intersection );

	if ( intersection.distanceTo( sphere.center ) < sphere.ratius + tol )
		return intn;

	return null;

};


export default Geometry;
