/*
 * (MIT License)
 * Copyright © 2024  Douglas N. Hoover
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
	Spherical,
	Vector3,
} from '../../js/three.js/three.module.js';

class AVector extends Vector3 {

	constructor() {

		super();

	}

	get ax() {

		return this.x;

	}

	set ax( x ) {

		this.x = x;

	}

	get ay() {

		return - this.z;

	}

	set ay( y ) {

		this.z = - y;

	}

	get az() {

		return this.y;

	}

	set az( z ) {

		this.y = z;

	}

	setA( x, y, z ) {

		super.set( x, z, - y );

	}

}


class ASpherical extends Spherical {

	constructor() {

		super();

	}

	get decl() {

		return 90 - this.phi * 180 / Math.PI;

	}

	set decl( d ) {

		this.phi = ( 90 - d ) * Math.PI / 180;

	}

	get ra() {

		let rta = this.theta * 180 / Math.PI - 90;
		if ( rta < 0 ) rta += 360;
		else if ( rta >= 360 ) rta -= 360;

		return rta;

	}

	set ra( rta ) {

		this.theta = ( rta + 90 ) * Math.PI / 180;

	}

}

export {
	AVector,
	ASpherical,
};
