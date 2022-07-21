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
	Moon: {
		octaves: 10,
		refTone: C,
		hueOffset: - 25,
		tones: '-5',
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
	Phobos: {
		octaves: 15,
		hueOffset: - 12,
		jiggle: true,
	},
	Deimos: {
		octaves: 15,
		hueOffset: - 20,
		jiggle: true,
	},
	Jupiter: {
		refTone: E / 2,
		octaves: 5,
		tones: '1',
	},
	Thebe: {
		octaves: 1,
		jiggle: true,
		tones: '-7',
	},
	Amalthea: {
		octaves: 1,
		jiggle: true,
		refTone: F,
		tones: '0',
	},
	Io: {
		//octaves: 3,
		refTone: E,
		tones: '-7',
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
		jiggle: true,
		tones: '1',
	},
	Daphnis: {
		jiggle: true,
		tones: '1',
	},
	Atlas: {
		jiggle: true,
		tones: '1',
	},
	Prometheus: {
		refTone: C,
		jiggle: true,
		tones: '1',
	},
	Pandora: {
		refTone: E,
		jiggle: true,
		tones: '1',
	},
	Janus: {
		octaves: 6,
		hueOffset: - 10,
		refTone: F,
		//jiggle: true,
		tones: '-7',
	},
	Epimetheus: {
		octaves: 5,
		//jiggle: true,
		tones: '1',
	},
	Mimas: {
		octaves: 5,
		hueOffset: 40,
		//jiggle: true,
		tones: '-7',
	},
	Pallene: {
		refTone: C,
		hueOffset: 20,
		jiggle: true,
		tones: '-5',
	},
	Enceladus: {
		refTone: Gf / 2,
		hueOffset: 240,
		invert: true,
		tones: '1',
	},
	Tethys: {
		refTone: E / 2,
		hueOffset: - 75,
		tones: '-71',
	},
	Rhea: {
		tones: '-7',
	},
	Titan: {
		octaves: 8,
		jiggle: true,
		refTone: Ab,
		tones: '1',
	},
	Iapetus: {
		octaves: 5,
		hueOffset: 25,
		tones: 1,
	},
	Uranus: {
		hueOffset: - 75,
		octaves: 5,
		refTone: G / 2,
		tones: '- 5',
	},
	Cordelia: {
		octaves: 5,
		jiggle: true,
		refTone: C,
		tones: '1',
	},
	Ophelia: {
		octaves: 0.5,
		jiggle: true,
		refTone: C,
		tones: '1',
	},
	Miranda: {
		jiggle: true,
		hueOffset: 30,
	},
	Ariel: {
		octaves: 5,
		jiggle: true,
		refTone: Ab,
		tones: '1',
	},
	Umbriel: {
		jiggle: true,
		refTone: E / 2,
		tones: '1',
	},
	Titania: {
		jiggle: true,
		refTone: C,
		tones: '1',
	},
	Oberon: {
		jiggle: true,
		refTone: C,
		tones: '1',
		hueOffset: 30,
	},
	Margaret: {
		jiggle: true,
		refTone: C,
		tones: '1',
	},
	Neptune: {
		hueOffset: - 215,
		octaves: 10,
		refTone: Ab,
		tones: '1',
		//refTone: E / 2,
	},
	Larissa: {
		octaves: 0.5,
		jiggle: true,
		refTone: C,
		tones: '1',
	},
	Proteus: {
		octaves: 5,
		jiggle: true,
		refTone: C,
		tones: '1',
		//waveType: 'triangle',
	},
	Triton: {
		hueOffset: - 100,
		waveType: 'square',
		tones: 1,
	},
};

export default planetAudio;
