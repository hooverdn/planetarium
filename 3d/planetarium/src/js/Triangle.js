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
	Vector3,
} from '../../js/three.js/three.module.js';

import Utils from './Utils.js';

/**
 *  A class representing a triangle formed by three points in space.
 */
class Triangle {

	/**
	 *  Construct a triangle whose corners are the 3-vectors A, B, and
	 *  C, oriented so that the three points are in clockwise order.
	 */
	constructor( A, B, C ) {

		if ( A && B && C ) {

			this.init( A, B, C );

		}

	}

	init( A, B, C ) {

		// should I clone these?
		this.A = A;
		this.B = B;
		this.C = C;

		this.sideAB = new Vector3().subVectors( this.B, this.A );
		this.sideBC = new Vector3().subVectors( this.C, this.B );
		this.sideCA = new Vector3().subVectors( this.A, this.C );

		this.normal = new Vector3().crossVectors( this.sideAB, this.sideCA ).normalize();
		if ( this.normal.lengthSq() === 0 ) this.normal.copy( Utils.yaxis );

		this.angleB = Math.PI - this.sideAB.angleTo( this.sideBC );
		this.angleC = Math.PI - this.sideBC.angleTo( this.sideCA );
		this.angleA = Math.PI - this.sideCA.angleTo( this.sideAB );

	}

}

export default Triangle;
