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

const doh = 1;
const re = D / C;
const mi = E / C;
const fa = F / C;
const sol = G / C;
const la = A / C;
const ti = B / C;

const diatonic = [
	doh,
	re,
	mi,
	fa,
	sol,
	la,
	ti,
];

const pentatonic = [
	doh,
	re,
	mi,
	sol,
	la,
];

const bluesMajor = [

	doh,
	re,
	Ef / C,
	mi,
	sol,
	la,

];

const bluesMinor = [

	doh,
	Ef / C,
	fa,
	Gf / C,
	sol,
	Bf / C,

];

const Aminor = [ A, C, E ];
const Dminor = [ D, F, A ];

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
	diatonic,
	pentatonic,
	bluesMajor,
	bluesMinor,
};
