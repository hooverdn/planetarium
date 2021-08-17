/*
 * (MIT License)
 * Copyright © 2017-2021  Douglas N. Hoover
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
	Mesh,
	MeshBasicMaterial,
	TextGeometry,
} from '../../js/three.js/three.module.js';

import Utils from './Utils.js';

class DirectionText {

	constructor( font, group ) {

		const material = new MeshBasicMaterial( {
			color: 0x444444,
			transparent: true,
			opacity: 0.5,
		} );

		let sqrt2 = Math.sqrt( 2 );

		const tgE = new TextGeometry( 'E', {
			font: font,
			size: 0.001,
			height: 0.001,
		} );
		const tmE = new Mesh( tgE, material );
		tmE.position.x = - 0.00035;
		tmE.position.y = 0.001;
		tmE.position.z = - 0.05;
		tmE.lookAt( Utils.origin ); //this.camera.position );
		group.add( tmE );

		const tgNE = new TextGeometry( 'NE', {
			font: font,
			size: 0.001,
			height: 0.001,
		} );
		const tmNE = new Mesh( tgNE, material );
		// for tmNE, tmNW, tmSE, tmSW, we should probably adjust x and
		// z together
		tmNE.position.x = - 0.0515 / sqrt2;
		tmNE.position.y = - 0.00;
		tmNE.position.z = - 0.05 / sqrt2;
		tmNE.lookAt( Utils.origin );
		group.add( tmNE );

		const tgN = new TextGeometry( 'N', {
			font: font,
			size: 0.001,
			height: 0.001,
		} );
		const tmN = new Mesh( tgN, material );
		tmN.position.x = - 0.05;
		tmN.position.y = - 0.00;
		tmN.position.z = 0.0004;
		tmN.lookAt( Utils.origin );
		group.add( tmN );

		const tgNW = new TextGeometry( 'NW', {
			font: font,
			size: 0.001,
			height: 0.001,
		} );
		const tmNW = new Mesh( tgNW, material );
		tmNW.position.x = - 0.0477 / sqrt2;
		tmNW.position.y = - 0.00;
		tmNW.position.z = 0.05 / sqrt2;
		tmNW.lookAt( Utils.origin );
		group.add( tmNW );

		const tgW = new TextGeometry( 'W', {
			font: font,
			size: 0.001,
			height: 0.001,
		} );
		const tmW = new Mesh( tgW, material );
		tmW.position.x = 0.0007;
		tmW.position.y = - 0.00;
		tmW.position.z = 0.05;
		tmW.lookAt( Utils.origin );
		group.add( tmW );

		const tgSW = new TextGeometry( 'SW', {
			font: font,
			size: 0.001,
			height: 0.001,
		} );
		const tmSW = new Mesh( tgSW, material );
		tmSW.position.x = 0.05215 / sqrt2;
		tmSW.position.y = - 0.00;
		tmSW.position.z = 0.05 / sqrt2;
		tmSW.lookAt( Utils.origin );
		group.add( tmSW );

		const tgS = new TextGeometry( 'S', {
			font: font,
			size: 0.001,
			height: 0.001,
		} );
		const tmS = new Mesh( tgS, material );
		tmS.position.x = 0.05;
		tmS.position.y = - 0.00;
		tmS.position.z = - 0.0003;
		tmS.lookAt( Utils.origin );
		group.add( tmS );

		const tgSE = new TextGeometry( 'SE', {
			font: font,
			size: 0.001,
			height: 0.001,
		} );
		const tmSE = new Mesh( tgSE, material );
		tmSE.position.x = 0.0479 / sqrt2;
		tmSE.position.y = - 0.00;
		tmSE.position.z = - 0.05 / sqrt2;
		tmSE.lookAt( Utils.origin );
		group.add( tmSE );

		const nameGeom = new TextGeometry(
			'\u0394\u039F\u0393\u039F\u03A5\u039B\u0397\u03A3', {
				font: font,
				size: 0.00065,
				height: 0.0003,
			} );
		const nameMesh = new Mesh( nameGeom, material );
		nameMesh.position.x = - 0.0024;
		nameMesh.position.y = - 0.0002;
		nameMesh.position.z = - 0.05;
		nameMesh.lookAt( Utils.origin );
		group.add( nameMesh );

	}

	static create( font, group ) {

		DirectionText.instance = new DirectionText( font, group );

	}

}


export default DirectionText;
