/*
 * (MIT License)
 * Copyright © 2021-22  Douglas N. Hoover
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

import { ssettings } from './SSettings.js';
import planetAudio from './PlanetAudio.js';

import Tone, {
	audioCtx,
} from './Tone.js';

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
//import Noise from './Noise.js';
import Utils from './Utils.js';


let hsl = {};

const octaves = 1.5;

class Chord {

	constructor( refTone, tones, type, toneCt, cents ) {

		this._refTone = refTone || Ab;
		this._tones = tones || 0;
		this._hueOffset = 0;
		this._octaves = octaves;
		this.setTones( '0' );

		const audioContext = Tone.createAudioContext();

		// Older (or webkit?) may not have StereoPanner.
		if ( audioContext.createStereoPanner ) {

			this.panner = audioContext.createStereoPanner();
			this.panner.connect( audioContext.destination );

		}

		this._tone = new Tone( this.panner ? this.panner : audioContext.destination, 2,
							   type, toneCt, cents );
		this._tone.start();

		//Noise.init();
		//this._noise = new Noise( this.panner ? this.panner : audioContext.destination );
		// this._noise =
		// 	new ChordReal( this.panner ? this.panner : audioContext.destination,
		// 				   [ refTone, refTone * C / Ab, refTone * sol, ] );
		// refTone * ti, 2 * refTone * re ] );
		// new Warble( Ab, 2, this.panner ? this.panner : audioContext.destination );
		//this._noise.setFrequency( this._refTone * sol / 2 );
		//this._noise.start();

		this.gainBoost = 1;

	}

	get planet() {

		return this._planet;

	}

	set planet( newPlanet ) {

		this._planet = newPlanet;

		if ( newPlanet ) {

			let settings = planetAudio[ this._planet.name ];

			this._hueOffset = settings?.hueOffset || 0;
			this._invertHue = settings?.invertHue;
			this._refTone = settings?.refTone || Ab;
			this._octaves = settings?.octaves || octaves;
			this._tone.setWaveType( settings?.waveType ||
									ssettings.get( 'audio', 'planetWaveType' ) );
			this._tone.setOscCt( settings?.oscCt ||
								 ssettings.get( 'audio', 'planetOscCt' ) );
			this._tone.setCents( settings?.cents ||
								 ssettings.get( 'audio', 'planetCents' ) );
			this.setTones( settings?.tones ||
										ssettings.get( 'audio', 'planetTones' ) );

		} else {

			// In case of rings
			this._hueOffset = 0;
			this._invertHue = false;
			this._refTone = Ab;
			this._octaves = octaves;
			this._tone.setWaveType( ssettings.get( 'audio', 'planetWaveType' ) );
			this._tone.setOscCt( ssettings.get( 'audio', 'planetOscCt' ) );
			this._tone.setCents( ssettings.get( 'audio', 'planetCents' ) );
			this.setTones( ssettings.get( 'audio', 'planetTones' ) );

		}

	}

	setWaveType( waveType ) {

		this._tone.setWaveType( waveType );

	}

	setOscCt( oscCt ) {

		this._tone.setOscCt( oscCt );

	}

	setCents( cents ) {

		this._tone.setCents( cents );

	}

	setTones( tones ) {

		this._tones = tones;

	}

	setChord( frequency, toneGain, /* noiseGain, */ after ) {

		//console.log( 'setChord', frequencies, gains );
		this._tone.setFrequency( this.roundPitch( frequency ), after );
		this._tone.setEnergy( toneGain, after );
		//this._noise.setGain( noiseGain, after );
		//this._noise.setEnergy( noiseGain, after );

	}

	isActive() {

		let active = false;
		let len = this._tones.length;

		return this._tone.isActive(); // || this._noise.isActive();

	}

	setInactive( after ) {

		this._tone.setInactive( after );
		//this._noise.setInactive( after );

	}

	start( after ) {

		this._tone.start( after );
		//this._noise.start( after );

		this._started = true;

	}

	stop( after ) {

		this._tone.stop( after );
		//this._noise.stop( after );

		this._started = false;

	}

	reset() {

		if ( this._started ) this.stop();

		this._tone.reset();
		//this._noise.reset();

	}

	setPan( pan ) {

		this.panner?.pan.linearRampToValueAtTime( pan, audioCtx.currentTime + 0.05 );

	}

	setFromRGB( rr, gg, bb, after, gain ) {

		//console.log( rr.toFixed( 2 ), gg.toFixed( 2 ), bb.toFixed( 2 ), gain.toFixed( 2 ) );
		if ( gain ) {

			// Possible way to lend some tone color to grey moons.
			// const idx = Math.floor( 3 * Math.random() );

			// switch ( idx ) {

			// case 0: rr *= 0.99; break;

			// case 1: gg *= 0.99; break;

			// case 2: bb *= 0.99; break;

			// default: break;

			// }

			// HSL seems better than HSV for transition to darkness.
			// Otherwise pretty similar.  Hard to distinguish from HSI.
			hsl = Utils.floatRgbToHsl( rr, gg, bb, hsl );
			//if ( hsl.hue > 220 )
			//	console.log( 'old', hsl.hue, rr.toFixed( 2 ), gg.toFixed( 2 ), bb.toFixed( 2 ), gain.toFixed( 2 ) );
			//hsl.hue += 80;
			hsl.hue += this._hueOffset + 360; //125;
			hsl.hue %= 360;
			if ( this._invertHue ) hsl.hue = 360 - hsl.hue;
			//console.log( 'new', hsl.hue, rr.toFixed( 2 ), gg.toFixed( 2 ), bb.toFixed( 2 ), gain.toFixed( 2 ) );

			// Rollup problem if we just put RHSs into an array.
			let f1 = this._refTone * Math.pow( 2, this._octaves * hsl.hue / 360 );

			console.log( 'setFromRGB', rr, gg, bb, hsl.hue ); //, hsl.sat, hsl.lum, f1 );

			// Do we want total energy related to luminance?
			// Do we need Sqrt for equal power split?  I think our gains are actually additive.
			// WhiteChord sounds too loud with sqrt.
			let g1 = Math.sqrt( hsl.sat ) * hsl.lum;
			//let g2 = Math.pow( 1 - hsl.sat, 3 ) * hsl.lum * 0.6; //Math.max( hsl.lum - hsl.sat, 0.001 ) / 3;
			//let g2 = 0;//Math.max( 0, 1 - 4 * hsl.sat ) * hsl.lum; //Math.max( hsl.lum - hsl.sat, 0.001 ) / 3;
			g1 *= ( this._refTone / f1 );

			let ff = gain * 2; // / ( g1 + g2 );
			g1 *= ff * this.gainBoost;
			//g2 *= ff * this.gainBoost;

			this.setChord( f1, g1, /* g2, */ after );

		} else {

			this.setChord( C, 0, 0, after );

		}

	}

	static bvToTone( b_v ) {

		// - 0.33 => C * ti
		// 1.64 => C
		b_v = Utils.clamp( b_v, - 0.33, 1.64 );
		let note = C * ( ( 1 - ( b_v + 0.33 ) / ( 1.64 + 0.33 ) ) * ( ti - 1 ) + 1 );

		return note;

	}

	// If we use this, "StarChord" should have no white noise.
	setFromBV( b_v, brightness, after, gain ) {

		let freq = Chord.bvToTone( b_v );
		this.setChord( freq, gain * brightness, 0, after );

	}

	roundPitch( pitch ) {

		switch ( this._tones ) {

		case '0':
			return pitch;

		case '-5':
			return this.roundToPentatonic( pitch );

		case '-7':
			return this.roundToDiatonic( pitch );

		case '-6':
			return this.roundToBluesMinor( pitch );

		default:
			return this.roundToSemitone( pitch );

		}

	}

	roundToSemitone( pitch ) {

		let steps = Math.round( Math.log2( pitch / notes[ 0 ] ) * 12 );
		//return this._refTone *
		console.log( '12-tone', pitch, notes[ ( steps + 120 ) % 12 ] *
					 Math.pow( 2, Math.floor( steps / 12 ) ) );
		return notes[ ( steps + 120 ) % 12 ] *
			Math.pow( 2, Math.floor( steps / 12 ) );

	}

	/** Round pitch to a note in major scale that has refTone as "do". */
	roundToDiatonic( pitch ) {

		let log = Math.log2( pitch / this._refTone );
		let octaves = Math.floor( log );
		let mod = Math.round( ( log - octaves ) * 7 );
		if ( mod === 7 ) {

			mod = 0;
			octaves ++;

		}

		console.log( 'diatonic', pitch, Math.pow( 2, octaves + mod / 7 ) * this._refTone );
		return Math.pow( 2, octaves ) * diatonic[ mod ] * this._refTone;

	}

	roundToPentatonic( pitch ) {

		let log = Math.log2( pitch / this._refTone );
		let octaves = Math.floor( log );
		let mod = Math.round( ( log - octaves ) * 5 );
		if ( mod === 5 ) {

			mod = 0;
			octaves ++;

		}

		console.log( 'pentatonic', pitch, Math.pow( 2, octaves + mod / 7 ) * this._refTone );
		return Math.pow( 2, octaves ) * pentatonic[ mod ] * this._refTone;

	}

	roundToBluesMinor( pitch ) {

		let log = Math.log2( pitch / this._refTone );
		let octaves = Math.floor( log );
		let mod = Math.round( ( log - octaves ) * 6 );
		if ( mod === 6 ) {

			mod = 0;
			octaves ++;

		}

		//console.log( pitch,  Math.pow( 2, octaves + mod / 7 ) * this._refTone );
		return Math.pow( 2, octaves ) * bluesMinor[ mod ] * this._refTone;

	}

	roundToBluesMajor( pitch ) {

		let log = Math.log2( pitch / this._refTone );
		let octaves = Math.floor( log );
		let mod = Math.round( ( log - octaves ) * 6 );
		if ( mod === 6 ) {

			mod = 0;
			octaves ++;

		}

		//console.log( pitch,  Math.pow( 2, octaves + mod / 7 ) * this._refTone );
		return Math.pow( 2, octaves ) * bluesMajor[ mod ] * this._refTone;

	}

}

export default Chord;
