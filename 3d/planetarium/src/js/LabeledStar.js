
import {
	Group,
	Vector3,
} from 'three.js';
import { allStars, mainStars, constellations, colors } from './constellations.js';
import DecoratedStar from './DecoratedStar.js';
import { unit, distance } from './Star.js';
import StarLabel from './StarLabel.js';
import ConstellationDisplay from './ConstellationDisplay.js';

let baseStarScaleFactor = distance / 1000;
let v3tmp = new Vector3();

class LabeledStar extends DecoratedStar {

	constructor( starData, zoom, colorLevel, baseBrightness, baseRadius ) {

		super( starData, zoom, colorLevel, baseBrightness, baseRadius );

		let letter = this.getLetter();
		let colorCode = this.getNameColorCode();

		// normal vector to represent tangent plane at this star
		this.normal = new Vector3();
		this.normal.copy( this.mesh.position );
		this.normal.normalize();

		if ( letter ) {

			this.letterLabel = new StarLabel( colorCode, letter );

		}
		if ( this.isMain() ) {

			let shortName = this.getShortName();
			if ( shortName ) {

				this.shortNameLabel = new StarLabel( colorCode, shortName );

			} else {

				this.shortNameLabel = this.letterLabel;

			}

		}

	}

	setLabelPosition( zoom, lookAtPos, up, shortName ) {

		let unitVtr = v3tmp;
		let labelObj = shortName ? this.shortNameLabel : this.letterLabel;
		unitVtr.copy( labelObj.vtr );

		var starScaleFactor = baseStarScaleFactor / Math.max( 1, zoom - 0.2 );
		labelObj.setScaleFactor( starScaleFactor );

		let pos = labelObj.getPosition();
		pos.addVectors(
			this.mesh.position,
			unitVtr.multiplyScalar( this.radius + labelObj.getPositionOffset() )
		);

		labelObj.lookAt( lookAtPos, up );

	}

	orientLabel( lookAtPos, up, shortName ) {

		let labelObj = shortName ? this.shortNameLabel : this.letterLabel;

		labelObj.lookAt( lookAtPos, up );

	}

	intersectsStarOrLabel( otherStar, starLabel, main ) {

		if ( otherStar.index !== this.index ) {

			if ( starLabel.intersectsStar( otherStar ) ) {

				starLabel.intersectsStar( otherStar );
				return true;

			}

			let otherLabel = main ? otherStar.shortNameLabel : otherStar.letterLabel;
			if ( otherStar.index < this.index && starLabel.intersects( otherLabel ) ) {

				starLabel.intersects( otherLabel );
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
	setLabelVisibility( main ) {

		if ( main && ! this.shortNameLabel ) return;

		let visible = true;
		let starList = main ? mainStars : allStars;
		let starLabel = main ? this.shortNameLabel : this.letterLabel;

		if ( main ) {

			// check planets first
			for ( let idx = 0; idx < LabeledStar.shadows.length && visible; idx ++ ) {

				visible = visible && ! this.intersectsStarOrLabel( LabeledStar.shadows[ idx ], starLabel, main );

			}

		}


		for ( let idx = 0; idx < starList.length && visible; idx ++ ) {

			visible = visible && ! this.intersectsStarOrLabel( starList[ idx ], starLabel, main );

		}

		let labelGroup = main ? LabeledStar.shortNameGroup : LabeledStar.letterGroup;
		starLabel.setVisible( visible, labelGroup );

	}

	isMain() {

		if ( this.main === undefined ) {

			this.main = this.magnitude <= 3.9 || !! this.getWellKnownName();

		}

		return this.main;

	}

	computeDistanceGradient( star1, vtr ) {

		vtr = vtr || new THREE.Vector3( 0, 0, 0 );

		let pos0 = this.getPosition();
		let pos1 = star1.getPosition();

		vtr.copy( pos0 );
		vtr.sub( pos1 );
		vtr.multiplyScalar( Math.pow( pos0.distanceToSquared( pos1 ), - 1 ) );

		return vtr;

	}

	// computeLabelVectors() {

	// 	// first using only "main" stars, then using all
	// 	if ( this.main ) {

	// 		this.computeLabelVector( true );

	// 	}

	// 	this.computeLabelVector();

	// }

	sumConstellationGradients( constell, shortName, labelVtr ) {

		let starList = constell.stars;
		this.sumStarlistGradients( starList, shortName, labelVtr );

	}

	sumStarlistGradients( starList, shortName, labelVtr ) {

		let len = starList.length;
		for ( let idx = 0; idx < len; idx ++ ) {

			let star1 = allStars[ starList[ idx ] ];
			if ( ! shortName || star1.main ) {

				if ( this !== star1 ) {

					this.computeDistanceGradient( star1, v3tmp );
					labelVtr.add( v3tmp );

				}

			}

		}

	}


	computeLabelVectors( shortName ) {

		let label;
		if ( shortName ) {

			label = this.shortNameLabel;
			// Should never happen, but if we don't have such a label, just return.
			if ( ! label ) return;

		} else {

			label = this.letterLabel;

		}

		let constell = constellations[ this.constell ];
		let neighbors = constell.neighbors;

		let labelVtr = label.vtr;
		labelVtr.set( 0, 0, 0 );

		if ( neighbors ) {

			this.sumConstellationGradients( constell, shortName, labelVtr );
			for ( let idx = 0; idx < neighbors.length; idx ++ ) {

				let neighbor = constellations[ neighbors[ idx ] ];
				this.sumConstellationGradients(
					neighbor, shortName, labelVtr
				);

			}


		} else {

			// for stars that have no constellation, just build the
			// gradient against all constellations
			for ( let constName in constellations ) {

				if ( constellations.hasOwnProperty( constName ) ) {

					this.sumConstellationGradients(
						constellations[ constName ], shortName, labelVtr
					);

				}

			}

		}

		// there were no stars close enough, improvise a vector that
		// is not collinear with normal
		if ( labelVtr.x === 0 && labelVtr.y === 0 && labelVtr.z === 0 ) {

			if ( this.normal.x === 0 ) {

				labelVtr.x = 1.0;

			} else {

				labelVtr.x = this.normal.y;
				labelVtr.y = - this.normal.x;

			}

		}

		// project labelVtr onto tangent plane
		labelVtr.projectOnPlane( this.normal );
		labelVtr.normalize();

		label.orthogVtr.copy( labelVtr );
		label.orthogVtr.cross( this.normal );

		label.normal.copy( this.normal );

	}

	static initStars( zoom, colorLevel, baseBrightness, baseRadius, group ) {

		LabeledStar.infoTextGroup = new Group();
		LabeledStar.infoTextGroup.name = 'infoTextGroup';
		group.add( LabeledStar.infoTextGroup );

		LabeledStar.letterGroup = new Group();
		LabeledStar.letterGroup.name = 'letterGroup';
		LabeledStar.infoTextGroup.add( LabeledStar.letterGroup );
		LabeledStar.shortNameGroup = new Group();
		LabeledStar.shortNameGroup.name = 'letterGroup';
		LabeledStar.infoTextGroup.add( LabeledStar.shortNameGroup );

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

			if ( allStars[ idx ].radius >= .01 ) {

				allStars[ idx ].addToGroup( group );

			}

		}

		for ( let idx = 0; idx < mainStars.length; idx ++ ) {

			mainStars[ idx ] = allStars[ mainStars[ idx ] ];

		}

		for ( let idx = 0; idx < allStars.length; idx ++ ) {

			let star = allStars[ idx ];
			star.computeLabelVectors();
			star.computeLabelVectors( true );

		}

	}

	static updateStars( zoom, colorLevel, baseBrightness, baseRadius, group ) {

		for ( let idx = 0; idx < allStars.length; idx ++ ) {

			allStars[ idx ].updateBrightnessAndRadius(
				zoom,
				colorLevel,
				baseBrightness,
				baseRadius
			);

			if ( allStars[ idx ].radius < .01 ) {

				allStars[ idx ].removeFromGroup();

			} else {

				allStars[ idx ].addToGroup( group );

			}

		}

	}

	static setLabelPositionAndVisibility( camera, up, main ) {

		let starList = main ? mainStars : allStars;

		camera.getWorldPosition( v3tmp );

		if ( main ) {

			// do planets
			for ( let idx = 0; idx < LabeledStar.shadows.length; idx ++ ) {

				let shadow = LabeledStar.shadows[ idx ];
				shadow.setLabelPosition( camera.zoom, v3tmp, up, main );
				shadow.setLabelVisibility( main );

			}

		}

		for ( let idx = 0; idx < starList.length; idx ++ ) {

			let star = starList[ idx ];
			if ( ! main || star.main ) {

				star.setLabelPosition( camera.zoom, v3tmp, up, main );
				star.setLabelVisibility( main );

			}

		}

	}

	// Assuming: zoom has not changed, camera world pos may have
	// changed, up may have changed.
	static orientLabels( camera, up, main ) {

		camera.getWorldPosition( v3tmp );

		let starList = LabeledStar.shadows;
		
		if ( main ) {

			for ( let idx = 0; idx < starList.length; idx ++ ) {

				let star = starList[ idx ];
				if ( ! main || star.main ) {

					star.orientLabel( v3tmp, up, main );

				}

			}
		}

		starList = main ? mainStars : allStars;

		for ( let idx = 0; idx < starList.length; idx ++ ) {

			let star = starList[ idx ];
			if ( ! main || star.main ) {

				star.orientLabel( v3tmp, up, main );

			}

		}

	}

}


export default LabeledStar;
