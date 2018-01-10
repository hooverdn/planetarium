
import {

	Color,
	FrontSide,
	Group,
	Mesh,
	MeshBasicMaterial,
	MeshLambertMaterial,
	Quaternion,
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
	j2000obliquity,
} from './Planet.js';

const tmp = new Vector3();
const qtmp = new Quaternion();
const stmp = new Spherical();
const planetGeom = new SphereBufferGeometry( 1, 180, 180 );

class DecoratedPlanet {

	/**
	 *  Is there a better way to get camera for position?
	 */
	constructor( properties, parent ) {

		this.planet = new Planet( properties );
		this.name = this.planet.getName();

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
		this.group = new Group();
		this.group.add( this.mesh );
		this.position = this.group.position;

		this.spherical = new Spherical();

		this.updateColor();
		this.updateRadius();

		if ( parent ) {

			this.setParent( parent );

		}

	}

	getName() {

		return this.name;

	}


	setParent( parent ) {

		if ( this.group.parent ) {

			this.group.parent.remove( this.group );

		}

		parent.add( this.group );
		this.group.updateMatrixWorld();

		if ( this.celestialPole ) {

			stmp.set( 1.0,
					  Math.PI / 2 - Utils.radians( this.celestialPole.decl ),
					  - Utils.radians( this.celestialPole.ra ) );
			tmp.setFromSpherical( stmp );
			this.group.updateMatrixWorld();

			// rotate group so y-axis points to celestial north pole
			this.q = this.group.parent.getWorldQuaternion().conjugate();
			Utils.getQuaternion( Utils.origin, tmp, Utils.yaxis, qtmp );
			this.q.premultiply( qtmp );

		}

		this.updatePositionAndRotation();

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

		this.radius = this.planet.radius * unit;

		switch ( this.name ) {

		case 'Sun':
		case 'Moon':

			this.radius *= ssettings.get( 'planets', 'sunmoonmag' );
			break;

		case 'Earth':

			// "home planet" not affected by planet magnification
			break;

		default:

			this.radius *= ssettings.get( 'planets', 'planetmag' );

		}

		// I thought of scaling the group instead of the mesh, but
		// then the camera does not see the stars.
		this.mesh.scale.set( this.radius, this.radius, this.radius );

	}

	updatePositionAndRotation( unixtime ) {

		if ( this.name === 'Sun' ) {

			// Sun has no Kepler orbital elements and rotates at
			// different rates at different latitudes, so don't try to
			// model it.
			return;

		}

		// rotation
		let rotation = Utils.radians( this.planet.getRotationDegrees( unixtime ) );
		this.group.position.set( 0, 0, 0 );
		this.group.setRotationFromAxisAngle( Utils.yaxis,
											 rotation );

		if ( this.q ) {

			this.group.quaternion.premultiply( this.q );

		}

		// position
		this.planet.getPosition( unixtime, tmp );
		this.group.position.set( tmp.x, tmp.z, - tmp.y );
		this.group.position.multiplyScalar( unit );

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

		this.updatePositionAndRotation( unixtime );
		tmp.subVectors( this.group.position, fromPosition );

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
	j2000obliquity,
	sun, mercury, venus, earth, mars, jupiter, saturn, uranus, neptune, moon
};
