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
	Frustum,
	Group,
	Plane,
	Vector3,
} from '../../js/three.js/three.module.js';
import { constellations, allStars } from './datalib.js';
import { ssettings, } from './SSettings.js';
import StarData from './StarData.js';
import { distance } from './Star.js';
import DecoratedStar from './DecoratedStar.js';
import DoubleStar from './DoubleStar.js';
import StarLabel, { noConstellationColorCode } from './StarLabel.js';
import ConstellationLabel from './ConstellationLabel.js';
import ShadowStar from './ShadowStar.js';
import Utils from './Utils.js';

const v3tmp = new Vector3();
const frustum = new Frustum();
const defaultStarRadius = 0.6;

let labelSet = new Set();

class LabeledStar extends DecoratedStar {

	constructor( starData, zoom, colorLevel, baseBrightness, baseRadius ) {

		super( starData, zoom, colorLevel, baseBrightness, baseRadius );

		this.normal = this.getPosition( new Vector3() );
		this.normal.normalize();
		let letter = this.getLetter();
		let colorCode = this.getLabelColorCode();

		// Avoid duplicate labels.  This should really be done before
		// or when label angles are computed.

		let shortName = this.getShortName() || letter;
		let longName = this.getLongName() || letter;
		if ( shortName &&
			 starData[ StarData.labelDegrees ] !== undefined &&
			 ! labelSet.has( longName )
		   ) {

			this.label = new StarLabel(
				colorCode, shortName,
				undefined, undefined, undefined, 'italic',
				this.mesh.position, starData );
			labelSet.add( longName );

		}

		this.name = this.getLongName();

	}

	getLabelHeight() {

		return this.label
			? this.label.getLabelHeight()
			: 0;

	}


	orientLabel( lookAtPos, up ) {

		let labelObj = this.label;

		if ( labelObj )
			labelObj.lookAt( lookAtPos, up );

	}


	isMain() {

		if ( this.main === undefined ) {

			this.main =
				this.constell !== '' &&
				( this.magnitude <= 3.9 || !! this.getWellKnownName() );

		}

		return this.main;

	}


	getLabelReach() {

		let label = this.label;

		let labelDiam = 0;
		if ( label ) {

			// XXX: To get this to work properly with position, need to revise distance fn
			// so it sets theta on the label before continuing.
			if ( label.isCircle ) {

				labelDiam = ( label.getPositionOffset( this.mesh.position ) +
							  label.getRadiusFrom( this.mesh.position ) );

			} else {

				labelDiam = label.getPositionOffset() + label.getLabelWidth() / 2;

			}

		}

		return this.radius + labelDiam;

	}

	setStarLabelVisible( visible ) {

		let starLabel = this.label;

		if ( starLabel ) {

			starLabel.setVisible( visible, LabeledStar.labelGroup );

		}

		return starLabel && visible;

	}

	static initStars( group, camera, render, zoom, colorLevel, baseBrightness, baseRadius, initAll ) {

		zoom = zoom || ssettings.get( 'view', 'zoom' );
		baseBrightness = baseBrightness || ssettings.get( 'stars', 'starbrightness' );
		// what is this 1000 in terms of distance?
		baseRadius = baseRadius || 1000 * defaultStarRadius;
		colorLevel = colorLevel || ssettings.get( 'stars', 'colorlevel' );

		LabeledStar.labelGroup = new Group();
		LabeledStar.labelGroup.name = 'labelGroup';
		group.add( ShadowStar.planetLabelGroup );
		group.add( LabeledStar.labelGroup );

		let up = new Vector3();
		let cameraWPos = new Vector3();

		let starCt = 0;

		function init100( start ) {

			if ( camera ) {

				Utils.findScreenUpDirection( camera, up );
				Utils.getCameraFrustum( camera, frustum );
				camera.getWorldPosition( cameraWPos );
				zoom = camera.zoom;

			} else {

				cameraWPos.set( 0, 0, 0 );
				up.copy( Utils.yaxis );

			}

			// When generating constellations, we need to init all the stars before returning.
			let end = initAll ? allStars.length : Math.min( allStars.length, start + 100 );
			for ( let idx = start; idx < end; idx ++ ) {

				let starData = allStars[ idx ];
				if ( starData[ StarData.b_v ] === undefined ) {

					starData[ StarData.b_v ] = StarData.getBVUsingType( starData[ StarData.hr ] );

					if ( starData[ StarData.b_v ] === undefined ) {

						console.log( starData[ StarData.hr ] );
						continue;

					}

				}

				let star = new LabeledStar(
					starData,
					zoom,
					colorLevel,
					baseBrightness,
					baseRadius
				);
				//star.stardata = allStars[ idx ];
				//star.index = idx;
				allStars[ starCt ++ ] = star;

				DoubleStar.tryAddStar( star );

				//if ( star.getBrightness() >= .01 ) {

				if ( star.label ) {

					star.label.setZoom( zoom );
					star.setLabelPosition( zoom, cameraWPos, up );

					if ( camera && frustum.containsPoint( star.mesh.position ) ) {

						star.orientLabel( cameraWPos, up );

					}

				}

				star.addToGroup( group );

				//}

			}

			if ( end < allStars.length ) {

				setTimeout( () => init100( end ), 100 );

			} else {

				allStars.length = starCt;
				labelSet.clear();
				DoubleStar.adjustAll();

			}

			if ( render ) render();

		}

		// Load star gradient map before creating stars.
		DecoratedStar.loadTexture( () => init100( 0 ) );

	}

	// Could perhaps be in DecoratedStar, but is a mate with initStars,
	// which is better here.
	static updateStars( group, zoom, colorLevel, baseBrightness, baseRadius ) {

		zoom = zoom || ssettings.get( 'view', 'zoom' );
		baseBrightness = baseBrightness || ssettings.get( 'stars', 'starbrightness' );
		// what is this 1000 in terms of distance?
		baseRadius = baseRadius || 1000 * defaultStarRadius;
		colorLevel = colorLevel || ssettings.get( 'stars', 'colorlevel' );

		DecoratedStar.setZoom( zoom );
		for ( let idx = 0; idx < allStars.length; idx ++ ) {

			let star = allStars[ idx ];
			if ( star.updateBrightnessAndRadius ) {

				star.updateBrightnessAndRadius(
					undefined,
					colorLevel,
					baseBrightness,
					baseRadius
				);

				// if ( allStars[ idx ].getBrightness() < .01 ) {

				// 	allStars[ idx ].removeFromGroup();

				// } else {

				// 	allStars[ idx ].addToGroup( group );

				// }

			}

		}

		DoubleStar.adjustAll();

	}

	static setLabelPositionAndVisibility( camera, up ) {

		let starList = allStars;

		camera.getWorldPosition( v3tmp );

		for ( let idx = 0; idx < starList.length; idx ++ ) {

			let star = starList[ idx ];

			if ( star.label ) {

				star.setLabelPosition( camera.zoom, v3tmp, up );

				// we don't need to do this here and if we do do it, it turns off any
				// stars with visible labels.
				//star.setLabelVisibility( camera.zoom );

			}

		}

		LabeledStar.updatePlanetLabels( camera, up );

	}


	// Assuming: zoom has not changed, camera world pos may have
	// changed, up may have changed.
	static orientLabels( camera, up ) {

		Utils.getCameraFrustum( camera, frustum );
		camera.getWorldPosition( v3tmp );

		ShadowStar.orientLabels( v3tmp, frustum, up );

		for ( let idx = allStars.length - 1; idx >= 0; idx -- ) {

			let star = allStars[ idx ];
			if ( star.mesh && frustum.containsPoint( star.mesh.position ) ) {

				star.orientLabel( v3tmp, up );

			}

		}

	}

	static updatePlanetLabels( camera, up ) {

		let starList = allStars;

		camera.getWorldPosition( v3tmp );

		ShadowStar.setLabelPositions( camera.zoom, v3tmp, up );

		let starLen = starList.length;
		for ( let idx = starLen - 1; idx >= 0; idx -- ) {

			let star = starList[ idx ];
			let starLabel = star.label;
			if ( ! starLabel ) continue;

			let visible = starLabel.minZoom * Math.min( 1.7, starLabel.minZoom ) <= camera.zoom;

			starLabel.setVisible( visible, LabeledStar.labelGroup );

		}

	}

	getLabelColorCode() {

		if ( this.constell ) {

			return constellations[ this.constell ].color;

		} else {

			return noConstellationColorCode;

		}

	}


	localToWorld( vtr ) {

		if ( this.mesh.parent ) {

			this.mesh.parent.updateWorldMatrix( true );
			this.mesh.localToWorld( vtr );

		}

		// else no change
		return vtr;

	}

	worldToLocal( vtr ) {

		if ( this.mesh.parent ) {

			this.mesh.parent.updateWorldMatrix( true );
			this.mesh.worldToLocal( vtr );

		}

		// else no change
		return vtr;

	}

	getWorldPosition( vtr ) {

		vtr.copy( this.mesh.position );
		this.localToWorld( vtr );

	}

	getRadius() {

		return this.radius;

	}

}

LabeledStar.prototype.setLabelPosition = function () {

	const pos = new Vector3();
	const unitVtr = new Vector3();

	return function ( zoom, lookAtPos, up ) {

		let labelObj = this.label;
		if ( ! labelObj ) return;

		unitVtr.copy( labelObj.vtr );

		labelObj.setZoom( zoom );

		// XXX: If we want to use fromPos well, we have to consider
		// rotation (to point up) of the label letter.
		//const fromPos = labelObj.isCircle ? this.mesh.position : undefined;
		// on the first try label pos and vtrs are all 0, so internal "get radius from" won't work.

		// The "1.01 *" should actually be addition of a fixed amount,
		// or perhaps an amount that decreases with zoom.
		pos.addVectors(
			this.mesh.position,
			unitVtr.multiplyScalar( this.radius + labelObj.getPositionOffset( /* fromPos */ ) )
		);
		labelObj.setPosition( pos );

		labelObj.lookAt( lookAtPos, up );

	};

}();

LabeledStar.getStarsNearRay = function () {

	const pos = new Vector3();
	const distSq = distance * distance;
	//const rayPoint = new Vector3();

	return function ( ray, tol, starsNearRay ) {

		starsNearRay = starsNearRay || [];

		// Point on the ray that is near the sphere of fixed stars.
		//rayPoint.copy( ray.direction );
		//rayPoint.multiplyScalar( distance ).add( ray.origin );

		for ( let idx = 0; idx < allStars.length; idx ++ ) {

			let star = allStars[ idx ];
			if ( star.getPosition ) { // && star.getBrightness() > .01 &&

				star.getPosition( pos );

				/*
				 *  rayPoint is point on the ray that intersects sphere of stars.
				 *  That must be the point nearest any nearby star.
				 */
				//let rayDistSq = rayPoint.distanceToSquared( pos );
				let rayDistSq = ray.distanceSqToPoint( pos );
				let starRadius = star.getRadius();

				if ( rayDistSq < starRadius * starRadius + distSq * tol * tol ) {

					starsNearRay.push( star );

				}

			}

		}

		return starsNearRay;

	};

}();

LabeledStar.getStarsNearRayRel = function () {

	const pos = new Vector3();
	//const rayPoint = new Vector3();

	return function ( ray, tol, starsNearRay ) {

		starsNearRay = starsNearRay || [];

		// Point on the ray that is near the sphere of fixed stars.
		//rayPoint.copy( ray.direction );
		//rayPoint.multiplyScalar( distance ).add( ray.origin );

		for ( let idx = 0; idx < allStars.length; idx ++ ) {

			let star = allStars[ idx ];
			if ( star.getPosition ) {

				star.getPosition( pos );
				let rayDistSq = ray.distanceSqToPoint( pos );
				//let rayDistSq = rayPoint.distanceToSquared( pos );
				let starRadius = star.getRadius();

				if ( rayDistSq < starRadius * starRadius * ( 1 + tol ) * ( 1 * tol ) ) {

					star.distToRay = Math.sqrt( rayDistSq );
					starsNearRay.push( star );

				}

			}

		}

		return starsNearRay;

	};

}();


LabeledStar.prototype.computeLabelVectors = function () {

	let thisPlane = new Plane();
	let otherPos = new Vector3();

	return function ( zoom ) {

		thisPlane.set( this.normal, - this.spherical.radius );
		if ( this.label.degreesDefined() ) {

			return;

		}

		let bestAngle = undefined;
		let bestDegrees = undefined;
		let bestDistance = 0;

		DecoratedStar.setZoom( zoom );
		this.updateBrightnessAndRadius();

		let dist;

		// 120 slices
		for ( let degrees = 0; degrees < 360; degrees += 3 ) {

			this.label.setDegrees( this.normal, degrees );
			this.label.setZoom( zoom );
			this.setLabelPosition( zoom, Utils.origin, Utils.yaxis );

			//this.getAxis( axis );
			dist = 100000000000000;

			for ( let idx = 0; idx < ConstellationLabel.labels.length && dist > bestDistance; idx ++ ) {

				let cLabel = ConstellationLabel.labels[ idx ];
				cLabel.setZoom( zoom );
				cLabel.getPosition( otherPos );

				let margin = ( this.label.getLabelHeight() + cLabel.getLabelHeight() ) / 16;
				dist = Math.min( this.label.distance( thisPlane, cLabel ) - margin, dist );

			}

			for ( let idx = 0; idx < allStars.length && dist > bestDistance; idx ++ ) {

				let star = allStars[ idx ];
				if ( star === this ) continue;
				if ( ! this.isNearbyStar( star ) ) continue;

				star.updateBrightnessAndRadius();
				if ( star.label && star.label.degreesDefined() ) star.label.setZoom( zoom );

				star.getPosition( otherPos );
				// Don't set a distance yet if this star is inside another.
				// if ( 1 + ( otherPos.distanceTo( this.mesh.position ) - star.getRadius() ) / this.radius
				// 	 > 0.1 ) {

				let newDist =
					this.label.distanceToCircle( thisPlane, otherPos, star.getRadius() );
				if ( star.label && star.label.degreesDefined() ) {

					newDist = Math.min( newDist, this.label.distance( thisPlane, star.label ) );

				}

				let margin = ( this.label.getLabelHeight() + star.label.getLabelHeight() ) / 64;
				dist = Math.min( dist, newDist - margin );

				// } else {

				// 	dist = 0;

				// }

			}

			DoubleStar.adjustAll();

			if ( dist > bestDistance ) {

				bestDistance = dist;
				bestDegrees = degrees;
				bestAngle = degrees * Math.PI / 180;
				//console.log( 'new best', this.getShortName(), this.constell, zoom, degrees, dist );

			}

		}

		if ( bestAngle === undefined ) {

			this.label.degrees = undefined;
			this.label.setVtrs( Utils.origin, Utils.origin );

		} else {

			this.label.setDegrees( this.normal, bestDegrees );
			this.label.setZoom( zoom );
			this.setLabelPosition( zoom, Utils.origin, Utils.yaxis );

			//console.log( 'best', this.getShortName(), this.constell, bestDegrees, 'zoom', zoom );

		}

	};

}();

/**
 *  A label is visible if:
 *  <ul>
 *    <li>It does not intersect any constellation label.</li>
 *    <li>It does not intersect a higher priority star.
 *    <li>It does not intersect the label of a higher priority star.
 *    <li>Its star does not intersect the label of a higher priority star.
 *  </ul>
 *  "Higher priority" means comea earlier in <code>allStars</code>.
 */
LabeledStar.prototype.setLabelVisibility = function () {

	let thisPlane = new Plane();
	let otherPos = new Vector3();

	return function ( zoom, limit ) {

		if ( ! this.label ) return true;
		let visible = true;

		if ( this.label.minZoom !== undefined ) {

			visible = this.label.minZoom <= zoom;

			//this.label.setVisible( visible, LabeledStar.labelGroup );

			return visible;

		}

		thisPlane.set( this.normal, - this.spherical.radius );

		this.updateBrightnessAndRadius( zoom );
		this.label.setZoom( zoom );

		for ( let idx = 0; idx < ConstellationLabel.labels.length && visible; idx ++ ) {

			let cLabel = ConstellationLabel.labels[ idx ];
			cLabel.setZoom( zoom );
			cLabel.getPosition( otherPos );
			let dist = this.label.distance( thisPlane, cLabel );

			let margin = ( this.label.getLabelHeight() + cLabel.getLabelHeight() ) / 16;
			if ( dist <= margin ) {

				visible = false;

			}

		}

		let starList = allStars;

		let starLen = limit ? Math.min( limit, starList.length ) : starList.length;
		DecoratedStar.setZoom( zoom );
		for ( let idx = 0; idx < starLen && visible; idx ++ ) {

			let star = starList[ idx ];
			if ( ! star.label ) continue;

			// precedence - if no higher priority star prevents it, we are visible.
			if ( star === this ) break;

			star.updateBrightnessAndRadius();
			star.label.setZoom( zoom );

			if ( ! this.isNearbyStar( star ) ) continue;

			star.getPosition( otherPos );
			let dist = 0;
			// if ( 1 + ( otherPos.distanceTo( this.mesh.position ) - star.getRadius() ) / this.radius
			// 		> 0.1 ) {

			dist = this.label.distanceToCircle( thisPlane, otherPos, star.getRadius() );

			if ( star.label ) {

				dist = Math.min( dist, this.label.distance( thisPlane, star.label ) );

			}

			// }
			visible = visible &&
				dist > ( this.getLabelHeight() + star.getLabelHeight() ) / 64;

		}

		this.label.setVisible( visible, LabeledStar.labelGroup );

		return visible;

	};

}();

LabeledStar.prototype.isNearbyStar = function () {

	let pos = new Vector3();

	return function ( star ) {

		if ( this === star ) return false;
		// No bsNo-only stars.
		if ( ! star.label ) return false;

		let labelReach = this.getLabelReach();
		star.getPosition( pos );
		let dist = this.mesh.position.distanceToSquared( pos );
		let maxDist =
			Math.pow( labelReach + star.getLabelReach(), 2 ) * 1.5;

		return dist < maxDist;

	};

}();

export default LabeledStar;
