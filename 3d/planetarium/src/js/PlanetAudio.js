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
		tones: '5',
		waveType: 'triangle',
		gainBoost: 0.3,
	},
	Venus: {
		octaves: 10,
		refTone: C,
		tones: '7',
		waveType: 'sawtooth',
		gainBoost: 0.3,
	},
	Earth: {
		tones: '7',
		gainBoost: 0.4,
	},
	Moon: {
		octaves: 10,
		refTone: C,
		hueOffset: - 25,
		tones: '5',
		waveType: 'triangle',
		gainBoost: 0.5,
	},
	Mars: {
		octaves: 1,
		refTone: C,
		hueOffset: 130,
		//oscCt: '2',
		//cents: '1',
		tones: '12',
		gainBoost: 0.5,
	},
	Phobos: {
		octaves: 2,
		hueOffset: - 12,
		jiggle: 1,
		tones: ' 5',
		gainBoost: 0.3,
	},
	Deimos: {
		octaves: 2,
		hueOffset: - 20,
		jiggle: 1,
		tones: ' 5',
		gainBoost: 0.3,
	},
	Jupiter: {
		refTone: E / 2,
		octaves: 5,
		tones: '12',
		gainBoost: 0.3,
	},
	Thebe: {
		octaves: 1,
		jiggle: 1,
		tones: '7',
		refTone: Ab,
		waveType: 'sawtooth',
		gainBoost: 1.5,
	},
	Amalthea: {
		octaves: 1,
		jiggle: 1,
		refTone: F,
		tones: '0',
		waveType: 'sawtooth',
		gainBoost: 0.1,
	},
	Io: {
		//octaves: 3,
		refTone: E,
		tones: '7',
		gainBoost: 0.25,
	},
	Europa: {
		octaves: 10,
		hueOffset: - 30,
		refTone: Bb,
		tones: '5',
		gainBoost: 0.4,
	},
	Ganymede: {
		octaves: 10,
		refTone: Ab,
		hueOffset: - 7,
		tones: '7',
	},
	Callisto: {
		octaves: 8,
		refTone: Ab,
		hueOffset: - 15,
		tones: '5',
	},
	Saturn: {
		octaves: 5,
		refTone: Ab,
		tones: '12',
		gainBoost: 0.1,
	},
	Pan: {
		jiggle: 1,
		tones: '12',
	},
	Daphnis: {
		jiggle: 1,
		tones: '12',
		gainBoost: 0.7,
	},
	Atlas: {
		jiggle: 1,
		tones: '12',
		gainBoost: 0.5,
	},
	Prometheus: {
		refTone: C,
		jiggle: 1,
		tones: '12',
		gainBoost: 0.7,
	},
	Pandora: {
		refTone: E,
		jiggle: 1,
		tones: '12',
		gainBoost: 0.2,
	},
	Janus: {
		octaves: 10,
		hueOffset: - 10,
		refTone: F,
		jiggle: 3,
		tones: '12',
		waveType: 'square',
		gainBoost: 0.4,
		//waveType: 'sawtooth',
	},
	Epimetheus: {
		octaves: 5,
		//jiggle: 1,
		tones: '12',
		gainBoost: 0.4,
	},
	Mimas: {
		octaves: 5,
		hueOffset: 40,
		//jiggle: 1,
		tones: '7',
		//gainBoost: 1.5,
		waveType: 'square',
	},
	Pallene: {
		refTone: C,
		hueOffset: 20,
		jiggle: 1,
		tones: '5',
		gainBoost: 0.2,
	},
	Enceladus: {
		refTone: Gf / 2,
		hueOffset: 240,
		invert: true,
		tones: '12',
		waveType: 'triangle',
	},
	Tethys: {
		refTone: E / 2,
		hueOffset: - 75,
		tones: '71',
		waveType: 'square',
		gainBoost: 0.4,
	},
	Rhea: {
		tones: '7',
		waveType: 'triangle',
		gainBoost: 0.4,
	},
	Titan: {
		octaves: 5,
		jiggle: 1,
		refTone: Ab,
		tones: '12',
		waveType: 'square',
		gainBoost: 0.07,
	},
	Iapetus: {
		octaves: 5,
		hueOffset: 35,
		tones: 1,
		waveType: 'square',
		gainBoost: 0.5,
	},
	Uranus: {
		hueOffset: - 75,
		octaves: 5,
		refTone: G / 2,
		tones: '5',
		gainBoost: 0.8,
		waveType: 'sawtooth',
	},
	Cordelia: {
		octaves: 0.5,
		jiggle: 1,
		refTone: E,
		tones: '12',
		gainBoost: 1,
		waveType: 'triangle',
	},
	Ophelia: {
		octaves: 0.5,
		jiggle: 1,
		refTone: D,
		tones: '12',
		waveType: 'square',
		gainBoost: 0.4,
	},
	Miranda: {
		refTone: C,
		jiggle: 1,
		hueOffset: 30,
		waveType: 'triangle',
		gainBoost: 0.4,
	},
	Ariel: {
		octaves: 5,
		jiggle: 1,
		refTone: Bb,
		tones: '12',
		waveType: 'square',
		gainBoost: 0.3,
	},
	Umbriel: {
		jiggle: 1.5,
		refTone: Ab,
		tones: '12',
		waveType: 'sawtooth',
	},
	Titania: {
		jiggle: 1,
		refTone: G / 2,
		tones: '12',
		waveType: 'square',
		gainBoost: 0.25,
	},
	Oberon: {
		jiggle: 1.5,
		octaves: 5,
		refTone: F / 2,
		tones: '12',
		hueOffset: 30,
		//waveType: 'sawtooth',
		waveType: 'square',
		gainBoost: 0.3,
	},
	Margaret: {
		jiggle: 1,
		refTone: F,
		tones: '12',
		waveType: 'square',
		//gainBoost: 0.3,
		gainBoost: 1.5,
	},
	Neptune: {
		hueOffset: - 215,
		octaves: 10,
		refTone: Ab,
		tones: '12',
		waveType: 'triangle',
		gainBoost: 0.3
		//refTone: E / 2,
	},
	Larissa: {
		octaves: 0.5,
		jiggle: 1,
		refTone: Ab,
		tones: '12',
		waveType: 'sawtooth',
		gainBoost: 0.5,
	},
	Proteus: {
		octaves: 5,
		jiggle: 1,
		refTone: C,
		tones: '12',
		waveType: 'triangle',
		gainBoost: 0.4
	},
	Triton: {
		hueOffset: - 100,
		waveType: 'square',
		tones: 1,
	},
};

export default planetAudio;
