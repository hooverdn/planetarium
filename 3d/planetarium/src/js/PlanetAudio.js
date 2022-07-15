/*
 * (MIT License)
 * Copyright © 2022  Douglas N. Hoover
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


import {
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
	notes,
	diatonic,
	pentatonic,
	bluesMajor,
	bluesMinor,
} from './Music.js';

const planetAudio = {
	Mercury: {
		octaves: 10,
		refTone: E,
		tones: '1',
	},
	Venus: {
		octaves: 10,
		refTone: C,
		tones: '1',
	},
	Earth: {
		tones: '-7',
	},
	Mars: {
		octaves: 1,
		refTone: C,
		hueOffset: 130,
		//waveType: 'triangle',
		oscCt: '2',
		cents: '1',
		tones: '1',
	},
	Jupiter: {
		refTone: E / 2,
		octaves: 5,
		tones: '1',
	},
	Amalthea: {
		refTone: F,
	},
	Io: {
		//octaves: 3,
		refTone: E,
		tones: '0',
	},
	Europa: {
		octaves: 10,
		hueOffset: - 30,
		refTone: C,
		tones: '-5',
	},
	Ganymede: {
		octaves: 10,
		refTone: Ab,
		hueOffset: - 7,
		tones: '-7',
	},
	Callisto: {
		octaves: 10,
		refTone: Ab,
		hueOffset: - 15,
		tones: '-5',
	},
	Saturn: {
		octaves: 5,
		refTone: Ab,
		tones: '1',
	},
	Pan: {
		tones: '1',
	},
	Daphnis: {
		tones: '1',
	},
	Janus: {
		refTone: E,
	},
	Pandora: {
		refTone: E,
	},
	//Pallene: {
	//	tones: '1',
	//},
	Enceladus: {
		refTone: Gf / 2,
		hueOffset: 240,
		invert: true,
		tones: '1',
	},
	Tethys: {
		refTone: E / 2,
		hueOffset: - 75,
		tones: '1',
	},
	Rhea: {
		tones: '-7',
	},
	Titan: {
		refTone: C,
	},
	Uranus: {
		hueOffset: - 75,
		octaves: 5,
		refTone: G / 2,
		tones: '- 5',
	},
	Miranda: {
		hueOffset: 30,
	},
	Neptune: {
		hueOffset: - 215,
		octaves: 10,
		refTone: G / 2,
		tones: '1',
		//refTone: E / 2,
	},
	Triton: {
		hueOffset: - 100,
	},
};

export default planetAudio;
