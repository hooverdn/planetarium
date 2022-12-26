/*
 * (MIT License)
 * Copyright © 2022  Douglas N. Hoover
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

let dirTmp = new Vector3();

let doubleStarMap = new Map();
let doubleStars = [];

class DoubleStar {

	constructor( bsNoOrStar1, bsNoOrStar2 ) {

		if ( Number.isInteger( bsNoOrStar1 ) ) {

			this.bsNo1 = bsNoOrStar1;

		} else {

			this.bsNo1 = bsNoOrStar1.bsNo;
			this.addStar( bsNoOrStar1 );

		}

		if ( Number.isInteger( bsNoOrStar2 ) ) {

			this.bsNo2 = bsNoOrStar2;

		} else {

			this.bsNo2 = bsNoOrStar2.bsNo;
			this.addStar( bsNoOrStar2 );

		}

	}

	addStar( star ) {

		if ( this.bsNo1 === star.bsNo ) {

			this.star1 = star;
			this.pos1 = star.mesh.position.clone();

		} else if ( this.bsNo2 === star.bsNo ) {

			this.star2 = star;
			this.pos2 = star.mesh.position.clone();

		}

		if ( this.pos1 && this.pos2 ) {

			let radius1 = this.star1.getRadius();
			let radius2 = this.star2.getRadius();

			this.barycenter =
				new Vector3().lerpVectors(
					this.pos1, this.pos2, radius2 / ( radius1 + radius2 ) );

			this.dir = new Vector3().subVectors( this.pos1, this.pos2 ).normalize();

		}

	}

	adjust() {

		dirTmp.copy( this.dir );
		this.star1.mesh.position().addVectors(
			this.barycenter, this.dir.multiplyScalar( this.star2.radius ) );

		dirTmp.copy( this.dir );
		this.star2.mesh.position().subVectors(
			this.barycenter, this.dir.multiplyScalar( this.star1.radius ) );

	}

	static create( bsNo1, bsNo2 ) {

		let dbl = new DoubleStar( bsNo1, bsNo2 );
		doubleStarMap.set( bsNo1, dbl ),
		doubleStarMap.set( bsNo2, dbl ),

		doubleStars.push( dbl );

	}

	static tryAddStar( star ) {

		doubleStarMap.get( star.bsNo )?.addStar( star );

	}

	static adjustAll() {

		doubleStars.forEach( doubleStar => doubleStar.adjust() );

	}

}


DoubleStar.create( 4730, 4731 );
DoubleStar.create( 5489, 5460 );
DoubleStar.create( 2891, 2890 );
DoubleStar.create( 7417, 7418 );
DoubleStar.create( 7056, 7057 );
DoubleStar.create( 7754, 7747 );
DoubleStar.create( 5054, 5055 );


export default DoubleStar;
