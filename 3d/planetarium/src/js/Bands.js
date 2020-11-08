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
	BackSide,
	Group,
	CylinderBufferGeometry,
	Mesh,
	MeshBasicMaterial,
	Spherical,
	Vector3,
} from '../../js/three.js/three.module.js';

import { ssettings, } from './SSettings.js';
import { unit, distance } from './Star.js';
import { planets, moons } from './DecoratedPlanet.js';
import Utils from './Utils.js';

/**
 *  A class to help manage lines of longitude and latitude and the ecliptic.
 */
class Bands {

	/**
	 *  Instead of isMobile it should be something about physical screen size.
	 */
	constructor( parent, isMobile ) {

		this.parent = parent;
		this._bandGroup = new Group();
		this.visible = false;
		this.bandwidth = 1400 * unit; //isMobile ? 1400 * unit : 850 * unit;
		this.bandGeom =
			new CylinderBufferGeometry( 1, 1, this.bandwidth, 128, 1, true );

		this._createBands();
		this._createEcliptic();

		Bands.bands = this;

	}

	setVisible( visible ) {

		if ( visible && ! this.visible ) {

			this.parent.add( this._bandGroup );
			this.parent.add( this._eclipticMesh );
			if ( this._isMoon ) this.parent.add( this._moonEclipticMesh );
			// For debugging
			// this.parent.add( this._earthEcliptic );

		} else if ( ! visible && this.visible ) {

			this.parent.remove( this._bandGroup );
			this.parent.remove( this._eclipticMesh );
			this.parent.remove( this._moonEclipticMesh );
			// For debugging
			//this.parent.remove( this._earthEcliptic );

		}
		this.visible = visible;
		ssettings.set( 'decoration', 'lines', visible );

	}

	static _zoomBand( zoom, band ) {

		band.scale.copy( band.bands_baseScale );
		band.scale.y /= zoom;

	}

	setZoom( zoom ) {

		let bands = this._bandGroup.children;
		let len = bands.length;

		for ( let idx = 0; idx < len; idx ++ ) {

			Bands._zoomBand( zoom, bands[ idx ] );

		}

		Bands._zoomBand( zoom, this._eclipticMesh );
		Bands._zoomBand( zoom, this._moonEclipticMesh );

	}

	_createBands() {

		var bandMaterial = new MeshBasicMaterial( {
			color: 0x080808,
			transparent: false,
			side: BackSide,
		} );
		// Equator and 0, and 180 degree meridians are special and get
		// a special color.
		var specialBandMaterial = new MeshBasicMaterial( {
			color: 0x222200,
			transparent: false,
			side: BackSide,
		} );

		// lines of longitude
		// 0 and 180 degrees
		let band = this._createBand( Bands.radius,
									 Math.PI / 2, 0,
									 specialBandMaterial );
		band.bands_baseScale = band.scale.clone();
		this._bandGroup.add( band );

		for ( var idx = 15; idx < 180; idx += 15 ) {

			band = this._createBand( Bands.radius,
									 Math.PI / 2, idx * Math.PI / 180,
									 bandMaterial );
			band.bands_baseScale = band.scale.clone();
			this._bandGroup.add( band );

		}

		// Lines of latitude.
		// We expect only one call, so, so no closure.
		const latPos = new Vector3();
		for ( var idx = 1; idx < 18; idx ++ ) {

			var phi = idx * Math.PI / 18;
			band = this._createBand(
				Bands.radius * Math.sin( phi ), 0, 0,
				idx == 9 ? specialBandMaterial : bandMaterial,
				latPos.set( 0, Bands.radius * Math.cos( phi ), 0 )
			);
			band.scale.y /= Math.sin( phi );
			band.bands_baseScale = band.scale.clone();
			this._bandGroup.add( band );

		}

		// For debugging
		// var earthEclipticMaterial = new MeshBasicMaterial( {
		// 	color: 0x001100,
		// 	transparent: false,
		// 	side: BackSide,
		// } );
		// this._earthEcliptic =
		//     this._createBand( Bands.radius, 0, 0, earthEclipticMaterial );
		// this._earthEcliptic.rotation.x = Utils.radians( j2000obliquity );

	}

	_createBand( radius, phi, theta, material, position ) {

		var mesh = new Mesh( this.bandGeom, material );
		mesh.rotation.set( 0, theta - Math.PI / 2, phi );
		mesh.scale.set( radius, 1, radius );
		if ( position ) {

			mesh.position.copy( position );

		} else {

			mesh.position.set( 0, 0, 0 );

		}
		return mesh;

	}

	_createEcliptic() {

		var eclipticMaterial = new MeshBasicMaterial( {
			color: 0x300030,
			transparent: false,
			side: BackSide,
		} );

		// Put ecliptic inside lines of lat and long.
		this._eclipticMesh =
			this._createBand( Bands.radius * 0.99, 0, 0, eclipticMaterial );
		this._eclipticMesh.bands_baseScale = this._eclipticMesh.scale.clone();


		var moonEclipticMaterial = new MeshBasicMaterial( {
			color: 0x106010,
			transparent: false,
			side: BackSide,
		} );

		// Put ecliptic inside lines of lat and long.
		this._moonEclipticMesh =
			this._createBand( Bands.radius * 0.98, 0, 0, moonEclipticMaterial );
		this._moonEclipticMesh.bands_baseScale = this._moonEclipticMesh.scale.clone();

	}

	// Rotate bands around an axis, which will normally be the planet's axis
	rotateBands( axis, angle ) {

		this._bandGroup.rotateOnAxis( Utils.yaxis, angle );

	}

	orientBands( phi, theta ) {

		this._bandGroup.rotation.set( 0, theta + Math.PI / 2, phi );
		this._bandGroup.updateMatrixWorld();

	}

	orientEcliptic( phi, theta ) {

		this._eclipticMesh.rotation.set( 0, theta + Math.PI / 2, phi );

	}

	orientMoonEcliptic( phi, theta ) {

		this._moonEclipticMesh.rotation.set( 0, theta + Math.PI / 2, phi );

	}

}

Bands.prototype.setPlanet = function () {

	const sph = new Spherical();
	const axis = new Vector3();
	const node = new Vector3();

	return function ( planet ) {

		if ( typeof planet === 'string' ) {

			planet = planets[ planet ] || moons[ planet ];

		}
		let northPole = planet.northPole;
		planet.findAscendingNode( northPole, node );
		this.orientBands( northPole.phi, northPole.theta );
		this.orientEcliptic( sph.phi, sph.theta );
		planet.computeOrbitalPole( undefined, sph );
		if ( planet.parentPlanet ) {

			this.orientMoonEcliptic( sph.phi, sph.theta );
			planet.parentPlanet.computeOrbitalPole( undefined, sph );
			this._isMoon = true;
			this.parent.add( this._moonEclipticMesh );

		} else {

			this._isMoon = false;
			this.parent.remove( this._moonEclipticMesh );

		}
		this.orientEcliptic( sph.phi, sph.theta );
		this._bandGroup.worldToLocal( node );
		sph.setFromVector3( node );
		this.rotateBands( axis, sph.theta - Math.PI / 2 );

	};

}();

Bands.radius = distance * 1.9;


export default Bands;
