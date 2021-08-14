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
	Plane,
	Vector3,
} from '../../../js/three.js/three.module.js';

class PlaneX extends Plane {

	constructor( normal, constant ) {

		super( normal, constant );

	}

	clone() {

		return new PlaneX( this.normal, this.constant );

	}

	setFromTwoVectorsAndPoint( u, v, p ) {

		this.normal.crossVectors( u, v ).normalize();
		this.constant = - this.normal.dot( p );

	}

}

// Copied from three.js Plane.intersectLine, but returns value
// even if it is outside the line segment.
PlaneX.prototype.intersectLineUnclamped = function () {

	const v1 = new Vector3();

	return function ( line, target ) {

		const direction = line.delta( v1 );

		const denominator = this.normal.dot( direction );

		if ( denominator === 0 ) {

			// line is coplanar, return origin
			if ( this.distanceToPoint( line.start ) === 0 ) {

				return target.copy( line.start );

			}

			// Unsure if this is the correct method to handle this case.
			return undefined;

		}

		const t = - ( line.start.dot( this.normal ) + this.constant ) / denominator;

		return target.copy( direction ).multiplyScalar( t ).add( line.start );

	};

}();

export default PlaneX;
