/*
 * (MIT License)
 * Copyright © 2021-2  Douglas N. Hoover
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

import { audioCtx, Ab, Bb, C, D, E, F, G, A, B, sol, la, } from './Tone.js';
import Utils from './Utils.js';

const bufferDuration = 1;
const channelCt = 1;
let buffer = null;

class WhiteChord {

	static init() {

		if ( buffer === null ) {

			const bufferSize = Math.round( bufferDuration * audioCtx.sampleRate / E );
			buffer = audioCtx.createBuffer( channelCt, bufferSize, audioCtx.sampleRate );

			const data = [];

			for ( let idx = 0; idx < channelCt; idx ++ ) {

				data[ idx ] = buffer.getChannelData( idx );

			}

			const wf = 0.25;
			const br = 0.25;
			const PI = Math.PI;
			const sin = Math.sin;

			for ( let idx = 0; idx < bufferSize; idx ++ ) {

				let t = idx / bufferSize;
				let gainMod = 1 / 4;
				data[ 0 ][ idx ] =
					( sin( t * 2 * PI )
					  //+ sin( 2 * t * 2 * PI ) / 16
					  + sin( 4 * t * 2 * PI ) / 8
					) * gainMod;

			}

		}

	}

	constructor( destination ) {

		destination = destination || audioCtx.destination;

		this._started = false;

		this._noise = audioCtx.createBufferSource();
		this._noise.buffer = buffer;
		this._noise.loop = true;

		this._gainNode = audioCtx.createGain();
		this._gainNode.gain.value = 0;


		this._noise.connect( this._gainNode );

		this._gainNode.connect( destination );

	}

	setHz( noiseHz ) {

		this._bandpass.frequency.value = noiseHz;

	}

	setGain( gain, after ) {

		after = this._started ? ( after || 0.00001 ) : 0;

		let time = audioCtx.currentTime + 0.05;//after;
		this._gainNode.gain.exponentialRampToValueAtTime( gain || 0.0000000001, time );

	}

	setEnergy( gain, after ) {

		this.setGain( gain, after );

	}

	isActive() {

		return this._gainNode.gain.value > 0.00001;

	}

	start( after ) {

		this._started = true;

		after = after || 0;
		let startTime = audioCtx.currentTime + after;

		this._noise.start( startTime );

	}

	setInactive( after ) {

		this.setGain( 0, after );

	}

	stop( after ) {

		after = after || 0;
		let stopTime = audioCtx.currentTime + after;

		this.setGain( 0, stopTime );
		this._noise.stop( stopTime );
		this._started = false;

	}

	reset() {

		if ( this._started ) this.stop();

	}

}

export default WhiteChord;
