/*
 * (MIT License)
 * Copyright © 2018-2021  Douglas N. Hoover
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
	Vector2,
	Vector3
} from '../../../js/three.js/three.module.js';
import PlaneX from './PlaneX.js';
import Utils from '../Utils.js';
import Geometry from '../Geometry.js';

class Line3X extends Line3 {

	constructor( start, end ) {

		super( start || new Vector3(), end || new Vector3() );

	}

	clone() {

		return new Line3X( this.start, this.end );

	}

}

Line3X.prototype.projectOnPlane = function () {

	const target = new Vector3();

	return function ( plane ) {

		plane.projectPoint( this.start, target );
		this.start.copy( target );

		plane.projectPoint( this.end, target );
		this.end.copy( target );

	};

}();


// Really the same as closestPointToPoint, except that we change
// the point and returm whether it has been moved.  Intended for
// moving points on the line into the segment.
Line3X.prototype.clampToLine = function () {

	const start2 = new Vector3();
	const end2 = new Vector3();

	return function ( point ) {

		let t = this.closestPointToPointParameter( point, false );
		// console.log( 'clampToLine, line ' + JSON.stringify( this ) +
		// 			 ', point ' + JSON.stringify( point ) + ', t ' + t );
		if ( t < 0 || t > 1 ) {

			start2.copy( this.start );
			end2.copy( this.end );

			t = Utils.clamp( t, 0, 1 );
			point.addVectors( start2.multiplyScalar( 1 - t ),
							  end2.multiplyScalar( t ) );

			return true;

		}

		return false;

	};

}();

// mainly for debugging
Line3X.prototype.pointOnLine = function () {

	const nearest = new Vector3();

	return function ( point, clampToLine ) {

		this.closestPointToPoint( point, clampToLine, nearest );
		const dist = point.distanceToSquared( nearest );
		const online = dist / point.lengthSq() < 1.0e-12;

		return online;

	};

}();

/**
 *  This line and otherLine in the same plane, with normal, xVtr,
 *  and yVtr forming an orthonormal basis.
 */
Line3X.prototype.planarDistanceToLineSq = function () {

	const pdlTmp = new Vector3();
	const p1 = new Vector2();
	const p2 = new Vector2();
	const q1 = new Vector2();
	const q2 = new Vector2();

	return function ( otherLine, xVtr, yVtr ) {

		// Express all vectors as combinations of xVtr and yVtr,
		// relative to this.start in order to use the intersection test.
		pdlTmp.copy( this.end ).sub( this.start );
		p2.set( pdlTmp.dot( xVtr ), pdlTmp.dot( yVtr ) );

		pdlTmp.copy( otherLine.start ).sub( this.start );
		q1.set( pdlTmp.dot( xVtr ), pdlTmp.dot( yVtr ) );

		pdlTmp.copy( otherLine.end ).sub( this.start );
		q2.set( pdlTmp.dot( xVtr ), pdlTmp.dot( yVtr ) );

		if ( Geometry.lineSegmentsIntersect( p1, p2, q1, q2 ) ) {

			return 0;

		}

		// distance must be distance of one endpoint to the other line
		return Math.min(
			Geometry.pointToLineDistanceSquared( this.start, otherLine ),
			Geometry.pointToLineDistanceSquared( this.end, otherLine ),
			Geometry.pointToLineDistanceSquared( otherLine.start, this ),
			Geometry.pointToLineDistanceSquared( otherLine.end, this )
		);

	};

}();

Line3X.prototype.lineClosestPoints = function () {

	// direction of this line
	const thisDir = new Vector3();
	const thatDir = new Vector3();

	// normal to thisDir and thatDir
	// does normal actually need to be normalized?
	const normal = new Vector3();

	// plane containing thisDir and normal
	const thisPlane = new PlaneX();
	const thatPlane = new PlaneX();

	return function ( line, clampToThatLine, clampToThisLine,
					  thatTarget, thisTarget ) {

		const that = line;

		this.delta( thisDir );
		that.delta( thatDir );

		// Vector normal to both lines, as the line connecting the two
		// closest points must be.
		normal.crossVectors( thisDir, thatDir );

		if ( ! normal.x && ! normal.y && ! normal.z ) {

			// console.log( 'normal ', normal,
			// 			 ', thisDir ', thisDir,
			// 			 ', thatDir ', thatDir );

			// Lines near parallel, all points closest.  But actually,
			// if we are dealing in closest points, we ought to want
			// them to be closest to each other.
			// XXX this is wrong when clamping - at least one point
			// can be an endpoint of one of the segments, but which?
			that.closestPointToPoint( this.start, clampToThatLine, thatTarget );
			if ( clampToThatLine ) {

				// If in the previous, thatTarget was not actually the
				// closest point on that line to this.start, then
				// there might be a point on this line that is closer
				// to thatTarget.  Some proof wanted that this is right.
				this.closestPointToPoint( thatTarget, clampToThisLine, thisTarget );

			}

			this.pointOnLine( thisTarget, clampToThisLine );
			that.pointOnLine( thatTarget, clampToThatLine );
			return;

		}

		thisPlane.setFromTwoVectorsAndPoint( normal, thisDir, this.start );
		thatPlane.setFromTwoVectorsAndPoint( normal, thatDir, that.start );

		thisPlane.intersectLineUnclamped( that, thatTarget );
		console.assert(
			that.pointOnLine( thatTarget, false ),
			'point not on line ', that,
			', point ', thatTarget,
			', plane ', thisPlane
		);
		thatPlane.intersectLineUnclamped( this, thisTarget );
		console.assert(
			this.pointOnLine( thisTarget, false ),
			'point not on line ', this,
			', point ', thisTarget,
			', plane ', thatPlane
		);
		// console.log( 'thisTarget ' + JSON.stringify( thisTarget ) );
		// console.log( 'thatTarget ' + JSON.stringify( thatTarget ) );

		let adjusted = false;

		// want to check if thisTarget is within our segment and,
		// if not, move it to the closest endpoint
		if ( clampToThisLine && this.clampToLine( thisTarget ) ) {

			that.closestPointToPoint( thisTarget, clampToThatLine, thatTarget );
			adjusted = true;
			this.pointOnLine( thisTarget, clampToThisLine );
			that.pointOnLine( thatTarget, clampToThatLine );

		}

		if ( ! adjusted && clampToThatLine && that.clampToLine( thatTarget ) ) {

			this.closestPointToPoint( thatTarget, clampToThisLine, thisTarget );
			this.pointOnLine( thisTarget, clampToThisLine );
			that.pointOnLine( thatTarget, clampToThatLine );

		}

		this.pointOnLine( thisTarget, clampToThisLine );
		that.pointOnLine( thatTarget, clampToThatLine );

	};

}();

Line3X.prototype.distanceToLineSquared = function () {

	let thisTarget = new Vector3();
	let thatTarget = new Vector3();

	return function ( line ) {

		this.lineClosestPoints( line, true, true, thatTarget, thisTarget );
		let distSq = thisTarget.distanceToSquared( thatTarget );
		// console.log( //'this line', this, 'that line', line,
		// 			 //'closest points', thisTarget, thatTarget,
		// 			 'distance sq', distSq );
		return distSq;

	};

}();

Line3X.prototype.distanceToLine = function ( line ) {

	return Math.sqrt( this.distanceToLineSquared( line ) );

};

Line3X.prototype.distanceToPoint = function () {

	const target = new Vector3();

	return function ( point ) {

		this.closestPointToPoint( point, true, target );
		return point.distanceTo( target );

	};

}();

export default Line3X;
