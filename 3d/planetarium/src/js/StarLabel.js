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
	CanvasTexture,
	Color,
	FrontSide,
	//Line3,
	Mesh,
	MeshBasicMaterial,
	PlaneBufferGeometry,
	Vector3,
} from 'three';

import { ssettings, } from './SSettings.js';
import Text from './Text.js';
import { distance } from './Star.js';
import StarData from './StarData.js';

let log2 = Math.log2;
if ( ! log2 ) {

	var log_2 = Math.log( 2 );
	log2 = function ( x ) {

		return Math.log( x ) / log_2;

	};

}

const planetColor = 'green';
const moonColor = 'hsl(120, 40%, 22%)'; // moon ecliptic color, toned down

// From "Conservative 7-Color Palette" in http://mkweb.bcgsc.ca/colorblind/
// but with the orange more orange, sky blue lighter.
const colorBlindFriendlyColors = [

	'rgb(0,114,178)', // blue
	'rgb(230,100,0)', // orange
	'rgb(96,190,243)', // sky blue
	'rgb(204,121,167)', // reddish purple
	'rgb(240,228,66)', // yellow
	'rgb(0,158,115)', // bluish green
	planetColor,
	moonColor,
	'grey', // for stars without constellation

];

const naturalColors = [

	'hsl(0,85%,50%)',
	'hsl(60,100%,52%)',
	'hsl(105,100%,52%)',
	'hsl(180,100%,43%)',
	'hsl(230,100%,58%)',
	'hsl(285,100%,55%)',
	planetColor,
	moonColor,
	'grey', // for stars without constellation

];

let colors = naturalColors;
const planetColorCode = colors.length - 3;
const moonColorCode = colors.length - 2;
const noConstellationColorCode = colors.length - 1;

let stringAscends = Text.stringAscends;
let stringDescends = Text.stringDescends;

// A number to reduce font points to our dimensions; not sure
// what it really should be.  A bigger number makes the text clearer,
// but 2 seems to be enough.
let fontFactor = 2;
let baseOpacity = 0.9;
let baseFontSize = 18;

const geometry = new PlaneBufferGeometry( 1, 1 );
function createLabelPlane(
	colorIndex, label, fontSize, opacity, split, fontData ) {

	if ( ! label ) return null;

	let labels = split ? label.split( ' ' ) : [ label ];

	fontSize = fontSize || baseFontSize;
	opacity = opacity || baseOpacity;
	//color.multiplyScalar( opacity );

	let textureData =
		getTextureData(
			labels, fontFactor * fontSize,
			fontData, opacity, colorIndex );
	// let texture = textureData.texture;
	let material = textureData.materials[ colorIndex ];
	let mesh = new Mesh( geometry, material );
	let width = textureData.width / fontFactor;
	let height = textureData.height / fontFactor;

	// textureData.width, height and texture.image.width, height turn
	// out to be the same, up to a fraction.  But, when loaded, the texture
	// dimensions will be rounded down to a power of two, so maybe we
	// should use those as width and height.

	mesh.radius = width / 2; //Math.sqrt( width * width + height * height * 0.1 ) / 2;
	mesh.width = width;
	mesh.height = height;
	mesh.scale.set( width, height, 1 );
	mesh.scaleFactor = 1;

	return mesh;

}


let textureCache = {};

// function getTextureData( labels, font, opacity, colorIndex ) {

// 	let key = JSON.stringify( { labels: labels, font: font, opacity: opacity } );

// 	let textureData = textureCache[ key ];

// 	if ( ! textureData ) {

// 		// yes, we need a new canvas each time we create the
// 		// textureData for a set of labels

// 		let canvas = StarLabel.createCanvas();
// 	    let context = canvas.getContext( '2d' );

// 		context.font = font;

// 		let ascends = stringAscends( labels );
// 		let descends = stringDescends( labels );

// 		let coascent = ascends ? 0 : fontSize / 8;
// 		let codescent = descends ? 0 : fontSize / 8;
// 		let descent = descends ? fontSize / 8 : 0;
// 		let lineHeight = fontSize /* * 8 / 6 */ - coascent - codescent;

// 		let height = labels.length * lineHeight;
// 		let width = 0;
// 		let metrics;
// 		let idx;
// 		for ( idx = 0; idx < labels.length; idx ++ ) {

// 			metrics = context.measureText( ' ' + labels[ idx ] + ' ' );
// 			width = Math.max( width, metrics.width );

// 		}

// 		canvas.width = Math.pow( 2, Math.ceil( log2( width ) ) );
// 		canvas.height = Math.pow( 2, Math.ceil( log2( height ) ) );
// 		let htOffset = ( canvas.height - height ) / 2;

// 		// font has to be repeated for some reason
// 		context.font = font;
// 		context.textAlign = 'center';
// 		context.fillStyle = 'rgb(' +
//             Math.round( 255 * opacity ) + ',' +
//             Math.round( 255 * opacity ) + ',' +
//             Math.round( 255 * opacity ) + ')';

// 		for ( idx = 0; idx < labels.length; idx ++ ) {

// 			context.fillText(
// 				labels[ idx ],
// 				canvas.width / 2,
// 				htOffset + ( idx + 1 ) * lineHeight - descent - fontSize / 4
// 			);

// 		}

// 		textureData = {

// 			texture: new CanvasTexture( canvas ),
// 			width: width,
// 			height: height,
// 			materials: []

// 		};

// 		textureCache[ key ] = textureData;

// 	}

// 	let material = textureData.materials[ colorIndex ];

// 	if ( ! material ) {

// 		let texture = textureData.texture;
// 		let color = new Color( colors[ colorIndex ] );

// 		let material = new MeshBasicMaterial(

// 			{ alphaMap: texture,
// 			  transparent: true,
// 			  color: color,
// 			  side: FrontSide }

// 		);

// 		textureData.materials[ colorIndex ] = material;

// 	}

// 	return textureData;

// }


function getTextureData( labels, fontSize, fontStyle, opacity, colorIndex ) {

	fontStyle = fontStyle || '';
	if ( fontStyle ) fontStyle += ' ';
	let font = fontStyle + fontSize + 'px sans-serif';
	let key = JSON.stringify( { labels: labels, font: font, opacity: opacity } );

	let textureData = textureCache[ key ];

	if ( ! textureData ) {

		// yes, we need a new canvas each time we create the
		// textureData for a set of labels

		let canvas = StarLabel.createCanvas();
		let context = canvas.getContext( '2d' );

		context.font = font;

		let ascends = stringAscends( labels );
		let descends = stringDescends( labels );

		//let coascent = ascends ? 0 : fontSize / 8;
		let codescent = descends ? 0 : fontSize / 8;
		let ascent = ascends ? fontSize / 8 : 0;
		let descent = descends ? fontSize / 8 : 0;

		// I don't understand why we need toadd ascent instead of
		// subtracting coascent here, but if we don't, the top gets
		// lopped off capital letters.
		let lineHeight = fontSize + ascent - codescent;

		let height = labels.length * lineHeight;
		let width = 0;
		let metrics;
		let idx;
		for ( idx = 0; idx < labels.length; idx ++ ) {

			metrics = context.measureText( ' ' + labels[ idx ] + ' ' );
			width = Math.max( width, metrics.width );

		}

		canvas.width = width;//Math.pow( 2, Math.ceil( log2( width ) ) );
		canvas.height = height;//Math.pow( 2, Math.ceil( log2( height ) ) );
		// removing the "/2" below is empirical - seems to make the
		// space above or below a label more balanced; I suppose the
		// "right" thing would be shift a label a bit toward the star
		// when it is above or below.
		let htOffset = ( canvas.height - height ); // / 2;

		// Debugging
		// context.fillStyle = 'rgb( 80, 80, 80 )';
		// context.fillRect( 0, 0, canvas.width, canvas.height );

		// font has to be repeated for some reason
		context.font = font;
		context.textAlign = 'center';
		context.fillStyle = 'rgb(' +
			Math.round( 255 * opacity ) + ',' +
			Math.round( 255 * opacity ) + ',' +
			Math.round( 255 * opacity ) + ')';

		for ( idx = 0; idx < labels.length; idx ++ ) {

			context.fillText(
				labels[ idx ],
				canvas.width / 2,
				htOffset + ( idx + 1 ) * lineHeight - descent - fontSize / 4
			);

		}

		textureData = {

			texture: new CanvasTexture( canvas ),
			width: width,
			height: height,
			materials: []

		};

		textureCache[ key ] = textureData;

	}

	let material = textureData.materials[ colorIndex ];

	if ( ! material ) {

		let texture = textureData.texture;
		let color = new Color( colors[ colorIndex ] );

		let material = new MeshBasicMaterial(

			{ alphaMap: texture,
			  transparent: true,
			  color: color,
			  side: FrontSide }

		);

		textureData.materials[ colorIndex ] = material;

	}

	return textureData;

}

class StarLabel {

	constructor(
		colorIndex, label, starData, fontSize, opacity, split, fontInfo ) {

		this.labelMesh = createLabelPlane( colorIndex, label, fontSize,
										   opacity, split, fontInfo );
		this.label = label;
		this.isCircle = label.length <= 1 ||
			( label.length == 2 && Text.isSuperOrSub( label.charAt( 1 ) ) );
		this.scaleFactor = 1.0;

		this.vtr = new Vector3();
		this.orthogVtr = new Vector3();
		this.normal = new Vector3();

		if ( starData ) {

			let vtr = starData[ StarData.vtr ];
			if ( vtr ) {

				let orthogVtr = starData[ StarData.orthogVtr ];

				// vtr and orthogVtr are arrays
				this.vtr.set( vtr[ 0 ], vtr[ 1 ], vtr[ 2 ] );
				this.orthogVtr.set( orthogVtr[ 0 ], orthogVtr[ 1 ], orthogVtr[ 2 ] );

				this.minZoom = starData[ StarData.minZoom ];

			}

		}
		this.setScaleFactor( StarLabel.baseStarScaleFactor );

	}

	vtrDefined() {

		return this.vtr.x || this.vtr.y || this.vtr.z;

	}

	// Is there a way to take advantage of the fact that it is one zoom for everybody?
	setZoom( zoom ) {

		this.setScaleFactor( StarLabel.getStarScaleFactor( zoom ) );

	}

	setScaleFactor( scaleFactor ) {

		if ( scaleFactor !== this.scaleFactor ) {

			let oldFactor = this.scaleFactor;
			this.labelMesh.scale.multiplyScalar( scaleFactor / oldFactor );
			this.labelMesh.scale.z = 1;
			this.labelMesh.width *= scaleFactor / oldFactor;
			this.labelMesh.height *= scaleFactor / oldFactor;

			this.scaleFactor = scaleFactor;

		}

	}

	getLabelHeight() {

		return this.labelMesh.height;

	}

	getLabelWidth() {

		return this.labelMesh.width;

	}

	getPosition( vtr ) {

		return vtr.copy( this.labelMesh.position );

	}

	setPosition( vtr ) {

		this.labelMesh.position.copy( vtr );
		return vtr;

	}

	/**
	 *  Return what the position offset of the label should be if its
	 *  star is at <code>pos</code>.
	 *
	 *  <p>If <code>pos</code>, return the offset for a star at one
	 *  end of the label, as it would be for a rectangular label.
	 */
	getPositionOffset( pos ) {

		return this.getRadiusFrom( pos );

	}

	isVisible() {

		return !! this.isVisible;

	}

	setVisible( visible, group ) {

		this.visible = visible;

		let parent = this.labelMesh.parent;
		if ( ! visible ) {

			if ( parent ) {

				parent.remove( this.labelMesh );

			}
			// if no parent, we are already non-visible

		} else {

			if ( parent && parent !== group ) {

				parent.remove( this.labelMesh );
				group.add( this.labelMesh );

			} else if ( ! parent ) {

				group.add( this.labelMesh );

			}

		}

	}

	lookAt( lookAtPos, up ) {

		// XXX: Need to do something to make sure that this.vtr and this.orthogVtr
		// are defined at this point.
		if ( ! this.isCircle && this.orthogVtr ) {

			// long short name
			this.labelMesh.up.copy( this.orthogVtr );

			if ( this.orthogVtr.dot( up ) < 0 ) {

				this.labelMesh.up.multiplyScalar( - 1 );

			}

		} else {

			this.labelMesh.up.copy( up );

		}
		this.labelMesh.lookAt( lookAtPos );

	}

	// On node, set this function to something suitable before
	// creating labels.
	static createCanvas() {

		return document.createElement( 'canvas' );

	}

	static setColorScheme( cbFriendly ) {

		// If scheme changes, need to go through the textureCache and
		// change the color of each material in each textureData object.
		let changed = false;

		if ( cbFriendly && colors !== colorBlindFriendlyColors ) {

			colors = colorBlindFriendlyColors;
			changed = true;

		} else if ( ! cbFriendly && colors === colorBlindFriendlyColors ) {

			colors = naturalColors;
			changed = true;

		}

		if ( changed ) {

			for ( let key in textureCache ) {

				if ( textureCache.hasOwnProperty( key ) ) {

					let textureData = textureCache[ key ];
					for ( let idx = 0; idx < colors.length; idx ++ ) {

						let material = textureData.materials[ idx ];
						if ( material ) {

							material.color.set( colors[ idx ] );

						}

					}

				}

			}
			ssettings.set( 'decoration', 'colorblind',
						   colors === colorBlindFriendlyColors );

		}

	}

	static getStarScaleFactor( zoom ) {

		// The middle term makes labels grow not-too-fast.
		// The last term limits label size increase to 1.33 times.
		return StarLabel.baseStarScaleFactor /
			Math.max( 1, Math.pow( zoom, 0.92 ), zoom * 0.75 );

	}

	projectOnPlane( pos ) {

		pos.sub( this.labelMesh.position );
		pos.projectOnPlanet( this.normal );
		pos.add( this.labelMesh.position );

	}

}
StarLabel.baseStarScaleFactor = distance / 1000;

/**
 *  Return radius of label from a given point, normally the location of a star.
 *
 *  <p>If no point is given, return half the label width.  For a
 *  rectangular label, that will be the radius from on end,
 *  which is what it would be from the position of the label's star.
 */
StarLabel.prototype.getRadiusFrom = function () {

	const diff = new Vector3();
	return function ( otherPos ) {

		if ( ! otherPos ) {

			return Math.max( this.getLabelWidth(), this.getLabelHeight() ) / 2;

		}

		this.getPosition( diff );
		diff.sub( otherPos ).normalize();

		return 0.5 * ( this.vtr.dot( diff ) * this.getLabelWidth() +
					   this.orthogVtr.dot( diff ) * this.getLabelHeight() );

	};

}();

StarLabel.prototype.getLine = function () {

	let tmp = new Vector3();

	return function ( line ) {

		//if ( this.isCircle ) return undefined;

		// XXX: use "radius from" here.
		tmp.copy( this.vtr );
		tmp.multiplyScalar( this.getLabelWidth() / 2 );
		this.getPosition( line.start );
		line.start.sub( tmp );
		this.getPosition( line.end );
		line.end.add( tmp );

		return line;

	};

}();


export default StarLabel;
export {
	createLabelPlane,
	planetColorCode, moonColorCode, noConstellationColorCode,
	getTextureData
};
