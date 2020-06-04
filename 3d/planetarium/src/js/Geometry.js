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
	Plane,
	Quaternion,
	Spherical,
	Vector2,
	Vector3,
} from 'three';

//import * as numeric from 'numericjs';
import Utils from './Utils.js';
import Line3X from './util/Line3X.js';

// Routimes for basic spherical geometry computations

let v2tmp1 = new Vector2();
let v2tmp2 = new Vector2();
let v3tmp1 = new Vector3();
let v3tmp2 = new Vector3();
let v3tmp3 = new Vector3();
let v3tmp4 = new Vector3();

let l3tmp1 = new Line3();

let eclipseTmp = new Vector3();

let sphTmp = new Spherical();
let qTmp = new Quaternion();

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

		if ( Geometry.pointInRectangle( p[ 0 ], q ) || Geometry.pointInRectangle( q[ 0 ], p ) ) {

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

	// what is relation of the following to projecting q onto tangent
	// plane of p and finding polar coords?

	/**
	 *  Act as if s2 is in the tangent plane at s1 of the sphere
	 *  containing s1 and return approximate &theta; value of s2 in polar
	 *  coordinates centered at s1.
	 */
	static findAngle( p, q ) {

		var s1 = new THREE.Spherical();
		var s2 = new THREE.Spherical();
		s1.setFromVector3( p );
		s2.setFromVector3( q );

		return Geometry.findAngleSpherical( s1, s2 );

	}


	/**
	 *  Act as if s2 is in the tangent plane at s1 of the sphere
	 *  containing s1 and return approximate &theta; value of s2 in polar
	 *  coordinates centered at s1.
	 */
	static findAngleSpherical( s1, s2 ) {

		var dphi = s2.phi - s1.phi;
		var dtheta = s2.theta - s1.theta;

		return Math.atan2( dphi, Math.sin( s1.phi ) * dtheta );

	}

	/**
	 *  Return a THREE.Vector3 approximating the position of q in the
	 *  tangent plane of p, with p at the origin and north as the y-axis,
	 *  with an angle by which to rotate the result around the origin.
	 *
	 *  <p>We return a Vector3 with z-coordinate 0 because we want to use
	 *  some Line3 stuff&mdash;there is no Line2.
	 */
	static findVectorInTangentPlane( p, q ) {

		var s1 = new THREE.Spherical();
		var s2 = new THREE.Spherical();
		s1.setFromVector3( p );
		s2.setFromVector3( q );

		var dphi = s2.phi - s1.phi;
		var dtheta = s2.theta - s1.theta;

		return new THREE.Vector3( s1.radius * dtheta * Math.sin( s1.phi ),
								  s2.radius * dphi,
								  0 );

	}

	static rotateVector2( v, angle, target = new Vector2() ) {

		target.set(
			Math.cos( angle ) * v.x - Math.sin( angle ) * v.y,
			Math.sin( angle ) * v.x + Math.cos( angle ) * v.y
		);

	}


	/**
	 *  Find the side of the Box2 box that is closest to p and return it
	 *  as a line.
	 *
	 *  <p>If the nearest point is a corner, use the line representing the
	 *  long side, which we assume is the
	 *
	 *  <p>Since there is no THREE.Line2, we are returning this as a THREE.Line3.
	 *
	 *  <p>Should we use Vector3 with z === 0 instead of Vector2?
	 */
	static findNearSideOfBox( p, box ) {

		// just give up if p is inside the box, at least for now.
		if ( box.containsPoint( p ) ) {

			return null;

		}

		var p2 = box.clampPoint( p );

		if ( p2.x === box.min.x || p2.x === box.max.x ) {

			// on one of the long sides
			return new THREE.Line3(
				new THREE.Vector3( p2.x, box.min.y, 0 ),
				new THREE.Vector3( p2.x, box.max.y, 0 )
			);

		} else {

			// on a short side
			return new THREE.Line3(
				new THREE.Vector3( box.min.x, p2.y, 0 ),
				new THREE.Vector3( box.max.x, p2.y, 0 )
			);

		}

	}


	/**
	 *  Given a point p and a line (infinitely extended), we want to find
	 *  an angle &alpha; such that if:
	 *
	 *  <ol>
	 *    <li>We drop a perpendicular from the point p to the line.
	 *
	 *    <li>And we choose any point q in the plane of p and the line, of
	 *        distance d from p, so that the line (p, q) forms an angle at
	 *        least &alpha;.
	 *
	 *   <li>Then the circle or radius radius about q will not touch the line.
	 *  </ol>
	 */
	static findAngleToLine( p, dist, radius, line ) {

		var nearest = line.closestPointToPoint( p );
		var d = p.distanceTo( nearest );
		nearest.sub( p );
		var angleToNearest = Math.atan2( nearest.y, nearest.x );

		var angle = Math.acos( Math.max( Math.min( ( d - radius ) / dist, 1 ), - 1 ) );
		return { left: angle - angleToNearest, right: angle + angleToNearest };

	}

	/**
	 *  It is probably desirable bump up ("adjust") the distances described
	 *  below by a factor of, say, 1.1 to allow for the approximations
	 *  involved and allow a little space between labels and between labels and stars.
	 *
	 *  @param p - the point at which we want to put a new label
	 *  @param d - the distance from p that the label as to go.
	 *             <ol>
	 *                <li>For a circular label (sprite) attached to a star,
	 *                    this will be the radius of the star plus
	 *                    the radius of the label.
	 *                <li>For a rectangle label, it will be the radius
	 *                    of the star plus the width of the label.
	 *             </ol>
	 *  @param r - the distance that the label needs to be from the obstructing
	 *             label at point q.  For a circular label, for is the radius
	 *             of the label.  For a rectangular label, it is half the height of
	 *             the label.
	 *
	 *  @param q - the point where an obstructing label is located, usually the
	 *             center of a star.
	 *  @param h - the height of the obstruction.  For a circular label
	 *             max of 2*radius of star and 2*radius of label.  For a,
	 *             rectangular label, max of the height of the label and 2*radius of star.
	 *  @param w - for a circular label, 2*radius of label + radius of star.  For
	 *             a rectangular label, width of label + radius of star.
	 *  @param angle - the angle that the obstructing label makes with q, in local
	 *             polar coordinates in the tangent plane at q.
	 */
	static findExcludedAngles( p, d, r, q, w, h, angle ) {

		if ( p.distanceTo( q ) > d + r + w + h ) {

			return null;

		}

		// 1. rotate p by (pi/2 - angle) around q, so long axis of q's
		// label is straight up.
		var p2 = new THREE.Vector3( p.x, p.y, p.z ).sub( q );
		var n = new THREE.Vector3( q.x, q.y, q.z ).normalize();

		p2.applyAxisAngle( n, Math.PI / 2 - angle );
		p2.add( q );

		// First, put p into local polar coordinates at q.
		var s1 = new THREE.Spherical();
		var s2 = new THREE.Spherical();
		s1.setFromVector3( p );
		s2.setFromVector3( q );

		p2 = new THREE.Vector2(
			s2.radius * Math.sin( s2.phi ) * ( s1.theta - s2.theta ),
			s2.radius * ( s1.phi - s2.phi )
		);
		var box = new THREE.Box2(
			new THREE.Vector2( - h / 2, 0 ),
			new THREE.Vector2( h / 2, w )
		);

		var line = Geometry.findNearSideOfBox( p2, box );

		if ( line ) {

			var interval = Geometry.findAngleToLine(
				new THREE.Vector3( p2.x, p2.y, 0 ),
				d, r, line
			);

			interval.left -= Math.PI / 2 - angle;
			interval.right -= Math.PI / 2 - angle;

			return interval;

		} else {

			// all angles excluded
			return { left: 0, right: 2 * Math.PI };

		}

	}


	// Functions to help minimize a sum of distances from other stars
	// along a circle of a given radius.

	static distanceFn( xVtr, yVtr, radius, pos ) {

		let tmp1 = new Vector3();
		let tmp2 = new Vector3();

		return function ( theta ) {

			tmp1.copy( xVtr );
			tmp1.multiplyScalar( Math.cos( theta ) );

			tmp2.copy( yVtr );
			tmp2.multiplyScalar( Math.sin( theta ) );

			tmp1.add( tmp2 );
			tmp1.multiplyScalar( radius );

			return pos.distanceTo( tmp1 );

		};

	}

	static oppositeDirection( thisEntity, xVtr, yVtr, radius1, radius2,
							  entityLists, posFn, lineFn, radiusFn, logs ) {

		let center = thisEntity.getPosition();
		let worldCenter = new Vector3().copy( center );
		//thisEntity.localToWorld( worldCenter );
		let tmp = new Vector3();
		let pos = new Vector3();
		let radiusSum = radius1 + radius2;

		let nearest = new Vector3();
		let otherLine = new Line3X();

		if ( logs ) {

			console.log( 'center ', Utils.vectorToString( center ),
						 ', xVtr ', Utils.vectorToString( xVtr ),
						 ', yVtr ', Utils.vectorToString( yVtr ),
						 ', radius1 ', radius1, ', radius2 ', radius2 );

		}

		let vtr = new Vector3();

		for ( let jdx = 0; jdx < entityLists.length; jdx ++ ) {

			let entities = entityLists[ jdx ];

			for ( let idx = 0; idx < entities.length; idx ++ ) {

				const entity = entities[ idx ];
				if ( thisEntity === entity ) continue;
				posFn( entity, pos );
				if ( pos.distanceToSquared( worldCenter ) >
					 Math.pow( radiusSum + entity.getRadius(), 2 ) * 2 ) continue;

				// does otherLine need to be adjusted to be "world"
				let hasLine = lineFn( entity, otherLine );

				if ( hasLine ) {

					otherLine.closestPointToPoint( worldCenter, true, nearest );
					tmp.subVectors( worldCenter, nearest );
					tmp.multiplyScalar( 1 / worldCenter.distanceToSquared( nearest ) );
					vtr.add( tmp );

				} else {

					// should subtract radius of entity from distance,
					// rounding up to 0, if necessary
					let distance = Math.max( 0.0000000001,
											 worldCenter.distanceTo( pos ) -
											 entity.getRadius() );
					tmp.subVectors( worldCenter, pos ).normalize();
					tmp.multiplyScalar( 1 / distance );
					vtr.add( tmp );

				}

			}

		}

		//
		// localize, project onto plane, normalize
		//
		thisEntity.worldToLocal( vtr );
		vtr.projectOnPlane( center );
		return vtr.normalize();

	}

	// static averageAngles( angle1, angle2 ) {

	// 	console.log( angle1 );
	// 	console.log( angle2 );
	// 	if ( angle2.angle < angle1.angle ) {

	// 		angle2.angle += 2 * Math.PI;

	// 	}

	// 	let angle =
	// 		( angle1.angle * angle1.distance + angle2.angle * angle2.distance )
	// 		/ ( angle1.distance + angle2.distance );
	// 	// let angleB = ( angle1.angle + angle2.angle ) / 2;
	// 	// let angle = ( ( angleA + angleB ) / 2 ) % ( 2 * Math.PI );
	// 	console.log( angle );
	// 	return angle;

	// }

	// /**
	//  *  Return the largest interval between successive values in an
	//  *  array of increasing angles, in radians, between 0 and 2&pi;,
	//  *  including the interval between <code>angles[ angles.length - 1 ]</code>
	//  *  and <code>angles[ 0 ] + 2 * Math.PI</code>.
	//  *
	//  *  @param angles - an increasing array of nonnegative numbers smaller
	//  *         than <code>2 * Math.PI</code>.
	//  */
	// static bestAngle( angles ) {

	// 	if ( angles.length === 0 ) return 0;
	// 	if ( angles.length === 1 ) {

	// 		return ( angles[ 0 ].angle + Math.PI ) % ( 2 * Math.PI );

	// 	}

	// 	let max = angles.length - 1;
	// 	let interval = 0;
	// 	let index = 0;
	// 	let newInterval;

	// 	for ( let idx = 0; idx < max; idx ++ ) {

	// 		if ( angles[ idx ].name !== angles[ idx + 1 ].name ) {

	// 			newInterval = angles[ idx + 1 ].angle - angles[ idx ].angle;
	// 			if ( newInterval > interval ) {

	// 				interval = newInterval;
	// 				index = idx;

	// 			}

	// 		}

	// 	}
	// 	if ( angles[ 0 ].name !== angles[ max ].name ) {

	// 		newInterval = angles[ 0 ].angle + 2 * Math.PI - angles[ max ].angle;
	// 		if ( newInterval > interval ) {

	// 			index = max;

	// 		}

	// 	}
	// 	return Geometry.averageAngles(
	// 		angles[ index ],
	// 		angles[ ( index + 1 ) % angles.length ]
	// 	);

	// }

	// static angleInPlane( normal, xVtr, yVtr, vtr ) {

	// 	let planar = vtr.clone().projectOnPlane( normal );
	// 	if ( planar.lengthSq() < 0.0000001 ) return 0;

	// 	let theta = xVtr.angleTo( planar );

	// 	return planar.dot( yVtr ) >= 0 ? theta : 2 * Math.PI - theta;

	// }

	// static furthestAngle( thisEntity, xVtr, yVtr, entityLists,
	// 					  posFn, labelRadiusFn ) {

	// 	let thisPos = new Vector3();
	// 	posFn( thisEntity, thisPos );
	// 	let thisNormal = thisPos.clone().normalize();
	// 	let thisLabelRadius = labelRadiusFn( thisEntity );
	// 	let angles = [];
	// 	let diff = new Vector3();
	// 	let thatPos = new Vector3();

	// 	console.log( thisEntity.name );
	// 	for ( var idx = 0; idx < entityLists.length; idx ++ ) {

	// 		let entityList = entityLists[ idx ];
	// 		for ( var jdx = 0; jdx < entityList.length; jdx ++ ) {

	// 			let entity = entityList[ jdx ];
	// 			if ( entity != thisEntity ) {

	// 				posFn( entity, thatPos );
	// 				let labelRadius = labelRadiusFn( entity );
	// 				let dist = thisPos.distanceTo( thatPos );
	// 				if ( dist < 1.5 * ( thisLabelRadius + labelRadius ) ) {

	// 					diff.copy( thatPos ).sub( thisPos );
	// 					let angle = Geometry.angleInPlane( thisNormal, xVtr, yVtr, diff );
	// 					angles.push( { angle: angle, distance: dist, name: entity.name } );
	// 					if ( entity.label.theta ) {

	// 						angles.push( { angle: entity.label.theta,
	// 									   distance: dist, name:
	// 									   entity.name } );

	// 					}

	// 				}

	// 			}

	// 		}

	// 	}
	// 	angles.sort( ( x, y ) => x.angle - y.angle );
	// 	return Geometry.bestAngle( angles );

	// }

	static sumInvDistanceFn( thisEntity, xVtr, yVtr, radius1, radius2,
							 entityLists, posFn, lineFn, radiusFn, heightFn, logs ) {

		let center = new Vector3();
		//center.copy( thisEntity.getPosition() );
		posFn( thisEntity, center );
		let normal = center.clone();
		let thisLen = normal.length();
		normal.divideScalar( thisLen );
		let thisPlane = new Plane( normal, - thisLen );

		//let worldCenter = new Vector3().copy( center );
		//thisEntity.localToWorld( worldCenter );
		let vtr = new Vector3();
		let tmp1 = new Vector3();
		let tmp2 = new Vector3();
		let pos = new Vector3();
		let radiusSum = radius1 + radius2;

		let nearest = new Vector3();
		let line = new Line3X();
		let otherLine = new Line3X();

		if ( logs ) {

			console.log( 'center ', Utils.vectorToString( center ),
						 ', xVtr ', Utils.vectorToString( xVtr ),
						 ', yVtr ', Utils.vectorToString( yVtr ),
						 ', radius1 ', radius1, ', radius2 ', radius2 );

		}

		return function ( theta ) {

			// theta will be an array
			theta = theta[ 0 ];
			vtr.copy( xVtr );
			vtr.multiplyScalar( Math.cos( theta ) );

			tmp2.copy( yVtr );
			tmp2.multiplyScalar( Math.sin( theta ) );

			vtr.add( tmp2 );

			tmp1.copy( vtr ).multiplyScalar( radius2 ).add( center );
			// + radius1, not -, because we don't want to include the
			// star in label's line segment
			tmp2.copy( vtr ).multiplyScalar( radius1 ).add( center );
			//thisEntity.localToWorld( tmp1 );
			//thisEntity.localToWorld( tmp2 );

			line.start.copy( tmp2 );
			line.end.copy( tmp1 );
			line.projectOnPlane( thisPlane );

			if ( logs ) console.log( 'line', Utils.vectorToString( tmp2 ),
									 Utils.vectorToString( tmp1 ) );

			let val1 = 0;
			let val2 = 0;

			// XXX: skip constellation labels for now
			for ( let jdx = 0; jdx < entityLists.length; jdx ++ ) {

				let entities = entityLists[ jdx ];

				for ( let idx = 0; idx < entities.length; idx ++ ) {

					const entity = entities[ idx ];
					if ( thisEntity === entity ) continue;
					posFn( entity, pos );
					// if ( pos.distanceToSquared( worldCenter ) >
					// 	 Math.pow( radiusSum + entity.getRadius(), 2 ) * 2 /*10*/ ) continue;

					let hasLine = lineFn( entity, otherLine );
					let increm1, increm2;
					if ( hasLine ) {

						otherLine.projectOnPlane( thisPlane );
						let distSq = line.planarDistanceToLineSq( otherLine, xVtr, yVtr );
						//console.log( distSq );
						increm1 = 1 / Math.max(
							0,
							distSq - heightFn( entity ) - heightFn( thisEntity )
						);
						increm2 = 1 / distSq;

						// if ( logs ) {

						// 	if ( entity.desigNo === '78' ) {

						// 		console.log( 'theta ', theta,
						// 					 ' cos ', Math.cos( theta ),
						// 					 ' sin ', Math.sin( theta ),
						// 					 ' vtr ', vtr );
						// 		line.lineClosestPoints( otherLine, true, true, tmp2, tmp1 );
						// 		console.log(
						// 			'this line ', line, 'this target ', tmp1,
						// 			'\nthat line ', otherLine, 'that target ', tmp2,
						// 			'\ndistanceSq ', tmp1.distanceToSquared( tmp2 )
						// 		);

						// 		line.start.sub( center );
						// 		otherLine.start.sub( center );
						// 		console.log( 'vtr center to start ', line.start );
						// 		console.log( 'vtr center to otherLine start ', otherLine.start );

						// 	}

						// 	console.log( entity.getShortName() + ' line increm ', increm );

						// }

						if ( logs ) console.log( 'line', idx, entity.name, increm1, increm2,
												 distSq,
												 line.end.distanceToSquared( otherLine.start ),
												 'otherLine',
												 Utils.vectorToString( otherLine.start ),
												 Utils.vectorToString( otherLine.end ) );

					} else {

						// should subtract radius of entity from distance,
						// rounding up to 0, if necessary
						line.closestPointToPoint( pos, true, nearest );
						let distance = Math.max( 0,
												 nearest.distanceTo( pos ) -
												 entity.getRadius() );
						increm1 = 1 / ( distance * distance );
						increm2 = increm1;
						if ( logs && jdx !== 0 ) console.log( entity.getShortName(), ' point increm ', increm1, 'dist to center', nearest.distanceTo( pos ), 'radius', entity.getRadius() );
						// if ( logs && idx === 10 ) console.log( 'circle', idx, entity.name,
						// 						 Utils.vectorToString( pos ),
						// 						 'nearest', Utils.vectorToString( nearest ),
						// 						 increm1 );

					}

					// if, by chance, tmp1 coincided with the position,
					// use Infinity instead of NaN.
					val1 += isNaN( increm1 ) ? Infinity : ( increm1 < 2.0e-10 ? 0 : increm1 );
					val2 += isNaN( increm2 ) ? Infinity : ( increm2 < 2.0e-10 ? 0 : increm2 );
					//if ( logs ) console.log( 'val ' + val );

				}
				if ( logs ) console.log( theta, 'subtotal ', val1 );

			}

			return [ val1, val2 ]; // * ( strong ? 1.0e16 : 1.0e16 );

		};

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
	 *  Find the signed angle from u to v, where u and v are vectors in the plane orthogonal to normal.  Positive if (u x v).normal > 0.
	 */
	static signedAngle( u, v, normal ) {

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

		line.closestPointToPoint( pt, true, v3tmp1 );
		return pt.distanceToSquared( v3tmp1 );

	}

	static lineDistanceSquared( line1, line2 ) {

		if ( line1.start === line1.end ) {

			return Geometry.pointToLineDistanceSquared( line1.start, line2 );

		} else if ( line2.start === line2.end ) {

			return Geometry.pointToLineDistanceSquared( line2.start, line1 );

		} else if ( Geometry.lineSegmentsIntersect(
			line1.start, line1.end,
			line2.start, line2.end
		) ) {

			return 0;

		} else {

			return line1.distanceToLineSq( line2 );

		}

	}

	// static pushFunctionLine( line1, r1, r2 ) {

	// 	if ( line1.start === line1.end ) {

	// 		return Geometry.pushFunctionLine( line1.start, r1, r2 );

	// 	}

	// 	let sigma = r1 + r2;
	// 	let sigmaSquared = sigma * sigma;

	// 	let pushAway = Geometry.pushAwayFunction( sigmaSquared );

	// 	return function ( line2 ) {

	// 		if ( Geometry.lineDistanceSquared( line1, line2 ) >
	// 			 2.5 * sigmaSquared ) {

	// 			// if it's far enough away, we don't want to bother
	// 			// with computing the push, but will there be
	// 			// differentiability problems?

	// 			return 0;

	// 		}

	// 		let start = line2.start;
	// 		let delta = new Vector3().subVectors( line2.end, start );
	// 		let u = new Vector3();
	// 		let v = new Vector3();

	// 		function coeff( t ) {

	// 			u.copy( delta );
	// 			u.multiplyScalar( t );
	// 			v.addvectors( start, u );
	// 			let dSquared = Geometry.pointToLineDistanceSquared( v, line1 );
	// 			return pushAway( dSquared );

	// 		}

	// 		// this will integrate the push over all of line2
	// 		let sol = numeric.dopri( 0, 1, coeff );

	// 		return sol.y[ sol.y.length - 1 ];

	// 	};

	// }

	// static pushFunctionPoint( pt, r1, r2 ) {

	// 	let sigma = r1 + r2;
	// 	let sigmaSquared = sigma * sigma;

	// 	let pushAway = Geometry.pushAwayFunction( sigmaSquared );

	// 	return function ( line2 ) {

	// 		if ( Geometry.pointToLineDistanceSquared( pt, line2 ) >
	// 			 2.5 * sigmaSquared ) {

	// 			// if it's far enough away, we don't want to bother
	// 			// with computing the push, but will there be
	// 			// differentiability problems?

	// 			return 0;

	// 		}

	// 		let start = line2.start;
	// 		let delta = new Vector3().subVectors( line2.end, start );
	// 		let u = new Vector3();
	// 		let v = new Vector3();

	// 		function coeff( t ) {

	// 			u.copy( delta );
	// 			u.multiplyScalar( t );
	// 			v.addvectors( start, u );

	// 			let dSquared = pt.distanceTo( v );

	// 			return pushAway( dSquared );

	// 		}

	// 		// this will integrate the push over all of line2
	// 		let sol = numeric.dopri( 0, 1, coeff );

	// 		return sol.y[ sol.y.length - 1 ];

	// 	};

	// }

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
	 *  Find the area of overlap of two circles of radii r1 and r2 with
	 *  centers distance dist apart.
	 */
	static overlap( r1, r2, dist ) {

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

		// First reduce to a plant orthogonal to the line from pos to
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

	static dirAndUpToQuaternion( dir, upDir, q ) {

		q = q || new Quaternion();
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

	}

}

export default Geometry;
