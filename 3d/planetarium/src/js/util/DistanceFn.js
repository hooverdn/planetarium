/*
 * (MIT License)
 * Copyright © 2020-2021  Douglas N. Hoover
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

 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
 * MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
 * LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
 * OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
 * WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
 */

import Utils from '../Utils.js';
import Line3X from './Line3X.js';
import {
	Plane,
	Vector3,
} from '../../../js/three.js/three.module.js';

const sumInvDistanceFn = function () {

	let center = new Vector3();
	//center.copy( thisEntity.getPosition() );
	let normal = new Vector3();
	let thisPlane = new Plane();

	let vtr = new Vector3();
	let tmp1 = new Vector3();
	let tmp2 = new Vector3();
	let pos = new Vector3();
	let nearest = new Vector3();
	let line = new Line3X();
	let otherLine = new Line3X();

	return function (
		thisEntity, xVtr, yVtr, radius1, radius2,
		entityLists, posFn, lineFn, radiusFn, heightFn, logs ) {

		posFn( thisEntity, center );
		normal.copy( center );
		let thisLen = normal.length();
		normal.divideScalar( thisLen );
		thisPlane.set( normal, - thisLen );
		//let radiusSum = radius1 + radius2;

		if ( logs ) {

			console.log( 'center ', Utils.vectorToString( center ),
						 ', xVtr ', Utils.vectorToString( xVtr ),
						 ', yVtr ', Utils.vectorToString( yVtr ),
						 ', radius1 ', radius1, ', radius2 ', radius2 );

		}

		return function ( theta ) {

			// theta will be an array
			theta = theta[ 0 ];
			vtr.copy( xVtr );
			vtr.multiplyScalar( Math.cos( theta ) );

			tmp2.copy( yVtr );
			tmp2.multiplyScalar( Math.sin( theta ) );

			vtr.add( tmp2 );

			tmp1.copy( vtr ).multiplyScalar( radius2 ).add( center );
			// + radius1, not -, because we don't want to include the
			// star in label's line segment
			tmp2.copy( vtr ).multiplyScalar( radius1 ).add( center );
			//thisEntity.localToWorld( tmp1 );
			//thisEntity.localToWorld( tmp2 );

			line.start.copy( tmp2 );
			line.end.copy( tmp1 );
			line.projectOnPlane( thisPlane );

			if ( logs ) console.log( 'line', Utils.vectorToString( tmp2 ),
									 Utils.vectorToString( tmp1 ) );

			let val1 = 0;
			let val2 = 0;

			// XXX: skip constellation labels for now
			for ( let jdx = 0; jdx < entityLists.length; jdx ++ ) {

				let entities = entityLists[ jdx ];

				for ( let idx = 0; idx < entities.length; idx ++ ) {

					const entity = entities[ idx ];
					if ( thisEntity === entity ) continue;
					posFn( entity, pos );
					thisPlane.projectPoint( pos, pos );
					// if ( pos.distanceToSquared( worldCenter ) >
					// 	 Math.pow( radiusSum + entity.getRadius(), 2 ) * 2 /*10*/ ) continue;

					let hasLine = lineFn( entity, otherLine );
					let increm1 = 0, increm2 = 0;
					if ( hasLine ) {

						// isn't the projection done by planar distance?
						otherLine.projectOnPlane( thisPlane );
						let distSq = line.planarDistanceToLineSq( otherLine, xVtr, yVtr );
						//console.log( distSq );
						let dist = Math.max(
							0,
							Math.sqrt( distSq ) - ( heightFn( entity ) + heightFn( thisEntity ) ) / 2
						);
						increm1 = 1 / dist;
						increm2 = 1 / distSq;

						// if ( logs ) {

						// 	if ( entity.desigNo === '78' ) {

						// 		console.log( 'theta ', theta,
						// 					 ' cos ', Math.cos( theta ),
						// 					 ' sin ', Math.sin( theta ),
						// 					 ' vtr ', vtr );
						// 		line.lineClosestPoints( otherLine, true, true, tmp2, tmp1 );
						// 		console.log(
						// 			'this line ', line, 'this target ', tmp1,
						// 			'\nthat line ', otherLine, 'that target ', tmp2,
						// 			'\ndistanceSq ', tmp1.distanceToSquared( tmp2 )
						// 		);

						// 		line.start.sub( center );
						// 		otherLine.start.sub( center );
						// 		console.log( 'vtr center to start ', line.start );
						// 		console.log( 'vtr center to otherLine start ', otherLine.start );

						// 	}

						// 	console.log( entity.getShortName() + ' line increm ', increm );

						// }

						if ( logs && ( isNaN( increm1 ) || increm1 === Infinity ) )
							console.log( 'line', idx, thisEntity.getShortName(), thisEntity.constell,
										 entity.getShortName(), entity.constell, increm1, increm2,
										 Math.sqrt( distSq ), heightFn( entity ) / 2, heightFn( thisEntity ) / 2 );
						// if ( logs ) console.log( 'line', idx, entity.name, increm1, increm2,
						// 						 distSq );

					} else {

						line.closestPointToPoint( pos, true, nearest );
						let distance = Math.max( 0,
												 nearest.distanceTo( pos ) -
												 entity.getRadius() - heightFn( thisEntity ) / 2 );
						increm1 = 1 / ( distance * distance );
						increm2 = increm1;
						if ( logs && ( isNaN( increm1 ) || increm1 === Infinity ) )
							console.log( thisEntity.getShortName(), thisEntity.constell,
										 entity.getShortName(), entity.constell,
										 'point increm', increm1,
										 'dist to center', nearest.distanceTo( pos ),
										 'radius', entity.getRadius() );
						// if ( logs && idx === 10 ) console.log( 'circle', idx, entity.name,
						// 						 Utils.vectorToString( pos ),
						// 						 'nearest', Utils.vectorToString( nearest ),
						// 						 increm1 );

					}

					// if, by chance, tmp1 coincided with the position,
					// use Infinity instead of NaN.
					val1 = isNaN( increm1 )
						? Infinity
						: ( increm1 + val1 );
					val2 = isNaN( increm2 )
						? Infinity
						: ( increm2 + val2 );
					//if ( logs ) console.log( 'val ' + val );

				}

				if ( logs )
					console.log( Math.round( ( theta * 180 / Math.PI ) * 1000 ) / 1000,
								 'subtotal ', val1, '\n' );

			}

			return [ val1, val2 ]; // * ( strong ? 1.0e16 : 1.0e16 );

		};

	};

}();


export { sumInvDistanceFn };
