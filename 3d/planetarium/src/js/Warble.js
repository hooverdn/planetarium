/*
 * (MIT License)
 * Copyright © 2021-2  Douglas N. Hoover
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

import Tone, { Ab, C, doh, mi, sol, ti, re, audioCtx } from './Tone.js';

const TONE_CT = 3;

const chord = [ doh, mi, sol, ti, 2 * re ];
	  // [ Gb, Bb, D, Gf, A ];

class Warble {

	constructor( lowestTone, octaves, destination ) {

		this._destination = destination;
		this._gainNode = audioCtx.createGain();
		this._gainNode.gain.value = 0;

		this._gainNode.connect( destination );

		this._tones = [];
		this._toneLogs = [];
		this.setBaseToneAndOctaves( 440, octaves, 0, 0.7 );

	}

	get baseTone() {

		return this._baseTone;

	}

	set baseTone( newTone ) {

		this._baseTone = newTone;

	}

	get octaves() {

		return this._octaves;

	}

	set octaves( newOctaves ) {

		this._octaves = newOctaves;

	}

	get after() {

		return this._after;

	}

	set after( newAfter ) {

		this._after = newAfter;

	}

	get interval() {

		return this._interval;

	}

	set interval( newInterval ) {

		this._interval = newInterval;
		this.startInterval( 0.1 );

	}

	setChord( after ) {

		let baseTone = this._baseTone;
		let octaves = this._octaves;

		for ( let idx = 0; idx < TONE_CT; idx ++ ) {

			let tone = this._tones[ idx ];
			if ( tone === undefined ) {

				tone = new Tone( this._gainNode );
				tone.start();
				this._tones[ idx ] = tone;
				//this._toneLogs[ idx ] = 0;

			}

			// this._toneLogs[ idx ] += ( Math.random() - 0.5 ) / 30;
			// if ( this._toneLogs[ idx ] < 0 )
			// 	this._toneLogs[ idx ] *= - 1;
			// else if ( this._toneLogs[ idx ] > 1 )
			// 	this._toneLogs[ idx ] = 1 - this._toneLogs[ idx ];

			//let pitchOffset = Math.pow( 2, this._toneLogs[ idx ] * octaves );
			if ( tone.active ) {

				tone.setEnergy( 0, 500 * after );
				tone.active = false;

			} else {

				tone.active = true;
				const pitchOffset = chord[ Math.floor( Math.floor( Math.random() * chord.length ) ) ];

				tone.setFrequency( pitchOffset * baseTone, after );

				console.log( 'setEnergy', 1 / ( pitchOffset * TONE_CT ) / 3 );
				tone.setEnergy( 1 / ( pitchOffset * TONE_CT ) / 3, after );

			}

		}

	}

	setBaseToneAndOctaves( baseTone, octaves, after, interval ) {

		this._baseTone = baseTone;
		this._octaves = octaves;
		this._after = after;
		this._interval = interval;

		//this.startInterval();

	}

	startInterval( after ) {

		if ( this._interval ) {

			if ( this._intervalId ) {

				console.log( 'startInterval clears', this._intervalId );
				clearInterval( this._intervalId );

			}

			this._intervalId = setInterval(
				() => this.setChord( after === undefined ? this._after : after ),
				Math.round( this._interval * 1000 )
			);

			console.log( 'setInterval', this._intervalId );

		}

	}

	setGain( gain, after ) {

		if ( gain > 0 ) {

			console.log( 'Warble.setGain', gain );

		}

		after = this._started ? ( after || 0.00001 ) : 0;

		if ( gain > 0 ) {

			if ( this._intervalId === undefined ) {

				this.startInterval( after );

			}

		} else {

			clearInterval( this._intervalId );
			this._intervalId = undefined;

		}

		let time = audioCtx.currentTime + after;
		try {

			this._gainNode.gain.exponentialRampToValueAtTime(
				( gain / 2 ) || 0.0000000001, time
			);

		} catch ( e ) {

			this._gainNode.gain.linearRampToValueAtTime(
				( gain / 2 ), time
			);

		}

	}

	isActive() {

		return this._gainNode.gain.value > 0.00001;

	}

	start( after ) {

		this._started = true;

		//this._tones.forEach( tone => tone.start( after ) );

	}

	setInactive( after ) {

		if ( this.isActive() ) {

			console.log( 'Warble.setInactive', this._intervalId );
			if ( this._intervalId ) {

				clearInterval( this._intervalId );
				this._intervalId = undefined;

			}

			this.setGain( 0, after );

		}

	}

	stop( after ) {

		after = after || 0;

		this.setInactive( 0, after );

		//this._tones.forEach( tone => tone.stop( after ) );

		this._started = false;

	}

	reset() {

		if ( this._started ) this.stop();

	}

}

export default Warble;
