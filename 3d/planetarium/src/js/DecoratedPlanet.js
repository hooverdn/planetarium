/*
 * (MIT License)
 * Copyright © 2017-2019  Douglas N. Hoover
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
	Color,
	FrontSide,
	Group,
	Mesh,
	MeshBasicMaterial,
	MeshStandardMaterial,
	//MeshPhongMaterial,
	RingBufferGeometry,
	SphereBufferGeometry,
	Spherical,
	TextureLoader,
	Vector3,
} from 'three';

import { bvToColor } from './DecoratedStar.js';
import { ssettings } from './SSettings.js';
import { time } from './SettingsControl.js';
import Viewer from './Viewer.js';
import Utils from './Utils.js';
import {
	createRingMaterial,
	createRingedPlanetMaterial,
	createShadowedPlanetMaterial,
} from './RingedPlanet.js';

const sind = Utils.sind;
const cosd = Utils.cosd;
const acosd = Utils.acosd;
const roundTo2 = Utils.roundTo2;
const roundTo4 = Utils.roundTo4;

import { unit } from './Star.js';

import {
	Planet,
	planetInfo,
	j2000obliquity,
	earth_moon,
	julianCenturiesSinceJ2000,
} from './Planet.js';

const tmp = new Vector3();
const tmp2 = new Vector3();
const stmp = new Spherical();
const planetGeom = new SphereBufferGeometry( 1, 180, 180 );

const sunBaseBrightness = 2.0 * unit * unit;

class DecoratedPlanet {

	/**
	 *  Is there a better way to get camera for position?
	 */
	constructor( properties, parent ) {

		this.planet = new Planet( properties );
		this.name = this.planet.getName();

		// The idea of the albedo adjustment is that color or texture
		// may be is brighter than it ought to be, esp. for Mars and
		// Mercury.  It seems like it should be 0.33 here since the
		// default Sun brightness is supposed to be 3, but this does
		// better for Venus, which is the point.  Should we just do
		// something ad hoc for Venus or is there something more to
		// find here?
		this.albedoAdj = 0.4; //1.0;

		this.group = new Group(); //    rotation group
		this.group.name = this.name + '_rotation_group';
		this.posGroup = new Group(); // position group
		this.posGroup.name = this.name + '_position_group';
		this.posGroup.add( this.group );

		this.createPlanetMesh();

		this.spherical = new Spherical();

		this.meanDistance = this.planet.meanDistance * unit;

		this.updateRadius();

		if ( parent ) {

			this.setParent( parent );

		}

	}

	isInnerPlanet() {

		return innerPlanets.includes( this );

	}

	getWorldPosition( vector ) {

		return this.group.getWorldPosition( vector );

	}

	localToWorld( vector ) {

		return this.group.localToWorld( vector );

	}

	worldToLocal( vector ) {

		return this.group.worldToLocal( vector );

	}

	getWorldQuaternion( q ) {

		return this.group.getWorldQuaternion( q );

	}

	getRotationDegrees( unixtime ) {

		unixtime = unixtime === undefined ? time.currentTime : unixtime;
		return this.planet.getRotationDegrees( unixtime );

	}

	computeOrbitalPole( unixtime, sph ) {

		unixtime = unixtime === undefined ? time.currentTime : unixtime;

		let planet = this.planet;
		if ( this === planets.moon || this === planets.earth || this === planets.sun ) {

			// can't compute for earth and moon, so use the barycenter
			planet = earth_moon;

		}

		sph = sph || new Spherical();

		let T = julianCenturiesSinceJ2000( unixtime );

		// RAAN
		let oMega = planet.oMega_0 + planet.oMega_dot * T;

		// Inclination
		let i = planet.i_0 + planet.i_dot * T;

		// Ascending node
		stmp.set( 1, Math.PI / 2, Utils.radians( oMega ) - Math.PI / 2 );
		tmp.setFromSpherical( stmp );

		tmp2.copy( Utils.yaxis );
		tmp2.applyAxisAngle( tmp, - Utils.radians( i ) );
		this.posGroup.parent.localToWorld( tmp2 );
		sph.setFromVector3( tmp2 );

		return sph;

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

			this.northPole = new Spherical();

			// Compute quaternion that will rotate the group so that
			// local y-axis moves to local north pole.
			this.northPole.set(
				1.0,
				Math.PI / 2 - Utils.radians( this.planet.celestialPole.decl ),
				Utils.radians( this.planet.celestialPole.ra ) + Math.PI / 2
			);

			tmp.setFromSpherical( this.northPole );
			parent.worldToLocal( tmp );

			// rotate group so y-axis points to celestial north pole
			// no need to clone since getWorldQuaternion() creates a new quaternion.
			this.q = Utils.getQuaternion( Utils.origin, Utils.yaxis, tmp );

		}

		//this.updatePositionAndRotation();

	}

	updateColor() {

		let color;

		switch ( this.name ) {

		case 'Sun':

			// always use color level 5 for sun because it doesn't refresh with stars
			color = bvToColor( 0.656, 5 );
			break;

			//case 'Moon':
			//case 'Earth':
			//	break;
			// 	// Earth here should be "home planet", or maybe we should
			// 	// *add* the home planet.  Using own color should mean
			// 	// using a texture if there is one.
			// 	color = this.color;
			// 	break;

		default:

			//let sunmoonmag = ssettings.get( 'planets', 'sunmoonmag' );
			//let planetmag = 1.0;//ssettings.get( 'planets', 'planetmag' );
			let colorType = ssettings.get( 'planets', 'planetcolor' );

			switch ( colorType ) {

			case 'green':
				this.mesh.material.map = null;
				this.mesh.material.needsUpdate = true;
				color = new Color( 0x007f00 );
				break;

			case 'blue':
				this.mesh.material.map = null;
				this.mesh.material.needsUpdate = true;
				color = new Color( 0x10107f );
				break;

			case 'white':
				this.mesh.material.map = null;
				this.mesh.material.needsUpdate = true;
				color = new Color( 0x7f7f7f );
				break;

			case 'natural':
				if ( this.setTexture() ) { //return; // successfully set texture

					color = new Color( 0x7f7f7f );

				} else {

					// no texture
					color = new Color( this.color );

				}
				break;

			}

		}

		this.mesh.material.color = color;

	}

	setTexture() {

		if ( this.textureData ) {

			if ( ! this.mesh.material.map ) {

				this.mesh.material.map = this.textureData.texture;

				if ( this.textureData.normal ) {

					this.mesh.material.normalMap = this.textureData.normal;

				}
				this.mesh.material.needsUpdate = true;
				this.mesh.rotation.y = Utils.radians( this.textureData.rotationDegrees );
				this.mesh.material.color = null;

			}

			return true;

		}

		return false;

	}

	updateRadius() {

		// start fresh with colors, because we multiply them by
		// something here
		this.updateColor();

		// We reset these here so multiplication by factors below
		// does not become cumulative.
		this.radius = this.planet.radius * unit;
		this.eqRadius = this.planet.eqRadius * unit;
		this.polarRadius = this.planet.polarRadius * unit;
		let materialColor = this.mesh.material.color;
		materialColor.multiplyScalar( this.albedoAdj );
		let colorDefect = 1 / Math.max( materialColor.r, materialColor.g, materialColor.b );

		let startRadius = this.eqRadius;
		let sunbrightness = ssettings.get( 'planets', 'sunbrightness' ) * sunBaseBrightness;
		let sunmoonmag = ssettings.get( 'planets', 'sunmoonmag' );
		let planetmag = ssettings.get( 'planets', 'planetmag' );

		// boost radius for inner planets to reflect brightness
		// trying to be principled, but is it a bit hokey that
		// it doesn't affect outer planets?
		let radiusBoostFactor =
			Math.max( 1.0, Math.sqrt( sunbrightness / ( this.meanDistance * this.meanDistance ) ) );
		if ( radiusBoostFactor <= colorDefect ) {

			materialColor.multiplyScalar( radiusBoostFactor );
			radiusBoostFactor = 1.0;

		} else {

			materialColor.multiplyScalar( colorDefect );
			radiusBoostFactor = 1.0; // /= colorDefect;

		}

		// home planet does not get magnified.
		let viewer = Viewer.getViewer();
		if ( viewer && viewer.homePlanet && this !== viewer.homePlanet ) {

			switch ( this.name ) {

			case 'Sun':
				this.radius *= sunmoonmag;
				this.eqRadius *= sunmoonmag;
				this.polarRadius *= sunmoonmag;
				break;

			case 'Moon':
				if ( Viewer.getViewer().homePlanet &&
					 Viewer.getViewer().homePlanet.name === 'Earth' ) {

					this.radius *= sunmoonmag;
					this.eqRadius *= sunmoonmag;
					this.polarRadius *= sunmoonmag;

				} else {

					this.radius *= planetmag;
					this.eqRadius *= planetmag;
					this.polarRadius *= planetmag;
					this.radius *= radiusBoostFactor;
					this.eqRadius *= radiusBoostFactor;
					this.polarRadius *= radiusBoostFactor;

				}
				break;

			case 'Earth':
				if ( Viewer.getViewer().homePlanet &&
					 Viewer.getViewer().homePlanet.name === 'Moon' ) {

					this.radius *= sunmoonmag;
					this.eqRadius *= sunmoonmag;
					this.polarRadius *= sunmoonmag;

				} else {

					this.radius *= planetmag;
					this.eqRadius *= planetmag;
					this.polarRadius *= planetmag;
					this.radius *= radiusBoostFactor;
					this.eqRadius *= radiusBoostFactor;
					this.polarRadius *= radiusBoostFactor;

				}
				break;

			default:

				this.radius *= planetmag;
				this.eqRadius *= planetmag;
				this.polarRadius *= planetmag;
				this.radius *= radiusBoostFactor;
				this.eqRadius *= radiusBoostFactor;
				this.polarRadius *= radiusBoostFactor;

			}

		}



		// I thought of scaling the group instead of the mesh, but
		// then the camera does not see the stars.
		this.mesh.scale.set( this.eqRadius, this.polarRadius, this.eqRadius );

		if ( this.ringMesh ) {

			this.ringMesh.scale.set(
				this.eqRadius / startRadius,
				this.eqRadius / startRadius,
				this.eqRadius / startRadius
			);

		}

	}

	updatePositionAndRotation( unixtime ) {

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

	}

	static updatePlanetPositionsAndRotations( unixtime ) {

		for ( let planetName in planets ) {

			if ( planets.hasOwnProperty( planetName ) ) {

				planets[ planetName ].updatePositionAndRotation( unixtime );

			}

		}

	}

	static updatePlanetRadii() {

		for ( let planetName in planets ) {

			if ( planets.hasOwnProperty( planetName ) ) {

				planets[ planetName ].updateRadius();

			}

		}

	}

	static setPlanetParent( group ) {

		for ( let planetName in planets ) {

			if ( planets.hasOwnProperty( planetName ) ) {

				planets[ planetName ].setParent( group );

			}

		}

	}

	getPosition( pos ) {

		pos = pos || new Vector3();
		pos.copy( this.group.position );
		return pos;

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
		if ( this === Viewer.getViewer().homePlanet ) {

			return this.name;

		}

		this.updatePositionAndRotation( unixtime );
		tmp.subVectors( this.posGroup.position, fromPosition );

		// We have to undo the permutation of coordinates we did above
		// for mesh position, but I don't quite understand why the signs
		// are as they are.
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
			'&deg;, dist. ' + roundTo4( distance / unit ) + ' AU';

	}

	/**
	 *  A rough distance from where we are, for computing label sizes.
	 */
	distance() {

		this.posGroup.position.distanceTo( Viewer.getViewer().homePlanet.posGroup.position );

	}

	// loadTextures( loader, textureRecord, ringAlphaMap ) {

	// 	const self = this;
	// 	if ( textureRecord.normal ) {

	// 		loader.load( textureRecord.normal,
	// 					 // onload
	// 					 function ( normalMap ) {

	// 						 self.loadMapTexture( loader, textureRecord,
	// 											  ringAlphaMap, normalMap );

	// 					 },
	// 					 function ( progress ) {

	// 						 console.log( 'Loading for ' + self.name +
	// 									  ', total ' + progress.total +
	// 									  ', loaded ' + progress.total );

	// 					 },
	// 					 // onerror
	// 					 function ( error ) {

	// 						 console.log( 'error loading ' +
	// 									  textureRecord.normal + ': ' +
	// 									  JSON.stringify( error ) );

	// 					 }
	// 				   );

	// 	} else {

	// 		this.loadMapTexture( loader, textureRecord, ringAlphaMap );

	// 	}

	// }

	// loadMapTexture( loader, textureRecord, ringAlphaMap, normalMap ) {

	// 	const self = this;
	// 	loader.load(
	// 		textureRecord.path,

	// 		// onload
	// 		function ( map ) {

	// 			self.textureData = { texture: map,
	// 								 rotationDegrees: textureRecord.rotationDegrees };
	// 			self.albedoAdj = textureRecord.albedoAdj;

	// 			let material;
	// 			if ( self.planet.rings ) {

	// 				material = createRingedPlanetMaterial( map,
	// 													   new Color( 0xffffff ),
	// 													   ringAlphaMap,
	// 													   normalMap );

	// 			} else if ( normalMap ) {

	// 				material = new MeshStandardMaterial( {
	// 					side: FrontSide,
	// 					roughness: 1.0,
	// 					metalness: 0.0,
	// 					map: map,
	// 					normalMap: normalMap,
	// 				} );

	// 			} if ( self.name === 'Earth' || self.name === 'Moon' ) {

	// 				material = createShadowedPlanetMaterial( map, new Color( 0xffffff ) );

	// 			} else {

	// 				material = new MeshStandardMaterial( {
	// 					side: FrontSide,
	// 					roughness: 1.0,
	// 					metalness: 0.0,
	// 					map: map,
	// 				} );

	// 			}
	// 			self.mesh = new Mesh( planetGeom, material );
	// 			if ( self.planet.rings ) {

	// 				self.mesh.onBeforeRender = function () {

	// 					let ringMeshWorldPosition = new THREE.Vector3();
	// 					let ringMeshWorldScale = new THREE.Vector3();
	// 					let lightWorldPosition = new THREE.Vector3();

	// 					return function ( renderer, scene, camera, geometry, material ) {

	// 						if ( self.ringMesh ) {

	// 							self.ringMesh.getWorldPosition( ringMeshWorldPosition );
	// 							self.ringMesh.getWorldScale( ringMeshWorldScale );
	// 							material.uniforms.planetCenter.value.copy( ringMeshWorldPosition );
	// 							material.uniforms.ringInnerRadius.value
	// 								= ringMeshWorldScale.x * self.ringMesh.geometry.parameters.innerRadius;
	// 							material.uniforms.ringOuterRadius.value
	// 								= ringMeshWorldScale.x * self.ringMesh.geometry.parameters.outerRadius;

	// 						}

	// 						if ( planets.sun && planets.sun.mesh ) {

	// 							planets.sun.mesh.getWorldPosition( lightWorldPosition );
	// 							material.uniforms.sunCenter.value.copy( lightWorldPosition );

	// 						}
	// 						if ( self.northPole ) {

	// 							material.uniforms.planetNorthPole.value.setFromSpherical( self.northPole );

	// 						}
	// 						material.uniformsNeedUpdate = true;

	// 					};

	// 				}();

	// 			} else if ( self.planet.name === 'Earth' ) {

	// 				self.mesh.onBeforeRender = function () {

	// 					let moonMeshWorldPosition = new THREE.Vector3();
	// 					let moonMeshWorldScale = new THREE.Vector3();
	// 					let sunWorldPosition = new THREE.Vector3();
	// 					let sunWorldScale = new THREE.Vector3();

	// 					return function ( renderer, scene, camera, geometry, material ) {

	// 						if ( planets.moon && planets.moon.mesh ) {

	// 							let moonMesh = planets.moon.mesh;
	// 							moonMesh.getWorldPosition( moonMeshWorldPosition );
	// 							moonMesh.getWorldScale( moonMeshWorldScale );
	// 							material.uniforms.planetCenter.value.copy( moonMeshWorldPosition );
	// 							material.uniforms.planetRadius.value
	// 								= moonMeshWorldScale.x * moonMesh.geometry.parameters.radius;

	// 						}

	// 						if ( planets.sun && planets.sun.mesh ) {

	// 							let sunMesh = planets.sun.mesh;
	// 							sunMesh.getWorldPosition( sunWorldPosition );
	// 							material.uniforms.sunCenter.value.copy( sunWorldPosition );
	// 							sunMesh.getWorldScale( sunWorldScale );
	// 							material.uniforms.sunRadius.value =
	// 								sunWorldScale.x * sunMesh.geometry.parameters.radius;

	// 						}
	// 						material.uniformsNeedUpdate = true;

	// 					};

	// 				}();

	// 			} else if ( self.planet.name === 'Moon' ) {

	// 				self.mesh.onBeforeRender = function () {

	// 					let earthMeshWorldPosition = new THREE.Vector3();
	// 					let earthMeshWorldScale = new THREE.Vector3();
	// 					let sunWorldPosition = new THREE.Vector3();
	// 					let sunWorldScale = new THREE.Vector3();

	// 					return function ( renderer, scene, camera, geometry, material ) {

	// 						if ( planets.earth && planets.earth.mesh ) {

	// 							let earthMesh = planets.earth.mesh;
	// 							earthMesh.getWorldPosition( earthMeshWorldPosition );
	// 							earthMesh.getWorldScale( earthMeshWorldScale );
	// 							material.uniforms.planetCenter.value.copy( earthMeshWorldPosition );
	// 							material.uniforms.planetRadius.value
	// 								= earthMeshWorldScale.x * earthMesh.geometry.parameters.radius;

	// 						}

	// 						if ( planets.sun && planets.sun.mesh ) {

	// 							let sunMesh = planets.sun.mesh;
	// 							sunMesh.getWorldPosition( sunWorldPosition );
	// 							material.uniforms.sunCenter.value.copy( sunWorldPosition );
	// 							sunMesh.getWorldScale( sunWorldScale );
	// 							material.uniforms.sunRadius.value =
	// 								sunWorldScale.x * sunMesh.geometry.parameters.radius;

	// 						}
	// 						material.uniformsNeedUpdate = true;

	// 					};

	// 				}();

	// 			}

	// 			self.mesh.planet = self;
	// 			self.group.add( self.mesh );
	// 			self.updateRadius();

	// 		} );

	// }

	createPlanetMesh() {

		let material;

		if ( this.name === 'Sun' ) {

			material = new MeshBasicMaterial( {
				side: FrontSide,
			} );

			this.mesh = new Mesh( planetGeom, material );
			this.mesh.planet = this;
			this.group.add( this.mesh );
			this.updateRadius();
			return;

		}

		this.textureData = textures[ this.name ];
		if ( ! this.textureData ) {

			material = new MeshStandardMaterial( {
				side: FrontSide,
				roughness: 1.0,
				metalness: 0.0,
			} );
			this.mesh = new Mesh( planetGeom, material );
			this.mesh.planet = this;
			this.group.add( this.mesh );
			this.updateRadius();
			return;

		}

		if ( this.textureData.rings ) {

			this.addRingedPlanetMeshes( this.textureData );

		} else if ( this.textureData.shadowingPlanet ) {

			this.addShadowedPlanetMesh( this.textureData );

		} else {

			this.addMesh( this.textureData );

		}

	}

	addRingedPlanetMeshes( textureData ) {

		const self = this;
		// already checked that we have rings
		const rings = textureData.rings;

		let ringMap = loadedTextures[ rings.map ];
		let ringAlphaMap = loadedTextures[ rings.alphaMap ];
		let ringMaterial = createRingMaterial( ringMap, ringAlphaMap, new Color( 0xffffff ) );

		const ringGeom = new RingBufferGeometry(
			self.planet.rings.innerRadius * unit,
			self.planet.rings.outerRadius * unit,
			180, 1
		);

		var uvs = ringGeom.attributes.uv.array;

		// loop and initialization taken from RingBufferGeometry
		var phiSegments = ringGeom.parameters.phiSegments || 8;
		var thetaSegments = ringGeom.parameters.thetaSegments || 8;

		for ( var c = 0, j = 0; j <= phiSegments; j ++ ) {

			for ( var i = 0; i <= thetaSegments; i ++ ) {

				uvs[ c ++ ] = 0.5;//i / thetaSegments,
				uvs[ c ++ ] = j / phiSegments;

			}

		}

		self.ringMesh = new Mesh( ringGeom, ringMaterial );
		//mesh.castShadow = true;
		//mesh.receiveShadow = true;
		self.ringMesh.rotation.x = Math.PI / 2;
		self.ringMesh.onBeforeRender = function () {

			let planetWorldPosition = new THREE.Vector3();
			let planetWorldScale = new THREE.Vector3();
			let sunWorldPosition = new THREE.Vector3();
			let sunWorldScale = new THREE.Vector3();
			return function ( renderer, scene, camera, geometry, material ) {

				if ( self.mesh ) {

					self.mesh.getWorldPosition( planetWorldPosition );
					self.mesh.getWorldScale( planetWorldScale );
					material.uniforms.planetCenter.value.copy( planetWorldPosition );
					// Scale assumed same in all directions, though it actually isn't.
					let planetRadius = planetWorldScale.x * self.mesh.geometry.parameters.radius;
					material.uniforms.planetRadius.value
						= planetRadius;

					if ( planets.sun && planets.sun.mesh ) {

						let sunMesh = planets.sun.mesh;
						sunMesh.getWorldPosition( sunWorldPosition );

						material.uniforms.sunCenter.value.copy( sunWorldPosition );
						sunMesh.getWorldScale( sunWorldScale );
						material.uniforms.sunRadius.value =
							sunWorldScale.x * sunMesh.geometry.parameters.radius;

					}
					material.uniformsNeedUpdate = true;

				}

			};

		}();

		this.group.add( self.ringMesh );

		let map = loadedTextures[ textureData.path ];

		let material = createRingedPlanetMaterial(
			map,
			new Color( 0xffffff ),
			ringAlphaMap
		);
		this.mesh = new Mesh( planetGeom, material );
		this.mesh.onBeforeRender = function () {

			let ringMeshWorldPosition = new THREE.Vector3();
			let ringMeshWorldScale = new THREE.Vector3();
			let lightWorldPosition = new THREE.Vector3();

			return function ( renderer, scene, camera, geometry, material ) {

				if ( self.ringMesh ) {

					self.ringMesh.getWorldPosition( ringMeshWorldPosition );
					self.ringMesh.getWorldScale( ringMeshWorldScale );
					material.uniforms.planetCenter.value.copy( ringMeshWorldPosition );
					material.uniforms.ringInnerRadius.value
						= ringMeshWorldScale.x * self.ringMesh.geometry.parameters.innerRadius;
					material.uniforms.ringOuterRadius.value
						= ringMeshWorldScale.x * self.ringMesh.geometry.parameters.outerRadius;

				}

				if ( planets.sun && planets.sun.mesh ) {

					planets.sun.mesh.getWorldPosition( lightWorldPosition );
					material.uniforms.sunCenter.value.copy( lightWorldPosition );

				}
				if ( self.northPole ) {

					material.uniforms.planetNorthPole.value.setFromSpherical( self.northPole );

				}
				material.uniformsNeedUpdate = true;

			};

		}();

		this.mesh.planet = this;
		this.group.add( this.mesh );
		this.updateRadius();

	}

	addShadowedPlanetMesh( textureData ) {

		let map = loadedTextures[ textureData.path ];
		let material = createShadowedPlanetMaterial(
			map,
			new THREE.Color( this.planet.color )
		);

		this.mesh = new Mesh( planetGeom, material );

		this.mesh.onBeforeRender = function () {

			let shadowingMeshWorldPosition = new THREE.Vector3();
			let shadowingMeshLocalPosition = new THREE.Vector3();
			let shadowingMeshWorldScale = new THREE.Vector3();
			let sunWorldPosition = new THREE.Vector3();
			let sunLocalPosition = new THREE.Vector3();
			let sunWorldScale = new THREE.Vector3();
			let shadowName = textureData.shadowingPlanet.toLowerCase();

			return function ( renderer, scene, camera, geometry, material ) {

				let shadowPlanet = planets[ shadowName ];

				if ( shadowPlanet && shadowPlanet.mesh ) {

					let shadowingMesh = shadowPlanet.mesh;
					shadowingMesh.getWorldPosition( shadowingMeshWorldPosition );
					shadowingMeshLocalPosition.copy( shadowingMesh.position );
					shadowingMeshLocalPosition.applyMatrix4(
						shadowingMesh.modelViewMatrix );
					shadowingMesh.getWorldScale( shadowingMeshWorldScale );
					material.uniforms.planetCenterLocal.value.copy( shadowingMeshLocalPosition );
					material.uniforms.planetCenter.value.copy( shadowingMeshWorldPosition );
					material.uniforms.planetRadius.value
						= shadowingMeshWorldScale.x * shadowingMesh.geometry.parameters.radius;
					material.uniforms.planetAlbedo.value = shadowPlanet.planet.bondAlbedo;

				}

				if ( planets.sun && planets.sun.mesh ) {

					let sunMesh = planets.sun.mesh;
					sunMesh.getWorldPosition( sunWorldPosition );
					material.uniforms.sunCenter.value.copy( sunWorldPosition );
					sunLocalPosition.copy( sunWorldPosition );
					this.worldToLocal( sunLocalPosition );
					sunMesh.getWorldScale( sunWorldScale );
					material.uniforms.sunRadius.value =
						sunWorldScale.x * sunMesh.geometry.parameters.radius;

				}
				material.uniformsNeedUpdate = true;

			};

		}();

		this.mesh.planet = this;
		this.group.add( this.mesh );
		this.updateRadius();

	}

	addMesh( textureData ) {

		let material = new MeshStandardMaterial( {
			side: FrontSide,
			roughness: 1.0,
			metalness: 0.0,
			map: loadedTextures[ textureData.path ],
			normalMap: loadedTextures[ textureData.normal ],
		} );

		this.mesh = new Mesh( planetGeom, material );
		this.mesh.planet = this;
		this.group.add( this.mesh );
		this.updateRadius();


	}

	// createRingMaterialOuter( ringGeom ) {

	// 	// const material = new MeshStandardMaterial( {
	// 	// 	side: DoubleSide,
	// 	// 	transparent: true,
	// 	// 	opacity: 1.0,
	// 	// 	roughness: 1.0,
	// 	// 	metalness: 0.0,
	// 	// } );

	// 	const loader = new TextureLoader();
	// 	//const loader2 = new TextureLoader();
	// 	const rings = textures[ this.name ].rings;
	// 	let self = this;
	// 	let color = this.mesh.material.color;
	// 	// let uvs2 = new Float32Array( uvs.length );
	// 	// ringGeom.setAttribute(
	// 	// 	'uv2',
	// 	// 	ringGeom.attributes.uv
	// 	// 	//new THREE.BufferAttribute( uvs2, 2 ).copyVector2sArray( uvs )
	// 	// );

	// 	loader.load( rings.map, function ( map ) {

	// 		loader.load( rings.alphaMap, function ( alphaMap ) {

	// 			let material = createRingMaterial( map, alphaMap, color );


	// 		} );

	// 	} );

	// }

	getShortName() {

		return this.name;

	}

}


const textures = {
	'Mercury': { path: 'images/mercurymap.jpg', rotationDegrees: 0, albedoAdj: 0.3, /*0.75*/ },
	// no suitable image of venus clouds
	'Earth': {
		path: 'images/land_ocean_ice_cloud_2048.jpg',
		rotationDegrees: 0,
		albedoAdj: 0.33,
		shadowingPlanet: 'Moon',
	},
	'Moon': {
		path: 'images/moon_color.jpg',
		rotationDegrees: 180,
		albedoAdj: 0.3,
		shadowingPlanet: 'Earth',
	},
	'Mars': {
		path: 'images/mars_1k_color.jpg',
		normal: 'images/mars_1k_normal.jpg',
		rotationDegrees: 0,
		albedoAdj: 0.80,
	},
	'Jupiter': {
		path: 'images/jupiter_rgb_cyl_www_quarter.jpg',
		rotationDegrees: 0,
		albedoAdj: 0.33,
	},
	'Saturn': {
		path: 'images/saturnmap.jpg', rotationDegrees: 0, albedoAdj: 0.37,
		rings: {
			map: 'images/saturnringcolor.jpg',
			alphaMap: 'images/saturnringpattern.gif'
		},
	},
	'Uranus': {
		path: 'images/uranusmap.jpg', rotationDegrees: 0, albedoAdj: 0.3,
		rings: {
			map: 'images/uranusringcolour.jpg',
			alphaMap: 'images/uranusringtrans.gif'
		},
	},
	'Neptune': {
		path: 'images/neptunemap.jpg',
		rotationDegrees: 0,
		albedoAdj: 0.3,
	},
};

const loadedTextures = {};

const planets = {};
const planetMeshes = [];
const innerPlanets = [];

DecoratedPlanet.loadTextures = function ( next ) {

	const loader = new TextureLoader();
	let count = 0;

	let loadTexture = function ( path ) {

		if ( path !== undefined ) {

			count ++;
			loader.load(
				path,
				function ( texture ) {

					count --;
					loadedTextures[ path ] = texture;
					if ( count === 0 ) next();

				},
				function ( progress ) {

					console.log( 'Loading ' + path +
								 ', total ' + progress.total +
								 ', loaded ' + progress.total );

				},
				// onerror
				function ( error ) {

					console.log( 'error loading ' +
								 path + ': ' +
								 JSON.stringify( error ) );
					count --;
					if ( count === 0 ) next();

				} );

		}

	};

	for ( let planetName in textures ) {

		if ( textures.hasOwnProperty( planetName ) ) {

			let textureData = textures[ planetName ];
			loadTexture( textureData.path );
			loadTexture( textureData.normal );
			if ( textureData.rings ) {

				loadTexture( textureData.rings.map );
				loadTexture( textureData.rings.alphaMap );

			}

		}

	}

};

DecoratedPlanet.init = function ( parent ) {

	planets.mercury = new DecoratedPlanet( planetInfo.mercury, parent );
	planets.venus = new DecoratedPlanet( planetInfo.venus, parent );
	planets.earth = new DecoratedPlanet( planetInfo.earth, parent );
	planets.mars = new DecoratedPlanet( planetInfo.mars, parent );
	planets.jupiter = new DecoratedPlanet( planetInfo.jupiter, parent );
	planets.saturn = new DecoratedPlanet( planetInfo.saturn, parent );
	planets.uranus = new DecoratedPlanet( planetInfo.uranus, parent );
	planets.neptune = new DecoratedPlanet( planetInfo.neptune, parent );
	planets.sun = new DecoratedPlanet( planetInfo.sun, parent );
	planets.moon = new DecoratedPlanet( planetInfo.moon, parent );

	planetMeshes.push( planets.sun.mesh );
	planetMeshes.push( planets.mercury.mesh );
	planetMeshes.push( planets.venus.mesh );
	planetMeshes.push( planets.earth.mesh );
	planetMeshes.push( planets.mars.mesh );
	planetMeshes.push( planets.jupiter.mesh );
	planetMeshes.push( planets.saturn.mesh );
	planetMeshes.push( planets.uranus.mesh );
	planetMeshes.push( planets.neptune.mesh );
	planetMeshes.push( planets.moon.mesh );

	innerPlanets.push( planets.mercury );
	innerPlanets.push( planets.venus );
	innerPlanets.push( planets.earth );
	innerPlanets.push( planets.mars );

};



export default DecoratedPlanet;
export {
	j2000obliquity,
	planets,
	planetMeshes,
	innerPlanets,
	sunBaseBrightness,
};
