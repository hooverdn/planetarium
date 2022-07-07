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

	constructor( destination, ratioPower, type, oscCt, cents ) {

		destination = destination || audioCtx.destination;

		this._ratioPower = ratioPower === undefined ? 1 : ratioPower;
		this._toneIdx = toneIdx ++;
		this._started = false;

		this._oscCt = oscCt || 1;
		this._cents = cents || 1;
		this._type = type || 'sine';

		this._frequency = refTone;
		this._frequencyRatioSquared = 1;
		this._energy = 0;
		this._gain = 0;

		this._oscillators = [];
		for ( let idx = 0; idx < this._oscCt; idx ++ ) {

			const oscillator = audioCtx.createOscillator();
			oscillator.type = this._type;
			oscillator.detune.value = this._cents * idx;
			this._oscillators[ idx ] = oscillator;

		}

		this._gainNode = audioCtx.createGain();
		this._gainNode.gain.value = 0;

		this._oscillators.forEach( osc => osc.connect( this._gainNode ) );

		this._gainNode.connect( destination );

		this._refTone = refTone;

	}

	setWaveType( waveType ) {

		this._type = waveType;
		this._oscillators.forEach( osc => osc.type = waveType );

	}

	setCents( cents ) {

		this._cents = cents;
		this._oscillators.forEach( ( osc, idx ) => osc.cents = idx * cents );

	}

	setTones( tones ) { /* nothing till we implement */ }

	setOscCt( ct ) {

		let osc;
		const oldLen = this._oscillators.length;
		this._oscillators.length = ct;

		for ( let idx = ct - 1; idx >= oldLen; idx -- ) {

			osc = this._oscillators[ idx ];
			if ( osc ) {

				osc.type = this._type;
				osc.detune.value = this._cents * idx;

			} else {

				const osc = audioCtx.createOscillator();
				osc.type = this._type;
				osc.detune.value = this._cents * idx;
				this._oscillators[ idx ] = osc;

			}

		}

	}

	setFrequency( frequency, after ) {

		//frequency = this.roundToSemitone( frequency );
		//frequency = this.roundToScale( frequency );

		if ( frequency !== this._frequency ) {

			if ( frequency > 0 ) {

				const ratio = refTone / frequency;
				this._frequencyRatioSquared =
					Math.pow( ratio, this._ratioPower );

			} else {

				this._frequencyRatioSquared = 1;

			}

			if ( ! this.isActive() ) {

				this._oscillators.forEach( osc => osc.frequency.value = frequency );

			} else {

				this._oscillators.forEach( osc => osc.frequency.setTargetAtTime(
					frequency, audioCtx.currentTime, after / 3.5
				) );

			}

			this._frequency = frequency;
			this.setEnergy( this._energy, after );

		}

	}

	get energy() {

		return this.energy;

	} // _gainNode.gain.value; }

	get frequency() {

		return this._oscillators[ 0 ].frequency.value;

	}

	_energyToGain( energy ) {

		//return energy;
		return Math.min( 0.8, energy * this._frequencyRatioSquared );

	}

	_setEnergy( energy, after ) {

		this._energy = energy;
		const gain = this._energyToGain( energy );

		this._setGain( gain, after );

	}

	setEnergy( energy, after ) {

		this._setEnergy( energy, after );

	}

	setEnergyAtTime( energy, time ) {

		if ( energy !== this._energy ) {

			//console.log( 'setEnergyAtTime', this._energy, energy, this._energyToGain( energy ), time );
			this._energy = energy;
			const gain = this._energyToGain( energy );

			this._setGain( gain, time );
			//this._setGainAtTime( gain, time );

		}

	}

	_setGain( gain, after ) {

		// If gain last set and current actual gain are the same as new gain,
		// then we shouldn't have to do anything.
		if ( this._gain === gain ) {

			//&&
			//Math.abs( this._gainNode.gain.value - gain ) < 0.00001 )
			return;

		}

		if ( after === 0 || ! this.isActive() ) {

			//console.log( this._toneIdx, 'gain after', 0, this._gain, gain );
			this._gainNode.gain.value = gain;

		} else {

			if ( gain < 0 ) {

				console.error( 'Negative gain!!' );

			}

			this._setGainAtTime( gain, after * 20 );

		}

		this._gain = gain;

	}

	_setGainAtTime( gain, time ) {

		// The constant is empirical for "get close enough to 0 within time".
		if ( time ) {

			this._gainNode.gain.setTargetAtTime( gain, audioCtx.currentTime, time / 3.5 );

		} else {

			this._setGain( gain, 0.1 );

		}

	}

	isActive() {

		return this._energy > 0.000001 || this._gainNode.gain.value > 0.000001;

	}

	start( after ) {

		if ( ! this._started ) {

			this._started = true;

			after = after || 0;
			const startTime = audioCtx.currentTime + after;

			this._oscillators.forEach( osc => osc.start( startTime ) );

		}

	}

	setInactive( after ) {

		this._setEnergy( 0, after );

	}

	stop( after ) {

		after = after || 0;

		this._setEnergy( 0, after );
		this._oscillators.forEach( osc => osc.stop( audioCtx.currentTime + after ) );
		this._started = false;

	}

	reset() {

		if ( this._started ) this.stop();

		this._oscillators.forEach( ( osc, idx ) => {

			osc.disconnect( this._gainNode );
			osc = audioCtx.createOscillator();
			osc.type = this._type;
			osc.detune.value = this._cents * idx;
			osc.connect( this._gainNode );

		} );

	}

	disconnect() {

		this._oscillators.forEach( osc => osc.disconnect() );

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
