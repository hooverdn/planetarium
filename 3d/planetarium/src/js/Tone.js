/*
 * (MIT License)
 * Copyright © 2021-22  Douglas N. Hoover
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

import Utils from './Utils';

const AudioContext = window.AudioContext || window.webkitAudioContext;

let audioCtx = undefined;

const step = Math.pow( 2, 1 / 12 );

//let overtones = [ doh, mi, sol, ti ];

// From https://pages.mtu.edu/~suits/notefreqs.html
const Ab = 220.00;
const Bfb = 233.08;
const Bb = 246.94;
const C = 261.63;
const Df = 277.18;
const D = 293.66;
const Ef = 311.13;
const E = 329.63;
const F = 349.23;
const Gf = 369.99;
const G = 392.00;
const Af = 415.30;
const A = 440.00;
const Bf = 466.16;
const B = 493.88;
const Ca = 523.25;

const notes = [
	C,
	Df,
	D,
	Ef,
	E,
	F,
	Gf,
	G,
	Af,
	A,
	Bf,
	B,
];

const refTone = Ab;

const doh = 1;
const re = D / C;
const mi = E / C;
const fa = F / C;
const sol = G / C;
const la = A / C;
const ti = B / C;

let toneIdx = 0;

class Tone {

	static createAudioContext() {

		if ( ! audioCtx ) audioCtx = new AudioContext();

		return audioCtx;

	}

	constructor( destination ) {

		destination = destination || audioCtx.destination;

		this._started = false;

		this._oscillator = audioCtx.createOscillator();
		this._gainNode = audioCtx.createGain();
		this._gainNode.gain.value = 0;

		this._oscillator.connect( this._gainNode );

		this._gainNode.connect( destination );

	}

	setFrequency( frequency, after ) {

		if ( ! this.active ) {

			this._oscillator.frequency.value = frequency;

		} else {

			after = this._started ? after || 0.00001 : 0;
			let time = audioCtx.currentTime + after;
			this._oscillator.frequency.exponentialRampToValueAtTime( frequency, time );

		}

	}

	setEnergy( gain, after ) {

		this.setGain( gain, after );

	}

	setGain( gain, after ) {

		after = this._started ? ( after || 0.00001 ) : 0;

		let time = audioCtx.currentTime + after;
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

		this._oscillator.start( startTime );

	}

	setInactive( after ) {

		this.setGain( 0, after );

	}

	stop( after ) {

		after = after || 0;

		this.setGain( 0, after );
		this._oscillator.stop( after );
		this._started = false;

	}

	reset() {

		if ( this._started ) this.stop();

		this._oscillator.disconnect( this._gainNode );
		this._oscillator = audioCtx.createOscillator();
		this._oscillator.connect( this._gainNode );

	}

	disconnect() {

		this._oscillator.disconnect();

	}

	static bvToTone( b_v ) {

		// - 0.33 => C * ti
		// 1.64 => C
		b_v = Utils.clamp( b_v, - 0.33, 1.64 );
		let note = C * ( ( 1 - ( b_v + 0.33 ) / ( 1.64 + 0.33 ) ) * ( ti - 1 ) + 1 );

		return note;

	}

}

export default Tone;
export {
	doh,
	re,
	mi,
	fa,
	sol,
	la,
	ti,
	Ab,
	Bfb,
	Bb,
	C,
	Df,
	D,
	Ef,
	E,
	F,
	Gf,
	G,
	Af,
	A,
	Bf,
	B,
	Ca,
	step,
	notes,
	audioCtx,
};
