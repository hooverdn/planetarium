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
	CanvasTexture,
	Color,
	FrontSide,
	//Line3,
	Mesh,
	MeshBasicMaterial,
	PlaneGeometry,
	Vector3,
} from '../../js/three.js/three.module.js';

import { ssettings, } from './SSettings.js';
import Text from './Text.js';
import { distance } from './Star.js';
import StarData from './StarData.js';
import Geometry from './Geometry.js';
import Utils from './Utils.js';

let log2 = Math.log2;
if ( ! log2 ) {

	var log_2 = Math.log( 2 );
	log2 = function ( x ) {

		return Math.log( x ) / log_2;

	};

}

let orthogVtr = new Vector3();
let halfWidth = new Vector3();
let halfHeight = new Vector3();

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

	'hsl(3,80%,60%)', // orange
	'hsl(60,80%,52%)', // yellow
	'hsl(105,80%,52%)', // yellow-green
	'hsl(180,80%,50%)', // blue-green
	'hsl(230,90%,58%)', // blue
	'hsl(285,95%,60%)', // reddish purple
	planetColor,
	moonColor,
	'grey', // for stars without constellation

];

let colors = naturalColors;
const planetColorCode = colors.length - 3;
const moonColorCode = colors.length - 2;
const noConstellationColorCode = colors.length - 1;

const stringAscends = Text.stringAscends;
const stringDescends = Text.stringDescends;

// A number to reduce font points to our dimensions; not sure
// what it really should be.  A bigger number makes the text clearer,
// but 2 seems to be enough.
const fontFactor = 2;
const baseOpacity = 1.0;
const baseFontSize = 17;

const geometry = new PlaneGeometry( 1, 1 );
function createLabelPlane(
	colorIndex, label, fontSize, opacity, split, fontData, isPlanetLabel ) {

	if ( ! label ) return null;

	let labels = split ? label.split( ' ' ) : [ label ];

	fontSize = fontSize || baseFontSize;
	opacity = opacity === undefined ? baseOpacity : opacity;
	//color.multiplyScalar( opacity );

	let textureData =
		getTextureData(
			labels, fontFactor * fontSize,
			fontData, opacity, colorIndex, isPlanetLabel );
	// let texture = textureData.texture;
	let material = textureData.materials[ colorIndex ];
	let mesh = new Mesh( geometry, material );
	mesh.name = label;
	let width = textureData.width / fontFactor;
	let height = textureData.height / fontFactor;

	// textureData.width, height and texture.image.width, height turn
	// out to be the same, up to a fraction.  But, when loaded, the texture
	// dimensions will be rounded down to a power of two, so maybe we
	// should use those as width and height.

	// Empirically this seems to work best.
	mesh.radius = Math.max( width, height ) / 2;
	mesh.width = width;
	mesh.height = height;
	mesh.scale.set( width, height, 1 );
	mesh.scaleFactor = 1;

	return mesh;

}


let textureCache = {};

function getTextureData( labels, fontSize, fontStyle, opacity, colorIndex, isPlanetLabel ) {

	fontStyle = fontStyle || '';
	if ( fontStyle ) fontStyle += ' ';
	let font = fontStyle + fontSize + 'px DejaVu Serif';
	let key = JSON.stringify( { labels: labels, font: font, opacity: opacity } );

	let textureData = isPlanetLabel ? undefined : textureCache[ key ];

	if ( ! textureData ) {

		// yes, we need a new canvas each time we create the
		// textureData for a set of labels

		let canvas = StarLabel.createCanvas();
		let context = canvas.getContext( '2d' );

		context.font = font;

		let ascends = stringAscends( labels );
		let descends = stringDescends( labels );

		//let coascent = ascends ? 0 : fontSize / 8;
		//let codescent = descends ? 0 : fontSize / 8;
		let ascent = ascends ? fontSize / 8 : 0;
		let descent = descends ? 3 * fontSize / 16 : fontSize / 16;

		// I don't understand why we need to add ascent instead of
		// subtracting coascent here, but if we don't, the top gets
		// lopped off capital letters.
		let lineHeight = fontSize + ascent + descent;
		//let lineHeight = fontSize + ascent - codescent;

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
		let htOffset = 6 * ( canvas.height - height );// / 2;

		// Debugging
		// context.fillStyle = 'rgb( 80, 80, 80 )';
		// context.fillRect( 0, 0, canvas.width, canvas.height );

		if ( isPlanetLabel ) {

			// Draw a partly transparent background, with rounded corners.
			context.beginPath();
			context.fillStyle = 'rgba(0, 0, 0, 0.77)';
			let radius = Math.min( canvas.width, canvas.height ) / 4;
			context.moveTo( 0, canvas.height / 2 );
			context.arcTo( 0, 0, canvas.width / 2, 0, radius );
			context.arcTo( canvas.width, 0, canvas.width, canvas.height / 2, radius );
			context.arcTo( canvas.width, canvas.height,
						  canvas.width / 2, canvas.height, radius );
			context.arcTo( 0, canvas.height, 0, canvas.height / 2, radius );

			context.fill();

		} else {

			context.fillStyle =
				'rgb(' +
				Math.round( 255 * opacity ) + ',' +
				Math.round( 255 * opacity ) + ',' +
				Math.round( 255 * opacity ) + ')';

		}

		// font has to be repeated for some reason
		context.font = font;
		context.textAlign = 'center';
		if ( isPlanetLabel )
			context.fillStyle = naturalColors[ colorIndex ];

		context.strokeStyle = 'black';

		for ( idx = 0; idx < labels.length; idx ++ ) {

			context.fillText(
				labels[ idx ],
				canvas.width / 2,
				htOffset + ( idx + 1 ) * lineHeight - descent
			);

		}

		textureData = {

			texture: new CanvasTexture( canvas ),
			width: width,
			height: height,
			materials: []

		};

		if ( ! isPlanetLabel ) textureCache[ key ] = textureData;

	}

	let material = textureData.materials[ colorIndex ];

	if ( ! material ) {

		let texture = textureData.texture;

		let material;
		if ( isPlanetLabel ) {

			material =
				new MeshBasicMaterial(
					{ map: texture,
					  transparent: true,
					  fog: false,
					  side: FrontSide }
				);

		} else {

			let color = new Color( colors[ colorIndex ] );
			material =
				new MeshBasicMaterial(
					{ alphaMap: texture,
					  transparent: true,
					  color: color,
					  fog: false,
					  side: FrontSide }
				);

		}

		textureData.materials[ colorIndex ] = material;

	}

	return textureData;

}

class StarLabel {

	constructor(
		colorIndex, label, fontSize,
		opacity, split, fontInfo, position, starData,
		isPlanetLabel ) {

		this.labelMesh = createLabelPlane( colorIndex, label, fontSize,
										   opacity, split, fontInfo, isPlanetLabel );
		this.label = label;
		this._isCircle = label.length <= 1 ||
			( label.length == 2 &&
			  ( Text.isSuperOrSub( label.charAt( 1 ) ) ||
				Text.isDigit( label.charAt( 0 ) ) && Text.isDigit( label.charAt( 1 ) ) ) );
		this.scaleFactor = 1.0;

		this.haveRectangle = false;
		this._vtr = new Vector3();
		this._orthogVtr = new Vector3();
		if ( position ) {

			this.setPosition( position );

		}

		if ( starData ) {

			this.degrees = starData[ StarData.labelDegrees ];
			if ( this.degrees !== undefined ) {

				this.setDegrees( this.normal, this.degrees );
				this.minZoom = starData[ StarData.minZoom ];

			}

		}

		this.setScaleFactor( StarLabel.baseStarScaleFactor );

	}


	setVtrs( vtr, orthogVtr ) {

		if ( vtr ) this._vtr.copy( vtr );
		if ( orthogVtr ) this._orthogVtr.copy( orthogVtr );
		this.haveRectangle = false;

	}

	get vtr() {

		return this._vtr;

	}

	get orthogVtr() {

		return this._orthogVtr;

	}

	get isCircle() {

		return this._isCircle || this.degrees === undefined;

	}

	degreesDefined() {

		return this.degrees !== undefined;

	}

	// Is there a way to take advantage of the fact that it is one zoom for everybody?
	setZoom( zoom, dist, isMoon ) {

		this.haveRectangle = false;
		return this.setScaleFactor( StarLabel.getStarScaleFactor( zoom, dist, isMoon ) );

	}

	setScaleFactor( scaleFactor ) {

		if ( scaleFactor !== this.scaleFactor ) {

			let oldFactor = this.scaleFactor;
			this.labelMesh.scale.multiplyScalar( scaleFactor / oldFactor );
			this.labelMesh.scale.z = 1;
			this.labelMesh.width *= scaleFactor / oldFactor;
			this.labelMesh.height *= scaleFactor / oldFactor;
			this.labelMesh.radius *= scaleFactor / oldFactor;

			this.scaleFactor = scaleFactor;

		}

		return scaleFactor;

	}

	getLabelHeight() {

		return this.isCircle ? this.labelMesh.radius * 2 : this.labelMesh.height;

	}

	getLabelWidth() {

		return this.isCircle ? this.labelMesh.radius * 2 : this.labelMesh.width;

	}

	getPosition( vtr ) {

		return vtr.copy( this.labelMesh.position );

	}

	setPosition( vtr, isPlanet ) {

		this.labelMesh.position.copy( vtr );

		this.normal = this.normal || new Vector3();
		this.normal.copy( vtr ).normalize();

		return vtr;

	}

	adjustPosition() {

		orthogVtr.copy( this._orthogVtr );

		let sgn = orthogVtr.dot( this.labelMesh.up ) >= 0 ? 1 : - 1;
		// The 7000 is empirical.
		orthogVtr.multiplyScalar( sgn * 70000 * this.scaleFactor / StarLabel.baseStarScaleFactor );
		this.labelMesh.position.add( orthogVtr );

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

		// XXX: Need to do something to make sure that this._vtr and this._orthogVtr
		// are defined at this point.
		if ( ! this.isCircle && this._orthogVtr ) {

			// long short name
			this.labelMesh.up.copy( this._orthogVtr );

			if ( this._orthogVtr.dot( up ) < 0 ) {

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

		if ( cbFriendly === 'alternate' && colors !== colorBlindFriendlyColors ) {

			colors = colorBlindFriendlyColors;
			changed = true;

		} else if ( cbFriendly === 'equispaced' && colors === colorBlindFriendlyColors ) {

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

		}

	}

	static getStarScaleFactor( zoom, dist, isMoon ) {

		let base = ( dist || distance ) / 1000;

		// The middle term makes labels grow not-too-fast.
		// The last term limits label size increase to 1.33 times.
		let exp = isMoon ? 0.80 : 0.92;
		return base / Math.max( 1, Math.pow( zoom, exp ) );

	}

}

StarLabel.baseStarScaleFactor = distance / 1000;

/**
 *  Return radius of label from a given point, normally the location of a star.
 *
 *  <p>If no point is given, return half the label width or height, whichever is bigger.
 */
StarLabel.prototype.getRadiusFrom = function () {

	const diff = new Vector3();
	return function ( otherPos ) {

		if ( ! otherPos ) {

			return Math.max( this.getLabelWidth(), this.getLabelHeight() ) / 2;

		}

		this.getPosition( diff );
		diff.sub( otherPos ).normalize();

		return 0.5 * ( this._vtr.dot( diff ) * this.getLabelWidth() +
					   this._orthogVtr.dot( diff ) * this.getLabelHeight() );

	};

}();

StarLabel.prototype.getLine = function () {

	let tmp = new Vector3();

	return function ( line ) {

		//if ( this.isCircle ) return undefined;

		// XXX: use "radius from" here.
		tmp.copy( this._vtr );
		tmp.multiplyScalar( this.getLabelWidth() / 2 );
		this.getPosition( line.start );
		line.start.sub( tmp );
		this.getPosition( line.end );
		line.end.add( tmp );

		return line;

	};

}();

StarLabel.prototype.computeRectangle = function () {

	halfWidth.copy( this._vtr );
	halfWidth.multiplyScalar( this.getLabelWidth() / 2 );

	halfHeight.copy( this._orthogVtr );
	halfHeight.multiplyScalar( this.getLabelHeight() / 2 );

	this.r1 = this.r1 || new Vector3();
	this.r2 = this.r2 || new Vector3();
	this.r3 = this.r3 || new Vector3();
	this.r4 = this.r4 || new Vector3();

	this.getPosition( this.r1 );
	this.r2.copy( this.r1 );
	this.r1.sub( halfWidth );
	this.r4.copy( this.r1 );
	this.r1.add( halfHeight );
	this.r4.sub( halfHeight );

	this.r2.add( halfWidth );
	this.r3.copy( this.r2 );
	this.r2.add( halfHeight );
	this.r3.sub( halfHeight );

	this.haveRectangle = true;

};

StarLabel.prototype.getR1 = function () {

	if ( ! this.haveRectangle ) this.computeRectangle();
	return this.r1;

};

StarLabel.prototype.getR2 = function () {

	if ( ! this.haveRectangle ) this.computeRectangle();
	return this.r2;

};

StarLabel.prototype.getR3 = function () {

	if ( ! this.haveRectangle ) this.computeRectangle();
	return this.r3;

};

StarLabel.prototype.getR4 = function () {

	if ( ! this.haveRectangle ) this.computeRectangle();
	return this.r4;

};

StarLabel.prototype.distance = function ( plane, otherLabel ) {

	if ( otherLabel.isCircle ) {

		return this.distanceToCircle(
			plane,
			otherLabel.labelMesh.position,
			otherLabel.labelMesh.radius
		);

	} else if ( this.isCircle ) {

		return Math.max(
			0,
			Geometry.distPointToQuadrilateral(
				plane,
				this.labelMesh.position,
				otherLabel.getR1(),
				otherLabel.getR2(),
				otherLabel.getR3(),
				otherLabel.getR4() ) - this.labelMesh.radius
		);

	} else {

		return Geometry.distQuadrilaterals(
			plane,
			this.getR1(),
			this.getR2(),
			this.getR3(),
			this.getR4(),
			otherLabel.getR1(),
			otherLabel.getR2(),
			otherLabel.getR3(),
			otherLabel.getR4() );

	}

};

StarLabel.prototype.distanceToCircle = function () {

	const pctr = new Vector3();
	return function ( plane, center, radius ) {

		if ( this.isCircle ) {

			plane.projectPoint( center, pctr );
			return this.labelMesh.position.distanceTo( pctr ) -
				radius -
				this.labelMesh.radius;

		} else {

			return Math.max(
				0,
				Geometry.distQuadrilateralToPoint(
					plane,
					this.getR1(),
					this.getR2(),
					this.getR3(),
					this.getR4(),
					center ) - radius
			);

		}

	};

}();

StarLabel.prototype.setDegrees = function () {

	// integrate with normal of plane?
	const vtr = new Vector3();
	const orthogVtr = new Vector3();

	return function ( normal, degrees ) {

		this.degrees = degrees;
		orthogVtr.copy( Utils.yaxis );
		orthogVtr.projectOnPlane( normal );
		orthogVtr.normalize();
		if ( orthogVtr.lengthSq() < 0.9 ) {

			console.log( 'orthog vtr from z-axis' );
			orthogVtr.copy( Utils.zaxis );
			orthogVtr.projectOnPlane( normal );
			orthogVtr.normalize();

		}

		orthogVtr.applyAxisAngle( normal, - degrees * Math.PI / 180 );
		vtr.crossVectors( normal, orthogVtr );

		this.setVtrs( vtr, orthogVtr );

	};

}();

StarLabel.constellationFontSize = 25; // was 22
StarLabel.starFontSize = baseFontSize; // was 18
StarLabel.planetFontSize = 15;
StarLabel.moonFontSize = 14;

ssettings.addListener(
	'information', 'labelpalette',
	labelpalette => StarLabel.setColorScheme( labelpalette ) );


export default StarLabel;
export {
	createLabelPlane,
	planetColorCode, moonColorCode, noConstellationColorCode,
	getTextureData
};
