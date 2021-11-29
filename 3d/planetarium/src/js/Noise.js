import { audioCtx } from './Tone.js';

const bufferDuration = 2;
let buffer = null;
let bandHz = 200;

class Noise {

	static init() {

		if ( buffer === null ) {

			const bufferSize = bufferDuration * audioCtx.sampleRate;
			buffer = audioCtx.createBuffer( 1, bufferSize, audioCtx.sampleRate );

			const data = buffer.getChannelData( 0 );

			for ( let idx = 0; idx < bufferSize; idx ++ ) {

				data[ idx ] = Math.random() * 2 - 1;

			}

		}

	}

	constructor( destination ) {

		destination = destination || audioCtx.destination;

		this._started = false;

		this._noise = audioCtx.createBufferSource();
		this._noise.buffer = buffer;
		this._noise.loop = true;

		this._bandpass = audioCtx.createBiquadFilter();
		this._bandpass.type = 'bandpass';
		this._bandpass.frequency.value = bandHz;
		this._noise.connect( this._bandpass );

		this._gainNode = audioCtx.createGain();
		this._gainNode.gain.value = 0;


		this._bandpass.connect( this._gainNode );

		this._gainNode.connect( destination );

	}

	setHz( noiseHz ) {

		this._bandpass.frequency.value = noiseHz;

	}

	setGain( gain, after ) {

		after = this._started ? ( after || 0.00001 ) : 0;

		//this._gainNode.gain.value = gain;

		let time = audioCtx.currentTime + 0.05;//after;
		//this._gainNode.gain.cancelAndHoldAtTime( audioCtx.currentTime );
		this._gainNode.gain.exponentialRampToValueAtTime( gain || 0.0000000001, time );

	}

	isActive() {

		return this._gainNode.gain.value > 0.00001;

	}

	start( after ) {

		this._started = true;

		after = after || 0;
		let startTime = audioCtx.currentTime + after;

		this._noise.start( startTime );

	}

	setInactive( after ) {

		this.setGain( 0, after );

	}

	stop( after ) {

		after = after || 0;
		let stopTime = audioCtx.currentTime + after;

		this.setGain( 0, stopTime );
		this._noise.stop( stopTime );
		this._started = false;

	}

	reset() {

		if ( this._started ) this.stop();

	}

}

export default Noise;
