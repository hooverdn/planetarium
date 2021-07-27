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
	CircleBufferGeometry,
	Group,
	Mesh,
	MeshBasicMaterial,
	MOUSE,
	OrthographicCamera,
	Quaternion,
	Scene,
	SphereBufferGeometry,
	Vector3,
} from '../../js/three.js/three.module.js';
import DecoratedPlanet from './DecoratedPlanet.js';
import { viewer } from './Viewer.js';
import { ssettings } from './SSettings.js';
import Annotation from './Annotation.js';
import Utils from './Utils.js';
const vtrToParent = new Vector3();
const cameraDir = new Vector3();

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
				new SphereBufferGeometry( 50, 32, 16 ),
				new MeshBasicMaterial( {
					color: 0x1f1f1f,
				} )
			);

		const pointerGeometry = new CircleBufferGeometry( 8, 16 );
		this.northPointer = new Mesh(
			pointerGeometry,
			new MeshBasicMaterial( {
				color: 0xffff00,
			} )
		);
		this.southPointer = new Mesh(
			pointerGeometry,
			new MeshBasicMaterial( {
				color: 0x3f3f00,
			} )
		);
		this.planetPointer = new Mesh(
			pointerGeometry, new MeshBasicMaterial( {
				color: 0x00ffff,
			} )
		);
		this.zenithPointer = new Mesh(
			pointerGeometry, new MeshBasicMaterial( {
				color: 0x003f3f,
			} )
		);
		this.parentPointer = new Mesh(
			pointerGeometry, new MeshBasicMaterial( {
				color: 0xff00ff,
			} )
		);
		this.awayPointer = new Mesh(
			pointerGeometry, new MeshBasicMaterial( {
				color: 0x3f003f,
			} )
		);
		this.group = new Group();
		this.group.add( this.trackball );

		this.group.add( this.northPointer );
		this.group.add( this.southPointer );
		this.northPointer.position.set( 0, 50.1, 0 );
		this.southPointer.position.set( 0, - 50.1, 0 );
		this.northPointer.rotation.x -= Math.PI / 2;
		this.southPointer.rotation.x += Math.PI / 2;

		this.planetPointerGroup = new Group();
		this.planetPointerGroup.add( this.planetPointer );
		this.planetPointerGroup.add( this.zenithPointer );
		this.planetPointer.position.set( 0, 50.1, 0 );
		this.zenithPointer.position.set( 0, - 50.1, 0 );
		this.planetPointer.rotation.x -= Math.PI / 2;
		this.zenithPointer.rotation.x += Math.PI / 2;
		this.planetPointerGroup.position.set( 0, 0, 0 );

		this.parentPointerGroup = new Group();
		this.parentPointerGroup.add( this.parentPointer );
		this.parentPointerGroup.add( this.awayPointer );
		this.parentPointer.position.set( 0, 50.1, 0 );
		this.awayPointer.position.set( 0, - 50.1, 0 );
		this.parentPointer.rotation.x -= Math.PI / 2;
		this.awayPointer.rotation.x += Math.PI / 2;
		this.parentPointerGroup.position.set( 0, 0, 0 );


		this.camera = new OrthographicCamera(
			- 60, 60,
			60, - 60,
			1, 500 ); // near and far
		this.camera.position.set( 0, 75, 0 );

		this.scene.add( this.camera );
		this.scene.add( this.group );
		this.scene.add( this.planetPointerGroup );
		this.scene.add( this.parentPointerGroup );
		this.group.position.set( 0, 0, 0 );
		this.camera.lookAt( this.group.position );
		this.camera.rotation.z = Math.PI / 2;

		const self = this;
		viewer.addViewListener( function () {

			self.positionNorthPointer();
			self.positionPlanetPointer();
			self.positionParentPointer();

		} );

	}

	render() {

		this.renderer.setViewport( 0, this.height - 120, 120, 120 );
		this.renderer.render( this.scene, this.camera );
		this.renderer.setViewport( 0, 0, this.width, this.height );

	}

	positionNorthPointer() {

		// Get "real" camera location releative to planet and set our
		// camera location to be the same.
		if ( viewer && DecoratedPlanet.homePlanet ) {

			this.group.rotation.reorder( 'YXZ' );
			this.group.rotation.z = 0;
			this.group.rotation.x =
				- Math.PI / 2 + ssettings.get( 'view', 'declination' ) * Math.PI / 180;
			this.group.rotation.y =
				Math.PI / 2 - ssettings.get( 'view', 'bearing' ) * Math.PI / 180;

		}

	}

	positionPlanetPointer() {

		if ( viewer && DecoratedPlanet.homePlanet ) {

			this.planetPointerGroup.rotation.reorder( 'YXZ' );
			this.planetPointerGroup.rotation.z = 0;
			this.planetPointerGroup.rotation.x =
				- Math.PI / 2 - ssettings.get( 'view', 'elevation' ) * Math.PI / 180;
			this.planetPointerGroup.rotation.y =
				- Math.PI / 2 - ssettings.get( 'view', 'roll' ) * Math.PI / 180;

		}

	}

	positionParentPointer() {

		const parentPlanet = DecoratedPlanet.getParentPlanet( DecoratedPlanet.homePlanet );

		if ( parentPlanet ) {

			this.scene.add( this.parentPointerGroup );

			parentPlanet.updateWorldMatrix( true );
			parentPlanet.getWorldPosition( vtrToParent );
			viewer.camera.updateWorldMatrix( true );
			viewer.camera.worldToLocal( vtrToParent );
			vtrToParent.normalize();

			cameraDir.copy( Utils.zaxis ).multiplyScalar( - 1 );

			this.parentPointerGroup.rotation.reorder( 'YXZ' );
			this.parentPointerGroup.rotation.z = 0;

			this.parentPointerGroup.rotation.x = cameraDir.angleTo( vtrToParent );
			this.parentPointerGroup.rotation.y =
				Math.PI +
				Math.atan2( vtrToParent.dot( Utils.yaxis ), vtrToParent.dot( Utils.xaxis ) );

		} else {

			this.scene.remove( this.parentPointerGroup );

		}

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
		domElement.addEventListener( 'touchstart', touchstart, { passive: false } );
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

		}

		function mouseup( event ) {

			if ( event.button != MOUSE.LEFT ) return;

			self.positionNorthPointer();
			self.positionPlanetPointer();
			self.positionParentPointer();

			// IE needs the parameter for remove to work.
			domElement.removeEventListener( 'mousemove', mousemove, { passive: false } );
			domElement.removeEventListener( 'mouseup', mouseup, { passive: false } );
			domElement.removeEventListener( 'mouseout', mouseup, { passive: false } );

			// Avoid jerk after mouseup.
			self.globalRender();

			self.controls.enable();

		}

		function mousemove( event ) {

			if ( event.button != MOUSE.LEFT ) return;

			event.preventDefault();
			event.stopPropagation();

			Annotation.annotate( 'Left mouse drag', 'quickfade' );
			const point = getIntersectionPoint( event.clientX, event.clientY, end );
			if ( point === undefined ) {

				mouseup( event );
				return;

			}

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
				break;

			default:
				break;

			}

		}

		function touchend() {

			self.positionNorthPointer();
			self.positionPlanetPointer();
			self.positionParentPointer();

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
