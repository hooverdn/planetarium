import {
	Plane,
	Vector3,
} from 'three';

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
