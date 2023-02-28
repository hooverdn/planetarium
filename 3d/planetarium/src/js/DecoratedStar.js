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
	FrontSide,
	CircleGeometry,
	LinearEncoding,
	Mesh,
	MeshBasicMaterial,
	Spherical,
	TextureLoader,
} from '../../js/three.js/three.module.js';

import { ssettings } from './SSettings.js';
import { unit, distance, bvToColor } from './StarBase.js';
import Star from './Star.js';
import Utils from './Utils.js';

const circleGeom = new CircleGeometry( unit, 32 );

const defaultStarRadius = 0.6;

let gradientTexture = null;

/**
 *  <code>DecoratedStar</code> gives the three.js representation
 *  of an astronomical star.
 *
 *  <p>I would rather have a <code>Star</code> as a component but
 *  there are a lot of issues in ConstellationDisplay if I try this.
 *  DecoratedPlanet already has this problem.
 */
class DecoratedStar extends Star {

	static loadTexture( cb ) {

		if ( gradientTexture === null ) {

			const loader = new TextureLoader();

			loader.load( 'images/stargradient_200_150.png',
						 function ( texture ) {

							 gradientTexture = texture;
							 texture.encoding = LinearEncoding;
							 cb();

						 }

					   );

		} else {

			cb();

		}

	}

	constructor( starData, zoom, colorLevel, baseBrightness, baseRadius ) {

		super( starData );

		this.group = null;

		let materialSpec = {
			color: 0xffffff,
			// In MeshBasicMaterial, alphaMap doesn't work but color
			// is superimposed on map.
			map: gradientTexture,
			// For experiments with non-basic materials:
			//emissive: color.multiplyScalar(brightness),
			//emissiveIntensity: 1.0,
			side: FrontSide,
			dithering: true,
		};

		let material = new MeshBasicMaterial( materialSpec );

		this.mesh = new Mesh( circleGeom, material );
		this.mesh.star = this;

		var theta = this.longitude * Math.PI / 180;
		var phi = ( 90 - this.latitude ) * Math.PI / 180;
		this.spherical =
			new Spherical( distance, phi, Math.PI / 2 + theta );
		this.mesh.position.setFromSpherical( this.spherical );

		this.updateBrightnessAndRadius(
			zoom, colorLevel, baseBrightness, baseRadius );

	}

	static setZoom( zoom ) {

		DecoratedStar.zoom =
			zoom === undefined ? ssettings.get( 'view', 'zoom' ) : zoom;

		DecoratedStar.zoom2 = DecoratedStar.zoom * DecoratedStar.zoom;
		DecoratedStar.zoom4 = DecoratedStar.zoom2 * DecoratedStar.zoom2;
		DecoratedStar.zoom33 = Math.pow( DecoratedStar.zoom, 0.33 );
		DecoratedStar.zoom5 = Math.sqrt( DecoratedStar.zoom );

	}

	updateBrightnessAndRadius( zoom, colorLevel, baseBrightness, baseRadius ) {

		let zoom2 = zoom === undefined ? DecoratedStar.zoom2 : zoom * zoom;
		let zoom4 = zoom === undefined ? DecoratedStar.zoom4 : zoom2 * zoom2;
		let zoom33 = zoom === undefined ? DecoratedStar.zoom33 : Math.pow( zoom, 0.33 );
		let zoom5 = zoom === undefined ? DecoratedStar.zoom5 : Math.sqrt( zoom );

		// Defaults
		// Factor 10 / 6 is to compensate for the gradientTexture that
		// dims the outer edge of a star.
		baseBrightness = baseBrightness || ssettings.get( 'stars', 'starbrightness' ) * 10 / 6;
		// Define what this 1000 is somewhere.
		baseRadius = baseRadius || 1000 * defaultStarRadius;
		colorLevel = colorLevel || ssettings.get( 'stars', 'colorlevel' );

		let planet = ssettings.get( 'location', 'planet' );
		let alt = planet === 'earth' ? ssettings.get( 'location', 'altitude' ) : 2.0;
		const color = this.getColor( colorLevel, alt, this.mesh.material.color );
		let brightness = this.intensity; // brightness as a star

		baseBrightness = baseBrightness / Math.min( baseBrightness, zoom33 );
		let intrinsicBrightness = ( color.r + color.g + color.b ) / 3.0;

		// As zoom goes up, increase brightness, not radius, until it get brightness gets to 1.
		// Grow stars slower than Sun and planets with both brightness (boost) and zoom.

		brightness *= baseBrightness * zoom4 / intrinsicBrightness;

		let radius = baseRadius / zoom2;

		// If brightness is bigger than limit for emissive intensity,
		// increase radius so intensity * area == pi * brightness.  Or
		// a bit less.
		if ( brightness > 1.0 ) {


			radius *= Math.pow( brightness, 0.47 ) / zoom5;
			brightness = 1.0;

		}

		// Sets mesh material color.  Allow color components to
		// increase up to 1.
		const colorMax = Math.max( color.r, color.g, color.b );
		color.multiplyScalar( Math.min( brightness, 1.0 / colorMax ) );
		this.brightness = brightness;

		this.setRadius( radius * unit );

	}

	setRadius( radius ) {

		this.radius = radius;
		radius /= unit;
		this.mesh.scale.set( radius, radius, radius );

	}

	getRadius() {

		return this.radius;

	}

	getApparentRadius() {

		return this.radius / distance;

	}

	getBrightness() {

		let radius =
			this.mesh.geometry.parameters.radius * this.mesh.scale.x * unit;
		let color = this.mesh.material.color;
		let intrisicBrightness = ( color.r + color.g + color.b ) / 3.0;

		return radius * radius * intrisicBrightness / distance;

	}


	addToGroup( group ) {

		if ( this.group === group ) {

			return this;

		}

		if ( this.group ) {

			this.group.remove( this.mesh );

		}

		group.add( this.mesh );
		this.mesh.lookAt( Utils.origin );
		this.group = group;
		return this;

	}

	removeFromGroup() {

		if ( this.group ) {

			this.group.remove( this.mesh );
			this.group = null;

		}

	}

	getColor( colorLevel, alt, color ) {

		colorLevel = colorLevel === undefined ?
			ssettings.get( 'stars', 'colorlevel' ) :
			colorLevel;
		return bvToColor( this.b_v, colorLevel, alt, color );

	}

	setPosition( pos ) {

		this.mesh.position.copy( pos );
		return this;

	}

	getPosition( pos ) {

		return pos.copy( this.mesh.position );

	}

}


export default DecoratedStar;
export { bvToColor };
