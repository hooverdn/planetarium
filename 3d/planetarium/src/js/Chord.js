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

let Aminor = [ A, C, E ];
let Dminor = [ D, F, A ];

class Chord {

	constructor( toneCt ) {

		this._tones = [];
		for ( let idx = 0; idx < toneCt; idx ++ ) {

			this._tones[ idx ] = new Tone();
			this._tones[ idx ].start();

		}

	}

	setChord( frequencies, gains, after ) {

		console.log( 'setChord', frequencies, gains );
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

		this.setChord( Dminor, [ rr / 2040, gg / 2040, bb / 2040 ], after );

	}

}

export default Chord;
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
};
