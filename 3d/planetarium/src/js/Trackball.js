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
	ConeBufferGeometry,
	Group,
	Mesh,
	MeshBasicMaterial,
	OrthographicCamera,
	Scene,
	SphereBufferGeometry,
} from '../../js/three.js/three.module.js';
import DecoratedPlanet from './DecoratedPlanet.js';
import { viewer } from './Viewer.js';
import { ssettings } from './SSettings.js';

class Trackball {

	constructor( renderer ) {

		this.width = window.innerWidth;
		this.height = window.innerHeight;

		this.renderer = renderer;

		this.renderer.setViewport( 0, this.height - 200, 200, 200 );
		this.scene = new Scene();

		this.trackball =
			new Mesh(
				new SphereBufferGeometry( 50, 32, 16 ),
				new MeshBasicMaterial( {
					color: 0x1f1f1f,
					transparent: true,
					opacity: 0.55,
				} )
			);

		const pointerGeometry = new ConeBufferGeometry( 10, 6, 16 );
		this.northPointer = new Mesh(
			pointerGeometry,
			new MeshBasicMaterial( {
				color: 0xffff00,
				transparent: true,
				opacity: 0.55,
			} )
		);
		this.planetPointer = new Mesh(
			pointerGeometry, new MeshBasicMaterial( {
				color: 0x00ffff,
				transparent: true,
				opacity: 0.55,
			} )
		);
		this.group = new Group();
		this.group.add( this.trackball );

		this.group.add( this.northPointer );
		this.northPointer.position.set( 0, 53, 0 );

		this.planetPointerGroup = new Group();
		this.planetPointerGroup.add( this.planetPointer );
		this.planetPointer.position.set( 0, 53, 0 );
		this.planetPointerGroup.position.set( 0, 0, 0 );

		this.camera = new OrthographicCamera(
			- 100, 100,
			100, - 100,
			1, 500 ); // near and far
		this.camera.position.set( 0, 75, 0 );
		//this.group.add( this.camera );

		this.scene.add( this.camera );
		this.scene.add( this.group );
		this.scene.add( this.planetPointerGroup );
		this.group.position.set( 0, 0, 0 );
		this.camera.lookAt( this.group.position );
		this.camera.rotation.z = Math.PI / 2;

		//this.positionNorthPointer();
		const self = this;
		viewer.addViewListener( function () {

			self.positionNorthPointer();
			self.positionPlanetPointer();

		} );

	}

	render() {

		this.renderer.setViewport( 0, this.height - 200, 200, 200 );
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
				3 * Math.PI / 2 - ssettings.get( 'view', 'elevation' ) * Math.PI / 180;
			this.planetPointerGroup.rotation.y =
				- Math.PI / 2 - ssettings.get( 'view', 'roll' ) * Math.PI / 180;

		}

	}

	onWindowResize( width, height ) {

		this.width = width;
		this.height = height;

	}

}

export default Trackball;
