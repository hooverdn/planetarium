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
	Vector3,
} from '../../js/three.js/three.module.js';
import StarLabel from './StarLabel.js';


/**
 *  A ConstellationLabel is a sort of standalone StarLabel.  It stands
 *  alone as an entity, not needing an accompanying entity like a
 *  star.  I.e. it has a position, radius, and returns a null axis.
 *
 *  Or it might have an axis or direction for labels that we don't
 *  want to allow to turn.  Or should we just allow none of them to
 *  turn?
 */
class ConstellationLabel extends StarLabel {

	constructor( abbr, colorIndex, label, labelData, fontSize, opacity, split, fontInfo ) {

		super( colorIndex, label, labelData, fontSize, opacity, split, fontInfo );

		ConstellationLabel.labels.push( this );
		ConstellationLabel.labelMeshes.push( this.labelMesh );
		this.labelMesh.abbr = abbr;
		this.name = label;

		let width = this.getLabelWidth();
		let height = this.getLabelHeight();
		this.radius = Math.sqrt( width * width + height * height ) / 2;

	}

	getShortName() {

		return this.label;

	}

	getWorldPosition( vtr ) {

		return this.labelMesh.getWorldPosition( vtr );

	}

	localToWorld( vtr ) {

		if ( this.labelMesh.parent ) {

			this.labelMesh.parent.updateMatrixWorld();
			this.labelMesh.localToWorld( vtr );

		}
		// else no change
		return vtr;

	}

	worldToLocal( vtr ) {

		if ( this.labelMesh.parent ) {

			this.labelMesh.parent.updateMatrixWorld();
			this.labelMesh.worldToLocal( vtr );

		}
		// else no change
		return vtr;

	}

	getRadius() {

		return this.radius;

	}

}

ConstellationLabel.prototype.getAxis = function () {

	const pos = new Vector3();

	return function ( line ) {

		if ( ! this.degreesDefined() ) {

			return undefined;

		} else {

			// Starting from the far edge of the star prevents putting
			// labels on the opposite sides of close doubles.
			//line.start.copy( labelObj.vtr ).multiplyScalar( - this.radius );
			line.start.copy( this.vtr ).multiplyScalar( - this.radius );
			line.end.copy( this.vtr ).multiplyScalar( this.radius );
			this.getPosition( pos );
			line.start.add( pos );
			line.end.add( pos );
			this.labelMesh.localToWorld( line.start );
			this.labelMesh.localToWorld( line.end );

			return line;

		}

	};

}();

ConstellationLabel.labels = [];
ConstellationLabel.labelMeshes = [];

export default ConstellationLabel;
