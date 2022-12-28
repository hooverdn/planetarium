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
let doubleNumbers = new Set();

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

		doubleNumbers.add( this.bsNo1 );
		doubleNumbers.add( this.bsNo2 );

	}

	addStar( star ) {

		if ( this.bsNo1 === star.bsNo ) {

			this.star1 = star;
			this.pos1 = star.mesh.position.clone();

		} else if ( this.bsNo2 === star.bsNo ) {

			this.star2 = star;
			this.pos2 = star.mesh.position.clone();

		} else {

			return;

		}

		if ( this.pos1 && this.pos2 ) {

			let radius1 = this.star1.getRadius();
			let radius2 = this.star2.getRadius();

			this.barycenter =
				new Vector3().lerpVectors(
					this.pos1, this.pos2, radius2 / ( radius1 + radius2 ) );

			this.dir = new Vector3().subVectors( this.pos1, this.pos2 ).normalize();
			this.dist = this.pos1.distanceTo( this.pos2 );

		}

	}

	adjust() {

		if ( ! this.pos1 || ! this.pos2 ) return;

		let radius1 = this.star1.getRadius() * 0.8;
		let radius2 = this.star2.getRadius() * 0.8;
		if ( this.dist >= radius1 + radius2 ) {

			this.star1.mesh.position.copy( this.pos1 );
			this.star2.mesh.position.copy( this.pos2 );

		} else {

			dirTmp.copy( this.dir );
			this.star1.mesh.position.addVectors(
				this.barycenter, dirTmp.multiplyScalar( radius2 ) );

			dirTmp.copy( this.dir );
			this.star2.mesh.position.subVectors(
				this.barycenter, dirTmp.multiplyScalar( radius1 ) );

		}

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

	static isDoubleNo( bsNo ) {

		return doubleNumbers.has( bsNo );

	}

}


DoubleStar.create( 4730, 4731 ); // alpha crucis
DoubleStar.create( 5459, 5460 ); // alpha centauri
DoubleStar.create( 2891, 2890 ); // alpha geminorum
DoubleStar.create( 7417, 7418 ); // beta cygni
DoubleStar.create( 7139, 7131 ); // delta lyri
DoubleStar.create( 7056, 7057 ); // zeta lyri
DoubleStar.create( 7754, 7747 ); // alpha capricorni
DoubleStar.create( 5054, 5055 ); // zeta ursae majoris
DoubleStar.create( 4825, 4826 ); // gamma virginis
DoubleStar.create( 4057, 4058 ); // gamma leonis
DoubleStar.create( 7947, 7948 ); // gamma delphinis


export default DoubleStar;
