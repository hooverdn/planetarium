
import {

	BackSide,
	Group,
	TubeBufferGeometry,
	LineCurve3,
	Mesh,
	MeshBasicMaterial,
	//Spherical,
	Vector3,

} from 'three.js';

import Utils from './Utils.js';

import { unit, distance } from './Star.js';

let p1 = Utils.yaxis.clone().multiplyScalar( - 300 * unit );
let p2 = Utils.yaxis.clone().multiplyScalar( 300 * unit );

let radius = distance * 1.2;

let tubeGeom = new TubeBufferGeometry(
	new LineCurve3( p1, p2 ),
	1, 1, 64
);

//let tmp = new Vector3();
//let sph = new Spherical();

/**
 *  A class to help manage lines of longitude and latitude and the ecliptic.
 */
class Bands {

	constructor( parent ) {

		this.parent = parent;
		this._bandGroup = new Group();
		this.visible = false;

		this._createBands();
		this._createEcliptic();

	}

	setVisible( visible ) {

		if ( visible && ! this.visible ) {

			this.parent.add( this._bandGroup );
			this.parent.add( this._eclipticMesh );
			// For debugging
			// this.parent.add( this._earthEcliptic );

		} else if ( ! visible && this.visible ) {

			this.parent.remove( this._bandGroup );
			this.parent.remove( this._eclipticMesh );
			// For debugging
			//this.parent.remove( this._earthEcliptic );

		}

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
			color: 0x111100,
			transparent: false,
			side: BackSide,
		} );

		// lines of longitude
		// 0 and 180 degrees
		let band = this._createBand( radius,
									 Math.PI / 2, 0,
									 specialBandMaterial );
		this._bandGroup.add( band );

		for ( var idx = 15; idx < 180; idx += 15 ) {

			band = this._createBand( radius,
									 Math.PI / 2, idx * Math.PI / 180,
									 bandMaterial );
			this._bandGroup.add( band );

		}

		// lines of latitude
		for ( var idx = 1; idx < 18; idx ++ ) {

			var phi = idx * Math.PI / 18;
			band = this._createBand( radius * Math.sin( phi ), 0, 0,
									 idx == 9 ? specialBandMaterial : bandMaterial,
									 new Vector3( 0, radius * Math.cos( phi ), 0 ) );
			band.scale.y /= Math.sin( phi );
			this._bandGroup.add( band );

		}

		// For debugging
		// var earthEclipticMaterial = new MeshBasicMaterial( {
		// 	color: 0x001100,
		// 	transparent: false,
		// 	side: BackSide,
		// } );
		// this._earthEcliptic = this._createBand( radius, 0, 0, earthEclipticMaterial );
		// this._earthEcliptic.rotation.x = Utils.radians( j2000obliquity );

	}

	_createBand( radius, phi, theta, material, position ) {

		var mesh = new Mesh( tubeGeom, material );
		mesh.scale.set( radius, 1, radius );
		if ( position ) {

			mesh.position.copy( position );

		}
		mesh.rotation.set( 0, theta - Math.PI / 2, phi );
		return mesh;

	}

	_createEcliptic() {

		var eclipticMaterial = new MeshBasicMaterial( {
			color: 0x110011,
			transparent: false,
			side: BackSide,
		} );

		this._eclipticMesh = this._createBand( radius, 0, 0, eclipticMaterial );

	}

	orientBands( phi, theta ) {

		console.log( 'orientBands ' + Utils.degrees( phi ) + ', ' + Utils.degrees( theta ) );
		//sph.set( 1, phi, theta );
		//tmp.setFromSpherical( sph );
		//Utils.getQuaternion( Utils.origin, tmp, Utils.yaxis, this._bandGroup.quaternion );
		this._bandGroup.rotation.set( 0, theta + Math.PI / 2, phi );

	}

	orientEcliptic( phi, theta ) {

		console.log( 'orientEcliptic ' + Utils.degrees( phi ) + ', ' + Utils.degrees( theta ) );
		//sph.set( 1, phi, theta );
		//tmp.setFromSpherical( sph );
		//Utils.getQuaternion( Utils.origin, tmp, Utils.yaxis, this._eclipticMesh.quaternion );
		this._eclipticMesh.rotation.set( 0, theta - Math.PI / 2, - phi );

	}

}

export default Bands;
