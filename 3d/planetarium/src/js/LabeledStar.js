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
	Frustum,
	Group,
	Plane,
	Vector3,
} from 'three';
import { ssettings, } from './SSettings.js';
import { constellations, allStars } from './constellations.js';
import DecoratedStar from './DecoratedStar.js';
import StarLabel, { noConstellationColorCode } from './StarLabel.js';
import ConstellationLabel from './ConstellationLabel.js';
import ShadowStar from './ShadowStar.js';
import Line3X from './util/Line3X.js';
import Utils from './Utils.js';

let v3tmp = new Vector3();
let frustum = new Frustum();

class LabeledStar extends DecoratedStar {

	constructor( starData, zoom, colorLevel, baseBrightness, baseRadius ) {

		super( starData, zoom, colorLevel, baseBrightness, baseRadius );

		let letter = this.getLetter();
		let colorCode = this.getLabelColorCode();

		// normal vector to represent tangent plane at this star
		this.normal = new Vector3();
		this.normal.copy( this.mesh.position );
		this.normal.normalize();

		let shortName = this.getShortName() || letter;
		if ( shortName )
			this.label = new StarLabel( colorCode, shortName, starData );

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
		// ( label ? ( label.getPositionOffset( this.mesh.position ) +
		// 			label.getRadiusFrom( this.mesh.position ) ) : 0 );


	}

	findNearbyStars( label, candidates, nearbyStars ) {

		nearbyStars = nearbyStars || [];
		let len = candidates.length;
		for ( let idx = 0; idx < len; idx ++ ) {

			let star1 = candidates[ idx ];
			if ( this.isNearbyStar( label, star1 ) ) {

				nearbyStars.push( star1 );

			}

		}

		return nearbyStars;

	}

	computeLabelVectorsFromAngle( label, angle ) {

		// XXX: shouldn't we conpute a reference frame for the star
		// once for all when we find the normal?
		label.orthogVtr.copy( Utils.yaxis );
		label.orthogVtr.projectOnPlane( this.normal );
		label.orthogVtr.normalize();
		if ( label.orthogVtr.lengthSq() < 0.9 ) {

			label.orthogVtr.copy( Utils.zaxis );
			label.orthogVtr.projectOnPlane( this.normal );
			label.orthogVtr.normalize();

		}
		// Measure angles counterclockwise from East.
		label.vtr.crossVectors( this.normal, label.orthogVtr );
		label.vtr.applyAxisAngle( this.normal, - angle );
		label.orthogVtr.applyAxisAngle( this.normal, - angle );

	}

	setStarLabelVisible( visible ) {

		let starLabel = this.label;

		if ( starLabel ) {

			starLabel.setVisible( visible, LabeledStar.labelGroup );

		}
		return starLabel && visible;

	}

	static initStars( group, zoom, colorLevel, baseBrightness, baseRadius ) {

		zoom = zoom || ssettings.get( 'view', 'zoom' );
		baseBrightness = baseBrightness || ssettings.get( 'stars', 'starbrightness' );
		// what is this 1000 in terms of distance?
		baseRadius = baseRadius || 1000 * ssettings.get( 'stars', 'starradius' );
		colorLevel = colorLevel || ssettings.get( 'stars', 'colorlevel' );

		LabeledStar.infoTextGroup = LabeledStar.infoTextGroup || new Group();
		LabeledStar.infoTextGroup.name = 'infoTextGroup';
		group.add( LabeledStar.infoTextGroup );

		LabeledStar.labelGroup = new Group();
		LabeledStar.labelGroup.name = 'labelGroup';
		LabeledStar.infoTextGroup.add( LabeledStar.labelGroup );
		LabeledStar.infoTextGroup.add( ShadowStar.planetLabelGroup );

		for ( let idx = allStars.length - 1; idx >= 0; idx -- ) {

			let star = new LabeledStar(
				allStars[ idx ],
				zoom,
				colorLevel,
				baseBrightness,
				baseRadius
			);
			//star.stardata = allStars[ idx ];
			//star.index = idx;
			allStars[ idx ] = star;

			//if ( star.getBrightness() >= .01 ) {

			if ( star.label ) {

				star.label.setZoom( zoom );
				star.setLabelPosition( zoom, Utils.origin, Utils.yaxis );

			}
			star.addToGroup( group );

			//}

		}

	}

	// Could perhaps be in DecoratedStar, but is a mate with initStars,
	// which is better here.
	static updateStars( group, zoom, colorLevel, baseBrightness, baseRadius ) {

		zoom = zoom || ssettings.get( 'view', 'zoom' );
		baseBrightness = baseBrightness || ssettings.get( 'stars', 'starbrightness' );
		// what is this 1000 in terms of distance?
		baseRadius = baseRadius || 1000 * ssettings.get( 'stars', 'starradius' );
		colorLevel = colorLevel || ssettings.get( 'stars', 'colorlevel' );

		for ( let idx = 0; idx < allStars.length; idx ++ ) {

			allStars[ idx ].updateBrightnessAndRadius(
				zoom,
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

	static setLabelPositionAndVisibility( camera, up ) {

		let starList = allStars;

		camera.getWorldPosition( v3tmp );

		for ( let idx = 0; idx < starList.length; idx ++ ) {

			let star = starList[ idx ];

			if ( star.label ) {

				star.setLabelPosition( camera.zoom, v3tmp, up );
				if ( star.label.degrees ) {

					star.computeLabelVectorsFromAngle( star.label, star.label.degrees * Math.PI / 180 );

				}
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

		let starList = allStars;

		for ( let idx = 0; idx < starList.length; idx ++ ) {

			let star = starList[ idx ];
			if ( frustum.containsPoint( star.mesh.position ) ) {

				star.orientLabel( v3tmp, up );

			}

		}

	}

	static updatePlanetLabels( camera, up ) {

		//if ( ! main ) return; // nothing to do

		let starList = allStars;

		camera.getWorldPosition( v3tmp );

		ShadowStar.setLabelPositions( camera.zoom, v3tmp, up );

		let starLen = starList.length;
		for ( let idx = starLen - 1; idx >= 0; idx -- ) {

			let star = starList[ idx ];
			let starLabel = star.label;
			if ( ! starLabel ) continue;

			let visible = starLabel.minZoom <= camera.zoom;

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

			this.mesh.parent.updateMatrixWorld();
			this.mesh.localToWorld( vtr );

		}
		// else no change
		return vtr;

	}

	worldToLocal( vtr ) {

		if ( this.mesh.parent ) {

			this.mesh.parent.updateMatrixWorld();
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

// LabeledStar.prototype.computeLabelVectorsOld = function () {

// 	const xVtr = new Vector3();
// 	const yVtr = new Vector3();
// 	const tmp = new Vector3();

// 	return function ( zoom, recompute, precompute ) {

// 		let label = this.label;
// 		// Should never happen, but if we don't have such a label, just return.
// 		if ( ! label ) return;

// 		label.normal.copy( this.normal );
// 		if ( label.degreesDefined() && ! recompute ) {

// 			// we already have the necessary vectors
// 			return;

// 		}

// 		let angle = this.labelAngle !== undefined
// 			? this.labelAngle : label.angle;
// 		if ( angle !== undefined && ! recompute ) {

// 			this.computeLabelVectorsFromAngle( label, angle );
// 			Utils.roundVectorTo4( label.vtr );
// 			Utils.roundVectorTo4( label.orthogVtr );
// 			return;

// 		}

// 		if ( precompute ) return;

// 		// start by getting an orthonormal basis for the tangent plane
// 		// at this star's position.
// 		Geometry.getOrthonormal( this.normal, xVtr, yVtr );

// 		let nearbyStars = [];

// 		this.findNearbyStars( label, allStars, nearbyStars );

// 		if ( nearbyStars.length === 0 ) {

// 			// no nearby stars, so any label vectors will do;
// 			// just use our original orthonormal basis
// 			label.vtr = xVtr;
// 			label.orthogVtr = yVtr;
// 			Utils.roundVectorTo4( label.vtr );
// 			Utils.roundVectorTo4( label.orthogVtr );

// 			return;

// 		}

// 		let radius = this.getLabelReach();

// 		let ourStar = false;

// 		// function to minimize to find a good direction from star to label
// 		let f = sumInvDistanceFn(
// 			this, xVtr, yVtr, this.radius, radius,
// 			[ ConstellationLabel.labels, nearbyStars ],
// 			( ( star, vtr ) => star.getPosition( vtr ) ),
// 			( ( entity, line ) => entity.getAxis( line ) ),
// 			( entity => entity.getRadius() ),
// 			( entity => ( entity.getLabelHeight() ) ),
// 			ourStar //false //this.desigNo === '77'
// 		);

// 		// look for a good place to start the optimization
// 		let val = f( [ 0 ] );

// 		if ( ourStar ) {

// 			console.log( '0 val = ' + val );

// 		}

// 		let slices = 32;
// 		let start = 0;
// 		let cand = 0;
// 		for ( let idx = 1; idx < slices; idx ++ ) {

// 			cand = idx * 2 * Math.PI / slices;
// 			let val2 = f( [ cand ] );

// 			if ( ourStar ) console.log( idx * 360 / slices, ' val = ', val2 );
// 			if ( val2[ 0 ] < val[ 0 ]
// 				 || ( val2[ 0 ] === Infinity && val[ 0 ] === Infinity
// 					  && val2[ 1 ] < val[ 1 ] ) ) {

// 				val = val2;
// 				start = cand;

// 				if ( ourStar ) {

// 					console.log( 'best so far' + ( 360 * idx / slices ) + ' val = ' + val );

// 				}

// 			}

// 		}

// 		let theta = start;

// 		label.vtr.copy( xVtr );
// 		label.vtr.multiplyScalar( Math.cos( theta ) );
// 		tmp.copy( yVtr );
// 		tmp.multiplyScalar( Math.sin( theta ) );
// 		label.vtr.add( tmp );

// 		label.orthogVtr.copy( label.vtr );
// 		label.orthogVtr.cross( this.normal );

// 		Utils.roundVectorTo4( label.vtr );
// 		Utils.roundVectorTo4( label.orthogVtr );

// 	};

// }();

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
		pos.addVectors(
			this.mesh.position,
			unitVtr.multiplyScalar( this.radius + 1.1 * labelObj.getPositionOffset( /* fromPos */ ) )
		);
		labelObj.setPosition( pos );

		labelObj.lookAt( lookAtPos, up );

	};

}();

LabeledStar.getStarsNearRay = function () {

	const pos = new Vector3();

	return function ( ray, tol, starsNearRay ) {

		starsNearRay = starsNearRay || [];

		for ( let idx = 0; idx < allStars.length; idx ++ ) {

			let star = allStars[ idx ];
			if ( //star.getBrightness() > .01 &&
				ray.distanceSqToPoint( star.getPosition( pos ) )
					< star.getRadius() + tol ) {

				starsNearRay.push( star );

			}

		}

		return starsNearRay;

	};

}();


// Return a line from the far end of the label, if there is one,
// to the opposite side of the star.  Or if there is no label, the
// start and end of the line will just be the position of the
// star.
LabeledStar.prototype.getAxis = function () {

	return function ( line ) {

		const labelObj = this.label;

		if ( labelObj && labelObj.degreesDefined() ) {

			// const labelDiam =
			// 	  ( 2 * labelObj.labelMesh.radius *
			// 		StarLabel.getStarScaleFactor( zoom ) )
			// 	  / labelObj.scaleFactor;

			// Starting from the far edge of the star prevents putting
			// labels on the opposite sides of close doubles, so we won't do that.
			//line.start.copy( labelObj.vtr ).multiplyScalar( - this.radius ).add( pos );
			this.getPosition( line.start );
			line.end.copy( labelObj.vtr )
				.multiplyScalar( this.getLabelReach() )
				.add( line.start );

		} else {

			line = undefined;

		}
		return line;


	};

}();

// LabeledStar.prototype.setLine = function () {

// 	// direction of the line
// 	const vtr = new Vector3();

// 	const tmp = new Vector3();

// 	return function ( theta ) {

// 		this.line = this.line || new Line3X();
// 		vtr.copy( this.xVtr );
// 		vtr.multiplyScalar( Math.cos( theta ) );

// 		tmp.copy( this.yVtr );
// 		tmp.multiplyScalar( Math.sin( theta ) );

// 		vtr.add( tmp );

// 		// WHERE should radius1 and radius2 come from?  Rename?
// 		let radius1 = this.radius + this.label.labelMesh.height / 2;
// 		let radius2 = radius1 + this.label.labelMesh.width;
// 		this.line.start.copy( vtr ).multiplyScalar( radius1 ).add( this.position );
// 		this.line.end.copy( vtr ).multiplyScalar( radius2 ).add( this.position );

// 		this.label.vtr.copy( vtr );

// 	};

// }();

LabeledStar.prototype.computeLabelVectors = function () {

	let line = new Line3X();
	let axis = new Line3X();
	let otherLine = new Line3X();
	let otherAxis = new Line3X();
	let thisPlane = new Plane();
	let otherPlane = new Plane();
	let otherPos = new Vector3();

	return function ( zoom ) {

		if ( this.label.degreesDefined() ) {

			this.computeLabelVectorsFromAngle( this.label, this.label.degrees * Math.PI / 180 );
			return;

		}
		let bestAngle = undefined;
		let bestDegrees = undefined;
		let bestDistance = 0;

		this.updateBrightnessAndRadius( zoom );

		thisPlane.set( this.normal, - this.spherical.radius );

		let dist;

		// 120 slices
		for ( let degrees = 0; degrees < 360; degrees += 3 ) {

			let angle = degrees * Math.PI / 180;
			this.computeLabelVectorsFromAngle( this.label, angle );
			this.label.setZoom( zoom );
			this.setLabelPosition( zoom, Utils.origin, Utils.yaxis );

			//this.getAxis( axis );
			dist = 100000000000000;

			for ( let idx = 0; idx < ConstellationLabel.labels.length && dist > bestDistance; idx ++ ) {

				this.label.getLine( line );
				let cLabel = ConstellationLabel.labels[ idx ];
				cLabel.setZoom( zoom );
				cLabel.getPosition( otherPos );

				if ( cLabel.getAxis( otherAxis ) ) {

					otherAxis.projectOnPlane( thisPlane );
					let distSq = axis.planarDistanceToLineSq( otherAxis, this.label.vtr,
															  this.label.orthogVtr );

					let margin = ( this.label.getLabelHeight() + cLabel.getLabelHeight() ) / 2;

					let newDist = Math.max( 0, Math.sqrt( distSq ) - margin );
					// if ( newDist < dist ) {

					// 	console.log( 'new dist constell with angle', this.getShortName(),
					// 				 this.constell, zoom, degrees,
					// 				 cLabel.label, newDist );

					// }
					dist = Math.min( dist, newDist );

				} else {

					let radius = cLabel.getRadiusFrom();
					let newDist = Math.max( 0, line.distanceToPoint( otherPos )
											- ( radius + this.label.getLabelHeight() / 2 ) );
					// if ( newDist < dist ) {

					// 	console.log( 'new dist constell', this.getShortName(), this.constell, zoom, degrees,
					// 				 cLabel.label, newDist );

					// }
					dist = Math.min( dist, newDist );

				}

			}

			for ( let idx = 0; idx < allStars.length && dist > bestDistance; idx ++ ) {

				let star = allStars[ idx ];
				if ( star === this ) continue;

				// if ( this.desigNo === 27 && this.constell === 'Tau' &&
				// 	 star.letter === 'eta' && star.constell === 'Tau' ) {

				// 	console.log( 'Atlas and Alcyone' );

				// }
				star.updateBrightnessAndRadius( zoom );
				if ( star.label ) star.label.setZoom( zoom );

				if ( ! this.isNearbyStar( this.label, star ) ) continue;

				if ( star.getAxis( otherAxis ) ) {

					this.getAxis( axis );
					this.label.getLine( line );
					star.getPosition( otherPos );
					let c = otherPos.length();
					otherPlane.set( otherPos.normalize(), - c );
					otherAxis.projectOnPlane( thisPlane );
					axis.projectOnPlane( otherPlane );

					let distSq1 = line.planarDistanceToLineSq(
						otherAxis, this.label.vtr, this.label.orthogVtr );
					let dist1 = Math.sqrt( distSq1 );

					let distSq2 = otherLine.planarDistanceToLineSq(
						axis, star.label.vtr, star.label.orthogVtr );
					let dist2 = Math.sqrt( distSq2 );

					let dist3 = Math.min( dist1, dist2 );
					let newDist = Math.max(
						0,
						dist3 - ( this.getLabelHeight() + star.getLabelHeight() ) / 2 );
					// if ( newDist < dist ) {

					// 	console.log( 'new dist starLabel', this.getShortName(), this.constell, zoom, degrees,
					// 				 star.getShortName(), star.constell, newDist );

					// }
					dist = Math.min( dist, newDist );

				} else {

					star.getPosition( otherPos );
					let radius = star.getRadius();

					let newDist = Math.max(
						0,
						line.distanceToPoint( otherPos )
							- ( radius + this.label.getLabelHeight() / 2 )
					);
					// if ( newDist < dist ) {

					// 	console.log( 'new dist star', this.getShortName(), this.constell, zoom, degrees,
					// 				 star.getShortName(), star.constell, newDist );

					// }
					dist = Math.min( dist, newDist );

				}

			}

			if ( dist > bestDistance ) {

				bestDistance = dist;
				bestAngle = angle;
				bestDegrees = degrees;
				//console.log( 'new best', this.getShortName(), this.constell, zoom, degrees, dist );

			}

		}

		if ( bestAngle === undefined ) {

			this.label.vtr.set( 0, 0, 0 );
			this.label.orthogVtr.set( 0, 0, 0 );

		} else {

			let angle = bestDegrees * Math.PI / 180;
			this.label.degrees = bestDegrees;
			this.computeLabelVectorsFromAngle( this.label, angle );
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

	let line = new Line3X();
	let axis = new Line3X();
	let otherLine = new Line3X();
	let otherAxis = new Line3X();
	let thisPlane = new Plane();
	let otherPlane = new Plane();
	let otherNormal = new Vector3();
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

			this.getAxis( axis );

			let cLabel = ConstellationLabel.labels[ idx ];
			cLabel.setZoom( zoom );
			cLabel.getPosition( otherPos );

			if ( cLabel.getAxis( otherAxis ) ) {

				otherNormal.copy( otherPos ).normalize();
				let c = otherPos.length();
				otherPlane.set( otherNormal, - c );
				axis.projectOnPlane( otherPlane );
				let distSq = otherAxis.planarDistanceToLineSq( axis, cLabel.vtr, cLabel.orthogVtr );

				let margin = ( this.label.getLabelHeight() + cLabel.getLabelHeight() ) / 2;
				if ( distSq <= margin * margin ) {

					visible = false;

				}

			} else {

				let radius = cLabel.getRadiusFrom();
				let dist = axis.distanceToPoint( otherPos );
				if ( dist <= radius + this.label.getLabelHeight() / 2 ) {

					visible = false;

				}

			}

		}

		let starList = allStars;

		let starLen = limit ? Math.min( limit, starList.length ) : starList.length;
		for ( let idx = 0; idx < starLen && visible; idx ++ ) {

			let star = starList[ idx ];
			if ( ! star.label ) continue;

			// if ( this.desigNo === 20 && this.constell === 'Tau' ) {

			// 	if ( star.letter === 'eta' && star.constell === 'Tau' ) {

			// 		console.log( 'delta^2 and delta^1 Ori, zoom', zoom );

			// 	}

			// }

			// precedence - if no higher priority star prevents it, we are visible.
			if ( star === this ) break;

			star.updateBrightnessAndRadius( zoom );
			star.label.setZoom( zoom );

			if ( ! this.isNearbyStar( this.label, star ) ) continue;

			this.label.getLine( line );
			this.getAxis( axis );
			star.label.getLine( otherLine );
			star.getAxis( otherAxis );
			if ( axis.start.dot( otherAxis.start ) <= 0 ) continue;

			star.getPosition( otherNormal );
			let c = otherNormal.length();
			otherNormal.normalize();
			otherPlane.set( otherNormal, - c );


			otherAxis.projectOnPlane( thisPlane );
			axis.projectOnPlane( otherPlane );

			let distSq1 = line.planarDistanceToLineSq(
				otherAxis, this.label.vtr, this.label.orthogVtr );
			let dist1 = Math.sqrt( distSq1 );

			let distSq2 = otherLine.planarDistanceToLineSq(
				axis, star.label.vtr, star.label.orthogVtr );
			let dist2 = Math.sqrt( distSq2 );

			let dist = Math.min( dist1, dist2 );
			visible = visible &&
				dist > ( this.getLabelHeight() + star.getLabelHeight() ) / 2;

		}
		this.label.setVisible( visible, LabeledStar.labelGroup );

		return visible;

	};

}();

LabeledStar.prototype.isNearbyStar = function () {

	let pos = new Vector3();

	return function ( label, star ) {

		if ( this === star ) return false;
		// No bsNo-only stars.
		if ( ! star.label ) return false;

		let labelReach = this.getLabelReach();
		star.getPosition( pos );
		let dist = pos.projectOnPlane( this.normal ).lengthSq();
		//let dist = this.mesh.position.distanceToSquared( pos );
		let maxDist =
			Math.pow( labelReach + star.getLabelReach(), 2 ) * 1.5;

		return dist < maxDist;

	};

}();

export default LabeledStar;
