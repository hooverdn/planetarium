/*
 * (MIT License)
 * Copyright © 2017-2022  Douglas N. Hoover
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
	LinearEncoding,
	Group,
	Mesh,
	MeshBasicMaterial,
	MeshStandardMaterial,
	Quaternion,
	Ray,
	Raycaster,
	RingGeometry,
	//TorusBufferGeometry,
	Sphere,
	SphereGeometry,
	Spherical,
	TextureLoader,
	Vector3,
} from '../../js/three.js/three.module.js';

import { unit, bvToColor } from './StarBase.js';
import { ssettings } from './SSettings.js';
import { time } from './Time.js';
import Utils from './Utils.js';
import MaterialBuilder from './MaterialBuilder.js';
import Geometry from './Geometry.js';
import Viewer from './Viewer.js';

import {
	phobosModel,
	deimosModel,
	amaltheaModel,
	thebeModel,
	janusModel,
	epimetheusModel,
	prometheusModel,
	pandoraModel,
	proteusModel,
	larissaModel,
} from './datalib.js';

const raDeclDist = {};

import {
	AU,
	planetObjects,
	moonObjects,
	j2000obliquity,
	julianCenturiesSinceEpoch,
} from './Planet.js';

const planetGeom = new SphereGeometry( 1, 180, 90 );

const sunBaseBrightness = 2.0;
const refPlaneNormal = new Spherical();


class DecoratedPlanet {

	/**
	 *  Is there a better way to get camera for position?
	 */
	constructor( planet ) {

		this.planet = planet;
		this.name = this.planet.getName();

		this.group = new Group(); //    rotation group
		this.group.name = this.name + '_rotation_group';
		this.posGroup = new Group(); // position and obliquity group
		this.posGroup.name = this.name + '_position_group';
		this.posGroup.add( this.group );

		this.worldPosition = new Vector3();

		this.spherical = new Spherical();

		this.orbitQPole = new Quaternion();
		if ( this.planet.refPlane ) {

			refPlaneNormal.set(
				1.0,
				Math.PI / 2 - Utils.radians( this.planet.refPlane.decl ),
				Utils.radians( this.planet.refPlane.ra ) + Math.PI / 2
			);
			let tmp = new Vector3();
			tmp.setFromSpherical( refPlaneNormal );
			//parent.worldToLocal( tmp );
			// Quaternion that will turn y-axis of our posGroup to our
			// actual celestial pole.
			this.orbitQPole.setFromUnitVectors( Utils.yaxis, tmp );

		} else {

			this.orbitQPole.setFromAxisAngle( Utils.xaxis, Utils.radians( j2000obliquity ) );

		}

		this.rotationOffset = 0;

	}

	get color() {

		return this.planet.color;

	}

	get isPseudoplanet() {

		return !! this.planet.isPseudoplanet;

	}

	isInnerPlanet() {

		return innerPlanets.includes( this );

	}

	computeWorldPosition() {

		this.group.updateWorldMatrix( true );
		return this.group.getWorldPosition( this.worldPosition );

	}

	millisToPosition( wPos ) {

		return this.worldPosition.distanceTo( wPos ) / unit * 499000;

	}

	getWorldPosition( vector ) {

		return vector.copy( this.worldPosition );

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
		const degrees = this.planet.getRotationDegrees( unixtime );
		return degrees === 'synchronous' ?
			this.getSynchronousRotationDegrees( unixtime ) :
			degrees;

	}

	getName() {

		return this.name;

	}

	updateWorldMatrix( up, down ) {

		this.mesh.updateWorldMatrix( up, down );

	}

	setTexture() {

		if ( this.textureData ) {

			if ( ! this.mesh.material.map ) {

				this.mesh.material.map = this.textureData.texture;

				if ( this.textureData.normal ) {

					this.mesh.material.normalMap = this.textureData.normal;

				} else if ( this.textureData.bump ) {

					this.mesh.material.bumpMap = this.textureData.bump;

				}

				this.mesh.material.needsUpdate = true;
				this.mesh.rotation.y =
					Utils.radians( this.textureData.rotationDegrees );

			}

			return true;

		}

		return false;

	}

	inSystem( homePlanet ) {

		let parentPlanet =
			homePlanet.parentPlanet ? homePlanet.parentPlanet : homePlanet;

		return parentPlanet === this._parentPlanet;

	}

	adjustMag( dist, minMag, maxMag, start, stop ) {

		start = start === undefined ? 3 : start;
		stop = stop === undefined ? 26 : stop;
		if ( dist <= start ) {

			return minMag;

		} else if ( dist <= stop ) {

			let t = ( dist - start ) / ( stop - start );

			// This simple interpolation seems best.
			let mag = ( 1 - t ) * minMag + t * maxMag;

			return mag;

		} else {

			return maxMag;

		}

	}


	adjustMagRate( dist, minMag, mag, start, rate ) {

		let stop = ( mag - minMag ) * start / rate;

		return this.adjustMag( dist, minMag, mag, start, stop );

	}


	updateRadius() {

		const isMoon = !! this.parentPlanet;

		// We reset these here so multiplication by factors below
		// does not become cumulative.
		this.radius = this.planet.radius * unit;
		this.eqRadius = this.planet.eqRadius * unit;
		this.eqRadius1 = this.planet.eqRadius1 * unit;
		this.eqRadius2 = this.planet.eqRadius2 * unit;
		this.polarRadius = this.planet.polarRadius * unit;

		let startRadius = this.eqRadius;

		// We need mag to be 1.0 when Phobos or Deimos is home planet
		// so they don't intersect or come too close to Mars.
		this.mag = 1.0;

		if ( DecoratedPlanet.homePlanet && ! this.isPseudoplanet ) {

			// There are problems if distanceToCamera is called before there is a homePlanet.
			// Adjust by zoom from camera.
			//let sqrtZoom = Math.pow( ssettings.get( 'view', 'zoom' ), 3 / 4 );
			let dist = Viewer.createViewer().distanceToCamera( this ); //sqrtZoom;
			dist = dist / this.radius - 1;

			switch ( this.name ) {

			case 'Sun':
				this.mag = this.adjustMagRate( dist, 1.0, ssettings.get( 'planets', 'sunmoonmag' ),
											   2, 0.10 );// 100 * this.radius );
				break;

			case 'Moon':
				//this.mag =
				//	this.adjustMagRate( dist, 1.0, ssettings.get( 'planets', 'sunmoonmag' ),
				//				   10, 0.25 );
				this.mag =
					dist < 210 ?
						this.adjustMag(
							dist, 1.0, ssettings.get( 'planets', 'sunmoonmag' ),
							50 / ssettings.get( 'planets', 'sunmoonmag' ),
							210 ) :
						this.adjustMagRate(
							dist, ssettings.get( 'planets', 'sunmoonmag' ),
							ssettings.get( 'planets', 'planetmag' ),
							210, 0.23 );
				break;

			case 'Earth':
				// The 200 is to get Earth to be only mag 5 (at default) from L2.
				this.mag =
					dist < 200 ?
						this.adjustMag(
							dist, 1.0, ssettings.get( 'planets', 'sunmoonmag' ),
							70 / ( 2 * ssettings.get( 'planets', 'sunmoonmag' ) ), 70 ) :
						this.adjustMagRate( dist,
									   ssettings.get( 'planets', 'sunmoonmag' ),
									   ssettings.get( 'planets', 'planetmag' ),
									   200, 0.23 );
				// console.log( dist < 45 * planets.earth.radius,
				// 	//dist, 45 * planets.earth.radius,
				// 	//this.adjustMag( dist, 1.0, ssettings.get( 'planets', 'sunmoonmag' ),
				// 	//			10 * this.radius, 45 * planets.earth.radius ),
				// 	//this.adjustMagRate( dist,
				// 	//				ssettings.get( 'planets', 'sunmoonmag' ),
				// 	//				ssettings.get( 'planets', 'planetmag' ),
				// 	//				45 * planets.earth.radius, 0.23 ),
				// 			 dist - this.radius, this.mag, this.mag / ( dist - this.radius ) );
				break;

				// case 'Mercury':
				// case 'Venus':
				// 	this.mag = this.adjustMagRate(
				// 		dist,
				// 		1.0,
				// 		ssettings.get( 'planets', 'planetmag' ),
				// 		10 * planets.earth.radius, 0.10
				// 	);

				// 	break;

			default:
				if ( isMoon ) {

					this.mag = this.adjustMagRate(
						dist,
						1.0, ssettings.get( 'planets', 'localsystemmag' ),
						45, 0.23
					);

				} else {

					this.mag = this.adjustMagRate(
						dist,
						1.0, ssettings.get( 'planets', 'planetmag' ),
						45, 0.23
					);

				}

			}

			// Adjust by zoom from camera.
			let sqrtZoom = Math.pow( ssettings.get( 'view', 'zoom' ), 3 / 4 );
			this.mag = Math.max( 1, this.mag / sqrtZoom );

			// We currently need plain radius for label size in ShadowPlanet.
			// For now, use eqRadius for label offset in StarLabel.
			// Maybe make a baseRadius variable?
			//this.radius *= this.mag;
			this.eqRadius *= this.mag;
			this.eqRadius1 *= this.mag;
			this.eqRadius2 *= this.mag;
			this.polarRadius *= this.mag;

			if ( this.moons ) {

				let moons = this.moons;
				for ( let moonName in moons ) {

					moons[ moonName ].updateRadius();

				}

			}

		}

		// I thought of scaling the group instead of the mesh, but
		// then the camera does not see the stars.

		// The point of this is to have only one spherical geometry
		// for all planets.  That isn't relevant if there is a model.
		// There we just scale to the right units.
		if ( ! this.hasModel ) {

			this.mesh.scale.set( this.eqRadius1, this.polarRadius, this.eqRadius2 );

		} else {

			this.mesh.scale.set( this.mag * unit / AU, this.mag * unit / AU, this.mag * unit / AU );

		}

		if ( this.ringMeshes ) {

			this.ringMeshes.forEach( ringMesh => {

				ringMesh.scale.set(
					this.eqRadius / startRadius,
					this.eqRadius / startRadius,
					this.eqRadius / startRadius
				);

			} );

		}

	}

	get magnifiedRadius() {

		return this.radius * this.mag;

	}

	/**
	 *  Return apparent radius of this planet as seen from world position fromPos.
	 */
	getApparentRadius( fromPos ) {

		return this.radius * this.mag / this.worldPosition.distanceTo( fromPos );

	}

	computeLightAndRotationOffsets( distance ) {

		const lightOffset = ( distance / unit ) * 499000;
		if ( this === DecoratedPlanet.homePlanet ) {

			this.rotationOffset = this.planet.getRotationInTime( lightOffset );

		}

		return lightOffset;

	}

	updatePositionAndRotation( unixtime, distance ) {

		unixtime = unixtime || time.getTime();

		if ( distance === undefined ) {

			distance = Viewer.createViewer().distanceToCamera( this );

			// 	if ( this === DecoratedPlanet.homePlanet )
			// 		console.log( this.name, 'distance computed', distance.toFixed( 1 ) );

			// } else if ( this === DecoratedPlanet.homePlanet ) {

			// 	console.log( this.name, 'distance given', distance.toFixed( 1 ),
			// 				 Viewer.createViewer().distanceToCamera( this ).toFixed( 1 ) );

		}

		const lightOffset = this.computeLightAndRotationOffsets( distance );
		unixtime -= lightOffset;

		// rotation
		let rotation =
			Utils.radians( this.getRotationDegrees( unixtime ) );
		this.group.setRotationFromAxisAngle( Utils.yaxis, rotation );

		let rotationDegrees =
			this.textureData ? this.textureData.rotationDegrees : 0;
		let weatherRotation =
			Utils.radians( this.planet.getWeatherRotationDegrees( unixtime ) + rotationDegrees );
		this.mesh.setRotationFromAxisAngle( Utils.yaxis, weatherRotation );

		this.updatePosition( unixtime );

		if ( this.moons ) {

			let moons = this.moons;
			for ( let moonName in moons ) {

				moons[ moonName ].updatePositionAndRotation( unixtime, distance );

			}

		}

	}

	static updatePlanetPositionsAndRotations( unixtime ) {

		for ( let planetName in planets ) {

			planets[ planetName ].updatePositionAndRotation( unixtime );
			// For some reason it is necessary to update a moon's positon
			// twice to get synchronous rotation to work.
			if ( planetName === 'earth' )
				planets.moon.updatePositionAndRotation( unixtime );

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

	getPosition( pos ) {

		pos.copy( this.group.position );
		return pos;

	}

	/**
	 *  Return the amount that the planet is magnified according to
	 *  the Planets section of the Control Panel, as determined by
	 *  which planet it is and what the home planet is.
	 *
	 *  <p>Not currently used.   Should be used in updateRadius.
	 *  Shineback needs to use the mag value calculated in updateRadius.
	 */
	getPlanetMagnification() {

		let homePlanet = DecoratedPlanet.homePlanet;

		// Correct value for sun.
		if ( this === homePlanet ) return 1.0;

		// Special cases for sunmoonmag.
		if ( this === planets.sun
			 || ( this === planets.moon && homePlanet === planets.earth )
			 || ( this === planets.earth && homePlanet === planets.moon ) ) {

			return ssettings.get( 'planets', 'sunmoonmag' );

		}

		if ( this === homePlanet.parentPlanet ||
			 this.isPseudoplanet ) return 1.0;

		if ( this.inSystem( homePlanet ) ) {

			return ssettings.get( 'planets', 'localsystemmag' );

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

		if ( unixtime === undefined ) unixtime = time.getTime();

		refPlanet = refPlanet || DecoratedPlanet.homePlanet;
		this.getRaDeclDistance(
			unixtime, fromPosition, raDeclDist, refPlanet );

		const distance = ( raDeclDist.distance - this.planet.radius ) / unit;
		const distanceStr = distance <= 0.01 ?
			  Utils.formatNumber( Math.round( distance * AU ) ) + ' KM' :
			  distance.toFixed( 2 ) + ' AU';

		return this.name +
			' ' + distanceStr + ' (' + Utils.roundTo1( this.mag ) + 'x)';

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

		this.worldPosition.distanceTo(
			DecoratedPlanet.homePlanet.worldPosition );

	}

	createPlanetMesh() {

		let material;

		if ( this.name === 'Sun' ) {

			let alt = DecoratedPlanet.homePlanet && DecoratedPlanet.homePlanet.name === 'Earth' ?
				ssettings.get( 'location', 'altitude' ) : 2.0;
			this.brightness = 1.0;
			this.b_v = 0.656;
			this.distToRay = 0;
			let sunColor = bvToColor( 0.656, 5, alt, new Color() );
			material = new MeshBasicMaterial( {
				side: FrontSide,
				color: sunColor,
				dithering: true,
			} );

			this.mesh = new Mesh( planetGeom, material );
			this.mesh.planet = this;
			this.mesh.name = this.name;
			this.group.add( this.mesh );
			this.updateRadius();
			return;

		} else if ( this.isPseudoplanet ) {

			material = new MeshBasicMaterial( {
				side: FrontSide,
				transparent: true,
				opacity: 0.0,
			} );

			this.mesh = new Mesh( planetGeom, material );
			this.mesh.planet = this;
			this.mesh.name = this.name;
			this.mesh.visible = false;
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
			this.mesh.name = this.name;
			this.group.add( this.mesh );
			this.updateRadius();

		} else {

			this.addShadowedPlanetMesh( this.textureData );

		}

	}

	addRingMesh( rings ) {

		const self = this;

		const ringsMap = loadedTextures[ rings.map ];
		const ringsAlphaMap = loadedTextures[ rings.alphaMap ];
		let sameSide = undefined;
		const ringsFwdScatterMap =
			  rings.fwdScatterMap ? loadedTextures[ rings.fwdScatterMap ] : undefined;
		const ringsFwdScatterAlphaMap =
			  rings.fwdScatterAlphaMap ? loadedTextures[ rings.fwdScatterAlphaMap ] : undefined;
		const ringsFwdScatterPremult = rings.fwdScatterPremult;

		const builder = new MaterialBuilder();
		const shadowNames = rings.shadowingPlanets || [];
		for ( let idx = 0; idx < shadowNames.length; idx ++ ) {

			shadowNames[ idx ] = shadowNames[ idx ].toLowerCase();

		}

		builder.setRingMaterial(
			ringsMap, ringsAlphaMap, new Color( rings.color || 0xffffff ), 5.0,
		);
		builder.addShadowPlanets( shadowNames.length );
		if ( rings.oppositionSurge ) {

			let angle = rings.oppositionSurge.angle * Math.PI / 180;
			let amount = rings.oppositionSurge.amount;
			builder.setOppositionSurge( angle, amount );

		}

		builder.setFwdScatter( rings.fwdScatterFF, rings.ringLuminosityFF );
		builder.setDustRing( rings.dusty, rings.alphaFF );
		let ringMaterial = builder.build();
		// createRingMaterial(
		// 	ringsMap, ringsAlphaMap, new Color( 0xffffff ),
		// 	shadowNames.length + 1
		// );

		const innerRadius = rings.innerRadius * unit / AU;
		const outerRadius = rings.outerRadius * unit / AU;

		const ringGeom =
			  new RingGeometry(
				  innerRadius,
				  outerRadius,
				  720, 1
			  );
		// const ringGeom = rings.thickNess ?
		// 	  new TorusBufferGeometry(
		// 		  ( innerRadius + outerRadius ) / 2.0,
		// 		  ( outerRadius - innerRadius ) / 2.0,
		// 		  720, 72 ) :
		// 	  new RingBufferGeometry(
		// 		  innerRadius,
		// 		  outerRadius,
		// 		  720, 1
		// 	  );

		const uvs = ringGeom.attributes.uv.array;

		// loop and initialization taken from RingGeometry
		const phiSegments = ringGeom.parameters.phiSegments || 8;
		const thetaSegments = ringGeom.parameters.thetaSegments || 8;

		for ( let c = 0, j = 0; j <= phiSegments; j ++ ) {

			for ( let i = 0; i <= thetaSegments; i ++ ) {

				uvs[ c ++ ] = 0.5;//i / thetaSegments,
				uvs[ c ++ ] = j / phiSegments;

			}

		}

		const ringMesh = new Mesh( ringGeom, ringMaterial );
		if ( rings.thickness ) {

			ringMesh.scale.y = 2.0 * rings.thickness / ( outerRadius - innerRadius );

		}

		// Render rings after so transparent labels behind them will be
		// rendered and will show through the rings.
		ringMesh.renderOrder = 1;
		ringMesh.rotation.x = Math.PI / 2;
		ringMesh.onBeforeRender = function () {

			let planetWorldPosition = new Vector3();
			let ringMeshViewPosition = new Vector3();
			let sunWorldPosition = new Vector3();
			let sunWorldPosition2 = new Vector3();
			let cameraWorldPosition = new Vector3();

			return function ( renderer, scene, camera, geometry, material ) {

				if ( self.mesh ) {

					self.mesh.getWorldPosition( planetWorldPosition );

					if ( planets.sun && planets.sun.mesh ) {

						let sunMesh = planets.sun.mesh;
						material.uniforms.sunRadius.value = planets.sun.radius;

						if ( rings.fwdScatterFF ) {

							sunMesh.getWorldPosition( sunWorldPosition );
							camera.getWorldPosition( cameraWorldPosition );

							sunWorldPosition2.copy( sunWorldPosition );
							self.worldToLocal( sunWorldPosition2 );
							sunWorldPosition2.normalize();
							material.uniforms.cosTheta.value = Math.abs( sunWorldPosition2.y );

							sunWorldPosition.sub( planetWorldPosition );
							cameraWorldPosition.sub( planetWorldPosition );

							let newSameSide = Geometry.sameSideOfPlane(
								self.northPoleDir,
								sunWorldPosition,
								cameraWorldPosition
							);
							if ( newSameSide !== sameSide ) {

								sameSide = newSameSide;
								if ( ringsFwdScatterMap ) {

									material.uniforms.map.value =
										sameSide ?
											ringsMap :
											ringsFwdScatterMap;
									material.uniforms.map.value.needsUpdate = true;

								}

								if ( ringsFwdScatterAlphaMap ) {

									material.uniforms.alphaMap.value =
										sameSide ?
											ringsAlphaMap :
											ringsFwdScatterAlphaMap;
									material.uniforms.alphaMap.value.needsUpdate = true;

								}

								if ( ringsFwdScatterPremult ) {

									material.uniforms.ringAlphaPremult.value = ! sameSide;

								}

							}

							ringMesh.getWorldPosition( ringMeshViewPosition );
							ringMeshViewPosition.applyMatrix4( camera.matrixWorldInverse );
							material.uniforms.ringCenter.value.copy( ringMeshViewPosition );
							material.uniforms.ringInnerRadius.value
								= ringMesh.geometry.parameters.innerRadius;
							material.uniforms.ringOuterRadius.value
								= ringMesh.geometry.parameters.outerRadius;

						}

					}

					if ( shadowNames.length > 0 ) {

						let shadowingMeshes =
							shadowNames.map( nm => ( planets[ nm ] || moons[ nm ] ).mesh );

						if ( shadowingMeshes.length > 0 ) {

							let shadowingMeshWorldPositions = shadowingMeshes.map(
								mesh =>
									( mesh ? mesh.getWorldPosition( new Vector3() ) : null )
							);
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
									radii[ idx ] = mesh.planet.radius;

								}

							}

						}

					}

					material.uniformsNeedUpdate = true;

				}

			};

		}();

		this.group.add( ringMesh );
		if ( rings.dusty ) {

			this.dusty = this.dusty || [];
			this.dusty.push( ringMesh );
			ringMesh.dusty = true;

		}

		return ringMesh;

	}


	addShadowedPlanetMesh( textureData ) {

		let map = loadedTextures[ textureData.path ];
		let shadowNames = textureData.shadowingPlanets || [];
		for ( let idx = 0; idx < shadowNames.length; idx ++ ) {

			shadowNames[ idx ] = shadowNames[ idx ].toLowerCase();

		}

		let irregularShadowNames = textureData.irregularShadows || [];
		for ( let idx = 0; idx < irregularShadowNames.length; idx ++ ) {

			irregularShadowNames[ idx ] = irregularShadowNames[ idx ].toLowerCase();

		}

		this.irregularShadowNames = irregularShadowNames;

		let sunMesh = planets.sun.mesh;
		let shinebackName = textureData.shinebackPlanet || '';
		let shinebackFF = textureData.shinebackFF || '1.0';
		let shinebackPlanet =
			planets[ shinebackName.toLowerCase() ] ||
			moons[ shinebackName.toLowerCase() ];

		let builder = new MaterialBuilder();
		builder.addMap( map, new Color( textureData.color ) );
		builder.addShadowPlanets( shadowNames.length, irregularShadowNames.length );
		if ( textureData.oppositionSurge ) {

			let angle = textureData.oppositionSurge.angle * Math.PI / 180;
			let amount = textureData.oppositionSurge.amount;
			builder.setOppositionSurge( angle, amount );

		}

		if ( shinebackPlanet ) {

			builder.setShineback( shinebackPlanet.color, shinebackFF );

		}

		if ( loadedTextures[ textureData.normal ] ) {

			builder.addNormalMap( loadedTextures[ textureData.normal ] );

		}

		if ( textureData.rings ) {

			this.ringMeshes = [];
			for ( let idx = 0; idx < textureData.rings.length; idx ++ ) {

				this.ringMeshes.push( this.addRingMesh( textureData.rings[ idx ] ) );

			}

			// for now, just let first ring shadow the planet.
			builder.addRing( loadedTextures[ textureData.rings[ 0 ].alphaMap ] );

		}

		let material = builder.build();

		let geometry;
		if ( textureData.model ) {

			this.hasModel = true;
			let model = textureData.model;
			geometry = new BufferGeometry();
			geometry.setIndex( model.faces );
			geometry.setAttribute(
				'position',
				new Float32BufferAttribute( model.vertices, 3 )
			);
			if ( model.vertexNormals ) {

				geometry.setAttribute(
					'normal',
					new Float32BufferAttribute( model.vertexNormals, 3 )
				);

			} else {

				geometry.computeVertexNormals();

			}

			geometry.setAttribute( 'uv', new Float32BufferAttribute( model.uvs, 2 ) );
			geometry.rotateY( ( ( model.rotationY || 0 ) / 180 ) * Math.PI );

		} else {

			geometry = planetGeom;

		}

		this.mesh = new Mesh( geometry, material );
		this.mesh.name = this.name;
		// Overridden by weather rotation, so add it when that is set.
		//this.mesh.rotation.y =
		//	Utils.radians( this.textureData.rotationDegrees );

		const self = this;

		this.mesh.onBeforeRender = function () {

			let worldPosition = new Vector3();
			let cameraWorldPosition = new Vector3();
			let planetWorldPosition = new Vector3();
			let sunWorldPosition = new Vector3();
			let sunWorldPosition2 = new Vector3();

			let ringMeshViewPosition = new Vector3();
			let tmp = new Vector3();
			let sameSide = undefined;


			return function ( renderer, scene, camera, geometry, material ) {

				if ( planets.sun && planets.sun.mesh ) {

					self.mesh.getWorldPosition( worldPosition );

					let shadowingMeshes =
						shadowNames.map( nm => ( planets[ nm ] || moons[ nm ] ).mesh );
					let shadowingMeshWorldPositions = shadowingMeshes.map(
						mesh =>
							( mesh ? mesh.getWorldPosition( new Vector3() ) : null ) );
					sunMesh.getWorldPosition( sunWorldPosition );

					if ( self.dusty ) {

						camera.getWorldPosition( cameraWorldPosition );
						self.mesh.getWorldPosition( planetWorldPosition );
						sunWorldPosition2.subVectors(
							sunWorldPosition,
							planetWorldPosition );
						let newSameSide = Geometry.sameSideOfPlane(
							self.northPoleDir,
							sunWorldPosition2,
							cameraWorldPosition.sub( planetWorldPosition )
						);
						if ( newSameSide != sameSide ) {

							sameSide = newSameSide;
							for ( let idx = 0; idx < self.dusty.length; idx ++ ) {

								self.dusty[ idx ].visible = ! sameSide;

							}

						}

					}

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
						let proportionEclipsed =
							Geometry.proportionShadowed(
								sunWorldPosition,
								planets.sun.radius,
								worldPosition,
								self.radius,
								shinebackCenter,
								shinebackPlanet.radius
							);
						material.uniforms.shinebackEclipsed.value = proportionEclipsed;

						shinebackCenter.applyMatrix4( camera.matrixWorldInverse );

						material.uniforms.shinebackRadius.value =
							shinebackPlanet.radius;

						material.uniforms.sunIntensity.value
							= ssettings.get( 'planets', 'sunbrightness' );

					}

					if ( shadowingMeshes.length > 0 ) {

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
								radii[ idx ] = mesh.planet.radius;

							}

						}

					}

					if ( irregularShadowNames.length > 0 ) {

						material.uniforms.activeIrregularShadows.value = 0;
						irregularShadowNames.forEach( name =>
							self.processIrregularMoon(
								name, sunWorldPosition,
								material.uniforms.activeIrregularShadows,
								material.uniforms.irregularShadows.value[
									material.uniforms.activeIrregularShadows.value ],
								camera.matrixWorldInverse
							)
						);

					}

					material.uniforms.sunRadius.value = planets.sun.radius;

					if ( self.ringMeshes ) {

						let ringMesh = self.ringMeshes[ 0 ];
						self.worldToLocal( sunWorldPosition );
						sunWorldPosition.normalize();
						material.uniforms.cosTheta.value = Math.abs( sunWorldPosition.y );

						ringMesh.getWorldPosition( ringMeshViewPosition );
						ringMeshViewPosition.applyMatrix4( camera.matrixWorldInverse );
						material.uniforms.ringCenter.value.copy( ringMeshViewPosition );
						material.uniforms.ringInnerRadius.value
							= ringMesh.geometry.parameters.innerRadius;
						material.uniforms.ringOuterRadius.value
							= ringMesh.geometry.parameters.outerRadius;

						ringMesh.getWorldDirection( material.uniforms.ringNormal.value );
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

	}


	getShortName() {

		return this.name;

	}

	setParentPlanet( planet ) {

		this._parentPlanet = planet;
		this.setParent( planet.posGroup );

	}

	get parentPlanet() {

		return ( this.name === 'Moon' ? planets.earth :
				 planets[ this.planet.parent ] );

	}

	get moons() {

		// don't fix "Moon is not Earth's moon" here - it makes moon
		// disappear.
		return this._moons;

	}

	getVectorToParent( vtrToParent ) {

		const parentPlanet = this.parentPlanet;

		if ( ! parentPlanet ) return undefined;

		// need versions of the following that have a time
		parentPlanet.getWorldPosition( vtrToParent );
		this.posGroup.updateWorldMatrix( true );
		this.posGroup.worldToLocal( vtrToParent );

		return vtrToParent;

	}

}

// NOTE: Shineback FF's vary as 1 / ( unit * unit ).

const textures = {
	'Mercury': {
		path: 'images/mercurymap.jpg',
		rotationDegrees: 180,
	},
	'Venus': {
		path: 'images/jonsson/venus.jpg',
		//path: 'images/usgs/venuscyl4.jpg',
		rotationDegrees: 0,
	},
	'Earth': {
		path: 'images/land_ocean_ice_cloud_2048.jpg',
		rotationDegrees: 0,
		shadowingPlanets: [ 'Moon' ],
		shinebackPlanet: 'Moon',
		shinebackFF: '4000.0',
	},
	'Moon': {
		path: 'images/lroc_color_poles_2k.jpg',
		//'images/usgs/moonmap1.jpg', // NRL
		bump: 'images/ldem_3_8bit.jpg',
		rotationDegrees: 0,
		shadowingPlanets: [ 'Earth' ],
		shinebackPlanet: 'Earth',
		shinebackFF: '6000.0',
		oppositionSurge: { angle: 5, amount: 0.5 },
	},
	'Mars': {
		path: 'images/mars_1k_color.jpg',
		normal: 'images/mars_1k_normal.jpg',
		//shadowingPlanets: [ 'Phobos' ],
		rotationDegrees: 180,
	},
	'Jupiter': {
		path: 'images/jonsson/jupiter_css.jpg',
		//path: 'images/jupiter_rgb_cyl_www_quarter.jpg',
		shadowingPlanets: [ 'Io', 'Ganymede', 'Europa', 'Callisto', ],
		irregularShadows: [ 'Amalthea', 'Thebe', ],
		rotationDegrees: 180,
	},
	'Saturn': {
		path: 'images/jonsson/saturn.jpg',
		rotationDegrees: 180,
		//path: 'images/saturnmap.jpg', rotationDegrees: 180, albedoAdj: 0.37,
		shadowingPlanets: [
			'Titan', 'Rhea', 'Iapetus',
			'Enceladus', /*'Dione',*/ 'Tethys', 'Mimas', 'Prometheus', 'Epimetheus', 'Pan', 'Janus', 'Pandora' ],
		rings: [
			{
				map: 'images/saturnringcolor.jpg',
				alphaMap: 'images/saturnringpattern.gif',
				fwdScatterMap: 'images/Backlit_Saturn_Ring_Section2.jpg',
				fwdScatterPremult: true,
				fwdScatterFF: 64.0,
				ringLuminosityFF: 2.0,
				oppositionSurge: { angle: 0.5, amount: 1.5 },
				shadowingPlanets: [ 'Saturn', 'Pan', 'Pandora', 'Atlas', 'Pan', 'Daphnis' ],
				innerRadius: 74500,
				outerRadius: 140040, // CBAF, in KM, adjusted
				// rings: { innerRadius: 74500, outerRadius: 140220 /* F-ring */}, // in KM
			},
			{	// Janus-Epimetheus ring
				map: 'images/grey.jpg',
				alphaMap: 'images/grey.jpg',
				fwdScatterFF: 80.0,
				shadowingPlanets: [ 'Saturn', ],
				dusty: true,
				innerRadius: 149000,
				outerRadius: 154000, // Janus-Epimetheus
				alphaFF: '4.5',
				shadowingPlanets: [ 'Saturn', ],
			},
			{	// G-ring
				map: 'images/white.jpg',
				color: 0x7c84a6, //0x364253, //0xA7B3F5, //0x353952,
				alphaMap: 'images/grey.jpg',
				shadowingPlanets: [ 'Saturn', ],
				fwdScatterFF: 80.0,
				dusty: true,
				innerRadius: 166000,
				outerRadius: 175000, // G-ring
				shadowingPlanets: [ 'Saturn', ],
				alphaFF: '3.0',
			},
			{	// Pallene-ring
				map: 'images/white.jpg',
				color: 0x51637d, //0x7c84a6, //0x364253, //0xA7B3F5, //0x353952,
				alphaMap: 'images/grey.jpg',
				shadowingPlanets: [ 'Saturn', ],
				fwdScatterFF: 80.0,
				dusty: true,
				innerRadius: 211000,
				outerRadius: 213000, // Pallene ring
				shadowingPlanets: [ 'Saturn', ],
				alphaFF: '4.0',
			},
			{	// E-ring
				map: 'images/white.jpg',
				color: 0x559fd2, //0x72d4ff, // 0x396a8c, // 0xA7BDF5, // 0x333e5a,
				alphaMap: 'images/grey.jpg',
				shadowingPlanets: [ 'Saturn', ],
				fwdScatterFF: 80.0,
				//oppositionSurge: { angle: 22.5, amount: 2.5 },
				dusty: true,
				innerRadius: 180000,
				outerRadius: 480000, // E-ring
				//thickness: 2000,
				shadowingPlanets: [ 'Saturn', ],
				alphaFF: '2.5',
			},
		],
	},
	'Uranus': {
		path: 'images/uranusmap.jpg',
		rotationDegrees: 180,
		albedoAdj: 0.3,
		shadowingPlanets: [ 'Ariel', 'Umbriel', 'Titania', 'Oberon', 'Miranda' ],
		rings: [ {
			map: 'images/uranusringcolour.jpg',
			color: 0xfbfbff,
			fwdScatterMap: 'images/uranusringcolour1.jpg',
			alphaMap: 'images/uranus-rings-fwd.png',
			fwdScatterAlphaMap: 'images/uranusringtrans1.gif',
			oppositionSurge: { angle: 0.5, amount: 1.5 },
			shadowingPlanets: [ 'Uranus', 'Ophelia', 'Cordelia' ],
			fwdScatterFF: 4.0,
			ringLuminosityFF: 2.0,
			innerRadius: 26839.6,
			// Radius adjusted so Cordelia fits in the gap.
			outerRadius: 51105.2, /* 52245.4, */ // epsilon
			// ring + avg(?) width//97700 }, // in KM
		}, ],
	},
	'Neptune': {
		path: 'images/jonsson/neptune.jpg',
		rotationDegrees: 180,
		//path: 'images/neptunemap.jpg',
		shadowingPlanets: [ 'Triton', 'Proteus' ],
		rotationDegrees: 180,
	},
	'Phobos': {
		path: 'images/usgs/phoboscyl1a.jpg', // USGS
		//color: 0xd47a3e,
		color: 0xa88770, // orig
		rotationDegrees: 0,
		rotationOffset: - 90,
		model: phobosModel,
		shadowingPlanets: [ 'Mars' ],
		shinebackPlanet: 'Mars',
		shinebackFF: '50000.0',
		//albedoAdj: 0.3,
	},
	'Deimos': {
		path: 'images/usgs/deimoscyl2a.jpg', // USGS
		//color: 0x928272, // orig
		color: 0xcba37a,
		rotationDegrees: 0,
		rotationOffset: - 90,
		model: deimosModel,
		shadowingPlanets: [ 'Mars' ],
		shinebackPlanet: 'Mars',
		shinebackFF: '40000.0',
		//albedoAdj: 0.3,
	},
	'Io': {
		//path: 'images/usgs/IoColor.jpg', // USGS
		path: 'images/jonsson/io.jpg',
		//bump: 'images/jonsson/io_dem_4096x2048.png',
		//path: 'images/usgs/io_usgs.jpg', // USGS
		rotationDegrees: 180,
		rotationOffset: 0,
		shadowingPlanets: [ 'Jupiter' ],
		shinebackPlanet: 'Jupiter',
		shinebackFF: '50.0',
		//albedoAdj: 0.3,
	},
	'Ganymede': {
		//path: 'images/usgs/ganymedecyl2.jpg', // USGS
		path: 'images/jonsson/ganymede.jpg',
		rotationDegrees: 0,
		rotationOffset: 0, //180,
		shadowingPlanets: [ 'Jupiter' ],
		shinebackPlanet: 'Jupiter',
		shinebackFF: '50.0',
	},
	'Europa': {
		//path: 'images/usgs/europacyl2.jpg', // USGS
		path: 'images/jonsson/europa.jpg',
		rotationDegrees: 180,
		rotationOffset: 0,
		shadowingPlanets: [ 'Jupiter' ],
		shinebackPlanet: 'Jupiter',
		shinebackFF: '50.0',
		//albedoAdj: 0.3,
	},
	'Callisto': {
		path: 'images/jonsson/callisto.jpg', // USGS
		rotationDegrees: 135,
		rotationOffset: 0, //180,
		shadowingPlanets: [ 'Jupiter' ],
		shinebackPlanet: 'Jupiter',
		shinebackFF: '50.0',
		//albedoAdj: 0.3,
	},
	'Amalthea': {
		path: 'images/usgs/amalthea.jpg',
		model: amaltheaModel,
		rotationDegrees: 0,
		shadowingPlanets: [ 'Jupiter' ],
		shinebackPlanet: 'Jupiter',
		shinebackFF: '50.0',
		//albedoAdj: 0.3,
	},
	'Thebe': {
		path: 'images/grey.jpg',
		color: 0xfdfffd,
		model: thebeModel,
		rotationDegrees: 0,
		rotationOffset: 0,
		shadowingPlanets: [ 'Jupiter' ],
		shinebackPlanet: 'Jupiter',
		shinebackFF: '50.0',
		//albedoAdj: 0.3,
	},
	'Titan': {
		path: 'images/usgs/titancyl-yellow.jpg',
		rotationDegrees: 0,
		shadowingPlanets: [ 'Saturn' ],
		shinebackPlanet: 'Saturn',
		shinebackFF: '50.0',
		//albedoAdj: 0.3,
	},
	'Rhea': {
		//path: 'images/usgs/16125_PIA18438-rhea-jplNASA.jpg', // NASA/JPL/SSI
		//rotationOffset: 180,
		path: 'images/jonsson/rhea_a_rotated_lightness.jpg', // NASA/JPL/SSI
		//path: 'images/usgs/rhea_PIA12803.jpg', // NASA/JPL/SSI
		rotationDegrees: 0,
		shadowingPlanets: [ 'Saturn' ],
		shinebackPlanet: 'Saturn',
		shinebackFF: '50.0',
		//albedoAdj: 0.3,
	},
	// 'Dione': {
	// 	path: 'images/usgs/dione-PIA12814.jpg', // NASA/JPL/SSI
	// 	rotationDegrees: 0,
	// 	shadowingPlanets: [ 'Saturn' ],
	// 	shinebackPlanet: 'Saturn',
	// 	shinebackFF: '50.0',
	// 	//albedoAdj: 0.3,
	// },
	'Tethys': {
		//path: 'images/usgs/tethyscyl1.jpg', // USGS
		path: 'images/usgs/16126_PIA18439-nasa-tethys.jpg', // USGS
		rotationDegrees: 0,
		shadowingPlanets: [ 'Saturn' ],
		shinebackPlanet: 'Saturn',
		shinebackFF: '50.0',
		//albedoAdj: 0.3,
	},
	'Iapetus': {
		path: 'images/usgs/16123_PIA18436-nasa-iapetus.jpg', // USGS
		rotationDegrees: 180,
		shadowingPlanets: [ 'Saturn' ],
		shinebackPlanet: 'Saturn',
		shinebackFF: '50.0',
		//albedoAdj: 0.3,
	},
	'Enceladus': {
		path: 'images/usgs/PIA18435-jplNASA-color-enceladus-1536.jpg', // USGS
		rotationDegrees: 0,
		shadowingPlanets: [ 'Saturn' ],
		shinebackPlanet: 'Saturn',
		shinebackFF: '50.0',
		//albedoAdj: 0.3,
	},
	'Mimas': {
		path: 'images/usgs/mimascyl1.jpg', // USGS
		color: 0xa7a3a1,
		//bump: 'images/jonsson/mimas_bump.jpg',
		//rotationOffset: 180,
		//path: 'images/usgs/16124_PIA18437-mimas.jpg', // USGS
		rotationDegrees: 0,
		shadowingPlanets: [ 'Saturn' ],
		shinebackPlanet: 'Saturn',
		shinebackFF: '50.0',
		//albedoAdj: 0.3,
	},
	// 'Methone': {
	// 	path: 'images/grey.jpg',
	// 	rotationDegrees: 0,
	// 	shadowingPlanets: [ 'Saturn' ],
	// 	shinebackPlanet: 'Saturn',
	// 	shinebackFF: '50.0',
	// 	//albedoAdj: 0.3,
	// },
	// 'Anthe': {
	// 	path: 'images/grey.jpg',
	// 	rotationDegrees: 0,
	// 	shadowingPlanets: [ 'Saturn' ],
	// 	shinebackPlanet: 'Saturn',
	// 	shinebackFF: '50.0',
	// 	//albedoAdj: 0.3,
	// },
	'Pallene': {
		path: 'images/white.jpg',
		color: 0xc5bfbb,
		rotationDegrees: 0,
		shadowingPlanets: [ 'Saturn' ],
		shinebackPlanet: 'Saturn',
		shinebackFF: '50.0',
		//albedoAdj: 0.3,
	},
	'Atlas': {
		path: 'images/white.jpg',
		color: 0xd2cabf,
		rotationDegrees: 0,
		shadowingPlanets: [ 'Saturn' ],
		shinebackPlanet: 'Saturn',
		shinebackFF: '50.0',
		//albedoAdj: 0.3,
	},
	'Daphnis': {
		path: 'images/white.jpg',
		color: 0xecf1ea,
		rotationDegrees: 0,
		shadowingPlanets: [ 'Saturn' ],
		shinebackPlanet: 'Saturn',
		shinebackFF: '50.0',
	},
	'Pan': {
		path: 'images/white.jpg',
		color: 0xd7d5da,
		rotationDegrees: 0,
		shadowingPlanets: [ 'Saturn' ],
		shinebackPlanet: 'Saturn',
		shinebackFF: '50.0',
		//albedoAdj: 0.3,
	},
	'Prometheus': {
		path: 'images/usgs/prometh2a.jpg',
		color: 0x979177,
		model: prometheusModel,
		rotationOffset: 0,
		rotationDegrees: 0,
		shadowingPlanets: [ 'Saturn' ],
		shinebackPlanet: 'Saturn',
		shinebackFF: '50.0',
		//albedoAdj: 0.3,
	},
	'Pandora': {
		path: 'images/usgs/Pandora-PIA07632-color.jpg',
		//color: 0xa5a299,
		model: pandoraModel,
		rotationOffset: 0,
		rotationDegrees: - 90,
		shadowingPlanets: [ 'Saturn' ],
		shinebackPlanet: 'Saturn',
		shinebackFF: '50.0',
		//albedoAdj: 0.3,
	},
	'Janus': {
		path: 'images/usgs/janus.jpg',
		//color: 0xafa38f,
		model: janusModel,
		rotationOffset: 0,
		rotationDegrees: 0,
		shadowingPlanets: [ 'Saturn' ],
		shinebackPlanet: 'Saturn',
		shinebackFF: '50.0',
		//albedoAdj: 0.3,
	},
	'Epimetheus': {
		path: 'images/white.jpg',
		color: 0x827d70,
		model: epimetheusModel,
		rotationOffset: 0,
		rotationDegrees: 0,
		shadowingPlanets: [ 'Saturn' ],
		shinebackPlanet: 'Saturn',
		shinebackFF: '50.0',
		//albedoAdj: 0.3,
	},
	'Miranda': {
		path: 'images/usgs/mirandacyl1a.jpg', // USGS
		//color: 0xdecacb, // from image
		color: 0xe8bfc1, // higher saturation
		rotationDegrees: 0,
		shadowingPlanets: [ 'Uranus' ],
		shinebackPlanet: 'Uranus',
		shinebackFF: '100.0',
		albedoAdj: 0.9,
	},
	'Ariel': {
		path: 'images/usgs/arielcyl1a.jpg', // USGS
		//color: 0x99877d,  // from photo
		color: 0xda9f80, // higher sat and luma
		rotationDegrees: 0,
		shadowingPlanets: [ 'Uranus' ],
		shinebackPlanet: 'Uranus',
		shinebackFF: '100.0',
		//albedoAdj: 0.3,
	},
	'Umbriel': {
		path: 'images/usgs/umbrielcyl1a.jpg', // USGS
		color: 0xefefff,
		rotationDegrees: 0,
		shadowingPlanets: [ 'Uranus' ],
		shinebackPlanet: 'Uranus',
		shinebackFF: '100.0',
		//albedoAdj: 0.3,
	},
	'Titania': {
		path: 'images/usgs/titaniacyl1a.jpg', // USGS
		color: 0xbbafa1,
		rotationDegrees: 0,
		shadowingPlanets: [ 'Uranus' ],
		shinebackPlanet: 'Uranus',
		shinebackFF: '100.0',
		//albedoAdj: 0.3,
	},
	'Oberon': {
		path: 'images/usgs/oberoncyl1a.jpg', // USGS
		//color: 0xcdc0ba,
		//color: 0xdcd3cf,
		color: 0xb7a39a,
		rotationDegrees: 0,
		shadowingPlanets: [ 'Uranus' ],
		shinebackPlanet: 'Uranus',
		shinebackFF: '100.0',
		//albedoAdj: 0.3,
	},
	'Cordelia': {
		path: 'images/grey.jpg',
		color: 0xfaffff,
		rotationDegrees: 180,
		shadowingPlanets: [ 'Uranus' ],
		shinebackPlanet: 'Uranus',
		shinebackFF: '100.0',
		//albedoAdj: 0.3,
	},
	'Ophelia': {
		path: 'images/grey.jpg',
		color: 0xfffffa,
		rotationDegrees: 180,
		shadowingPlanets: [ 'Uranus' ],
		shinebackPlanet: 'Uranus',
		shinebackFF: '100.0',
		//albedoAdj: 0.3,
	},
	'Margaret': {
		path: 'images/grey.jpg',
		color: 0xfcffff,
		rotationDegrees: 180,
		//albedoAdj: 0.3,
	},
	'Triton': {
		path: 'images/usgs/tritoncyl1b.jpg', // NASA/USGS
		//color: 0x76685f,
		rotationDegrees: 180,
		shadowingPlanets: [ 'Neptune' ],
		shinebackPlanet: 'Neptune',
		shinebackFF: '150.0',
		//albedoAdj: 0.3,
	},
	'Proteus': {
		path: 'images/usgs/proteuscyl1a.jpg',
		model: proteusModel,
		rotationOffset: 0,
		rotationDegrees: 0,
		shadowingPlanets: [ 'Neptune' ],
		shinebackPlanet: 'Neptune',
		shinebackFF: '150.0',
		//albedoAdj: 0.3,
	},
	'Larissa': {
		path: 'images/grey.jpg',
		color: 0xfff7ff,
		model: larissaModel,
		rotationOffset: 0,
		rotationDegrees: 0,
		shadowingPlanets: [ 'Neptune' ],
		shinebackPlanet: 'Neptune',
		shinebackFF: '150.0',
		//albedoAdj: 0.3,
	},
};

DecoratedPlanet.prototype.getSynchronousRotationDegrees = function () {

	const vtrToParent = new Vector3();

	return function ( /* unixtime */ ) {

		this.getVectorToParent( vtrToParent );

		// project on equatorial plane; must be near it, so this won't yield a 0 vector
		vtrToParent.y = 0;

		let degrees =
			Geometry.signedAngle( Utils.xaxis, vtrToParent, Utils.yaxis ) * 180 / Math.PI +
			this.planet.rotationAtEpoch;
		degrees = - degrees;
		degrees += this.textureData ? ( this.textureData.rotationOffset || 0 ) : 0;
		degrees = degrees < 0 ? degrees + 360 : ( degrees >= 360 ? degrees - 360 : degrees );

		return degrees;

	};

}();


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

	const pole = new Vector3();
	const tmp = new Vector3();
	return function ( parent ) {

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

			// if it depends on time, should we compute it every time?
			this.computeOrbitalPole( undefined, this.northPole );

		}

		this.northPoleDir = this.northPoleDir || new Vector3();
		this.northPoleDir.setFromSpherical( this.northPole );
		this.orbitQ = this.orbitQ || new Quaternion();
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
			this.orbitQ.setFromUnitVectors( Utils.yaxis, tmp );

		} else {

			this.orbitQ.setFromAxisAngle( Utils.xaxis, Utils.radians( j2000obliquity ) );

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

		if ( this === planets[ 'earth_l2' ] ) {

			// this needs to be position at unixtime.
			this.posGroup.position.copy( planets.earth.posGroup.position );
			this.posGroup.position.multiplyScalar( 1.01 );

		} else {

			unixtime = unixtime || time.getTime();

			this.planet.getPosition( unixtime, tmp );
			this.posGroup.position.set( tmp.x, tmp.z, - tmp.y );
			this.posGroup.position.multiplyScalar( unit );
			if ( this.orbitQ ) {

				this.posGroup.position.applyQuaternion( this.orbitQ );

			}

		}

		this.computeWorldPosition();

	};

}();

DecoratedPlanet.prototype.getPositionAtTime = function () {

	const tmp = new Vector3();
	return function ( unixtime, pos ) {

		this.planet.getPosition( unixtime, tmp );
		pos.set( tmp.x, tmp.z, - tmp.y );
		pos.multiplyScalar( unit );
		if ( this.orbitQ ) {

			pos.applyQuaternion( this.orbitQ );

		}

	};

}();

DecoratedPlanet.prototype.getWorldPositionAtTime = function ( unixtime, wPos ) {

	this.getPositionAtTime( unixtime, wPos );
	this.group.updateWorldMatrix( true );
	this.group.localToWorld( wPos );
	return wPos;

};

DecoratedPlanet.prototype.getPositionAtTime = function () {

	const tmp = new Vector3();
	return function ( unixtime, wPos ) {

		this.planet.getPosition( unixtime, tmp );
		wPos.set( tmp.x, tmp.z, - tmp.y );
		wPos.multiplyScalar( unit );
		if ( this.orbitQ ) {

			wPos.applyQuaternion( this.orbitQ );

		}

		this.group.updateWorldMatrix( true );
		this.group.localToWorld( wPos );
		return wPos;

	};

}();

DecoratedPlanet.prototype.getSpherical = function () {

	const tmp = new Vector3();

	return function ( unixtime, fromPosition, sph, refPlanet ) {

		this.updatePositionAndRotation( unixtime );
		getPositionInSolarSystem( this.mesh, tmp );
		tmp.sub( fromPosition );
		tmp.applyQuaternion( refPlanet.poleQ );

		sph.setFromVector3( tmp );

		return sph;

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

	const sph = new Spherical();

	return function ( unixtime, fromPosition, out, refPlanet ) {

		out = out || raDeclDist;

		this.getSpherical( unixtime, fromPosition, sph, refPlanet );
		Utils.sphericalToAstro( sph, refPlanet.findLocalRAAN(), out );

		return out;

	};

}();

DecoratedPlanet.prototype.findAscendingNode = function () {

	const stmpRAAN = new Spherical();
	const tmp = new Vector3();
	return function ( normal, node ) {

		let polePlanet = this._parentPlanet || this;
		polePlanet.computeOrbitalPole( undefined, stmpRAAN );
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
			 this === planets.sun ||
			 this === planets.earth_l2 ) {

			// can't compute for earth and moon, so use the barycenter
			planet = planetObjects[ 'earth-moon' ];

		} else if ( this === planets.barycenter ) {

			planet = planetObjects.jupiter;

		}

		let T = julianCenturiesSinceEpoch( unixtime );

		// For moons, we must do all this relative to the moon's
		// reference plane instead of Earth's ecliptic.
		// Should work the same for planets except with earth's
		// ecliptic as the ref plane.

		// RAAN
		let oMega = planet.oMega_0 + planet.oMega_dot * T;

		// Inclination
		let i = planet.i_0 + planet.i_dot * T;

		// Ascending node
		stmpRAAN.set( 1, Math.PI / 2, Utils.radians( oMega ) - Math.PI / 2 );
		tmp.setFromSpherical( stmpRAAN );

		tmp2.copy( Utils.yaxis );
		tmp2.applyAxisAngle( tmp, - Utils.radians( i ) );
		tmp2.applyQuaternion( this.orbitQPole );

		sph.setFromVector3( tmp2 );
		return sph;

	};

}();

DecoratedPlanet.prototype.radiusAtLatLong = function () {

	let tmp = new Vector3();
	return function ( latitude, longitude ) {

		let theta = longitude * Math.PI / 180;
		let phi = Math.PI / 2 - latitude * Math.PI / 180;
		tmp.set(
			Math.sin( phi ) * Math.cos( theta ) * this.planet.eqRadius1 * unit,
			Math.sin( phi ) * Math.sin( theta ) * this.planet.eqRadius2 * unit,
			Math.cos( phi ) * this.planet.polarRadius * unit
		);
		return tmp.length();

	};

}();

DecoratedPlanet.prototype.radiusAtWorldPosition = function () {

	let tmp = new Vector3();
	let sph = new Spherical();
	return function ( wPos ) {

		tmp.copy( wPos );
		this.mesh.worldToLocal( tmp );
		sph.setFromVector3( tmp );
		tmp.set(
			Math.sin( sph.phi ) * Math.cos( sph.theta ) * this.eqRadius1,
			Math.sin( sph.phi ) * Math.sin( sph.theta ) * this.eqRadius2,
			Math.cos( sph.phi ) * this.polarRadius
		);
		return tmp.length();

	};

}();

DecoratedPlanet.prototype.getProportionIlluminated = function () {

	let sunDir = new Vector3();
	let fromDir = new Vector3();
	return function ( fromPos, sunPos ) {

		fromDir.subVectors( fromPos, this.worldPosition ).normalize();
		planets.sun.getWorldPosition( sunDir );
		sunDir.subVectors( sunPos, this.worldPosition ).normalize();

		return ( 1 + sunDir.dot( fromDir ) ) / 2;

	};

}();

DecoratedPlanet.prototype.getRingMeshes = function () {

	let vtrToSun = new Vector3();
	let vtrToCamera = new Vector3();

	return function () {

		if ( ! this.ringMeshes ) return [];

		if ( ! this.dusty ) return this.ringMeshes;

		// Unless the camera is on the opposite side of the planet and
		// of the rings from the sun, filter out the dust rings.

		planets.sun.getWorldPosition( vtrToSun );
		Viewer.createViewer().camera.getWorldPosition( vtrToCamera );

		vtrToSun.sub( this.worldPosition );
		vtrToCamera.sub( this.worldPosition );

		if ( vtrToSun.dot( vtrToCamera ) < 0 &&
			 this.northPoleDir.dot( vtrToCamera ) * this.northPoleDir.dot( vtrToSun ) < 0 ) {

			return this.ringMeshes;

		} else {

			return this.ringMeshes.filter( ringMesh => ! ringMesh.dusty );

		}

	};

}();

DecoratedPlanet.prototype.processIrregularMoon = function () {

	let intersection = new Vector3();
	let localintersection = new Vector3();
	let testintersection = new Vector3();
	let ray = new Ray();
	let testray = new Ray();
	let raycaster = new Raycaster();
	let sphere = new Sphere();
	let testsphere = new Sphere();

	let normal = new Vector3();
	let step1 = new Vector3();
	let step2 = new Vector3();
	let local1 = new Vector3();
	let local2 = new Vector3();
	let tmp = new Vector3();
	let off = new Vector3();
	let cameraPosition = new Vector3();
	let sunCameraPosition = new Vector3();
	//let diff = new Vector3();
	const gridDim = 12;

	return function ( name, sunWorldPosition, moonCtUniform, moonStruct, invMatrix ) {

		let planet = planets[ name ] || moons[ name ];
		//let radius = planet.eqRadius1;
		let mesh = planet.mesh;
		let worldPosition = mesh.getWorldPosition( new Vector3() );

		ray.origin.copy( sunWorldPosition );
		ray.direction.subVectors( worldPosition, sunWorldPosition ).normalize();

		this.getWorldPosition( sphere.center );
		sphere.radius = this.radius;
		// XXX shouldn't it be sunRadius * distance
		let tol = 2.0 * planets.sun.radius / worldPosition.distanceTo( sunWorldPosition );

		if ( Geometry.intersectionPoint( ray, sphere, tol, intersection ) ) {

			raycaster.ray.origin.copy( intersection );
			normal.subVectors( worldPosition, intersection ).normalize();
			if ( normal.x != 0 )
				step1.set( normal.y, - normal.x, 0 ).normalize();
			else
				step1.set( 0, normal.y, - normal.z ).normalize();

			step2.crossVectors( normal, step1 );

			local1.copy( step1 ).add( intersection );
			local2.copy( step2 ).add( intersection );
			planet.updateWorldMatrix( true );
			planet.worldToLocal( local1 );
			planet.worldToLocal( local2 );

			planet.worldToLocal( localintersection.copy( intersection ) );
			local1.sub( localintersection );
			local2.sub( localintersection );

			let a2 = planet.eqRadius1 * planet.eqRadius1;
			let b2 = planet.polarRadius * planet.polarRadius;
			let c = planet.eqRadius2;
			let c2 = c * c;

			for ( let idx = - gridDim; idx < gridDim + 1; idx ++ ) {

				let str = '';
				let code = 0;
				let digit = 1;

				tmp.copy( local1 );
				tmp.multiplyScalar( idx );

				for ( let jdx = - gridDim - 1; jdx < gridDim + 2; jdx ++ ) {

					off.copy( local2 );
					off.multiplyScalar( jdx );
					off.add( tmp );

					if ( off.x * off.x / a2 + off.y * off.y / b2 + off.z * off.z / c2 <
						 gridDim * gridDim / c2 ) {

						code += digit;
						str += 'X';

					} else {

						str += '_';

					}

					digit *= 2;

				}

				moonStruct.data[ gridDim + idx ] = code;

			}

			moonStruct.position.copy( worldPosition );
			moonStruct.step1.copy( step1 );
			moonStruct.step2.copy( step2 );
			moonStruct.step1.add( worldPosition );
			moonStruct.step2.add( worldPosition );
			moonStruct.position.applyMatrix4( invMatrix );
			moonStruct.step1.applyMatrix4( invMatrix );
			moonStruct.step2.applyMatrix4( invMatrix );
			moonStruct.step1.sub( moonStruct.position );
			moonStruct.step2.sub( moonStruct.position );

			moonStruct.scale = c;
			moonCtUniform.value ++;

		}

	};

}();

DecoratedPlanet.getAllRingMeshes = function () {

	return planets.saturn.getRingMeshes().concat( planets.uranus.getRingMeshes() );

};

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
					if ( texture.encoding !== LinearEncoding ) {

						console.log( path, texture.encoding );

					}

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
			loadTexture( textureData.bump );
			if ( textureData.rings ) {

				for ( let idx = 0; idx < textureData.rings.length; idx ++ ) {

					loadTexture( textureData.rings[ idx ].map );
					loadTexture( textureData.rings[ idx ].alphaMap );
					if ( textureData.rings[ idx ].fwdScatterMap )
						loadTexture( textureData.rings[ idx ].fwdScatterMap );
					if ( textureData.rings[ idx ].fwdScatterAlphaMap )
						loadTexture( textureData.rings[ idx ].fwdScatterAlphaMap );

				}

			}

		}

	}

};

DecoratedPlanet.init = function ( parent ) {

	for ( let key in planetObjects ) {

		planets[ key ] = new DecoratedPlanet( planetObjects[ key ] );
		planets[ key ].createPlanetMesh();
		planets[ key ].setParent( parent );

		// planetMeshes is used for raycasting.
		if ( ! planets[ key ].isPseudoplanet ) {

			planetMeshes.push( planets[ key ].mesh );

		}

	}

	for ( let key in moonObjects ) {

		moons[ key ] = new DecoratedPlanet( moonObjects[ key ] );
		moons[ key ].createPlanetMesh();

		// We also need moon meshes for intersections.
		planetMeshes.push( moons[ key ].mesh );

	}

	planets.mars._moons = {
		phobos: moons.phobos,
		deimos: moons.deimos,
	};
	planets.jupiter._moons = {
		thebe: moons.thebe,
		amalthea: moons.amalthea,
		io: moons.io,
		europa: moons.europa,
		ganymede: moons.ganymede,
		callisto: moons.callisto,
	};
	planets.saturn._moons = {
		pan: moons.pan,
		daphnis: moons.daphnis,
		atlas: moons.atlas,
		prometheus: moons.prometheus,
		pandora: moons.pandora,
		janus: moons.janus,
		epimetheus: moons.epimetheus,
		mimas: moons.mimas,
		// methone: moons.methone,
		// anthe: moons.anthe,
		pallene: moons.pallene,
		enceladus: moons.enceladus,
		//dione: moons.dione,
		tethys: moons.tethys,
		rhea: moons.rhea,
		titan: moons.titan,
		iapetus: moons.iapetus,
	};
	planets.uranus._moons = {
		cordelia: moons.cordelia,
		ophelia: moons.ophelia,
		miranda: moons.miranda,
		ariel: moons.ariel,
		umbriel: moons.umbriel,
		titania: moons.titania,
		oberon: moons.oberon,
		margaret: moons.margaret,
	};
	planets.neptune._moons = {
		larissa: moons.larissa,
		proteus: moons.proteus,
		triton: moons.triton,
	};

	for ( let planetKey in planets ) {

		let planet = planets[ planetKey ];
		if ( planet.moons ) {

			for ( let key in planet.moons ) {

				planet.moons[ key ].setParentPlanet( planet );

			}

		}

	}

	innerPlanets.push( planets.mercury );
	innerPlanets.push( planets.venus );
	innerPlanets.push( planets.earth );
	innerPlanets.push( planets.moon );
	innerPlanets.push( planets.mars );
	innerPlanets.push( moons.phobos );
	innerPlanets.push( moons.deimos );

};

let solarSystem = new Group();
solarSystem.name = 'solarSystem';

function getPositionInSolarSystem( obj, local ) {

	obj.parent.updateMatrixWorld( true );
	obj.getWorldPosition( local );
	solarSystem.updateWorldMatrix( true );
	solarSystem.worldToLocal( local );

	return local;

}

function updateSunColor() {

	let alt = DecoratedPlanet.homePlanet === planets.earth ?
		ssettings.get( 'location', 'altitude' ) : 2.0;
	bvToColor( 0.656, 5, alt,
			   planets.sun.mesh.material.color );

}

export default DecoratedPlanet;
export {
	getPositionInSolarSystem,
	j2000obliquity,
	planets,
	moons,
	planetMeshes,
	solarSystem,
	sunBaseBrightness,
	updateSunColor,
};
