import {
	Spherical as SphericalBase,
} from '../../js/three.js/three.module.js';


class Spherical extends SphericalBase {

	constructor( radius = 1, phi = 0, theta = 0 ) {

		super( radius, phi, theta );

		return this;

	}

	get ra() {

		return ( this.theta / Math.PI ) * 180 - 90;

	}

	set ra( val ) {

		val += 90;
		if ( val > 360 ) val -= 360;
		this.theta = ( val / 180 ) * Math.PI;

	}

	get longt() {

		let lt = ( this.theta / Math.PI ) * 180 - 90;
		if ( lt > 180 ) lt -= 180;
		return lt;

	}

	set longt( val ) {

		val += 90;
		if ( val > 360 ) val -= 360;
		if ( val < 0 ) val += 360;
		this.theta = ( val / 180 ) * Math.PI + 90;

	}

	get dec() {

		return 90 - ( this.phi / Math.PI ) * 180;

	}

	set dec( val ) {

		this.phi = ( ( 90 - val ) / 180 ) * Math.PI;

	}

	get lat() {

		return 90 - ( this.phi / Math.PI ) * 180;

	}

	set lat( val ) {

		this.phi = ( ( 90 - val ) / 180 ) * Math.PI;

	}

}

export default Spherical;
