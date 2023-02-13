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
	CanvasTexture,
	Color,
	FrontSide,
	PlaneGeometry,
} from '../../js/three.js/three.module.js';

import Text from './Text.js';
import Utils from './Utils.js';
import { distance } from './Star.js';

const stringAscends = Text.stringAscends;
const stringDescends = Text.stringDescends;

const fontFactor = 4;
const planeGeometry = new PlaneGeometry( 1, 1 );

/**
 *  Make a label with transparent background, having "label" written on
 *  in in the specified font and color.
 *  Adapted from getTextureData in StarLabel.js .
 */
function getCanvas( label, fontSize, fontStyle, opacity ) {

	fontStyle = fontStyle || '';
	if ( fontStyle ) fontStyle += ' ';
	const font = fontStyle + fontSize + 'px sans';

	const canvas = document.createElement( 'canvas' );
	const context = canvas.getContext( '2d' );

	const ascends = stringAscends( [ label ] );
	const descends = stringDescends( [ label ] );
	const ascent = ascends ? fontSize / 8 : 0;
	const descent = descends ? 3 * fontSize / 16 : fontSize / 16;
	const height = fontSize + ascent + descent;

	let width = context.measureText( label ).width;

	canvas.width = width * 9;
	canvas.height = height;

	context.fillStyle =
		'rgb(' +
		Math.round( 255 * opacity ) + ',' +
		Math.round( 255 * opacity ) + ',' +
		Math.round( 255 * opacity ) + ')';

	context.font = font;
	context.textAlign = 'center';
	context.fillText( label, canvas.width / 2, height - descent );

	return canvas;

}

function getMaterial( canvas, color ) {

	let material = new MeshBasicMaterial( {
		alphaMap: new CanvasTexture( canvas ),
		transparent: true,
		color: color,
		fog: false,
		side: FrontSide,
	} );

	return material;

}

function createLabelPlane( label, fontSize, fontStyle, opacity, color ) {

	let canvas = getCanvas( label, fontFactor * fontSize, fontStyle, opacity );
	let material = getMaterial( canvas, color );

	let mesh = new Mesh( planeGeometry, material );
	mesh.name = label;

	let width = canvas.width / fontFactor;
	let height = canvas.height / fontFactor;
	mesh.scale.set( width / 6000, height / 6000, 1 );

	return mesh;

}

class DirectionText {

	constructor( group ) {

		const sqrt2 = Math.sqrt( 2 );

		const fontSize = 12;
		const fontStyle = '';
		const opacity = 0.25;
		const color = new Color( 0xffffff );

		const tmE = createLabelPlane( 'E', fontSize, fontStyle, opacity, color );
		tmE.position.x = 0.00;
		tmE.position.y = 0.002;
		tmE.position.z = - 0.05;
		tmE.lookAt( Utils.origin ); //this.camera.position );
		group.add( tmE );

		const tmNE = createLabelPlane( 'NE', fontSize, fontStyle, opacity, color );
		// for tmNE, tmNW, tmSE, tmSW, we should probably adjust x and
		// z together
		tmNE.position.x = - 0.0515 / sqrt2;
		tmNE.position.y = 0.000;
		tmNE.position.z = - 0.05 / sqrt2;
		tmNE.lookAt( Utils.origin );
		group.add( tmNE );

		const tmN = createLabelPlane( 'N', fontSize, fontStyle, opacity, color );
		tmN.position.x = - 0.05;
		tmN.position.y = 0.0;
		tmN.position.z = - 0.000;
		tmN.lookAt( Utils.origin );
		group.add( tmN );

		const tmNW = createLabelPlane( 'NW', fontSize, fontStyle, opacity, color );
		tmNW.position.x = - 0.0477 / sqrt2;
		tmNW.position.y = 0.0;
		tmNW.position.z = 0.05 / sqrt2;
		tmNW.lookAt( Utils.origin );
		group.add( tmNW );

		const tmW = createLabelPlane( 'W', fontSize, fontStyle, opacity, color );
		tmW.position.x = - 0.00;
		tmW.position.y = 0.0;
		tmW.position.z = 0.05;
		tmW.lookAt( Utils.origin );
		group.add( tmW );

		const tmSW = createLabelPlane( 'SW', fontSize, fontStyle, opacity, color );
		tmSW.position.x = 0.05215 / sqrt2;
		tmSW.position.y = - 0.00;
		tmSW.position.z = 0.05 / sqrt2;
		tmSW.lookAt( Utils.origin );
		group.add( tmSW );

		const tmS = createLabelPlane( 'S', fontSize, fontStyle, opacity, color );
		tmS.position.x = 0.05;
		tmS.position.y = 0.0;
		tmS.position.z = 0.00005;
		tmS.lookAt( Utils.origin );
		group.add( tmS );

		const tmSE = createLabelPlane( 'SE', fontSize, fontStyle, opacity, color );
		tmSE.position.x = 0.0479 / sqrt2;
		tmSE.position.y = 0.0;
		tmSE.position.z = - 0.05 / sqrt2;
		tmSE.lookAt( Utils.origin );
		group.add( tmSE );

		const nameMesh = createLabelPlane(
			'\u0394\u039F\u0393\u039F\u03A5\u039B\u0397\u03A3',
			9, fontStyle, opacity, color );
		nameMesh.position.x = 0.0;
		nameMesh.position.y = 0.0;
		nameMesh.position.z = - 0.05;
		nameMesh.lookAt( Utils.origin );
		group.add( nameMesh );

	}

	static create( group ) {

		DirectionText.instance = new DirectionText( group );

	}

}


export default DirectionText;
