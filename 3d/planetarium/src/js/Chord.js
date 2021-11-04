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

	isActive() {

		let active = false;
		let len = this._tones.length;

		for ( let idx = 0; idx < len && ! active; idx ++ ) {

			active = this._tones[ idx ].isActive();

		}

		return active;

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

	setFromRGB( rr, gg, bb, after, gain ) {

		//this.setChord( Dminor, [ rr / 2040, gg / 2040, bb / 2040 ], after );
		hsl = Utils.intRgbToHsl( rr, gg, bb, hsl );
		//console.log( 'setFromRgb', rr, gg, bb, hsl );
		// Rollup problem if we just put RHSs into an array.
		let f1 = C * ( 3 * ( 1 + hsl.hue / 360 ) - 2 );
		let f2 = C / 2;
		//let f2 = f1 / 2;

		//let g1 = Math.min( hsl.sat, 2 * hsl.lum ) / 12;
		// Do we want total energy related to luminance?
		let g1 = hsl.sat * ( 1 - hsl.lum ) * hsl.lum * 0.5; //Math.min( hsl.sat, 4 * hsl.lum ) / 12;
		let g2 = ( 1 - g1 ) * ( hsl.lum * 0.6 ); //Math.max( hsl.lum - hsl.sat, 0.001 ) / 3;
		g1 *= 1.15 * Math.sqrt( C / f1 );
		g2 *= 1.2 * Math.sqrt( C / f2 ); //1.35; //Math.sqrt( C / f2 );

		if ( gain ) {

			let ff = gain / ( g1 + g2 );
			g1 *= ff;
			g2 *= ff;

		}

		this.setChord( [ f1, f2 ], [ g1, g2 ], after );
		//console.log( hsl, f1, f2, g1, g2 );

	}

}

export default Chord;
