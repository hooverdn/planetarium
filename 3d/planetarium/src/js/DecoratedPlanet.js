
import {

	Color,
	FrontSide,
	Mesh,
	MeshBasicMaterial,
	MeshLambertMaterial,
	SphereBufferGeometry,
	Spherical,
	Vector3,

} from 'three.js';

import { bvToColor } from './DecoratedStar.js';
import { ssettings } from './SSettings.js';

import Utils from './Utils.js';
const sind = Utils.sind;
const cosd = Utils.cosd;
const acosd = Utils.acosd;
const roundTo2 = Utils.roundTo2;

import { unit } from './Star.js';

import {
	Planet,
	planetInfo,
	siderealTimeAtGreenwichDegrees,
	j2000obliquity,
} from './Planet.js';

const tmp = new Vector3();
const planetGeom = new SphereBufferGeometry( 1, 180, 180 );

class DecoratedPlanet extends Planet {

	/**
	 *  Is there a better way to get camera for position?
	 */
	constructor( properties ) {

		super( properties );

		let material;

		if ( this.name === 'Sun' ) {

			material = new MeshBasicMaterial( {
				side: FrontSide,
			} );

		} else {

			material = material || new MeshLambertMaterial( {
				side: FrontSide,
				emissive: 0x020202,
				emissiveIntensity: 1.0,
			} );

		}

		this.mesh = new Mesh( planetGeom, material );
		this.mesh.planet = this;

		this.spherical = new Spherical();

		this.updateColor();
		this.updateRadius();

	}

	updateColor() {

		let color;

		switch ( this.name ) {

		case 'Sun':

			// always use color level 5 for sun because it doesn't refresh with stars
			color = bvToColor( 0.656, 5 );
			break;

		case 'Moon':
		case 'Earth':

			// Earth here should be "home planet", or maybe we should
			// *add* the home planet.  Using own color should mean
			// using a texture if there is one.
			color = this.color;
			break;

		default:

			let colorType = ssettings.get( 'planets', 'planetcolor' );
			switch ( colorType ) {

			case 'green':
				color = 0x00ff00;
				break;

			case 'blue':
				color = 0x1010ff;
				break;

			case 'white':
				color = 0xffffff;
				break;

			case 'natural':
				// again, this should be texture if there is one
				color = this.color;
				break;

			}

		}

		this.mesh.material.color = new Color( color );

	}

	updateRadius() {

		let radius = this.radius * unit;

		switch ( this.name ) {

		case 'Sun':
		case 'Moon':

			radius *= ssettings.get( 'planets', 'sunmoonmag' );
			break;

		case 'Earth':

			break;

		default:

			radius *= ssettings.get( 'planets', 'planetmag' );

		}

		this.mesh.scale.set( radius, radius, radius );

	}

	updatePosition( unixtime, center ) {

		this.getPosition( unit, unixtime, tmp );
		this.mesh.position.set( tmp.x, tmp.z, - tmp.y );

		if ( center ) {

			this.mesh.position.add( center );

		}

	}

	/**
	 *  Return a data string showing name, RA, declination, and
	 *  distance of this planet from <code>fromPosition</code>, which
	 *  is probably the location of the camera.
	 *
	 *  @param fromPosition Position from which to measure RA,
	 *  declination, and distance, in <i>Solar System-local</i>
	 *  coordinates.
	 */
	getDataString( unixtime, fromPosition ) {

		// home planet
		if ( this.name === 'Earth' ) {

			return this.name;

		}

		this.updatePosition( unixtime );
		//this.keplerEphemeris( unixtime );

		//this.mesh.updateMatrixWorld();
		tmp.subVectors( this.mesh.position, fromPosition );
		// Is obliquity tilt of Home Planet or tilt of Earth-based coord system from
		// ecliptic-based system
		// (We have to undo the permutation of coordinates we did above
		// for mesh position, but I don't quite understand why the signs
		// are as they are.)
		let xeq = tmp.x;
		let yeq = - cosd( j2000obliquity ) * tmp.z - sind( j2000obliquity ) * tmp.y;
		let zeq = - sind( j2000obliquity ) * tmp.z + cosd( j2000obliquity ) * tmp.y;
		tmp.y = yeq;
		tmp.z = zeq;

		let distance = tmp.length();
		let ra = acosd( xeq / Math.sqrt( xeq * xeq + yeq * yeq ) );
		if ( yeq < 0 ) ra *= - 1;
		if ( ra < 0 ) ra += 360;
		let decl = 90 - acosd( zeq / tmp.length() );


		return this.name + '; RA: ' + roundTo2( ra ) + '&deg;, D: ' + roundTo2( decl ) +
			'&deg;, dist. ' + roundTo2( distance / unit ) + ' AU';

	}


}

let idx = 0;
let mercury = new DecoratedPlanet( planetInfo[ idx ++ ] );
let venus = new DecoratedPlanet( planetInfo[ idx ++ ] );
let earth = new DecoratedPlanet( planetInfo[ idx ++ ] );
let mars = new DecoratedPlanet( planetInfo[ idx ++ ] );
let jupiter = new DecoratedPlanet( planetInfo[ idx ++ ] );
let saturn = new DecoratedPlanet( planetInfo[ idx ++ ] );
let uranus = new DecoratedPlanet( planetInfo[ idx ++ ] );
let neptune = new DecoratedPlanet( planetInfo[ idx ++ ] );
let sun = new DecoratedPlanet( planetInfo[ idx ++ ] );
let moon = new DecoratedPlanet( planetInfo[ idx ++ ] );


export default DecoratedPlanet;
export {
	siderealTimeAtGreenwichDegrees,
	j2000obliquity,
	sun, mercury, venus, earth, mars, jupiter, saturn, uranus, neptune, moon
};
