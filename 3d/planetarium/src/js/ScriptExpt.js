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
	Vector3,
} from '../../js/three.js/three.module.js';

import API from './API.js';


/**
 *  Sigmoid function [0, 1]-> [0, 1].
 */
function smoother( start, stop ) {

	const min = 1 / ( 1 + Math.exp( - start ) );
	const max = 1 / ( 1 + Math.exp( - stop ) );
	const maxMinusMin = max - min;
	const stopMinusStart = stop - start;

	return function ( num ) {

		//return num;
		if ( num === 0.0 || num === 1.0 ) return num;

		num = stopMinusStart * num + start;
		return ( 1 / ( 1 + Math.exp( - num ) ) - min ) / maxMinusMin;

	};

}

class Chain {

	constructor( stepList ) {

		this.index = 0;
		this.stepList = stepList || [];

	}

	reset() {

		this.index = 0;

	}

	addStep( timeout, fn ) {

		if ( typeof timeout === 'object' ) {

			this.stepList.push( timeout );

		} else {

			this.stepList.push( { timeout: timeout, fn: fn } );

		}

	}

	addSteps( stepList, start, end ) {

		start = start || 0;
		end = end || stepList.length;
		for ( let idx = start; idx < end; idx ++ ) {

			this.stepList.push( stepList[ idx ] );

		}

	}

	run() {

		let self = this;
		let entry = this.stepList[ this.index ++ ];
		if ( entry ) {

			setTimeout(
				function () {

					entry.fn();
					self.run();

				},
				entry.timeout
			);

		}

	}

}

// function chain( fnList, index ) {

// 	index = index || 0;
// 	if ( index >= fnList.length ) return;
// 	return fnList[ index ]( chain( fnList, index + 1 ) );

// }

function noop() {}

class SmoothUpdate {

	constructor( steps, stepTimeMs, starts, goals, update, smoothers ) {

		this.step = 0;
		this.steps = steps;
		this.stepTimeMs = stepTimeMs;
		this.starts = Array.isArray( starts ) ? starts : [ starts ];
		this.goals = Array.isArray( goals ) ? goals : [ goals ];
		this.update = update;
		this.smoothers = smoothers;

	}

	takeStep() {

		this.step ++;
		let vals = [];
		for ( let idx = 0; idx < this.starts.length; idx ++ ) {

			let lambda = this.smoothers[ idx ]( this.step / this.steps );
			vals.push(
				this.starts[ idx ] * ( 1 - lambda ) +
					this.goals[ idx ] * lambda
			);

		}

		this.update( vals );

	}

	addToChain( chain ) {

		let self = this;
		for ( let idx = 0; idx < this.steps; idx ++ ) {

			chain.addStep(
				this.stepTimeMs,
				() => self.takeStep()
			);

		}

	}

}


class Script {

}

Script.run = function () {

	let planetName = 'saturn';
	let node = new Vector3();
	let latLong = {};
	API.findAscendingNode( planetName, undefined, node );
	node.multiplyScalar( - 1 ); // descending node
	API.getLatLongFromWorldZenith( node, latLong );

	API.setLatLong( latLong.lat, latLong.longt );

};


export default Script;
