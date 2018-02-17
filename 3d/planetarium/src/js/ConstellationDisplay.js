/*
(MIT License)
Copyright 2017  Douglas N. Hoover

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
"Software"), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
*/

import * as THREE from 'three.js';
import { planets } from './DecoratedPlanet.js';

import { unit, distance } from './Star.js';
import LabeledStar from './LabeledStar.js';

import { allStars, constellations, colors } from './constellations.js';

import Utils from './Utils.js';
let radians = Utils.radians;

import Geometry from './Geometry.js';

import Text from './Text.js';
let stringAscends = Text.stringAscends;
let stringDescends = Text.stringDescends;

let baseOpacity = 0.9;
let baseStarScaleFactor = distance / 1000;

let log2 = Math.log2;
if ( ! log2 ) {

	var log_2 = Math.log( 2 );
	log2 = function ( x ) {

		return Math.log( x ) / log_2;

	};

}

let v3tmp = new THREE.Vector3();

// function createLabelSprite( colorCode, label, fontSize, opacity, split ) {

// 	if ( ! label ) return null;

// 	var labels = split ? label.split( ' ' ) : [ label ];

// 	fontSize = fontSize || 24;
// 	opacity = opacity || baseOpacity;

// 	let textureData = getTextureData( labels, fontSize, opacity, colorCode );
// 	let texture = textureData.texture;

// 	var spriteMaterial = new THREE.SpriteMaterial(
// 		{ map: texture, color: colors[ colorCode ], opacity: opacity, side: THREE.FrontSide } );
// 	var sprite = new THREE.Sprite( spriteMaterial );
// 	sprite.scale.set( texture.image.width, texture.image.height, 1 );
// 	sprite.width = texture.width;
// 	sprite.height = texture.height;
// 	sprite.radius = Math.sqrt( texture.width * texture.width + texture.height * texture.height ) / 2;
// 	//sprite.radius = height / 2;
// 	sprite.scaleFactor = 1;

// 	return sprite;

// }


/**
 *  Given two circles of radius r1 and r2, respectively, with centers
 *  distance d apart, return the angle that one of the points of
 *  intersection, if any, of the two circles, makes with the center of
 *  the first circle and the line segment joining the centers of the
 *  two circles.
 */
function findAngleCircles( r1, r2, d ) {

	// Case 1: disks don't intersect
	if ( r1 + r2 <= d ) {

		return 0;

	}

	// Case 2: disk 2 contains disk 1
	if ( r1 + d <= r2 ) {

		// no space available
		return Math.PI;

	}

	// Case 3: disk 1 contains disk 2
	if ( r2 + d <= r1 ) {

		// special treatment: exclude points on circle 1 that are
		// closer to the center of circle 2.
		// ???
		return Math.acos( ( d / 2 ) / r1 );
		//r2 = r1 + d/2;

	}

	let r1sq = r1 * r1;

	// (x, y) point of intersection
	// x^2 + y^2 = r1^2
	// (d - x)^2 + y^2 = r2^2
	// Substitute y^2 = r1^2 - x^2 in second equation and simplify to get:
	let x = ( d * d + r1sq - r2 * r2 ) / ( 2 * d );
	let y = Math.sqrt( r1sq - x * x );

	return Math.asin( y / r1 );

}

/**
 *  Given to points, p and q, distance d apart, and:
 *  <ul>
 *   <li> A circle of radius r around q.
 *   <li> A rectangle of given length and with with p at the center of one end.
 *  </ul>
 *  Return angle alpha such that the center line rectangle must have angle
 *  of at least alpha radians relative to the line between p and q.
 */
function findRectangleAngle( len, width, r, d ) {

	let hw = width / 2;

	if ( d > Math.sqrt( len * len + hw * hw ) + r ) {

		// no intersection possible
		return 0;

	}

	return Math.asin( ( r + hw ) / d );

}


// function angle( phi, theta ) {

// 	return new THREE.Vector2( theta, phi ).angle();

// }

const twoPi = 2 * Math.PI;

/**
 *  Remove newInt from oldInt and put any resulting nonempty pieces on
 *  intervalList.
 */
function removeArc( newInt, oldInt, intervalList ) {

	var newInt2;

	// It is not supposed to be possible for newInt.left < 0 and
	// nreInt.right > twoPi both to be true.
	// We won't fuss about = 0 or = twoPi.
	if ( newInt.left < 0 ) {

		newInt2 = { left: newInt.left + twoPi, right: twoPi };
		newInt.left = 0;

	} else if ( newInt.right > twoPi ) {

		newInt2 = { left: 0, right: newInt.right - twoPi };
		newInt.right = twoPi;

	}

	removeInterval( newInt, oldInt, intervalList );
	if ( newInt2 ) {

		removeInterval( newInt2, oldInt, intervalList );

	}

}

/**
 *  Remove newInt from oldInt and put any resulting nonempty pieces on
 *  intervalList.
 */
function removeInterval( newInt, oldInt, intervalList ) {

	if ( newInt.right <= oldInt.left || newInt.left >= oldInt.right ) {

		// no overlap
		intervalList.push( oldInt );

	} else if ( newInt.left <= oldInt.left && newInt.right < oldInt.right ) {

		oldInt.left = newInt.right;
		intervalList.push( oldInt );

	} else if ( newInt.left > oldInt.left && newInt.right >= oldInt.right ) {

		oldInt.right = newInt.left;
		intervalList.push( oldInt );

	} else if ( newInt.left > oldInt.left && newInt.right < oldInt.right ) {

		intervalList.push( { left: oldInt.left, right: newInt.left } );
		intervalList.push( { left: newInt.right, right: oldInt.right } );

	}

}

function removeArcInList( arc, arcList ) {

	if ( ! arc || arc.left === arc.right ) {

		return arcList;

	}

	var newList = [];
	for ( var idx = 0; idx < arcList.length; idx ++ ) {

		removeArc( arc, arcList[ idx ], newList );

	}

	return newList;

}


class ConstellationDisplay {

	constructor( infoTextGroup, planetInfoGroup, camera, renderer ) {

		this.infoTextGroup = infoTextGroup;
		this.camera = camera;
		this.renderer = renderer;
		this.up = new THREE.Vector3();

		this.displayGroups = [];
		this.shortNameGroup = new THREE.Group();
		this.commonGroup = new THREE.Group();
		this.letterGroup = new THREE.Group();
		this.letterGroup.visible = false;
		this.shortNameGroup.visible = false;
		this.commonGroup.visible = false;
		this.infoTextGroup.add( this.commonGroup );
		this.infoTextGroup.add( this.letterGroup );
		this.infoTextGroup.add( this.shortNameGroup );

		this.planetInfoGroup = planetInfoGroup;
		this.displayGroups.push( LabeledStar.shortNameGroup );
		this.displayGroups.push( LabeledStar.letterGroup );

		this.displayMode = 0;
		this.enabled = true;

	}

	constellationDisplayOn() {

		// Always show constellation names when display on.
		return true;

	}

	displayOff() {

		return this.displayMode === this.noDisplay;

	}

	nextDisplayMode() {

		this.displayMode = ( this.displayMode + 1 ) % this.displayModeMax;
		this.setUpDirection();

		for ( var idx = 0; idx < this.displayModeMax - 1; idx ++ ) {

			if ( this.displayMode === idx + 1 ) {

				LabeledStar.setLabelPositionAndVisibility( this.camera, this.up, idx === 0 );
				this.displayGroups[ idx ].visible = true;
				this.commonGroup.visible = true;
				this.planetInfoGroup.visible = ( idx === 0 );

			} else {

				this.displayGroups[ idx ].visible = false;

			}

		}
		if ( this.displayOff() ) {

			this.commonGroup.visible = false;
			this.planetInfoGroup.visible = false;

		}

	}

	orientDisplay() {

		if ( this.enabled && ! this.displayOff() ) {

			this.setUpDirection();
			LabeledStar.orientLabels( this.camera, this.up, this.displayMode === 1 );

		}

	}

	updateDisplay() {

		if ( this.enabled && ! this.displayOff() ) {

			this.setUpDirection();
			LabeledStar.setLabelPositionAndVisibility( this.camera, this.up, this.displayMode === 1 );

		}

	}

	disable() {

		this.enabled = false;
		this.displayMode = 0;

		for ( var idx = 0; idx < this.displayModeMax; idx ++ ) {

			this.infoTextGroup.remove( this.nameGroups[ idx ] );

		}

	}

	enable() {

		this.enabled = true;

	}

	setUpDirection() {

		Utils.findScreenUpDirection( this.camera, this.renderer, this.up );

	}

	checkStarNeighbors( star1, arcList, labelName ) {

		for ( let planetName in planets ) {

			if ( planets.hasOwnProperty( planetName ) ) {

				let planet = planets[ planetName ];
				if ( planet.spherical ) {

					arcList = this.checkStarNeighbor1( star1, arcList, labelName, planet );

					if ( arcList.length === 0 ) {

						return arcList;

					}

				}

			}

		}

		for ( let idx = 0; idx < allStars.length; idx ++ ) {

			// XXX: just check constellations adjacent to star's constellation?
			// Problem is stars that don't have one.  Give them one? (yes)

			var star = allStars[ idx ];

			arcList = this.checkStarNeighbor1( star1, arcList, labelName, star );

			if ( arcList.length === 0 ) {

				return arcList;

			}

		}

		return arcList;

	}

	checkStarNeighbor1( star1, arcList, labelName, star ) {

		if ( star && star.mesh && star !== star1 ) {

			arcList = this.checkStarNeighbor(
				star1,
				arcList,
				labelName,
				star.mesh.position,
				star.spherical,
				star.radius
			);

			if ( star[ labelName ] && star[ labelName ].spherical ) {

				// label has been positioned
				if ( star[ labelName ].height ) {

					// label is long text in a fixed rectangle
					arcList = this.checkStarNeighborBox(

						star1,
						arcList,
						labelName,
						star[ labelName ].position,
						star[ labelName ].spherical,
						star[ labelName ].radius,
						star[ labelName ].width,
						star[ labelName ].height,
						star[ labelName ].angle

					);

				} else {

					// label is in a "spherical" sprite
					arcList = this.checkStarNeighbor(

						star1,
						arcList,
						labelName,
						star[ labelName ].position,
						star[ labelName ].spherical,
						star[ labelName ].radius

					);

				}

			}

		}

		return arcList;

	}

	checkStarNeighbor(

		star1, arcList, labelName,
		position, spherical, radius

	) {

		// remove arc of star and its label, if any, from arc
		// intervals in arcList
		var dist = star1.mesh.position.distanceTo( position );
		var halfArc;
		var label = star1[ labelName ];

		if ( label.height ) {

			var len = star1.radius + label.width;
			var width = label.height;
			halfArc = findRectangleAngle( len, width, radius, dist );

		} else {

			var r1 = star1.radius * 1.2 + label.radius;
			var r2 = radius * 1.2 + label.radius;
			halfArc = findAngleCircles( r1, r2, dist );

		}

		var phi = spherical.phi - star1.spherical.phi;
		var theta = spherical.theta - star1.spherical.theta;
		var angle = new THREE.Vector2( theta, phi ).angle();
		var arc = { left: angle - halfArc, right: angle + halfArc };
		var arc2;
		if ( arc.left < 0 ) {

			arc2 = { left: arc.left + 2 * Math.PI, right: 2 * Math.PI };

		} else if ( arc.right > 2 * Math.PI ) {

			arc2 = { left: 0, right: arc.right - 2 * Math.PI };

		}

		arcList = removeArcInList( arc, arcList );

		if ( arc2 ) {

			arcList = removeArcInList( arc2, arcList );

		}

		return arcList;

	}


	checkStarNeighborBox(

		star1, arcList, labelName,
		position, spherical, radius,
		angle, width, height

	) {

		var arc;
		if ( star1[ labelName ].width ) {

			// rectangular label
			arc = Geometry.findExcludedAngles(

				star1.mesh.position,
				star1.radius +
                    star1[ labelName ].width,
				star1.radius,
				position, angle, width, height

			);

		} else {

			// circular label
			arc = Geometry.findExcludedAngles(

				star1.mesh.position,
				star1.radius +
                    star1[ labelName ].radius,
				star1[ labelName ].radius,
				position, angle, width, height

			);

		}

		arcList = removeArcInList( arc, arcList );
		return arcList;

	}

	addLabelToPlanet( planet ) {

		if ( ! planet.shortNameLabel ) {

			// colors.length - 2 is 'green' for planets
			planet.shortNameLabel = createLabel( colors.length - 2, planet.getName() );

		}

	}

	tryAddStarLabels( star, zoom ) {

		console.log( 'tryAddStarLabels' );
		let starScaleFactor = baseStarScaleFactor / Math.max( 1, zoom - 0.2 );

		// if ( star.letterLabel && star.shortNameLabel === star.letterLabel ) {

		// 	setScaleFactor( star.letterLabel, starScaleFactor );
		// 	this.tryAddStarLabel( star, 'letterLabel', this.commonGroup );

		// } else {

		var added = true;
		if ( star.shortNameLabel ) {

			setScaleFactor( star.shortNameLabel, starScaleFactor );
			added = this.tryAddStarLabel( star, 'shortNameLabel', this.shortNameGroup );

		}

		if ( star.letterLabel ) {

			setScaleFactor( star.letterLabel, starScaleFactor );
			let group = star.shortNameLabel ? this.letterGroup : this.commonGroup;
			this.tryAddStarLabel( star, 'letterLabel', group );

		}

		// }

	}

	orientStarLabels( star, zoom ) {

		console.log( 'orientStarLabels' );
		let starScaleFactor = baseStarScaleFactor / Math.max( 1, zoom - 0.2 );
		// if ( star.letterLabel && star.shortNameLabel === star.letterLabel ) {

		// 	setScaleFactor( star.letterLabel, starScaleFactor );
		// 	this.orientStarLabel( star, 'letterLabel', starScaleFactor );

		// } else {

		if ( star.shortNameLabel ) {

			setScaleFactor( star.shortNameLabel, starScaleFactor );
			this.orientStarLabel( star, 'shortNameLabel', starScaleFactor );

		}

		if ( star.letterLabel ) {

			setScaleFactor( star.letterLabel, starScaleFactor );
			this.orientStarLabel( star, 'letterLabel', starScaleFactor );

		}

		// }

	}

	tryAddStarLabel( star, labelName, labelGroup ) {

		var arcList = this.checkStarNeighbors( star,
											   [ { left: 0, right: twoPi } ],
											   labelName );

		if ( arcList.length === 0 && labelName === 'shortNameLabel' ) {

			// if short label not ok, try putting letter instead.
			// star.shortNameLabel = createLabel( star.getNameColorCode(),
			// 								   star.letterLabel.label );
			// arcList = this.checkStarNeighbors( star,
			// 								   [ { left: 0, right: twoPi } ],
			// 								   labelName );

		}

		if ( arcList.length > 0 ) {

			// first, rejoin any intervals split at 0, 2pi
			this.fuseArcs( arcList );

			// put the label object in the middle of the largest interval
			var len = 0, arc, newArc, newLen;
			for ( var jdx = 0; jdx < arcList.length; jdx ++ ) {

				newArc = arcList[ jdx ];
				newLen = newArc.right - newArc.left;

				if ( newLen > len ) {

					arc = newArc;
					len = newLen;

				}

			}

			var r = star.radius + star[ labelName ].radius;
			r /= star.spherical.radius * 1.0001;

			var angle = ( arc.right + arc.left ) / 2;
			var phi = star.spherical.phi + r * Math.sin( angle );
			// if ( phi < 0.1 || phi > Math.PI - 0.1 ) {

			//     // avoid putting label close to pole because many lines cross there
			//     angle = arc.left;
			//     phi = star.spherical.phi + r * Math.sin( angle );

			// }

			var theta = //star.spherical.theta + r / Math.sin( phi );
                star.spherical.theta + r * Math.cos( angle ) / Math.sin( phi );
			star[ labelName ].spherical = new THREE.Spherical(

				star.spherical.radius * 1.0001,
				phi,
				theta

			);

			star[ labelName ].angle = angle;
			star[ labelName ].position.setFromSpherical( star[ labelName ].spherical );
			labelGroup.add( star[ labelName ] );

			this.orientStarLabel( star, labelName );
			return true;

		} else {

			// console.log( 'No room for star label ' +
			//              star.getShortName() + ', ' + labelName );
			return false;

		}

	}

	orientStarLabel( star, labelName ) {

		if ( ! star[ labelName ].isSprite ) {

			star[ labelName ].up.copy( this.up );

			if ( star[ labelName ].label.length > 2 ) {

				var axis = star.mesh.position.clone().sub( star[ labelName ].position ).normalize();
				star[ labelName ].up.projectOnPlane( axis ).normalize();//applyAxisAngle( axis, angle );

			}
			star[ labelName ].lookAt( this.camera.position );

		}

	}

	orientConstellationLabels( constellation, zoom ) {

		console.log( 'orientConstellationLabels' );
		var starScaleFactor = baseStarScaleFactor / Math.max( 1, zoom - 0.2 );
		var labelObjs = constellation.labelObjs;
		if ( ! labelObjs ) return;
		var labelObj;
		for ( var idx = 0; idx < labelObjs.length; idx ++ ) {

			labelObj = labelObjs[ idx ];

			//if ( !labelObj.isSprite ) {

			labelObj.up.copy( this.up );
			labelObj.lookAt( this.camera.position );
			setScaleFactor( labelObj, starScaleFactor );
			//}

		}

	}

	tryAddPlanetLabel( planet ) {

		this.planetInfoGroup.remove( planet.shortNameLabel );

		// XXX: I don't understand this condition
		//if ( planet.mesh.scale.x >= planet.distance() * 4 ) {

		setScaleFactor( planet.shortNameLabel, planet.distance() * unit * 5 );
		this.tryAddStarLabel( planet, 'shortNameLabel', this.planetInfoGroup );

		//}

	}

	// actually, *planets* and stars
	// displayStarLabels() {

	// 	var items = DisplayItem.prototype.items;

	// 	for ( var idx = 0; idx < items.length; idx ++ ) {

	// 		// try to place label, first without stomping unlabeled, then
	// 		// however it can be done.
	// 		items[ idx ].adjustAndDisplayLabel( true ) ||
	//             items[ idx ].adjustAndDisplayLabel( false );

	// 	}

	// }

	addConstellationLabels( zoom ) {

		var constell;
		var labelObj, labelPos;
		var split = true;

		for ( var cstl in constellations ) {

			if ( cstl !== '' && constellations.hasOwnProperty( cstl ) ) {

				constell = constellations[ cstl ];
				constell.labelObjs = [];

				for ( var idx = 0; idx < constell.labelPos.length; idx ++ ) {

					labelPos = constell.labelPos[ idx ];
					labelObj = createLabelPlane(

						constell.color,
						constell.nom,
						32,
						baseOpacity - 0.2,
						split

					);

					labelObj.spherical = new THREE.Spherical(

						distance * 1.0002,
						radians( 90 - labelPos.latitude ),
						radians( 90 + labelPos.longitude )

					);

					labelObj.position.setFromSpherical( labelObj.spherical );

					this.commonGroup.add( labelObj );

					constell.labelObjs.push( labelObj );

				}
				this.orientConstellationLabels( constell, zoom );

			}

		}

	}

	updateFrustum() {

		this.frustum.setFromMatrix(
			new THREE.Matrix4().multiplyMatrices( this.camera.projectionMatrix,
												  this.camera.matrixWorldInverse )
		);

	}

	static createCanvas() {

		return document.createElement( 'canvas' );

	}

}

Object.assign(
	ConstellationDisplay.prototype,
	{

		noDisplay: 0,
		shortNames: 1,
		all: 2,
		greekOrBright: 3,
		bsNos: 4,
		greekLettersBright: 5,
		greekLetters: 6,
		displayModeMax: 3,

	}
);


export default ConstellationDisplay;
