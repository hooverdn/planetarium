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
	Vector3,
} from 'three';
import { ssettings, } from './SSettings.js';
import { constellations, allStars } from './constellations.js';
import DecoratedStar from './DecoratedStar.js';
import StarLabel, { noConstellationColorCode } from './StarLabel.js';
import ConstellationLabel from './ConstellationLabel.js';
import Geometry from './Geometry.js';
import Line3X from './util/Line3X.js';
import Utils from './Utils.js';
import { viewer } from './Viewer.js';

let v3tmp = new Vector3();
let v3tmp2 = new Vector3();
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
		this.label = new StarLabel( colorCode, shortName, starData.label );

		this.name = this.getLongName();

	}

	static getStarScaleFactor( zoom ) {

		// 0.90 keeps label size steady, 0.88 lets them grow a bit.
		return StarLabel.baseStarScaleFactor / Math.max( 1, Math.pow( zoom, 0.88 ) );

	}

	getLabelHeight() {

		return this.label.labelMesh.height;

	}

	setLabelPosition( zoom, lookAtPos, up ) {

		let unitVtr = v3tmp;
		let labelObj = this.label;
		unitVtr.copy( labelObj.vtr );

		labelObj.setScaleFactor( LabeledStar.getStarScaleFactor( zoom ) );

		let pos = labelObj.getPosition();
		pos.addVectors(
			this.mesh.position,
			unitVtr.multiplyScalar( this.radius + labelObj.getPositionOffset() )
		);
		// if ( this.constell === 'Sco' &&
		// 	 ( this.letter === 'mu^1' || this.letter === 'mu^2' ) ) {

		// 	this.getWorldPosition( v3tmp );
		// 	labelObj.labelMesh.getWorldPosition( v3tmp2 );
		// 	console.log(
		// 		this.letter + ' Sco', shortName,
		// 		'radius', this.radius,
		// 		'label obj position offset', labelObj.getPositionOffset(),
		// 		'this.mesh.position', this.mesh.position,
		// 		'world', v3tmp,
		// 		'labelObj position', pos,
		// 		'world', v3tmp2
		// 	);

		// }
		labelObj.lookAt( lookAtPos, up );

	}

	orientLabel( lookAtPos, up ) {

		let labelObj = this.label;

		labelObj.lookAt( lookAtPos, up );

	}

	intersectsStarOrLabel( otherStar, starLabel ) {

		if ( otherStar.index !== this.index ) {

			if ( starLabel.intersectsStar( otherStar ) ) {

				return true;

			}

			let otherLabel = otherStar.label;
			if ( otherStar.index < this.index && starLabel.intersects( otherLabel ) ) {

				return true;

			}

		}

		return false;

	}

	/**
	 *  A label is visible if:
	 *  <ul>
	 *    <li>It does not intersect any constellation label.</li>
	 *    <li>It does not intersect (or perhaps come too close to)
	 *         any star of the given class.</li>
	 *    <li>It does not intersect any label of a star in the
	 *        class that has a lower serial number.</li>
	 */
	setLabelVisibility( zoom ) {

		let visible = true;
		let starList = allStars;
		let starLabel = this.label;

		if ( starLabel.minZoom !== undefined ) {

			visible = starLabel.minZoom <= zoom;

			starLabel.setVisible( visible, LabeledStar.labelGroup );

			return visible;

		}

		// check planets first
		for ( let idx = 0; idx < LabeledStar.shadows.length && visible; idx ++ ) {

			visible = visible && ! this.intersectsStarOrLabel( LabeledStar.shadows[ idx ], starLabel );

		}

		for ( let idx = 0; idx < starList.length && visible; idx ++ ) {

			let star = starList[ idx ];
			//if ( frustum.containsPoint( star.mesh.position ) ) {

			visible = visible && ! this.intersectsStarOrLabel( star, starLabel );

			//}

		}

		starLabel.setVisible( visible, LabeledStar.labelGroup );

		return visible;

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

		return this.radius + ( label ? 2 * label.labelMesh.radius : 0 );

	}


	findNearbyStars( label, candidates, nearbyStars ) {

		nearbyStars = nearbyStars || [];
		let labelReach = this.getLabelReach();
		let len = candidates.length;
		for ( let idx = 0; idx < len; idx ++ ) {

			let star1 = candidates[ idx ];
			if ( this !== star1 ) {

				let dist = this.mesh.position.distanceToSquared( star1.mesh.position );
				let maxDist =
					Math.pow( labelReach + star1.getLabelReach(), 2 ) * 15;

				if ( dist < maxDist ) {

					nearbyStars.push( star1 );

				}

			}

		}

		return nearbyStars;

	}

	computeLabelVectorsFromAngle( label, angle ) {

		label.orthogVtr = Utils.yaxis.clone();
		label.orthogVtr.projectOnPlane( this.normal );
		label.orthogVtr.normalize();

		// Measure angles counterclockwise from East.
		label.vtr = new Vector3().crossVectors( this.normal, label.orthogVtr );
		label.vtr.applyAxisAngle( this.normal, - angle * Math.PI / 180 );
		label.orthogVtr.applyAxisAngle( this.normal, - angle * Math.PI / 180 );

	}

	computeLabelVectors( zoom, recompute, precompute ) {

		let label = this.label;
		// Should never happen, but if we don't have such a label, just return.
		if ( ! label ) return;

		label.normal = this.normal.clone();
		if ( label.vtr && ! recompute ) {

			//console.log( 'Already have label.vtr = ' + JSON.stringify( label.vtr ) );
			// we already have the necessary vectors
			return;

		}

		let angle = this.labelAngle !== undefined ? this.labelAngle : label.angle;
		if ( angle !== undefined && ! recompute ) {

			this.computeLabelVectorsFromAngle( label, angle );
			Utils.roundVectorTo4( label.vtr );
			Utils.roundVectorTo4( label.orthogVtr );
			return;

		}

		if ( precompute ) return;

		// start by getting an orthonormal basis for the tangent plane
		// at this star's position.
		let xVtr = new Vector3();
		let yVtr = new Vector3();
		Geometry.getOrthonormal( this.normal, xVtr, yVtr );

		// if ( this.desigNo === '77' ) {

		// 	console.log( 'zoom ', zoom );

		// }
		let nearbyStars = [];

		this.findNearbyStars( label, allStars, nearbyStars );

		if ( nearbyStars.length === 0 ) {

			console.log( 'no nearby stars', this.constell, this.letter );
			// no nearby stars, so any label vectors will do;
			// just use our original orthonormal basis
			label.vtr = xVtr;
			label.orthogVtr = yVtr;
			Utils.roundVectorTo4( label.vtr );
			Utils.roundVectorTo4( label.orthogVtr );

			return;

		}

		let radius = this.radius +
			label.labelMesh.radius * LabeledStar.getStarScaleFactor( zoom ) / label.scaleFactor;

		let ourStar = false;
		// if ( this.constell === 'Del' && this.letter === 'delta' ) {

		// 	console.log( 'ourStar = ', this.constell, this.letter );
		// 	ourStar = true;

		// }

		// let vtr = Geometry.oppositeDirection(
		// 	this, xVtr, yVtr, this.radius, radius,
		// 	[ ConstellationLabel.labels, nearbyStars ],
		// 	( ( star, vtr ) => star.getWorldPosition( vtr ) ),
		// 	( ( entity, line ) => entity.getAxis( shortName, zoom, line ) ),
		// 	true,
		// 	ourStar //false //this.desigNo === '77'
		// );

		// function to minimize to find a good direction from star to label
		let f = Geometry.sumInvDistanceFn(
			this, xVtr, yVtr, this.radius, radius,
			[ ConstellationLabel.labels, nearbyStars ],
			( ( star, vtr ) => vtr.copy( star.getPosition() ) ),
			( ( entity, line ) => entity.getAxis( zoom, line ) ),
			( entity => entity.getRadius( zoom ) ),
			( entity => ( entity.getLabelHeight( zoom ) / 2 ) ),
			ourStar //false //this.desigNo === '77'
		);

		// look for a good place to start the optimization
		let val = f( [ 0 ] );

		if ( ourStar ) {

			console.log( '0 val = ' + val );

		}

		let slices = 32;
		let start = 0;
		let cand = 0;
		for ( let idx = 1; idx < slices; idx ++ ) {

			cand = idx * 2 * Math.PI / slices;
			let val2 = f( [ cand ] );

			if ( ourStar ) console.log( idx, ' val = ', val2 );
			if ( val2[ 0 ] < val[ 0 ]
				 || ( val2[ 0 ] === Infinity && val[ 0 ] === Infinity
					  && val2[ 1 ] < val[ 1 ] ) ) {

				val = val2;
				start = cand;

			}

		}
		//if ( this.desigNo === '77' ) console.log( 'start = ', start, ' idx = ', Math.round( start / ( Math.PI / 8 ) ) );

		//let result = numeric.uncmin( f, [ start ], 0.0000000001 );

		let theta = start; //result.solution[ 0 ] % ( 2 * Math.PI );

		label.vtr = xVtr;
		label.vtr.multiplyScalar( Math.cos( theta ) );
		let tmp = new Vector3();
		tmp.copy( yVtr );
		tmp.multiplyScalar( Math.sin( theta ) );
		label.vtr.add( tmp );

		label.orthogVtr = label.vtr.clone();
		label.orthogVtr.cross( this.normal );

		Utils.roundVectorTo4( label.vtr );
		Utils.roundVectorTo4( label.orthogVtr );

	}


	// computeInitialLabelVector( shortName, labelVtr, orthogVtr, nearbyStars ) {

	// 	// let constell = constellations[ this.constell ];
	// 	// let neighbors = constell.neighbors;

	// 	labelVtr.set( 0, 0, 0 );

	// 	this.sumGradients( shortName, labelVtr, nearbyStars );

	// 	// there were no stars close enough, improvise a vector that
	// 	// is not collinear with normal
	// 	if ( nearbyStars.length === 0 ) {

	// 		if ( this.normal.x === 0 ) {

	// 			labelVtr.x = 1.0;

	// 		} else {

	// 			labelVtr.x = this.normal.y;
	// 			labelVtr.y = - this.normal.x;

	// 		}

	// 	}

	// 	// project labelVtr onto tangent plane
	// 	labelVtr.projectOnPlane( this.normal );
	// 	labelVtr.normalize();

	// 	orthogVtr.copy( labelVtr );
	// 	orthogVtr.cross( this.normal );

	// 	return nearbyStars;

	// }

	setStarLabelVisible( visible ) {

		let starLabel = this.label;

		if ( starLabel ) {

			starLabel.setVisible( visible, LabeledStar.labelGroup );

		}
		return starLabel && visible;

	}

	static initStars( group, zoom, colorLevel, baseBrightness, baseRadius, precompute ) {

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

		for ( let idx = 0; idx < allStars.length; idx ++ ) {

			let star = new LabeledStar(
				allStars[ idx ],
				zoom,
				colorLevel,
				baseBrightness,
				baseRadius
			);
			star.stardata = allStars[ idx ];
			star.index = idx;
			allStars[ idx ] = star;

			//if ( star.getBrightness() >= .01 ) {

			star.addToGroup( group );

			//}

		}

		if ( precompute ) {

			for ( let idx = 0; idx < allStars.length; idx ++ ) {

				let star = allStars[ idx ];

				// main first because it comes first when cycling through labels
				if ( star.main ) star.computeLabelVectors( true, zoom, false, true );
				star.computeLabelVectors( false, zoom, false, true );

			}

			for ( let jdx = 0; jdx < 3; jdx ++ ) {

				for ( let idx = 0; idx < allStars.length; idx ++ ) {

					let star = allStars[ idx ];

					// main first because it comes first when cycling through labels
					if ( star.main ) star.computeLabelVectors( true, zoom, true, true );
					star.computeLabelVectors( false, zoom, false, true );

				}

			}

		}

		for ( let idx = 0; idx < allStars.length; idx ++ ) {

			let star = allStars[ idx ];

			// main first because it comes first when cycling through labels
			if ( star.main ) star.computeLabelVectors( true, zoom );
			star.computeLabelVectors( false, zoom );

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

	static getStarsNearRay( ray, tol, starsNearRay ) {

		starsNearRay = starsNearRay || [];

		//for ( let idx = 0; idx < LabeledStar.shadows.length; idx ++ ) {
		let zoom = ssettings.get( 'view', 'zoom' );
		for ( let idx = 0; idx < allStars.length; idx ++ ) {

			let star = allStars[ idx ];
			if ( //star.getBrightness() > .01 &&
				 ray.distanceSqToPoint( star.getPosition() ) < zoom * ( star.getRadius() + tol ) ) {

				starsNearRay.push( star );

			}

		}

		return starsNearRay;

	}

	// static findOnscreenStars( frustum, candidates, onscreenStars ) {

	// 	onscreenStars = onscreenStars || [];

	// 	// It might make sense to have this one loop for short
	// 	// candidate lists, like mainStars and to loop through
	// 	// constellations whose box intersects the frustum when the
	// 	// candidate list is longer, as for allStars.

	// 	let len = candidates.length;
	// 	for ( let idx = 0; idx < len; idx ++ ) {

	// 		let star = candidates[ idx ];
	// 		if ( frustum.containsPoint( star.getPosition() ) ) {

	// 			onscreenStars.push( star );

	// 		}

	// 	}

	// }

	static setLabelPositionAndVisibility( camera, up ) {

		let starList = allStars;

		//let frustum = LabeledStar.getCameraFrustum( camera );
		camera.getWorldPosition( v3tmp );

		// list constellations that might be visible
		// let constellationVisibility = {};
		// for ( let constell in constellations ) {

		// 	if ( constellations.hasOwnProperty( constell ) ) {

		// 		constellationVisibility[ constell ] =
		// 			frustum.intersectsBox( constellations[ constell ].box );

		// 	}

		// }

		for ( let idx = 0; idx < starList.length; idx ++ ) {

			let star = starList[ idx ];

			star.setLabelPosition( camera.zoom, v3tmp, up );
			star.setLabelVisibility( camera.zoom );

		}
		for ( let idx = 0; idx < LabeledStar.shadows.length; idx ++ ) {

			let shadow = LabeledStar.shadows[ idx ];

			if ( shadow.label.vtr ) {

				let noVtrs = true;
				shadow.setLabelPosition( camera.zoom, LabeledStar.shadows/*onscreen*/, v3tmp, up,
										 noVtrs );

			}
			//shadow.label.setScaleFactor(
			//	LabeledStar.getStarScaleFactor( camera.zoom )
			//);

		}
		for ( let idx = 0; idx < LabeledStar.shadows.length; idx ++ ) {

			let shadow = LabeledStar.shadows[ idx ];

			if ( shadow.label.vtr ) {

				let noVtrs = true;
				shadow.setLabelPosition( camera.zoom, LabeledStar.shadows/*onscreen*/, v3tmp, up,
										 noVtrs );

			}
			//shadow.label.setScaleFactor(
			//	LabeledStar.getStarScaleFactor( camera.zoom )
			//);

		}

		// Planets: do them last so they can take account of star
		// label positions
		for ( let idx = 0; idx < LabeledStar.shadows.length; idx ++ ) {

			LabeledStar.shadows[ idx ].updatePositionEtc();

		}

		let onscreen = LabeledStar.shadows; //.concat( mainStars );
		//LabeledStar.findOnscreenStars( frustum, LabeledStar.shadows, onscreen );
		//LabeledStar.findOnscreenStars( frustum, mainStars, onscreen );

		let needAdjust = false;
		let homePlanet = viewer.homePlanet;
		var filter = function ( shadow ) {

			return shadow.planet !== homePlanet ||
				( shadow.planet.name === 'Sun' && homePlanet.isInnerPlanet() );

		};
		let shadows = LabeledStar.shadows.filter( filter );

		for ( let idx = 0; idx < shadows.length; idx ++ ) {

			needAdjust = needAdjust || shadows[ idx ].needAdjustLabel();

		}
		if ( needAdjust ) {

			for ( let idx = 0; idx < shadows.length; idx ++ ) {

				let shadow = shadows[ idx ];

				if ( shadow.setLabelVisibility() ) {

					shadow.setLabelPosition( camera.zoom, shadows /* onscreen */, v3tmp, up );

				}

			}
			for ( let idx = 0; idx < shadows.length; idx ++ ) {

				let shadow = shadows[ idx ];

				if ( shadow.setLabelVisibility() ) {

					shadow.setLabelPosition( camera.zoom, shadows /* onscreen */, v3tmp, up );

				}

			}

			// for ( let idx = LabeledStar.shadows.length - 1; idx >= 0; idx -- ) {

			// 	let shadow = LabeledStar.shadows[ idx ];

			// 	if ( shadow.planet === viewer.homePlanet ||
			// 		 ( shadow.planet.name === 'Sun' &&
			// 		   viewer.homePlanet.isInnerPlanet() ) ) {

			// 		shadow.setLabelVisibility( false );
			// 		continue;

			// 	}
			// 	shadow.setLabelPosition( camera.zoom, shadows /* onscreen */, v3tmp, up );
			// 	shadow.setLabelVisibility();
			// 	shadow.setStarLabelVisible( true );

			// }

		}

	}


	// Assuming: zoom has not changed, camera world pos may have
	// changed, up may have changed.
	static orientLabels( camera, up ) {

		Utils.getCameraFrustum( camera, frustum );
		camera.getWorldPosition( v3tmp );

		let starList = LabeledStar.shadows;

		for ( let idx = 0; idx < starList.length; idx ++ ) {

			let shadow = starList[ idx ];
			if ( frustum.containsPoint( shadow.planet.mesh.getWorldPosition( v3tmp2 ) ) ) {

				shadow.orientLabel( v3tmp, up );

			}

		}

		starList = allStars;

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

		for ( let idx = 0; idx < LabeledStar.shadows.length; idx ++ ) {

			LabeledStar.shadows[ idx ].updatePositionEtc();

		}

		let onscreen = LabeledStar.shadows; //.concat( starList );

		let starLen = starList.length;
		for ( let idx = 0; idx < starLen; idx ++ ) {

			let star = starList[ idx ];
			let starLabel = star.label;
			let visible = starLabel.minZoom <= camera.zoom;
			for ( let jdx = 0; ( jdx < shadowLen ) && visible; jdx ++ ) {

				let shadow = LabeledStar.shadows[ jdx ];
				let shadowLabel = shadow.label;
				if ( shadowLabel.labelMesh.parent ) {

					visible = visible &&
						! star.intersectsStarOrLabel( shadow, starLabel );

				}

			}

		}

		let homePlanet = viewer.homePlanet;
		var filter = function ( shadow ) {

			return shadow.planet !== homePlanet ||
				( shadow.planet.name === 'Sun' && homePlanet.isInnerPlanet() );

		};
		let shadows = LabeledStar.shadows.filter( filter );
		let shadowLen = shadows.length;
		let needAdjust = false;
		for ( let idx = 0; idx < shadowLen; idx ++ ) {

			needAdjust = needAdjust || shadows[ idx ].needAdjustLabel();

		}
		if ( needAdjust ) {

			for ( let idx = 0; idx < LabeledStar.shadows.length; idx ++ ) {

				let shadow = LabeledStar.shadows[ idx ];

				if ( shadow.setLabelVisibility() ) {

					shadow.setLabelPosition( camera.zoom, shadows/*onscreen*/, v3tmp, up );

				}

			}
			for ( let idx = 0; idx < LabeledStar.shadows.length; idx ++ ) {

				let shadow = LabeledStar.shadows[ idx ];

				if ( shadow.setLabelVisibility() ) {

					shadow.setLabelPosition( camera.zoom, shadows/*onscreen*/, v3tmp, up );

				}

			}

			// for ( let idx = LabeledStar.shadows.length - 1; idx >= 0; idx -- ) {

			// 	let shadow = LabeledStar.shadows[ idx ];

			// 	if ( shadow.planet === viewer.homePlanet ||
			// 		 ( shadow.planet.name === 'Sun' &&
			// 		   viewer.homePlanet.isInnerPlanet() ) ) {

			// 		shadow.setLabelVisibility( false );
			// 		continue;

			// 	}
			// 	shadow.setLabelPosition( camera.zoom, shadows/*onscreen*/, v3tmp, up );
			// 	shadow.setStarLabelVisible( true );

			// }

		}

	}

	getLabelColorCode() {

		if ( this.constell ) {

			return constellations[ this.constell ].color;

		} else {

			return noConstellationColorCode;

		}

	}

	// Return a line from the far end of the label, if there is one,
	// to the opposite side of the star.  Or if there is no label, the
	// start and end of the line will just be the position of the
	// star.
	getAxis( zoom, line ) {

		const labelObj = this.label;

		if ( labelObj && labelObj.vtr ) {

			zoom = zoom || 1.0;
			const labelRadius =
				  labelObj.labelMesh.radius * LabeledStar.getStarScaleFactor( zoom ) / labelObj.scaleFactor;

			line = line || new Line3X();

			// Starting from the far edge of the star prevents putting
			// labels on the opposite sides of close doubles.
			//line.start.copy( labelObj.vtr ).multiplyScalar( - this.radius );
			line.start.copy( this.getPosition() );
			line.end.copy( labelObj.vtr )
				.multiplyScalar( this.radius + labelObj.getPositionOffset() + labelRadius )
				.add( line.start );

			return line;

		} else {

			return undefined;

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


export default LabeledStar;
