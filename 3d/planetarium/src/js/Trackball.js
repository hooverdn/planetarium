/*
 * (MIT License)
 * Copyright © 2020-2021  Douglas N. Hoover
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
	CylinderGeometry,
	Group,
	Mesh,
	MeshBasicMaterial,
	MOUSE,
	OrthographicCamera,
	Quaternion,
	Scene,
	SphereGeometry,
	Spherical,
	Vector3,
} from '../../js/three.js/three.module.js';
import DecoratedPlanet, { planets, moons } from './DecoratedPlanet.js';
import { viewer } from './Viewer.js';
import { ssettings } from './SSettings.js';
import Annotation from './Annotation.js';
import Utils from './Utils.js';
import { clearShowInfoTimeout } from './planetarium.js';
const wPos = new Vector3();
const cameraDir = new Vector3();

const homePlanetColor = 'hsl(240, 100%, 45%)';
const homePlanetOppColor = 'hsl(240, 75%, 35%)';

const northPoleColor = 'hsl(60, 0%, 0%)'; //0xffff00;
const southPoleColor = 'hsl(60, 0%, 8%)'; //0x3f3f00;

const localColor = 'hsl(60, 0%, 100%)'; //0xffff00;
const localOppColor = 'hsl(60, 0%, 45%)'; //0x3f3f00;

const sph = new Spherical();
const northPole = new Vector3();
const orbitalPole = new Vector3();

const equ = {}; // Equatorial coordinates of view.

class Trackball {

	constructor( renderer, controls, render ) {

		this.width = window.innerWidth;
		this.height = window.innerHeight;

		this.controls = controls;
		this.renderer = renderer;
		this.globalRender = render;

		this.scene = new Scene();

		this.trackball =
			new Mesh(
				new SphereGeometry( 50, 32, 16 ),
				new MeshBasicMaterial( {
					color: 0x2f2f2f,
				} )
			);

		const pointerGeometryHome =
			  new SphereGeometry( 51, 16, 3, 0, Math.PI * 2, 0, Math.PI / 20 );
		const pointerGeometryMoon =
			  new SphereGeometry( 51.1, 16, 1, 0, Math.PI * 2, 0, Math.PI / 37 );
		const pointerGeometryParent =
			  new SphereGeometry( 50.5, 16, 4, 0, Math.PI * 2, 0, Math.PI / 17 );
		const pointerGeometrySibling =
			  new SphereGeometry( 50.7, 16, 3, 0, Math.PI * 2, 0, Math.PI / 35 );

		const pointerGeometryPole = pointerGeometryHome;

		const bandGeometry = new CylinderGeometry( 50.1, 50.1, 2, 32, 1, true );

		function createPointerGroup( color, colorDim, pointerGeometry ) {

			const pointer = new Mesh(
				pointerGeometry,
				new MeshBasicMaterial( {
					color: color
				} )
			);
			const pointerDim =
				  colorDim ? new Mesh(
					  pointerGeometry,
					  new MeshBasicMaterial( {
						  color: colorDim
					  } )
				  ) :
				  undefined;

			const group = new Group();

			group.add( pointer );
			pointer.position.set( 0, 0, 0 );

			if ( pointerDim ) {

				group.add( pointerDim );
				pointerDim.position.set( 0, 0, 0 );
				pointerDim.rotation.x = 0;
				pointerDim.rotation.y = 0;
				pointerDim.rotation.z = Math.PI;

			}

			return group;

		}

		this.poleGroup = createPointerGroup( northPoleColor, southPoleColor, pointerGeometryPole );
		let equator = new Mesh(
			bandGeometry,
			new MeshBasicMaterial( {
				color: 0x888800
			} )
		);
		let ecliptic = new Mesh(
			bandGeometry,
			new MeshBasicMaterial( {
				color: 0x880088
			} )
		);
		let prime = new Mesh(
			bandGeometry,
			new MeshBasicMaterial( {
				color: 0x888800
			} )
		);
		prime.rotation.z = Math.PI / 2;

		this.poleGroup.add( equator );
		this.poleGroup.add( ecliptic );
		this.poleGroup.add( prime );

		this.planetGroup = createPointerGroup( homePlanetColor, homePlanetOppColor, pointerGeometryHome );
		this.parentGroup = createPointerGroup( localColor, localOppColor, pointerGeometryParent );

		this.moonGroups = [];
		// 14 = max number of moons of a planet (Saturn).
		for ( let idx = 0; idx < 14; idx ++ ) {

			this.moonGroups.push(
				createPointerGroup( homePlanetColor, undefined, pointerGeometryMoon )
			);

		}

		this.siblingGroups = [];
		// 13 = max number of moons of a planet (Saturn), minus one for home planet.
		for ( let idx = 0; idx < 13; idx ++ ) {

			this.siblingGroups.push(
				createPointerGroup( localColor, undefined, pointerGeometrySibling )
			);

		}

		this.poleGroup.add( this.trackball );

		this.camera = new OrthographicCamera(
			- 60, 60,
			60, - 60,
			1, 500 ); // near and far
		this.camera.position.set( 0, 75, 0 );

		this.scene.add( this.camera );
		this.scene.add( this.poleGroup );
		this.scene.add( this.planetGroup );

		this.camera.lookAt( this.poleGroup.position );
		this.camera.rotation.z = Math.PI / 2;

		const self = this;
		function setPlanet( planetName ) {

			planetName = planetName || ssettings.get( 'location', 'planet' );
			self.scene.clear();
			self.scene.add( self.poleGroup );
			self.scene.add( self.planetGroup );

			const planet = planets[ planetName ] || moons[ planetName ];
			self.homePlanet = planet;
			let parentPlanet = planet.parentPlanet;
			if ( planet !== planets.sun && ! parentPlanet ) {

				parentPlanet = planets.sun;

			}

			if ( parentPlanet ) {

				parentPlanet.computeOrbitalPole( undefined, sph );

			} else {

				planet.computeOrbitalPole( undefined, sph );

			}

			orbitalPole.setFromSpherical( sph );
			northPole.setFromSpherical( planet.northPole );

			const poleAngle = - Utils.yaxis.angleTo( northPole );
			self.poleGroup.children[ 0 ].rotation.z = poleAngle;
			self.poleGroup.children[ 1 ].rotation.z = Math.PI + poleAngle;
			equator.rotation.z = poleAngle;
			ecliptic.rotation.z = - Utils.yaxis.angleTo( orbitalPole );
			prime.rotation.z = Math.PI / 2 + poleAngle;

			self.poleGroup.updateWorldMatrix( true, true );

			if ( parentPlanet ) {

				self.scene.add( self.parentGroup );
				self.siblings =
					( parentPlanet.name === 'Earth' ?
					  {} :
					  parentPlanet.name === 'Sun' ?
					  planets :
					  ( parentPlanet.moons || [] ) );

			} else {

				self.siblings = {};

			}

			self.moons =
				( self.homePlanet.name === 'Earth' ?
				  { 'moon': planets.moon } :
				  self.homePlanet.name === 'Sun' ?
				  planets :
				  ( self.homePlanet.moons || [] ) );

			let idx = 0;
			for ( let siblingName in self.siblings ) {

				if ( siblingName !== 'sun' && siblingName !== 'moon' ) {

					const sibling = self.siblings[ siblingName ];
					if ( ! sibling.isPseudoplanet && sibling !== self.homePlanet ) {

						self.scene.add( self.siblingGroups[ idx ++ ] );

					}

				}

			}

			idx = 0;
			for ( let moonName in self.moons ) {

				if ( moonName !== 'sun' &&
					 ! self.moons[ moonName ].isPseudoplanet ) {

					self.scene.add( self.moonGroups[ idx ++ ] );

				}

			}

		}

		setPlanet( ssettings.get( 'location', 'planet' ) );

		ssettings.addListener( 'location', 'planet', setPlanet );
		ssettings.addListener( 'location', 'restore', setPlanet );


		viewer.addViewListener( function () {

			self.positionPointers();

		} );

	}

	positionPointers() {

		this.positionNorthPointer();

		if ( DecoratedPlanet.homePlanet ) {

			this.positionPlanetGroup( DecoratedPlanet.homePlanet, this.planetGroup );

			let parentPlanet = DecoratedPlanet.homePlanet.parentPlanet;
			if ( DecoratedPlanet.homePlanet !== planets.sun && ! parentPlanet ) {

				parentPlanet = planets.sun;

			}

			if ( parentPlanet ) {

				this.positionPlanetGroup( parentPlanet, this.parentGroup );

			}

			if ( this.siblings ) {

				let idx = 0;
				for ( let siblingName in this.siblings ) {

					if ( siblingName !== 'sun' && siblingName !== 'moon' ) {

						const sibling = this.siblings[ siblingName ];
						if ( sibling !== this.homePlanet ) {

							this.positionPlanetGroup( sibling, this.siblingGroups[ idx ++ ] );

						}

					}

				}

			}

			if ( this.moons ) {

				let idx = 0;
				for ( let moonName in this.moons ) {

					if ( moonName !== 'sun' ) {

						const moon = this.moons[ moonName ];
						this.positionPlanetGroup( moon, this.moonGroups[ idx ++ ] );

					}

				}

			}

		}

	}

	render() {

		viewer.camera.updateWorldMatrix( true );

		let dim = Math.min( 110, Math.max( this.width, this.height ) * 0.12 );
		this.renderer.setViewport( 0, this.height - dim, dim, dim );
		this.renderer.render( this.scene, this.camera );
		this.renderer.setViewport( 0, 0, this.width, this.height );

	}

	positionNorthPointer() {

		// Get "real" camera location releative to planet and set our
		// camera location to be the same.
		if ( viewer && DecoratedPlanet.homePlanet ) {

			viewer.getViewEquatorial( equ );

			this.poleGroup.rotation.reorder( 'YXZ' );
			this.poleGroup.rotation.z = 0;
			this.poleGroup.rotation.x =
				- Math.PI / 2 + Utils.radians( equ.decl );
			this.poleGroup.rotation.y =
				Math.PI / 2 - Utils.radians( equ.bearing );

			this.poleGroup.rotateOnAxis( Utils.yaxis, Utils.radians( equ.ra ) );

		}

	}

	positionPointer( pos, group ) {

		viewer.camera.worldToLocal( pos );
		pos.normalize();

		cameraDir.copy( Utils.zaxis ).multiplyScalar( - 1 );

		group.rotation.reorder( 'YXZ' );
		group.rotation.z = 0;

		group.rotation.x = cameraDir.angleTo( pos );
		group.rotation.y =
			Math.PI +
			Math.atan2( pos.dot( Utils.yaxis ), pos.dot( Utils.xaxis ) );

	}

	positionPlanetGroup( planet, group ) {

		planet.updateWorldMatrix( true );
		planet.getWorldPosition( wPos );
		this.positionPointer( wPos, group );

	}

	onWindowResize( width, height ) {

		this.width = width;
		this.height = height;

	}


	addMouseListener() {

		const domElement = this.renderer.domElement;
		const self = this;
		const start = new Vector3();
		const end = new Vector3();
		const mouseq = new Quaternion();

		domElement.addEventListener( 'mousedown', mousedown, { passive: false } );
		domElement.addEventListener( 'touchstart', touchstart, { passive: true } );
		//domElement.addEventListener( 'click', dropEvent, { passive: false } );

		// function dropEvent( event ) {

		// 	const point = getIntersectionPoint( event.clientX, event.clientY, start );

		// 	if ( point === undefined ) return;

		// 	event.stopPropagation();
		// 	self.controls.disable();

		// }

		/*
		 *  Listeners to make trackball control viewer camera.
		 */
		function mousedown( event ) {

			if ( ! ssettings.get( 'information', 'trackball' ) ) return;
			if ( event.button != MOUSE.LEFT ) return;

			const point = getIntersectionPoint( event.clientX, event.clientY, start );

			if ( point === undefined ) return;

			event.stopPropagation();
			self.controls.disable();

			domElement.addEventListener( 'mousemove', mousemove, { passive: false } );
			domElement.addEventListener( 'mouseup', mouseup, { passive: false } );
			domElement.addEventListener( 'mouseout', mouseup, { passive: false } );

			// if ( ssettings.get( 'information', 'crosshairs' ) ) {

			// 	let crosshairs = document.getElementById( 'crosshairs' );
			// 	if ( crosshairs ) crosshairs.style.display = 'block';

			// }

		}

		function mouseup( event ) {

			if ( event.button != MOUSE.LEFT ) return;

			// let crosshairs = document.getElementById( 'crosshairs' );
			// if ( crosshairs ) crosshairs.style.display = 'none';

			self.positionPointers();

			// IE needs the parameter for remove to work.
			domElement.removeEventListener( 'mousemove', mousemove, { passive: false } );
			domElement.removeEventListener( 'mouseup', mouseup, { passive: false } );
			domElement.removeEventListener( 'mouseout', mouseup, { passive: false } );

			// Avoid jerk after mouseup.
			self.globalRender();

			self.controls.enable();

		}

		function mousemove( event ) {

			if ( ! ssettings.get( 'information', 'trackball' ) ) return;

			const point = getIntersectionPoint( event.clientX, event.clientY, end );

			if ( point === undefined ) {

				mouseup( event );
				return;

			}

			event.preventDefault();
			event.stopPropagation();
			clearShowInfoTimeout();

			// 1 == primary button
			if ( event.buttons !== 1 ) return;

			Annotation.annotate( 'Trackball left mouse drag', 'quickfade' );

			mouseq.setFromUnitVectors( start, end );
			viewer.cameraWorldQuaternion.multiply( mouseq.conjugate() );
			viewer.setCameraRotationByWorldQuaternion( viewer.cameraWorldQuaternion );
			viewer.computePlanetToCameraQuaternion();

			// Make the camera rotation take place immediately.
			viewer.saveViewElements();

			start.copy( end );

		}

		function getIntersectionPoint( clientX, clientY, point ) {

			let rect = domElement.getBoundingClientRect();
			let x = clientX - rect.left - 60;
			let y = clientY - rect.top - 60;
			let rsq = x * x + y * y;

			if ( rsq <= 2500 ) {

				point.x = - x;
				point.y = y;
				point.z = Math.sqrt( 2500 - rsq );

				return point.normalize();

			} else {

				return undefined;

			}

		}

		function touchstart( event ) {

			if ( ! ssettings.get( 'information', 'trackball' ) ) return;

			switch ( event.touches.length ) {

			case 1:

				const point = getIntersectionPoint(
					event.touches[ 0 ].clientX,
					event.touches[ 0 ].clientY,
					start
				);
				if ( point === undefined ) return;

				event.stopPropagation();
				self.controls.disable();

				domElement.addEventListener( 'touchmove', touchmove, { passive: false } );
				domElement.addEventListener( 'touchend', touchend, { passive: false } );

				let crosshairs = document.getElementById( 'crosshairs' );
				if ( crosshairs ) crosshairs.style.display = 'block';

				break;

			default:
				break;

			}

		}

		function touchend() {

			let crosshairs = document.getElementById( 'crosshairs' );
			if ( crosshairs ) crosshairs.style.display = 'none';

			self.positionPointers();

			// IE needs the parameter for remove to work.
			domElement.removeEventListener( 'touchmove', touchmove, { passive: false } );
			domElement.removeEventListener( 'touchend', touchend, { passive: false } );

			// Avoid jerk after mouseup.
			self.globalRender();

			self.controls.enable();

		}

		function touchmove( event ) {

			switch ( event.touches.length ) {

			case 1:

				Annotation.annotate( 'Trackball one-finger drag' );
				const point = getIntersectionPoint(
					event.touches[ 0 ].clientX,
					event.touches[ 0 ].clientY,
					end
				);
				if ( point === undefined ) {

					touchend( event );
					return;

				}

				event.preventDefault();
				event.stopPropagation();

				mouseq.setFromUnitVectors( start, end );
				viewer.cameraWorldQuaternion.multiply( mouseq.conjugate() );
				viewer.setCameraRotationByWorldQuaternion( viewer.cameraWorldQuaternion );
				viewer.computePlanetToCameraQuaternion();

				// Make the camera rotation take place immediately.
				viewer.saveViewElements();

				start.copy( end );
				break;

			default:
				break;

			}

		}

	}

}

export default Trackball;
