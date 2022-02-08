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
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
 * MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
 * LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
 * OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
 * WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
 */

import { time } from './Time.js';
import Utils from './Utils.js';

const sec = 1000;
const min = 60 * sec;
const hour = 60 * min;
const day = 24 * hour;
const year = 365.2425 * day;

const makeRecording = false;
let canvas;
let render = undefined;
let scene = undefined;

let elem = document.createElement( 'a' );
document.body.appendChild( elem );

function setCanvasRenderScene( canvasIn, renderIn, sceneIn ) {

	canvas = canvasIn;
	render = renderIn;
	scene = sceneIn;

}


let months = [
	'Jan.',
	'Feb.',
	'Mar.',
	'Apr.',
	'May ',
	'Jun.',
	'Jul.',
	'Aug.',
	'Sep.',
	'Oct.',
	'Nov.',
	'Dec.'
];

function getDateString( dateObj, withTime ) {

	let date = dateObj.getUTCDate();
	let dayStr = ( date < 10 ? '0' : '' ) + date + ' ';
	let dateStr = [
		dateObj.getUTCFullYear(),
		months[ dateObj.getUTCMonth() ],
		dayStr
	];
	if ( withTime ) {

		let hours = dateObj.getUTCHours();
		hours = hours < 10 ? '0' + hours : hours;

		let min = dateObj.getUTCMinutes();
		min = min < 10 ? '0' + min : min;

		let sec = dateObj.getUTCSeconds();
		sec = sec < 10 ? '0' + sec : sec;

		dateStr.push(
			hours + 'h',
			min + 'm',
			sec + 's'
		);

	}

	dateStr.push( 'UTC' );
	return dateStr;

}



const dateTime = new Date();
function getDateTimeStringUTC( timeval, template ) {

	if ( typeof timeval === 'object' ) {

		timeval = timeval.getTime();

	}

	dateTime.setTime( timeval );

	let year = dateTime.getUTCFullYear();
	template = template.replaceAll( '%YYYY', year );

	let month = months[ dateTime.getUTCMonth() ];
	template = template.replaceAll( '%MM', month );

	let day = dateTime.getUTCDate();
	day = day < 10 ? '0' + day : '' + day;
	template = template.replaceAll( '%DD', day );

	let hour = dateTime.getUTCHours();
	hour = hour < 10 ? '0' + hour : '' + hour;
	template = template.replaceAll( '%hh', hour );

	let min = dateTime.getUTCMinutes();
	min = min < 10 ? '0' + min : '' + min;
	template = template.replaceAll( '%mm', min );

	let sec = dateTime.getUTCSeconds();
	sec = sec < 10 ? '0' + sec : '' + sec;
	template = template.replaceAll( '%ss', sec );

	return template;

}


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
		// Wrong? Should it be start and stop?
		if ( num === 0.0 || num === 1.0 ) return num;

		num = stopMinusStart * num + start;
		return ( 1 / ( 1 + Math.exp( - num ) ) - min ) / maxMinusMin;

	};

}

function doAfter( timeout, fn ) {

	if ( typeof timeout === 'object' ) {

		fn = timeout.fn;
		timeout = timeout.timeout;

	}

	if ( timeout > 0 ) {

		return new Promise( ( resolve ) => {

			setTimeout(
				() => {

					if ( fn ) fn();
					resolve();

				},
				timeout );

		} );

	} else {

		return new Promise( ( resolve ) => {

			if ( fn ) fn();
			resolve();

		} );

	}

}

let frameCt = 1;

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

	async run() {

		let idx = 0;

		let afterRender = scene.onAfterRender;
		if ( makeRecording ) {

			scene.onAfterRender = function () {

				let url = canvas.toDataURL( 'image/png' );
				elem.href = url;
				elem.download = 'script-video-' + fps + 'fps-' +
					Utils.intDigits( idx, 6 ) + '.png';
				elem.click();

			};

		}

		// Note that steps may add to stepList.
		for ( ; idx < this.stepList.length; idx ++ ) {

			let step = this.stepList[ idx ];
			await doAfter( makeRecording ? 500 : 6000 / fps, function () {

				step.fn();
				render();
				frameCt ++;

			} );
			//await doAfter( makeRecording ? 500 : 6000 / fps, function () {} );

		}

		console.log( 'Final number of steps: ', this.stepList.length );
		scene.onAfterRender = afterRender;
		return true;

	}

}

const fps = makeRecording ? 30 : 10;

function realTime() {

	return ( frameCt * 1000 ) / fps;

}

function noop() {

	time.incrementTime( { millis: 1000 / fps } );

}

class SmoothUpdate {

	constructor( timeSpan, starts, goals, update, smoothers ) {

		this.step = 0;
		this.stepTimeMs = 1000 / fps;
		this.steps = Math.round( timeSpan / this.stepTimeMs );
		if ( starts ) {

			this.starts = Array.isArray( starts ) ? starts : [ starts ];

		}

		if ( goals ) {

			this.goals = Array.isArray( goals ) ? goals : [ goals ];

		}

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

/**
 *  Return a SmoothUpdate that does nothing for <code>timeSpan</code>
 *  milliseconds.
 */
function pauseSteps( timeSpan ) {

	return new SmoothUpdate( timeSpan, [], [], noop, [] );

}

class ChainSection extends SmoothUpdate {

	constructor( prevSection, initializer, timeSpan, update, smoothers ) {

		super( timeSpan, undefined, undefined, update, smoothers );
		this.prevSection = prevSection;
		this.initializer = initializer;

	}

	addToChain( chain ) {

		if ( this.initializer ) {

			let self = this;
			chain.addStep(
				0,
				function () {

					self.initializer();

				}
			);

		}

		super.addToChain( chain );

	}

}

export {
	Chain,
	smoother,
	makeRecording,
	fps,
	pauseSteps, noop,
	ChainSection,
	setCanvasRenderScene,
	sec, min, hour, day, year,
	months,
	getDateString,
	getDateTimeStringUTC,
	realTime,
};
