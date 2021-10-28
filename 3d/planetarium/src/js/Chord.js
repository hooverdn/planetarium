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
} from './Tone.js';
import Utils from './Utils.js';

let Aminor = [ A, C, E ];
let Dminor = [ D, F, A ];

let hsl = {};

class Chord {

	constructor( toneCt ) {

		this._tones = [];
		for ( let idx = 0; idx < toneCt; idx ++ ) {

			this._tones[ idx ] = new Tone();
			this._tones[ idx ].start();

		}

	}

	setChord( frequencies, gains, after ) {

		//console.log( 'setChord', frequencies, gains );
		this._tones.forEach( ( t, idx ) => {

			t.setFrequency( frequencies[ idx ], after );
			t.setGain( gains[ idx ], after );

		} );

	}

	setInactive( after ) {

		this._tones.forEach( t => t.setInactive( after ) );

	}

	start( after ) {

		this._tones.forEach( t => t.start( after ) );
		this._started = true;

	}

	stop( after ) {

		this._tones.forEach( t => t.stop( after ) );
		this._started = false;

	}

	reset() {

		if ( this._started ) this.stop();

		this._tones.forEach( t => t.reset() );

	}

	setFromRGB( rr, gg, bb, after ) {

		//this.setChord( Dminor, [ rr / 2040, gg / 2040, bb / 2040 ], after );
		hsl = Utils.intRgbToHsl( rr, gg, bb, hsl );
		//console.log( 'setFromRgb', rr, gg, bb, hsl );
		// Rollup problem if we just put RHSs into an array.
		let f1 = C / 2 * ( 4 * ( 2 - hsl.hue / 360 ) - 3 );
		let f2 = G / 2;
		let f3 = 1.5 * f2;
		let f4 = 2.5 * f2;
		let f5 = 3.5 * f2;
		let f6 = 4.5 * f2;

		//let g1 = Math.min( hsl.sat, 2 * hsl.lum ) / 12;
		let g1 = Math.min( hsl.sat, 4 * hsl.lum ) / 12;
		let g2 = Math.max( hsl.lum - hsl.sat, 0.001 ) / 3;
		let g3 = g2 / 3;
		let g4 = g2 / 5;
		let g5 = g2 / 7;
		let g6 = g2 / 9;
		this.setChord( [ f1, f2, f3, f4, f5, f6 ], [ g1, g2, g3, g4, g5, g6 ], after );

	}

}

export default Chord;
