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
	BufferGeometry,
	Color,
	Float32BufferAttribute,
	FrontSide,
	BackSide,
	Group,
	Mesh,
	MeshBasicMaterial,
	MeshStandardMaterial,
	ParametricBufferGeometry,
	Quaternion,
	RingBufferGeometry,
	SphereBufferGeometry,
	Spherical,
	TextureLoader,
	Vector3,
} from 'three';

import { unit, bvToColor } from './StarBase.js';
import { ssettings } from './SSettings.js';
import { time } from './Time.js';
import Utils from './Utils.js';
import MaterialBuilder from './MaterialBuilder.js';
import { getPositionInSolarSystem } from './planetarium.js';
import Geometry from './Geometry.js';
import {
	deimosParam,
	proteusParam,
	amaltheaParam,
} from './Topographical.js';
import phobosModel from './PhobosModel.js';

const sind = Utils.sind;
const cosd = Utils.cosd;
const acosd = Utils.acosd;
const roundTo2 = Utils.roundTo2;
const roundTo4 = Utils.roundTo4;

const raDeclDist = {};

import {
	planetObjects,
	moonObjects,
	j2000obliquity,
	julianCenturiesSinceEpoch,
} from './Planet.js';

const planetGeom = new SphereBufferGeometry( 1, 180, 90 );

const sunBaseBrightness = 2.0 * unit * unit;

class DecoratedPlanet {

	/**
	 *  Is there a better way to get camera for position?
	 */
	constructor( planet ) {

		this.planet = planet;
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
		this.posGroup = new Group(); // position and obliquity group
		this.posGroup.name = this.name + '_position_group';
		this.posGroup.add( this.group );

		this.spherical = new Spherical();

		this.meanDistance = this.planet.meanDistance * unit;

	}

	isInnerPlanet() {

		return innerPlanets.includes( this );

	}

	getWorldPosition( vector ) {

		this.group.updateWorldMatrix( true );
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

	getName() {

		return this.name;

	}

	updateWorldMatrix( up, down ) {

		this.mesh.updateWorldMatrix( up, down );

	}

	updateColor() {

		let color;

		switch ( this.name ) {

		case 'Sun':

			// always use color level 5 for sun because it doesn't
			// refresh with stars
			color = bvToColor( 0.656, 5, new Color() );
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
				this.mesh.rotation.y =
					Utils.radians( this.textureData.rotationDegrees );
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
		this.eqRadius1 = this.planet.eqRadius1 * unit;
		this.eqRadius2 = this.planet.eqRadius2 * unit;
		this.polarRadius = this.planet.polarRadius * unit;
		let materialColor = this.mesh.material.color;
		materialColor.multiplyScalar( this.albedoAdj );
		let colorDefect =
			1 / Math.max( materialColor.r, materialColor.g, materialColor.b );

		let startRadius = this.eqRadius;
		let sunbrightness =
			ssettings.get( 'planets', 'sunbrightness' ) * sunBaseBrightness;
		let sunmoonmag = ssettings.get( 'planets', 'sunmoonmag' );
		let planetmag = ssettings.get( 'planets', 'planetmag' );

		// boost radius for inner planets to reflect brightness
		// trying to be principled, but is it a bit hokey that
		// it doesn't affect outer planets?
		let radiusBoostFactor =
			Math.max(
				1.0,
				Math.sqrt( sunbrightness /
						   ( this.meanDistance * this.meanDistance ) ) );
		if ( radiusBoostFactor <= colorDefect ) {

			materialColor.multiplyScalar( radiusBoostFactor );
			radiusBoostFactor = 1.0;

		} else {

			materialColor.multiplyScalar( colorDefect );
			radiusBoostFactor = 1.0; // /= colorDefect;

		}

		// home planet does not get magnified.
		if ( DecoratedPlanet.homePlanet &&
			 this !== DecoratedPlanet.homePlanet ) {

			switch ( this.name ) {

			case 'Sun':
				this.radius *= sunmoonmag;
				this.eqRadius *= sunmoonmag;
				this.eqRadius1 *= sunmoonmag;
				this.eqRadius2 *= sunmoonmag;
				this.polarRadius *= sunmoonmag;
				break;

			case 'Moon':
				if ( DecoratedPlanet.homePlanet &&
					 DecoratedPlanet.homePlanet.name === 'Earth' ) {

					this.radius *= sunmoonmag;
					this.eqRadius *= sunmoonmag;
					this.eqRadius1 *= sunmoonmag;
					this.eqRadius2 *= sunmoonmag;
					this.polarRadius *= sunmoonmag;

				} else {

					this.radius *= planetmag * radiusBoostFactor;
					this.eqRadius *= planetmag * radiusBoostFactor;
					this.eqRadius1 *= planetmag * radiusBoostFactor;
					this.eqRadius2 *= planetmag * radiusBoostFactor;
					this.polarRadius *= planetmag * radiusBoostFactor;

				}
				break;

			case 'Earth':
				if ( DecoratedPlanet.homePlanet &&
					 DecoratedPlanet.homePlanet.name === 'Moon' ) {

					this.radius *= sunmoonmag;
					this.eqRadius *= sunmoonmag;
					this.eqRadius1 *= sunmoonmag;
					this.eqRadius2 *= sunmoonmag;
					this.polarRadius *= sunmoonmag;

				} else {

					this.radius *= planetmag * radiusBoostFactor;
					this.eqRadius *= planetmag * radiusBoostFactor;
					this.eqRadius1 *= planetmag * radiusBoostFactor;
					this.eqRadius2 *= planetmag * radiusBoostFactor;
					this.polarRadius *= planetmag * radiusBoostFactor;

				}
				break;

			default:

				this.radius *= planetmag * radiusBoostFactor;
				this.eqRadius *= planetmag * radiusBoostFactor;
				this.eqRadius1 *= planetmag * radiusBoostFactor;
				this.eqRadius2 *= planetmag * radiusBoostFactor;
				this.polarRadius *= planetmag * radiusBoostFactor;

			}

			if ( this.moons ) {

				let moons = this.moons;
				for ( let moonName in moons ) {

					moons[ moonName ].updateRadius();

				}

			}

		}



		// I thought of scaling the group instead of the mesh, but
		// then the camera does not see the stars.
		this.mesh.scale.set( this.eqRadius1, this.polarRadius, this.eqRadius2 );

		if ( this.ringMesh ) {

			this.ringMesh.scale.set(
				this.eqRadius / startRadius,
				this.eqRadius / startRadius,
				this.eqRadius / startRadius
			);

		}

	}

	radiusAtLatitude( latitude ) {

		// XXX need to involve longitude and both eqRadii.

		let angle = latitude * Math.PI / 180;
		let x = Math.cos( angle ) * this.polarRadius;
		let y = Math.sin( angle ) * this.eqRadius;
		return this.eqRadius * this.polarRadius / Math.sqrt( x * x + y * y );

	}

	updatePositionAndRotation( unixtime ) {

		// rotation
		let rotation =
			Utils.radians( this.planet.getRotationDegrees( unixtime ) );
		this.group.setRotationFromAxisAngle( Utils.yaxis,
											 rotation );

		this.updatePosition( unixtime );

		if ( this.moons ) {

			let moons = this.moons;
			for ( let moonName in moons ) {

				moons[ moonName ].updatePositionAndRotation( unixtime );

			}

		}

	}

	static updatePlanetPositionsAndRotations( unixtime ) {

		for ( let planetName in planets ) {

			planets[ planetName ].updatePositionAndRotation( unixtime );

		}

		for ( let planetName in moons ) {

			moons[ planetName ].updatePositionAndRotation( unixtime );

		}

	}

	static updatePlanetRadii() {

		for ( let planetName in planets ) {

			planets[ planetName ].updateRadius();

		}
		for ( let moonName in moons ) {

			moons[ moonName ].updateRadius();

		}

	}

	static setPlanetParent( group ) {

		for ( let planetName in planets ) {

			planets[ planetName ].setParent( group );

		}

		for ( let planetName in moons ) {

			moons[ planetName ].setParent( group );

		}

	}

	getPosition( pos ) {

		pos.copy( this.group.position );
		return pos;

	}

	/**
	 *  Return the amount that the planet is magnified according to
	 *  the Planets section of the Control Panel, as determined by
	 *  which planet it is and what the home planet is.
	 */
	getPlanetMagnification() {

		let homePlanet = DecoratedPlanet.homePlanet;

		if ( this === homePlanet ) return 1.0;

		if ( this === planets.sun
			 || ( this === planets.moon && homePlanet === planets.earth )
			 || ( this === planets.earth && homePlanet === planets.moon ) ) {

			return ssettings.get( 'planets', 'sunmoonmag' );

		}

		return ssettings.get( 'planets', 'planetmag' );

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
	getDataString( unixtime, fromPosition, refPlanet ) {

		// home planet
		if ( this === DecoratedPlanet.homePlanet ) {

			return this.name;

		}

		refPlanet = refPlanet || DecoratedPlanet.homePlanet;
		this.getRaDeclDistance(
			unixtime, fromPosition, raDeclDist, refPlanet );

		return this.name + '; RA: ' + roundTo2( raDeclDist.ra ) +
			'\u00b0, D: ' + roundTo2( raDeclDist.decl ) +
			'\u00b0, dist. ' +
			roundTo4( raDeclDist.distance / unit ) + ' AU';

	}

	getGeometryRadius() {

		return ( this.mesh.geometry.parameters ?
				 this.mesh.geometry.parameters.radius :
				 undefined )
			|| 1;

	}

	/**
	 *  A rough distance from where we are, for computing label sizes.
	 */
	distance() {

		this.posGroup.position.distanceTo(
			DecoratedPlanet.homePlanet.posGroup.position );

	}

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

		} else if ( this.name === 'Barycenter' || this.name === 'Earth-Moon' ) {

			material = new MeshBasicMaterial( {
				side: FrontSide,
				transparent: true,
				opacity: 0.0,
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

		} else {

			this.addShadowedPlanetMesh( this.textureData );

		}

	}

	addRingMesh( textureData ) {

		const self = this;

		// already checked that we have rings
		const rings = textureData.rings;

		let ringMap = loadedTextures[ rings.map ];
		let ringAlphaMap = loadedTextures[ rings.alphaMap ];
		let builder = new MaterialBuilder();
		builder.setRingMaterial( ringMap, ringAlphaMap, new Color( 0xffffff ), 5.0 );
		builder.addShadowPlanets( 1 );
		let ringMaterial = builder.build();
		// createRingMaterial(
		// 	ringMap, ringAlphaMap, new Color( 0xffffff ),
		// 	shadowNames.length + 1
		// );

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

			let planetWorldPosition = new Vector3();
			let planetWorldScale = new Vector3();
			let sunWorldScale = new Vector3();
			return function ( renderer, scene, camera, geometry, material ) {

				if ( self.mesh ) {

					self.mesh.getWorldPosition( planetWorldPosition );
					planetWorldPosition.applyMatrix4( camera.matrixWorldInverse );
					self.mesh.getWorldScale( planetWorldScale );
					material.uniforms.sPlanetCenters.value[ 0 ].copy( planetWorldPosition );
					// Scale assumed same in all directions, though it actually isn't.
					let planetRadius = planetWorldScale.x * self.getGeometryRadius();
					material.uniforms.sPlanetRadii.value[ 0 ] = planetRadius;

					if ( planets.sun && planets.sun.mesh ) {

						let sunMesh = planets.sun.mesh;
						sunMesh.getWorldScale( sunWorldScale );
						material.uniforms.sunRadius.value =
							sunWorldScale.x * sunMesh.geometry.parameters.radius;

					}
					material.uniformsNeedUpdate = true;

				}

			};

		}();

		this.group.add( self.ringMesh );

	}


	addShadowedPlanetMesh( textureData ) {

		let map = loadedTextures[ textureData.path ];
		let shadowNames = textureData.shadowingPlanets || [];
		shadowNames = shadowNames.map( nm => nm.toLowerCase() );
		let sunMesh = planets.sun.mesh;
		let shadowPlanets =
			shadowNames.map( nm => planets[ nm ] || moons[ nm ] || null );
		let shinebackName = textureData.shinebackPlanet || '';
		let shinebackFF = textureData.shinebackFF || '1.0';
		let shinebackPlanet =
			planets[ shinebackName.toLowerCase() ] ||
			moons[ shinebackName.toLowerCase() ];

		for ( let idx = 0; idx < shadowNames.length; idx ++ ) {

			shadowNames[ idx ] = shadowNames[ idx ].toLowerCase();

		}
		let builder = new MaterialBuilder();
		builder.addMap( map, new Color( this.planet.color ) );
		builder.addShadowPlanets( shadowNames.length );
		if ( shinebackPlanet ) {

			builder.setShineback( shinebackPlanet.planet.color, shinebackFF );

		}
		if ( loadedTextures[ textureData.normal ] ) {

			builder.addNormalMap( loadedTextures[ textureData.normal ] );

		}

		if ( textureData.rings ) {

			this.addRingMesh( textureData );
			builder.addRing( loadedTextures[ textureData.rings.alphaMap ] );

		}
		let material = builder.build();

		let geometry;
		if ( textureData.param ) {

			geometry =
				new ParametricBufferGeometry(
					textureData.param( 1 / 72 ), 71, 37 );

		} else if ( textureData.model ) {

			let model = textureData.model;
			geometry = new BufferGeometry();
			geometry.setIndex( model.faces );
			geometry.setAttribute(
				'position', new Float32BufferAttribute(
					model.vertices.map( x => 2 * x / this.planet.diamKM ), 3 ).onUpload(
					() => this.array = null )
			);
			let normals = model.vertices.map(
				( x, index ) => index % 3 === 2 ? 1 : 0
			);
			geometry.setAttribute(
				'normal', new Float32BufferAttribute( normals, 3 )
			);
			// Need a uv for every vertex?
			var uvs = [];
			let sph = new Spherical();
			let pos = new Vector3();
			let umax = - 10;
			let umin = 10;
			let vmax = - 10;
			let vmin = 10;
			let q = new Quaternion().setFromAxisAngle( Utils.xaxis, Math.PI / 2 );
			let q2 = new Quaternion().setFromAxisAngle( Utils.yaxis, - Math.PI / 2 );
			for ( let idx = 0; idx < model.vertices.length; idx += 3 ) {

				pos.set(
					model.vertices[ idx ],
					model.vertices[ idx + 1 ],
					model.vertices[ idx + 2 ]
				);
				pos.applyQuaternion( q ).applyQuaternion( q2 );
				sph.setFromVector3( pos );
				let u = sph.theta / ( 2 * Math.PI );// + 0.25;
				u = 0.5 - u; //u < 0 ? 1 + u : u;
				let v = sph.phi / Math.PI;
				umax = Math.max( umax, u );
				umin = Math.min( umin, u );
				vmax = Math.max( vmax, v );
				vmin = Math.min( vmin, v );
				uvs.push( u, v );

			}
			geometry.setAttribute( 'uv', new Float32BufferAttribute( uvs, 2 ) );
			console.log( model.vertices.length, umin, umax, vmin, vmax );

		} else {

			geometry = planetGeom;

		}
		this.mesh = new Mesh( geometry, material );
		const self = this;

		this.mesh.onBeforeRender = function () {

			let worldPosition = new Vector3();
			let worldScale = new Vector3();
			let sunWorldPosition = new Vector3();
			let sunWorldScale = new Vector3();
			let shinebackWorldScale = new Vector3();

			let ringMeshViewPosition = new Vector3();
			let ringMeshWorldScale = new Vector3();
			let tmp = new Vector3();

			return function ( renderer, scene, camera, geometry, material ) {

				if ( planets.sun && planets.sun.mesh ) {

					self.mesh.getWorldPosition( worldPosition );
					self.mesh.getWorldScale( worldScale );

					let shadowingMeshes =
						shadowPlanets.map( pl => pl ? pl.mesh : null );
					let shadowingMeshWorldPositions = shadowingMeshes.map(
						mesh =>
							( mesh ? mesh.getWorldPosition( new Vector3() ) : null ) );
					sunMesh.getWorldPosition( sunWorldPosition );
					sunMesh.getWorldScale( sunWorldScale );

					// If self is, say, Earth and it is magnified,
					// proportionEclipsed will be high, and the
					// reverse for Sun.  Do we want to undo scaling
					// for this, too?
					// I think the point here is to reduce shineback from
					// the shadowing planet when it is partially eclipsed.
					if ( shinebackPlanet ) {

						let shinebackCenter =
							material.uniforms.shinebackCenter.value;
						shinebackPlanet.getWorldPosition( shinebackCenter );
						shinebackPlanet.mesh.getWorldScale( shinebackWorldScale );
						let proportionEclipsed =
							Geometry.proportionShadowed(
								sunWorldPosition,
								sunWorldScale.x * sunMesh.geometry.parameters.radius,
								worldPosition,
								worldScale.x * self.getGeometryRadius(),
								shinebackCenter,
								shinebackWorldScale.x *
									shinebackPlanet.getGeometryRadius()
							);
						material.uniforms.shinebackEclipsed.value = proportionEclipsed;

						shinebackCenter.applyMatrix4( camera.matrixWorldInverse );
						shinebackPlanet.mesh.getWorldScale( worldScale );

						material.uniforms.shinebackRadius.value =
							shinebackWorldScale.x *
							shinebackPlanet.getGeometryRadius() /
							shinebackPlanet.getPlanetMagnification();

						material.uniforms.sunIntensity.value
							= ssettings.get( 'planets', 'sunbrightness' );

					}
					if ( shadowingMeshes && shadowingMeshes.length > 0 ) {

						let radii = material.uniforms.sPlanetRadii.value;
						for ( let idx = 0; idx < shadowingMeshes.length; idx ++ ) {

							let ctr = material.uniforms.sPlanetCenters.value[ idx ];
							let pos = shadowingMeshWorldPositions[ idx ];

							if ( ! pos ) {

								ctr.set( 0, 0, 0 );
								radii[ idx ] = 0.0;

							} else {

								ctr.copy( pos );
								ctr.applyMatrix4( camera.matrixWorldInverse );

								let mesh = shadowingMeshes[ idx ];
								mesh.getWorldScale( worldScale );

								radii[ idx ] = worldScale.x
									* mesh.geometry.parameters.radius;

							}

						}

					}

					material.uniforms.sunRadius.value =
						sunWorldScale.x * sunMesh.geometry.parameters.radius;

					if ( self.ringMesh ) {

						self.ringMesh.getWorldPosition( ringMeshViewPosition );
						ringMeshViewPosition.applyMatrix4( camera.matrixWorldInverse );
						self.ringMesh.getWorldScale( ringMeshWorldScale );
						material.uniforms.ringCenter.value.copy( ringMeshViewPosition );
						material.uniforms.ringInnerRadius.value
							= ringMeshWorldScale.x * self.ringMesh.geometry.parameters.innerRadius;
						material.uniforms.ringOuterRadius.value
							= ringMeshWorldScale.x * self.ringMesh.geometry.parameters.outerRadius;

						self.ringMesh.getWorldDirection( material.uniforms.ringNormal.value );
						material.uniforms.ringNormal.value.applyMatrix4( camera.matrixWorldInverse );
						// Subtract position because ringNormal is a direction.
						tmp.setFromMatrixPosition( camera.matrixWorldInverse );
						material.uniforms.ringNormal.value.sub( tmp );

					}

					material.uniformsNeedUpdate = true;

				}

			};

		}();

		this.mesh.planet = this;
		this.group.add( this.mesh );
		this.updateRadius();

	}

	addMesh( textureData ) {

		// let material = createMyStandardMaterial( loadedTextures[ textureData.path ],
		// 										 new Color( this.planet.color ) );

		let properties = {
			side: FrontSide,
			roughness: 1.0,
			metalness: 0.0,
			map: loadedTextures[ textureData.path ],
		};
		if ( loadedTextures[ textureData.normal ] ) {

			properties.normalMap = loadedTextures[ textureData.normal ];

		}
		let material = new MeshStandardMaterial( properties );

		this.mesh = new Mesh( planetGeom, material );
		this.mesh.planet = this;
		this.group.add( this.mesh );
		this.updateRadius();

		//let self = this;
		// this.mesh.onBeforeRender =
		// 	function ( renderer, scene, camera, geometry, material ) {

		// 		console.log( 'rendering ' + self.planet.name );

		// 	};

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
	// 	// 	//new BufferAttribute( uvs2, 2 ).copyVector2sArray( uvs )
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
	'Mercury': {
		path: 'images/mercurymap.jpg',
		rotationDegrees: 0,
		albedoAdj: 0.3, /*0.75*/
	},
	'Venus': {
		path: 'images/usgs/venuscyl4.jpg',
		rotationDegrees: 0,
		albedoAdj: 0.3, /*0.75*/
	},
	'Earth': {
		path: 'images/land_ocean_ice_cloud_2048.jpg',
		rotationDegrees: 0,
		albedoAdj: 0.33,
		shadowingPlanets: [ 'Moon' ],
		shinebackPlanet: 'Moon',
		shinebackFF: '40000000.0',
	},
	'Moon': {
		path: 'images/usgs/moonmap.jpg',
		rotationDegrees: 180,
		albedoAdj: 0.3,
		shadowingPlanets: [ 'Earth' ],
		shinebackPlanet: 'Earth',
		shinebackFF: '40000000.0',
	},
	'Mars': {
		path: 'images/mars_1k_color.jpg',
		normal: 'images/mars_1k_normal.jpg',
		rotationDegrees: 0,
		albedoAdj: 0.80,
	},
	'Jupiter': {
		path: 'images/jupiter_rgb_cyl_www_quarter.jpg',
		shadowingPlanets: [
			'Io', 'Ganymede', 'Europa', 'Callisto', 'Amalthea' ],
		rotationDegrees: 0,
		albedoAdj: 0.33,
	},
	'Saturn': {
		path: 'images/saturnmap.jpg', rotationDegrees: 0, albedoAdj: 0.37,
		shadowingPlanets: [
			'Titan', 'Rhea', 'Iapetus',
			'Enceladus', 'Dione', 'Tethys' ],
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
		shadowingPlanets: [ 'Triton' ],
		rotationDegrees: 0,
		albedoAdj: 0.3,
	},
	'Phobos': {
		path: 'images/usgs/phoboscyl1.jpg',
		rotationDegrees: 0,
		model: phobosModel,
		shadowingPlanets: [ 'Mars' ],
		shinebackPlanet: 'Mars',
		shinebackFF: '200000000.0',
		//albedoAdj: 0.3,
	},
	'Deimos': {
		path: 'images/usgs/deimoscyl3.jpg',
		rotationDegrees: 0,
		param: deimosParam,
		shadowingPlanets: [ 'Mars' ],
		shinebackPlanet: 'Mars',
		shinebackFF: '400000000.0',
		//albedoAdj: 0.3,
	},
	'Io': {
		path: 'images/usgs/IoColor.jpg',
		rotationDegrees: 0,
		shadowingPlanets: [ 'Jupiter' ],
		shinebackPlanet: 'Jupiter',
		shinebackFF: '500000.0',
		//albedoAdj: 0.3,
	},
	'Ganymede': {
		path: 'images/usgs/ganymedecyl2.jpg',
		rotationDegrees: 0,
		shadowingPlanets: [ 'Jupiter' ],
		shinebackPlanet: 'Jupiter',
		shinebackFF: '500000.0',
	},
	'Europa': {
		path: 'images/usgs/europacyl2.jpg',
		rotationDegrees: 0,
		shadowingPlanets: [ 'Jupiter' ],
		shinebackPlanet: 'Jupiter',
		shinebackFF: '500000.0',
		//albedoAdj: 0.3,
	},
	'Callisto': {
		path: 'images/usgs/callistocyl2.jpg',
		rotationDegrees: 0,
		shadowingPlanets: [ 'Jupiter' ],
		shinebackPlanet: 'Jupiter',
		shinebackFF: '500000.0',
		//albedoAdj: 0.3,
	},
	'Amalthea': {
		path: 'images/usgs/amalthea.jpg',
		param: amaltheaParam,
		rotationDegrees: 0,
		shadowingPlanets: [ 'Jupiter' ],
		shinebackPlanet: 'Jupiter',
		shinebackFF: '500000.0',
		//albedoAdj: 0.3,
	},
	'Titan': {
		path: 'images/usgs/titancyl1.jpg',
		rotationDegrees: 0,
		shadowingPlanets: [ 'Saturn' ],
		shinebackPlanet: 'Saturn',
		shinebackFF: '500000.0',
		//albedoAdj: 0.3,
	},
	'Rhea': {
		path: 'images/usgs/rhea_PIA12803.jpg',
		rotationDegrees: 0,
		shadowingPlanets: [ 'Saturn' ],
		shinebackPlanet: 'Saturn',
		shinebackFF: '500000.0',
		//albedoAdj: 0.3,
	},
	'Dione': {
		path: 'images/usgs/dionecyl2.jpg',
		rotationDegrees: 0,
		shadowingPlanets: [ 'Saturn' ],
		shinebackPlanet: 'Saturn',
		shinebackFF: '500000.0',
		//albedoAdj: 0.3,
	},
	'Tethys': {
		path: 'images/usgs/tethyscyl1.jpg',
		rotationDegrees: 0,
		shadowingPlanets: [ 'Saturn' ],
		shinebackPlanet: 'Saturn',
		shinebackFF: '500000.0',
		//albedoAdj: 0.3,
	},
	'Iapetus': {
		path: 'images/usgs/iapetuscyl2.jpg',
		rotationDegrees: 0,
		shadowingPlanets: [ 'Saturn' ],
		shinebackPlanet: 'Saturn',
		shinebackFF: '500000.0',
		//albedoAdj: 0.3,
	},
	'Enceladus': {
		path: 'images/usgs/enceladuscyl2.jpg',
		rotationDegrees: 0,
		shadowingPlanets: [ 'Saturn' ],
		shinebackPlanet: 'Saturn',
		shinebackFF: '500000.0',
		//albedoAdj: 0.3,
	},
	'Miranda': {
		path: 'images/usgs/mirandacyl1a.jpg',
		rotationDegrees: 0,
		shadowingPlanets: [ 'Uranus' ],
		shinebackPlanet: 'Uranus',
		shinebackFF: '500000.0',
		albedoAdj: 0.9,
	},
	'Ariel': {
		path: 'images/usgs/arielcyl1a.jpg',
		rotationDegrees: 0,
		shadowingPlanets: [ 'Uranus' ],
		shinebackPlanet: 'Uranus',
		shinebackFF: '500000.0',
		//albedoAdj: 0.3,
	},
	'Umbriel': {
		path: 'images/usgs/umbrielcyl1a.jpg',
		rotationDegrees: 0,
		shadowingPlanets: [ 'Uranus' ],
		shinebackPlanet: 'Uranus',
		shinebackFF: '500000.0',
		//albedoAdj: 0.3,
	},
	'Titania': {
		path: 'images/usgs/titaniacyl1a.jpg',
		rotationDegrees: 0,
		shadowingPlanets: [ 'Uranus' ],
		shinebackPlanet: 'Uranus',
		shinebackFF: '500000.0',
		//albedoAdj: 0.3,
	},
	'Oberon': {
		path: 'images/usgs/oberoncyl1a.jpg',
		rotationDegrees: 0,
		shadowingPlanets: [ 'Uranus' ],
		shinebackPlanet: 'Uranus',
		shinebackFF: '500000.0',
		//albedoAdj: 0.3,
	},
	'Triton': {
		path: 'images/usgs/tritoncyl1b.jpg',
		rotationDegrees: 0,
		shadowingPlanets: [ 'Neptune' ],
		shinebackPlanet: 'Neptune',
		shinebackFF: '500000.0',
		//albedoAdj: 0.3,
	},
	'Proteus': {
		path: 'images/usgs/proteuscyl1.jpg', //'images/usgs/phobos5-map.jpg', //
		rotationDegrees: 0,
		param: proteusParam,
		shadowingPlanets: [ 'Neptune' ],
		shinebackPlanet: 'Neptune',
		shinebackFF: '500000.0',
		//albedoAdj: 0.3,
	},
};


/**
 *  Find the longitude of the ascending node where the reference
 *  plane is the equatorial plane of the planet.
 */
DecoratedPlanet.prototype.findLocalRAAN = function () {

	const tmp = new Vector3();
	const stmpRAAN = new Spherical();
	return function () {

		this.findAscendingNode( this.northPole, tmp );
		tmp.applyQuaternion( this.poleQ );

		//this.posGroup.worldToLocal( tmp );
		stmpRAAN.setFromVector3( tmp );
		let angle = Utils.degrees( stmpRAAN.theta ) - 90;
		if ( angle < - 180 ) angle += 360;

		return angle;

	};

}();

DecoratedPlanet.prototype.setParent = function () {

	const refPlaneNormal = new Spherical();
	const pole = new Vector3();
	const tmp = new Vector3();
	return function ( parent ) {

		if ( this.posGroup.parent ) {

			this.posGroup.parent.remove( this.posGroup );

		}

		parent.add( this.posGroup );
		this.updateWorldMatrix( true );

		this.northPole = this.northPole || new Spherical();
		if ( this.planet.celestialPole ) {

			// Compute quaternion that will rotate the group so that
			// local y-axis moves to local north pole.
			this.northPole.set(
				1.0,
				Math.PI / 2 - Utils.radians( this.planet.celestialPole.decl ),
				Utils.radians( this.planet.celestialPole.ra ) + Math.PI / 2
			);

		} else {

			// if it depends on time, should we compute it every time
			this.computeOrbitalPole( undefined, this.northPole );

		}
		if ( this.planet.refPlane ) {

			refPlaneNormal.set(
				1.0,
				Math.PI / 2 - Utils.radians( this.planet.refPlane.decl ),
				Utils.radians( this.planet.refPlane.ra ) + Math.PI / 2
			);
			tmp.setFromSpherical( refPlaneNormal );
			parent.worldToLocal( tmp );
			// Quaternion that will turn y-axis of our posGroup to our
			// actual celestial pole.
			this.orbitQ = this.orbitQ || new Quaternion();
			this.orbitQ.setFromUnitVectors( Utils.yaxis, tmp );

		}

		tmp.setFromSpherical( this.northPole );
		parent.worldToLocal( tmp );
		tmp.normalize();

		// Should these two take orbitQ into account if it exists?

		// rotate posGroup so y-axis points to celestial north pole
		this.posGroup.quaternion.setFromUnitVectors( Utils.yaxis, tmp );

		// World quaternion that rotates our north pole to the Y-axis.
		pole.setFromSpherical( this.northPole );
		this.poleQ =
			this.poleQ ||
			new Quaternion().setFromUnitVectors( pole, Utils.yaxis );

	};

}();

DecoratedPlanet.prototype.updatePosition = function () {

	const tmp = new Vector3();
	return function ( unixtime ) {

		unixtime = unixtime || time.getTime();

		this.planet.getPosition( unixtime, tmp );
		this.posGroup.position.set( tmp.x, tmp.z, - tmp.y );
		this.posGroup.position.multiplyScalar( unit );
		if ( this.orbitQ ) {

			this.posGroup.position.applyQuaternion( this.orbitQ );

		}

	};

}();

/**
 *  Return RA, declination, and distance of this planet relative
 *  to <code>fromPosition</code>, returning them as fields of out.
 *
 *  <p>If <code>refPlanet</code> is defined and is not Earth, give RA
 *  and declination in its coordinate system.
 */
DecoratedPlanet.prototype.getRaDeclDistance = function () {

	const tmp = new Vector3();
	const stmpRaDecl = new Spherical();
	return function ( unixtime, fromPosition, out, refPlanet ) {

		out = out || raDeclDist;

		this.updatePositionAndRotation( unixtime );
		getPositionInSolarSystem( this.mesh, tmp );
		tmp.sub( fromPosition );
		//tmp.subVectors( this.posGroup.position, fromPosition );

		// We have to undo the permutation of coordinates we did above
		// for mesh position, but I don't quite understand why the signs
		// are as they are.
		let xeq = tmp.x;
		let yeq = - cosd( j2000obliquity ) * tmp.z -
			sind( j2000obliquity ) * tmp.y;
		let zeq = - sind( j2000obliquity ) * tmp.z +
			cosd( j2000obliquity ) * tmp.y;
		// tmp.y = yeq;
		// tmp.z = zeq;
		// if ( refPlanet && refPlanet !== planets.earth ) {

		// 	//tmp.applyQuaternion( refPlanet.poleQ );
		// 	tmp.applyQuaternion( refPlanet.poleQ.conjugate() );
		// 	refPlanet.poleQ.conjugate();

		// }

		let distance = tmp.length();
		let ra = acosd( xeq / Math.sqrt( xeq * xeq + yeq * yeq ) );
		if ( yeq < 0 ) ra *= - 1;
		let decl = 90 - acosd( zeq / tmp.length() );
		Utils.astroToSpherical( distance, decl, ra, stmpRaDecl );
		tmp.setFromSpherical( stmpRaDecl );

		if ( refPlanet !== planets.earth ) {

			// same as in Star.getDataString(), but it seems like we
			// could skip the Earth equatorial coordinages and go
			// straight here, to the reference planet equatorial
			// coordinates..
			tmp.applyQuaternion( refPlanet.poleQ.conjugate() );
			refPlanet.poleQ.conjugate();

		}

		stmpRaDecl.setFromVector3( tmp );
		ra = Utils.degrees( stmpRaDecl.theta + Math.PI / 2 ) -
			refPlanet.findLocalRAAN();
		decl = 90 - Utils.degrees( stmpRaDecl.phi );
		if ( ra < 0 ) ra += 360;
		else if ( ra > 360 ) ra -= 360;

		out.ra = ra;
		out.decl = decl;
		out.distance = stmpRaDecl.radius;//distance;

		return out;

	};

}();

DecoratedPlanet.prototype.findAscendingNode = function () {

	const stmpRAAN = new Spherical();
	const tmp = new Vector3();
	return function ( normal, node ) {

		this.computeOrbitalPole( undefined, stmpRAAN );
		normal = normal || this.northPole || stmpRAAN;
		let axis = tmp.setFromSpherical( normal );
		node.setFromSpherical( stmpRAAN );
		node.cross( axis ).multiplyScalar( - 1 ).normalize();

		return node;

	};

}();

DecoratedPlanet.prototype.computeOrbitalPole = function () {

	const stmpRAAN = new Spherical();
	const tmp = new Vector3();
	const tmp2 = new Vector3();

	return function ( unixtime, sph ) {

		unixtime = unixtime === undefined ? time.currentTime : unixtime;

		let planet = this.planet;
		if ( this === planets.moon ||
			 this === planets.earth ||
			 this === planets.sun ) {

			// can't compute for earth and moon, so use the barycenter
			planet = planetObjects.earth_moon;

		} else if ( this === planets.barycenter ) {

			planet = planetObjects.jupiter;

		}

		let T = julianCenturiesSinceEpoch( unixtime );

		// RAAN
		let oMega = planet.oMega_0 + planet.oMega_dot * T;

		// Inclination
		let i = planet.i_0 + planet.i_dot * T;

		// Ascending node
		stmpRAAN.set( 1, Math.PI / 2, Utils.radians( oMega ) - Math.PI / 2 );
		tmp.setFromSpherical( stmpRAAN );

		tmp2.copy( Utils.yaxis );
		tmp2.applyAxisAngle( tmp, - Utils.radians( i ) );

		// Parent is solar system - this puts in its inclination
		this.posGroup.parent.localToWorld( tmp2 );
		sph.setFromVector3( tmp2 );
		return sph;

	};

}();


const loadedTextures = {};

const planets = {};
const planetMeshes = [];
const innerPlanets = [];
const moons = {};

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

	for ( let key in planetObjects ) {

		if ( ! planetObjects[ key ].pseudoplanet ) {

			planets[ key ] = new DecoratedPlanet( planetObjects[ key ] );
			planets[ key ].createPlanetMesh();
			planets[ key ].setParent( parent );

			// Planet meshes are used only for intersections.
			planetMeshes.push( planets[ key ].mesh );

		}

	}

	for ( let key in moonObjects ) {

		moons[ key ] = new DecoratedPlanet( moonObjects[ key ] );
		moons[ key ].createPlanetMesh();

		// We also need moon meshes for intersections.
		planetMeshes.push( moons[ key ].mesh );

	}

	planets.mars.moons = {
		phobos: moons.phobos,
		deimos: moons.deimos,
	};
	planets.jupiter.moons = {
		io: moons.io,
		europa: moons.europa,
		ganymede: moons.ganymede,
		callisto: moons.callisto,
		amalthea: moons.amalthea,
	};
	planets.saturn.moons = {
		titan: moons.titan,
		rhea: moons.rhea,
		dione: moons.dione,
		tethys: moons.tethys,
		iapetus: moons.iapetus,
		enceladus: moons.enceladus,
	};
	planets.uranus.moons = {
		miranda: moons.miranda,
		ariel: moons.ariel,
		umbriel: moons.umbriel,
		titania: moons.titania,
		oberon: moons.oberon,
	};
	planets.neptune.moons = {
		triton: moons.triton,
		proteus: moons.proteus,
	};

	for ( let planetKey in planets ) {

		let planet = planets[ planetKey ];
		if ( planet.moons ) {

			for ( let key in planet.moons ) {

				planet.moons[ key ].setParent( planet.posGroup );

			}

		}

	}

	innerPlanets.push( planets.mercury );
	innerPlanets.push( planets.venus );
	innerPlanets.push( planets.earth );
	innerPlanets.push( planets.moon );
	innerPlanets.push( planets.mars );

};



export default DecoratedPlanet;
export {
	j2000obliquity,
	planets,
	moons,
	planetMeshes,
	sunBaseBrightness,
};
