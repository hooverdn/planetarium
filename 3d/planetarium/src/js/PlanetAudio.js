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
	NO_SCALE,
	CHROMATIC,
	DIATONIC,
	PENTATONIC,
	HEXATONIC,
	BLUES_MAJOR,
	BLUES_MINOR,
} from './Music.js';

const planetAudio = {
	Mercury: {
		octaves: 10,
		refTone: E,
		tones: PENTATONIC,
		waveType: 'triangle',
		gainBoost: 0.5,
	},
	Venus: {
		octaves: 10,
		refTone: C,
		tones: CHROMATIC,
		waveType: 'sawtooth',
		gainBoost: 0.5,
	},
	Earth: {
		tones: DIATONIC,
		gainBoost: 0.6,
	},
	Moon: {
		octaves: 10,
		refTone: C,
		hueOffset: - 25,
		tones: PENTATONIC,
		waveType: 'triangle',
		gainBoost: 0.67,
	},
	Mars: {
		octaves: 1,
		refTone: C,
		hueOffset: 130,
		//oscCt: '2',
		//cents: '1',
		tones: DIATONIC, //CHROMATIC,
		gainBoost: 0.8,
	},
	Phobos: {
		octaves: 2,
		hueOffset: - 12,
		jiggle: 1,
		tones: PENTATONIC,
		gainBoost: 0.8,
	},
	Deimos: {
		octaves: 2,
		hueOffset: - 20,
		jiggle: 1,
		tones: PENTATONIC,
		gainBoost: 0.8,
	},
	Jupiter: {
		refTone: E / 2,
		octaves: 5,
		tones: DIATONIC, //CHROMATIC,
		gainBoost: 0.6,
	},
	Thebe: {
		octaves: 1,
		jiggle: 1,
		tones: DIATONIC,
		refTone: Ab,
		waveType: 'sawtooth',
		gainBoost: 1.2,
	},
	Amalthea: {
		octaves: 1,
		jiggle: 1,
		refTone: F,
		tones: CHROMATIC,
		waveType: 'sawtooth',
		gainBoost: 0.15,
	},
	Io: {
		//octaves: 3,
		refTone: E,
		tones: DIATONIC,
		gainBoost: 0.5,
	},
	Europa: {
		octaves: 10,
		hueOffset: - 30,
		refTone: Bb,
		tones: PENTATONIC,
		gainBoost: 0.7,
	},
	Ganymede: {
		octaves: 10,
		refTone: Ab,
		hueOffset: - 7,
		tones: DIATONIC,
	},
	Callisto: {
		octaves: 8,
		refTone: Ab,
		hueOffset: - 15,
		tones: PENTATONIC,
	},
	Saturn: {
		octaves: 5,
		refTone: Ab,
		tones: DIATONIC, //CHROMATIC,
		gainBoost: 0.6,
	},
	Pan: {
		jiggle: 1,
		tones: CHROMATIC,
	},
	Daphnis: {
		jiggle: 1,
		tones: CHROMATIC,
		gainBoost: 0.8,
	},
	Atlas: {
		jiggle: 1,
		tones: CHROMATIC,
		gainBoost: 0.3,
	},
	Prometheus: {
		refTone: C,
		jiggle: 1,
		tones: DIATONIC, //CHROMATIC,
		gainBoost: 0.5,
	},
	Pandora: {
		refTone: E,
		jiggle: 1,
		tones: CHROMATIC,
		gainBoost: 0.3,
	},
	Janus: {
		octaves: 10,
		hueOffset: - 10,
		refTone: F,
		jiggle: 3,
		tones: CHROMATIC,
		waveType: 'square',
		gainBoost: 0.4,
		//waveType: 'sawtooth',
	},
	Epimetheus: {
		octaves: 5,
		//jiggle: 1,
		tones: CHROMATIC,
		gainBoost: 0.5,
	},
	Mimas: {
		octaves: 5,
		hueOffset: 40,
		//jiggle: 1,
		tones: DIATONIC,
		//gainBoost: 1.5,
		waveType: 'square',
	},
	Pallene: {
		refTone: C,
		hueOffset: 20,
		jiggle: 1,
		tones: PENTATONIC,
		gainBoost: 0.4,
	},
	Enceladus: {
		refTone: Gf / 2,
		hueOffset: 240,
		invert: true,
		tones: DIATONIC, //CHROMATIC,
		waveType: 'triangle',
	},
	Tethys: {
		refTone: E / 2,
		hueOffset: - 75,
		tones: DIATONIC,
		waveType: 'square',
		gainBoost: 0.6,
	},
	Rhea: {
		tones: DIATONIC,
		waveType: 'triangle',
		gainBoost: 0.4,
	},
	Titan: {
		octaves: 5,
		jiggle: 1,
		refTone: Ab,
		tones: DIATONIC,
		waveType: 'square',
		gainBoost: 0.15,
	},
	Iapetus: {
		octaves: 5,
		hueOffset: 35,
		tones: 1,
		waveType: 'square',
		gainBoost: 0.75,
	},
	Uranus: {
		hueOffset: - 75,
		octaves: 5,
		refTone: G / 2,
		tones: PENTATONIC,
		gainBoost: 0.8,
		waveType: 'sawtooth',
	},
	Cordelia: {
		octaves: 0.5,
		jiggle: 1,
		refTone: E,
		tones: CHROMATIC,
		gainBoost: 1,
		waveType: 'triangle',
	},
	Ophelia: {
		octaves: 0.5,
		jiggle: 1,
		refTone: D,
		tones: CHROMATIC,
		waveType: 'square',
		gainBoost: 0.4,
	},
	Miranda: {
		refTone: C,
		jiggle: 1,
		hueOffset: 30,
		waveType: 'triangle',
		gainBoost: 0.4,
		tones: DIATONIC,
	},
	Ariel: {
		octaves: 5,
		jiggle: 1,
		refTone: Bb,
		tones: DIATONIC,
		waveType: 'square',
		gainBoost: 0.3,
	},
	Umbriel: {
		jiggle: 1.5,
		refTone: Ab,
		tones: CHROMATIC,
		waveType: 'sawtooth',
	},
	Titania: {
		jiggle: 1,
		refTone: G / 2,
		tones: CHROMATIC,
		waveType: 'square',
		gainBoost: 0.25,
	},
	Oberon: {
		jiggle: 1.5,
		octaves: 5,
		refTone: F / 2,
		tones: CHROMATIC,
		hueOffset: 30,
		//waveType: 'sawtooth',
		waveType: 'square',
		gainBoost: 0.3,
	},
	Margaret: {
		jiggle: 1,
		refTone: F,
		tones: PENTATONIC,
		waveType: 'square',
		//gainBoost: 0.3,
		gainBoost: 1.8,
	},
	Neptune: {
		hueOffset: - 215,
		octaves: 10,
		refTone: Ab,
		tones: CHROMATIC,
		waveType: 'triangle',
		gainBoost: 0.2
		//refTone: E / 2,
	},
	Larissa: {
		octaves: 0.5,
		jiggle: 1,
		refTone: Ab,
		tones: CHROMATIC,
		waveType: 'sawtooth',
		gainBoost: 0.5,
	},
	Proteus: {
		octaves: 5,
		jiggle: 1,
		refTone: C,
		tones: PENTATONIC,
		waveType: 'triangle',
		gainBoost: 0.4
	},
	Triton: {
		hueOffset: - 100,
		waveType: 'square',
		tones: DIATONIC,
		gainBoost: 0.7,
	},
};

export default planetAudio;
