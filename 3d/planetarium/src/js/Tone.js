import Utils from './Utils';

let AudioContext = window.AudioContext || window.webkitAudioContext;

let audioCtx = undefined;

let step = Math.pow( 2, 1 / 12 );
let doh = 1;
let re = doh * step * step;
let mi = re * step * step;
let fa = mi * step;
let sol = fa * step * step;
let la = sol * step * step;
let ti = la * step * step;
//let overtones = [ doh, mi, sol, ti ];

let Ab = 220;
let Bfb = Ab * step;
let Bb = Bfb * step;
let C = Bb * step;
let Df = C * step;
let D = Df * step;
let Ef = D * step;
let E = Ef * step;
let F = E * step;
let Gf = F * step;
let G = Gf * step;
let Af = G * step;
let A = Af * step;
let Bf = A * step;
let B = Bf * step;
let Ca = B * step;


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

		if ( destination ) 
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

	setGain( gain, after ) {

		after = this._started ? ( after || 0.00001 ) : 0;

		let time = audioCtx.currentTime + after;
		this._gainNode.gain.linearRampToValueAtTime( gain, time );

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

		this.setGain( 0.00001, after );

	}

	stop( after ) {

		after = after || 0;
		let stopTime = audioCtx.currentTime + after;

		this._gainNode.gain.exponentialRampToValueAtTime( 0.00001, stopTime );
		this._oscillator.stop( stopTime );
		this._started = false;

	}

	reset() {

		if ( this._started ) this.stop();

		this._oscillator.disconnect( this._gainNode );
		this._oscillator = audioCtx.createOscillator();
		this._oscillator.connect( this._gainNode );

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
	audioCtx,
};
