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

import { ssettings } from './SSettings.js';
import { audioCtx } from './Tone.js';

const bufferDuration = 2;
let buffer = null;
let bandHz = 100;

class Noise {

	static init() {

		if ( buffer === null ) {

			const bufferSize = bufferDuration * audioCtx.sampleRate;
			buffer = audioCtx.createBuffer( 1, bufferSize, audioCtx.sampleRate );

			const data = buffer.getChannelData( 0 );

			for ( let idx = 0; idx < bufferSize; idx ++ ) {

				data[ idx ] = Math.random() * 2 - 1;

			}

		}

	}

	constructor( destination ) {

		destination = destination || audioCtx.destination;

		this._started = false;

		this._noise = audioCtx.createBufferSource();
		this._noise.buffer = buffer;
		this._noise.loop = true;

		this._bandpass = audioCtx.createBiquadFilter();
		this._bandpass.type = 'bandpass';
		this._bandpass.frequency.value = bandHz;
		this._noise.connect( this._bandpass );

		this._gainNode = audioCtx.createGain();
		this._gainNode.gain.value = 0;


		this._bandpass.connect( this._gainNode );

		this._gainNode.connect( destination );

	}

	setHz( noiseHz ) {

		this._bandpass.frequency.value = noiseHz;

	}

	setGain( gain, after ) {

		gain *= ssettings.get( 'audio', 'audioVolume' );
		after = this._started ? ( after || 0.00001 ) : 0;

		//this._gainNode.gain.value = gain;

		let time = audioCtx.currentTime + 0.05;//after;
		//this._gainNode.gain.cancelAndHoldAtTime( audioCtx.currentTime );
		try {

			this._gainNode.gain.exponentialRampToValueAtTime( gain || 0.0000000001, time );

		} catch ( e ) {

			this._gainNode.gain.setTargetAtTime( gain, audioCtx.currentTime, after / 3.5 );

		}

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

export default Noise;
