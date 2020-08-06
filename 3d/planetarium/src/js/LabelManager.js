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
	Group,
	Spherical,
	Vector3
} from 'three';

import { distance } from './Star.js';
import StarLabel from './StarLabel.js';
import LabeledStar from './LabeledStar.js';
import ConstellationLabel from './ConstellationLabel.js';
import ShadowStar from './ShadowStar.js';
import { ssettings } from './SSettings.js';

import { constellations } from './constellations.js';

import Utils from './Utils.js';
let radians = Utils.radians;

let baseOpacity = 0.9;
let baseStarScaleFactor = distance / 1000;

let labelManager = null;

class LabelManager {

	constructor( camera, renderer ) {

		this.camera = camera;
		this.renderer = renderer;
		this.up = new Vector3();

		this.commonGroup = new Group();
		this.commonGroup.visible = false;
		LabeledStar.infoTextGroup = LabeledStar.infoTextGroup || new Group();
		LabeledStar.infoTextGroup.add( this.commonGroup );

		//this.planetInfoGroup = planetInfoGroup;
		this.displayGroup = LabeledStar.labelGroup;
		this.planetGroup = LabeledStar.planetLabelGroup;
		this.displayLabels = false;
		this.enabled = true;

		let self = this;
		ssettings.addListener(
			'decoration', 'labels',
			labelsOn => self.setLabels( labelsOn )
		);

	}

	static createLabelManager( camera, renderer ) {

		labelManager = new LabelManager( camera, renderer );
		return labelManager;

	}

	static getLabelManager() {

		return labelManager;

	}

	nextDisplayMode() {

		switch ( this.displayLabels ) {

		case 'false':
			ssettings.set( 'decoration', 'labels', 'true' );
			break;

		case 'true':
			ssettings.set( 'decoration', 'labels', 'planetsonly' );
			break;

		default:
			ssettings.set( 'decoration', 'labels', 'false' );

		}

	}

	setLabels( labelsOn ) {

		this.displayLabels = labelsOn;

		this.setUpDirection();

		switch ( this.displayLabels ) {

		case 'true':
			ShadowStar.recomputeLabelVectors = true;
			LabeledStar.setLabelPositionAndVisibility( this.camera, this.up, false );
			ShadowStar.recomputeLabelVectors = false;
			this.displayGroup.visible = true;
			this.planetGroup.visible = true;
			this.commonGroup.visible = true;
			//this.planetInfoGroup.visible = ( idx === 0 );
			break;

		case 'planetsonly':
			ShadowStar.recomputeLabelVectors = true;
			LabeledStar.setLabelPositionAndVisibility( this.camera, this.up, false );
			ShadowStar.recomputeLabelVectors = false;
			this.displayGroup.visible = false;
			this.planetGroup.visible = true;
			this.commonGroup.visible = false;
			break;

		default:
			this.displayGroup.visible = false;
			this.planetGroup.visible = false;
			this.commonGroup.visible = false;

		}

	}

	orientDisplay() {

		if ( this.enabled && this.displayLabels ) {

			this.setUpDirection();
			LabeledStar.orientLabels( this.camera, this.up );

		}

	}

	updateDisplay( starLabels, planetLabels ) {

		if ( this.enabled && this.displayLabels ) {

			this.setUpDirection();
			if ( starLabels ) {

				LabeledStar.setLabelPositionAndVisibility(
					this.camera, this.up );

			} else if ( planetLabels ) {

				LabeledStar.updatePlanetLabels( this.camera, this.up );

			}
			LabeledStar.orientLabels( this.camera, this.up );

			//this.positionConstellationLabels();
			for ( let constell in constellations ) {

				if ( constellations.hasOwnProperty( constell ) ) {

					var constellation = constellations[ constell ];
					this.orientConstellationLabels(
						constellation, this.camera.zoom );

				}

			}

		}

	}

	setUpDirection() {

		Utils.findScreenUpDirection( this.camera, this.renderer, this.up );

	}

	orientConstellationLabels( constellation, zoom ) {

		zoom = zoom || this.camera.zoom;
		var starScaleFactor = StarLabel.getStarScaleFactor( zoom );
		// baseStarScaleFactor / Math.max( 1, 0.55 * Math.pow( zoom, 0.7 ) );
		var labelObjs = constellation.labelObjs;
		if ( ! labelObjs ) return;
		var labelObj;
		for ( var idx = 0; idx < labelObjs.length; idx ++ ) {

			labelObj = labelObjs[ idx ];

			// Here, we orient the label "up" if it has no preferred
			// orientation.  LabelObj.orthogVtr used to be undefined
			// in this case, because it had never been set.  Now it is
			// always defined but will be the zero vector if it has
			// never been set.
			if ( ! labelObj.orthogVtr.equals( Utils.origin ) ) {

				labelObj.labelMesh.up = labelObj.orthogVtr;
				if ( labelObj.orthogVtr.dot( this.up ) < 0 ) {

					labelObj.orthogVtr.multiplyScalar( - 1 );

				}

			} else {

				labelObj.labelMesh.up.copy( this.up );

			}
			labelObj.labelMesh.lookAt( this.camera.position );
			labelObj.setScaleFactor( starScaleFactor );

		}

	}

	// constellationHasOnscreenStar( constellation, frustum ) {

	// 	let stars = constellation.stars;
	// 	for ( let idx = 0; idx < stars.length; idx ++ ) {

	// 		let star = allStars[ stars[ idx ] ];
	// 		if ( star.letter && frustum.containsPoint( star.getPosition() ) ) {

	// 			return true;

	// 		}

	// 	}
	// 	return false;

	// }

	// positionConstellationLabels() {

	// 	let frustum = LabeledStar.getCameraFrustum( this.camera );

	// 	for ( let constell in constellations ) {

	// 		if ( constellations.hasOwnProperty( constell ) && constell !== '' ) {

	// 			let constellation = constellations[ constell ];
	// 			if ( frustum.intersectsBox( constellation.box ) ) { // &&

	// 				//this.constellationHasOnscreenStar( constellation, frustum ) ) {

	// 				for ( var idx = 0; idx < constellation.labelPos.length; idx ++ ) {

	// 					let pos = constellation.labelPos[ idx ];
	// 					//let pos = constellation.labelObjs[ 0 ].getPosition();
	// 					let f = LabelManager.constellationDistanceFunction(
	// 						constell, frustum, this.camera.zoom
	// 					);
	// 					let result = numeric.uncmin( f, [ pos.x, pos.y, pos.z ] );
	// 					let soln = result.solution;
	// 					pos.set( soln[ 0 ], soln[ 1 ], soln[ 2 ] );
	// 					pos.multiplyScalar( distance / pos.length() );
	// 					constellation.labelObjs[ idx ].getPosition().copy( pos );

	// 					if ( constellation.labelObjs[ idx ].parent !== this.commonGroup ) {

	// 						constellation.labelObjs[ idx ].setVisible( true, this.commonGroup );

	// 					}

	// 				}

	// 			} else {

	// 				// remove labels
	// 				let len = constellation.labelObjs.length;
	// 				for ( let idx = 0; idx < len; idx ++ ) {

	// 					constellation.labelObjs[ idx ].setVisible( false, this.commonGroup );

	// 				}

	// 			}

	// 		}

	// 	}

	// }

	// static constellationDistanceFunction( constell, frustum, zoom ) {

	// 	return function ( position ) {

	// 		let pos = new Vector3( position[ 0 ], position[ 1 ], position[ 2 ] );
	// 		pos.multiplyScalar( distance / pos.length() );
	// 		let val = 0;

	// 		for ( let constell2 in constellations ) {

	// 			if ( constellations.hasOwnProperty( constell2 ) && constell2 !== '' ) {

	// 				let isConstell = constell === constell2;
	// 				let constellation = constellations[ constell2 ];
	// 				if ( frustum.intersectsBox( constellation.box ) ) {

	// 					let starList = constellation.stars;
	// 					let len = starList.length;
	// 					for ( let idx = 0; idx < len; idx ++ ) {

	// 						let star = allStars[ starList[ idx ] ];
	// 						let pos2 = star.getPosition();
	// 						if ( star.letter && frustum.containsPoint( pos2 ) ) {

	// 							let distSq = zoom * pos.distanceToSquared( pos2 );
	// 							if ( isConstell ) {

	// 								val += 1.0e16 / distSq;
	// 								val += pos.distanceToSquared( pos2 ) * 1.0e-16;

	// 							} else {

	// 								val += 1.0e18 / distSq;

	// 							}
	// 							if ( isNaN( val ) ) val = Infinity;

	// 						}

	// 						// off-screen label penalty
	// 						let planes = frustum.planes;
	// 						let len = planes.length;
	// 						let penalty = 0;
	// 						for ( let idx = 0; idx < len; idx ++ ) {

	// 							let dist = planes[ idx ].distanceToPoint( pos );
	// 							if ( dist < 0 ) penalty -= dist;

	// 						}

	// 						val += penalty * 1.0e-8;

	// 					}

	// 				}

	// 			}

	// 		}

	// 		return val;

	// 	};

	// }

}

Object.assign(
	LabelManager.prototype,
	{

		noDisplay: 0,
		all: 1,
		greekOrBright: 3,
		bsNos: 4,
		greekLettersBright: 5,
		greekLetters: 6,
		displayModeMax: 2,

	}
);

LabelManager.prototype.addConstellationLabels = function () {

	const spherical = new Spherical();
	const normal = new Vector3();
	const pos = new Vector3();

	return function () {

		var constell;
		var labelObj, labelPos;
		var split = true;

		for ( var cstl in constellations ) {

			if ( cstl !== '' && constellations.hasOwnProperty( cstl ) ) {

				constell = constellations[ cstl ];
				constell.labelObjs = [];

				for ( var idx = 0; idx < constell.labelPos.length; idx ++ ) {

					labelPos = constell.labelPos[ idx ];
					labelObj = new ConstellationLabel(
						constell.color,
						constell.nom.toUpperCase(),
						undefined,
						22,
						baseOpacity - 0.2,
						split,
						'italic'
					);

					spherical.set(
						distance * 1.0002,
						radians( 90 - labelPos.latitude ),
						radians( 90 + labelPos.longitude )
					);

					pos.setFromSpherical( spherical );
					labelObj.setPosition( pos );

					if ( constell.labelAngles &&
						 typeof constell.labelAngles[ idx ] === 'number' ) {

						let angle = constell.labelAngles[ idx ];
						labelObj.getPosition( normal );
						normal.normalize();
						labelObj.orthogVtr.copy( Utils.yaxis );
						labelObj.orthogVtr.projectOnPlane( normal );
						labelObj.orthogVtr.normalize();
						labelObj.orthogVtr.applyAxisAngle(
							normal, - angle * Math.PI / 180 );
						labelObj.vtr.crossVectors( normal, labelObj.orthogVtr );

					}
					this.commonGroup.add( labelObj.labelMesh );

					constell.labelObjs.push( labelObj );

				}
				//this.orientConstellationLabels( constell, zoom );

			}

		}

	};

}();

export default LabelManager;
