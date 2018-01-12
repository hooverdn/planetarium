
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
	TextureLoader,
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

			material = new MeshLambertMaterial( {
				side: FrontSide,
				emissive: 0x020202,
				emissiveIntensity: 1.0,
			} );

		}

		this.mesh = new Mesh( planetGeom, material );
		this.mesh.planet = this;
		this.posGroup = new Group(); // position group
		this.group = new Group(); //    rotation group
		this.posGroup.add( this.group );
		this.group.add( this.mesh );
		this.position = this.posGroup.position;

		this.spherical = new Spherical();

		this.updateColor();
		this.updateRadius();

		this.tryLoadTexture();

		if ( parent ) {

			this.setParent( parent );

		}

	}

	getName() {

		return this.name;

	}


	setParent( parent ) {

		if ( this.posGroup.parent ) {

			this.posGroup.parent.remove( this.posGroup );

		}

		parent.add( this.posGroup );
		parent.updateMatrixWorld();

		if ( this.planet.celestialPole ) {

			// I don't know why we need the Math.PI/2 for RA, since we
			// don't need it for data string, below, but we need it to
			// get the Moon's celestial pole in the right place.
			stmp.set( 1.0,
					  Math.PI / 2 - Utils.radians( this.planet.celestialPole.decl ),
					  - Math.PI / 2 + Utils.radians( this.planet.celestialPole.ra ) );
			tmp.setFromSpherical( stmp );

			// rotate group so y-axis points to celestial north pole
			// no need to clone since getWorldQuaternion() creates a new quaternion.
			this.q = parent.getWorldQuaternion();
			this.q.conjugate();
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
			break;
		// 	// Earth here should be "home planet", or maybe we should
		// 	// *add* the home planet.  Using own color should mean
		// 	// using a texture if there is one.
		// 	color = this.color;
		// 	break;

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

		// home planet does not get magnified.
		if ( this !== DecoratedPlanet.homePlanet ) {

			switch ( this.name ) {

			case 'Sun':
				this.radius *= ssettings.get( 'planets', 'sunmoonmag' );
				break;

			case 'Moon':
				if ( DecoratedPlanet.homePlanet &&
					 DecoratedPlanet.homePlanet.name === 'Earth' ) {

					this.radius *= ssettings.get( 'planets', 'sunmoonmag' );

				} else {

					this.radius *= ssettings.get( 'planets', 'planetmag' );

				}
				break;

			case 'Earth':
				if ( DecoratedPlanet.homePlanet &&
					 DecoratedPlanet.homePlanet.name === 'Moon' ) {

					this.radius *= ssettings.get( 'planets', 'sunmoonmag' );

				} else {

					this.radius *= ssettings.get( 'planets', 'planetmag' );

				}
				break;

			default:

				this.radius *= ssettings.get( 'planets', 'planetmag' );

			}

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
		this.group.setRotationFromAxisAngle( Utils.yaxis,
											 rotation );

		if ( this.q ) {

			this.group.quaternion.premultiply( this.q );

		}

		// position
		this.planet.getPosition( unixtime, tmp );
		this.posGroup.position.set( tmp.x, tmp.z, - tmp.y );
		this.posGroup.position.multiplyScalar( unit );
		this.position = this.posGroup.position;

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
		if ( this === DecoratedPlanet.homePlanet ) {

			return this.name;

		}

		this.updatePositionAndRotation( unixtime );
		tmp.subVectors( this.posGroup.position, fromPosition );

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



	tryLoadTexture() {

		const textureRecord = textures[ this.name ];
		if ( textureRecord ) {

			const loader = new TextureLoader();
			const self = this;
			loader.load(
				textureRecord.path,

				// onload
				function ( texture ) {

					console.log( 'loaded texture for ' + self.name );
					console.log( textureRecord.path + ', ' + textureRecord );
					// self.group.remove( self.mesh );
					// disposeMesh( self.mesh );
					// let material = new MeshLambertMaterial( {
					// 	side: FrontSide,
					// 	emissive: 0x020202,
					// 	emissiveIntensity: 1.0,
					// 	map: texture,
					// 	needsUpdate: true
					// } );
					// self.mesh = new Mesh( planetGeom, material );
					// self.mesh.planet = self;
					self.mesh.material.map = texture;
					self.mesh.material.needsUpdate = true;
					self.mesh.rotation.y = Utils.radians( textureRecord.rotationDegrees );

				},

				// onprogress
				function ( progress ) {

					console.log( 'Loading for ' + self.name +
								 ', total ' + progress.total +
								 ', loaded ' + progress.total );

				},

				// onerror
				function ( error ) {

					console.log( 'error ' + JSON.stringify( error ) );

				}
			);

		}
		return !! textureRecord;

	}

}

function disposeMesh( mesh ) {

	mesh.geometry = null;
	var material = mesh.material;
	mesh.material = null;
	material.dispose();

}

const textures = {
	'Mercury': { path: 'images/mercurymap.jpg', rotationDegrees: 0 },
	// no suitable image of venus clouds
	'Earth': { path: 'images/land_ocean_ice_cloud_2048.jpg',
			   rotationDegrees: 0 },
	'Moon': { path: 'images/moon_color.jpg', rotationDegrees: 180 },
	'Mars': { path: 'images/mars_1k_color.jpg',
			  normal: 'images/mars_1k_normal.jpg',
			  rotationDegrees: 0 },
	'Jupiter': { path: 'images/jupiter2_4k.jpg', rotationDegrees: 0 },
	'Saturn': { path: 'images/saturnmap.jpg', rotationDegrees: 0 },
	'Uranus': { path: 'images/uranusmapthumb.jpg', rotationDegrees: 0 },
	'Neptune': { path: 'images/neptunemapthumb.jpg', rotationDegrees: 0 },
};

const planets = {
	mercury: new DecoratedPlanet( planetInfo.mercury ),
	venus: new DecoratedPlanet( planetInfo.venus ),
	earth: new DecoratedPlanet( planetInfo.earth ),
	mars: new DecoratedPlanet( planetInfo.mars ),
	jupiter: new DecoratedPlanet( planetInfo.jupiter ),
	saturn: new DecoratedPlanet( planetInfo.saturn ),
	uranus: new DecoratedPlanet( planetInfo.uranus ),
	neptune: new DecoratedPlanet( planetInfo.neptune ),
	sun: new DecoratedPlanet( planetInfo.sun ),
	moon: new DecoratedPlanet( planetInfo.moon ),
};

export default DecoratedPlanet;
export {
	j2000obliquity,
	planets
};
