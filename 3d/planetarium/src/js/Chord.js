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
	NO_SCALE,
	CHROMATIC,
	HEXATONIC,
	DIATONIC,
	PENTATONIC,
	BLUES_MAJOR,
	BLUES_MINOR,
} from './Music.js';
import Utils from './Utils.js';


let hsl = {};

const octaves = 1.5;

class Chord {

	constructor( refTone, tones, type, toneCt, cents ) {

		this._refTone = refTone || Ab;
		this._tones = tones || 0;
		this._hueOffset = 0;
		this._octaves = octaves;
		this.setTones( NO_SCALE );

		const audioContext = Tone.createAudioContext();

		// Older (or webkit?) may not have StereoPanner.
		if ( audioContext.createStereoPanner ) {

			this.panner = audioContext.createStereoPanner();
			this.panner.connect( audioContext.destination );

		}

		this._tone = new Tone( this.panner ? this.panner : audioContext.destination, 2,
							   type, toneCt, cents );
		this._tone.start();

		this._gainBoost = 1;

	}

	get planet() {

		return this._planet;

	}

	set planet( newPlanet ) {

		this._planet = newPlanet;

		if ( newPlanet ) {

			let settings = planetAudio[ this._planet.name ];

			this._jiggle = settings?.jiggle;
			this._totalHueJiggle = 10 * ( 2 * Math.random() - 1 );
			this._totalSatJiggle = ( 1 + 0.02 * ( 2 * Math.random() - 1 ) );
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
			this._gainBoost = settings?.gainBoost || 1;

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

	setChord( frequency, toneGain, after ) {

		if ( frequency )
			this._tone.setFrequency( this.roundPitch( frequency ), 2 * after );
		this._tone.setEnergy( toneGain, 2 * after );

	}

	isActive() {

		let active = false;
		let len = this._tones.length;

		return this._tone.isActive();

	}

	setInactive( after ) {

		this._tone.setInactive( after );

	}

	start( after ) {

		this._tone.start( after );

		this._started = true;

	}

	stop( after ) {

		this._tone.stop( after );

		this._started = false;

	}

	reset() {

		if ( this._started ) this.stop();

		this._tone.reset();

	}

	setPan( pan ) {

		this.panner?.pan.linearRampToValueAtTime( pan, audioCtx.currentTime + 0.05 );

	}

	setFromRGB( rr, gg, bb, after, gain ) {

		if ( gain && ( rr || gg || bb ) ) {

			// HSL seems better than HSV for transition to darkness.
			// Otherwise pretty similar.  Hard to distinguish from HSI.
			hsl = Utils.floatRgbToHsl( rr, gg, bb, hsl );

			if ( this._jiggle ) {

				this._totalHueJiggle += ( 2 * Math.random() - 1 );
				if ( this._totalHueJiggle > 10 ) {

					this._totalHueJiggle = 20 - this._totalHueJiggle;

				} else if ( this._totalHueJiggle < - 10 ) {

					this._totalHueJiggle = - 20 - this._totalHueJiggle;

				}

				hsl.hue += this._jiggle * 10 * ( 2 * Math.random() - 1 );

			}

			hsl.hue += this._hueOffset + 360; //125;
			hsl.hue %= 360;
			if ( this._invertHue ) hsl.hue = 360 - hsl.hue;

			// Rollup problem if we just put RHSs into an array.
			const f1 = this._refTone * Math.pow( 2, this._octaves * hsl.hue / 360 );

			// Do we want total energy related to luminance?
			// Do we need Sqrt for equal power split?  I think our gains are actually additive.
			// WhiteChord sounds too loud with sqrt.
			let g1 = Math.sqrt( hsl.sat ) * hsl.lum;
			g1 *= ( this._refTone / f1 );

			let ff = gain * 2; // / ( g1 + g2 );
			g1 *= ff * this._gainBoost;

			this.setChord( f1, g1, after );

		} else {

			this.setChord( undefined, 0, after );

		}

	}

	static bvToTone( b_v ) {

		// - 0.33 => C * ti
		// 1.64 => C
		b_v = Utils.clamp( b_v, - 0.33, 1.64 );
		let note = C * ( ( 1 - ( b_v + 0.33 ) / ( 1.64 + 0.33 ) ) * ( ti - 1 ) + 1 );

		return note;

	}

	setFromBV( b_v, brightness, after, gain ) {

		let freq = Chord.bvToTone( b_v );
		this.setChord( freq, gain * brightness, after );

	}

	roundPitch( pitch ) {

		switch ( this._tones ) {

		case NO_SCALE:
			return pitch;

		case PENTATONIC:
			return this.roundToPentatonic( pitch );

		case DIATONIC:
			return this.roundToDiatonic( pitch );

		case HEXATONIC:
			return this.roundToTone( pitch );

		case BLUES_MAJOR:
			return this.roundToBluesMajor( pitch );

		case BLUES_MINOR:
			return this.roundToBluesMinor( pitch );

		default: // CHROMATIC
			return this.roundToSemitone( pitch );

		}

	}

	roundToSemitone( pitch ) {

		let steps = Math.round( Math.log2( pitch / notes[ 0 ] ) * 12 );
		//return this._refTone *
		return notes[ ( steps + 120 ) % 12 ] *
			Math.pow( 2, Math.floor( steps / 12 ) );

	}

	roundToTone( pitch ) {

		let steps = 2 * Math.round( Math.log2( pitch / notes[ 0 ] ) * 6 );
		//return this._refTone *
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
