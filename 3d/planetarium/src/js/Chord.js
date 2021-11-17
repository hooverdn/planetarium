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
import PinkNoise from './PinkNoise.js';
import Utils from './Utils.js';

let Aminor = [ A, C, E ];
let Dminor = [ D, F, A ];

let hsv = {};

class Chord {

	constructor() {

		let audioContext = Tone.createAudioContext();
		this.panner = new StereoPannerNode( audioContext );
		this.panner.connect( audioContext.destination );

		this._tone = new Tone( this.panner );
		this._tone.start();

		this._pink = new PinkNoise( this.panner );

		this.gainBoost = 1;

	}

	setChord( frequency, toneGain, pinkGain, after ) {

		//console.log( 'setChord', frequencies, gains );
		this._tone.setFrequency( frequency, after );
		this._tone.setGain( toneGain, after );
		this._pink.setGain( pinkGain, after );

	}

	isActive() {

		let active = false;
		let len = this._tones.length;

		return this._tone.isActive() || this._pink.isActive();

	}

	setInactive( after ) {

		this._tone.setInactive( after );
		this._pink.setInactive( after );

	}

	start( after ) {

		this._tone.start( after );
		this._pink.start( after );

		this._started = true;

	}

	stop( after ) {

		this._tone.stop( after );
		this._pink.stop( after );

		this._started = false;

	}

	reset() {

		if ( this._started ) this.stop();

		this._tone.reset();
		this._pink.reset();

	}

	setPan( pan ) {

		if ( pan < - 1 || pan > 1 )
			console.log( 'setPan', pan );
		this.panner.pan.cancelAndHoldAtTime( audioCtx.currentTime );
		this.panner.pan.linearRampToValueAtTime( pan, audioCtx.currentTime + 0.3 );

	}

	setFromRGB( rr, gg, bb, after, gain ) {

		//this.setChord( Dminor, [ rr / 2040, gg / 2040, bb / 2040 ], after );
		hsv = Utils.floatRgbToHsv( rr, gg, bb, hsv );
		//console.log( 'setFromRgb', rr, gg, bb, hsv );
		// Rollup problem if we just put RHSs into an array.
		let f1 = C * ( 3 * ( 1 + hsv.hue / 360 ) - 2 );
		//let f2 = f1 / sol;
		//let f2 = f1 / 2;

		//let g1 = Math.min( hsv.sat, 2 * hsv.lum ) / 12;
		// Do we want total energy related to luminance?
		let g1 = hsv.sat * hsv.val * 0.6;
		//Math.min( hsv.sat, 4 * hsv.lum ) / 12;
		let g2 = ( 1 - hsv.sat ) * hsv.val * 0.6; //Math.max( hsv.lum - hsv.sat, 0.001 ) / 3;
		g1 *= ( C / f1 );
		//g2 *= 1.5;

		if ( gain ) {

			// do equal power split here
			let ff = gain / ( g1 + g2 );
			g1 *= 0.3 * ff * this.gainBoost;
			g2 *= 0.1 * ff * this.gainBoost;

		}

		this.setChord( f1, g1, g2, after );
		console.log( hsv, 'freq', f1, 'gain', g1, g2 );

	}

}

export default Chord;
