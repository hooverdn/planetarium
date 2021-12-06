import Tone,
{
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
	audioCtx,
} from './Tone.js';
import Noise from './Noise.js';
import Utils from './Utils.js';

let Aminor = [ A, C, E ];
let Dminor = [ D, F, A ];

let hsv = {};

class Chord {

	constructor() {

		let audioContext = Tone.createAudioContext();

		// Older (or webkit?) may not have StereoPanner.
		if ( audioContext.createStereoPanner ) {

			this.panner = audioContext.createStereoPanner();
			this.panner.connect( audioContext.destination );

		}

		this._tone = new Tone( this.panner ? this.panner : audioContext.destination );
		this._tone.start();

		this._noise = new Noise( this.panner ? this.panner : audioContext.destination );
		this._noise.start();

		this.gainBoost = 1;

	}

	setChord( frequency, toneGain, noiseGain, after ) {

		//console.log( 'setChord', frequencies, gains );
		this._tone.setFrequency( frequency, after );
		this._tone.setGain( toneGain, after );
		this._noise.setGain( noiseGain, after );

	}

	setNoiseHz( noiseHz ) {

		this._noise.setHz( noiseHz );

	}

	isActive() {

		let active = false;
		let len = this._tones.length;

		return this._tone.isActive() || this._noise.isActive();

	}

	setInactive( after ) {

		this._tone.setInactive( after );
		this._noise.setInactive( after );

	}

	start( after ) {

		this._tone.start( after );
		this._noise.start( after );

		this._started = true;

	}

	stop( after ) {

		this._tone.stop( after );
		this._noise.stop( after );

		this._started = false;

	}

	reset() {

		if ( this._started ) this.stop();

		this._tone.reset();
		this._noise.reset();

	}

	setPan( pan ) {

		this.panner?.pan.linearRampToValueAtTime( pan, audioCtx.currentTime + 0.05 );

	}

	setFromRGB( rr, gg, bb, after, gain ) {

		if ( gain ) {

			// HSI seems better than HSV for transition to darkness.
			// Otherwise pretty similar.
			hsv = Utils.floatRgbToHsi( rr, gg, bb, hsv );

			// Rollup problem if we just put RHSs into an array.
			let f1 = C * ( 3 * ( 1 + hsv.hue / 360 ) - 2 );

			// Do we want total energy related to luminance?
			// Sqrt for equal power split.
			let g1 = Math.sqrt( hsv.sat ) * hsv.val * 0.6;
			let g2 = Math.sqrt( 1 - hsv.sat ) * hsv.val * 0.6; //Math.max( hsv.lum - hsv.sat, 0.001 ) / 3;
			g1 *= ( C / f1 );

			let ff = gain * 7; // / ( g1 + g2 );
			g1 *= 0.25 * ff * this.gainBoost;
			g2 *= 0.15 * ff * this.gainBoost;


			this.setChord( f1, g1, g2, after );

		} else {

			this.setChord( C, 0, 0, after );

		}

	}

}

export default Chord;
