import { audioCtx } from './Tone.js';

class PinkNoise {

	constructor( destination ) {

		destination = destination || audioCtx.destination;

		this._started = false;

		this._audioElement = new Audio( 'audio/audiocheck.net_pinknoise.wav' );
		this._audioElement.loop = true;

		let options = { mediaElement: this._audioElement };
		this._source = new MediaElementAudioSourceNode( audioCtx, options );
		this._gainNode = audioCtx.createGain();
		this._gainNode.gain.value = 0;

		this._source.connect( this._gainNode );

		this._gainNode.connect( destination );

	}

	setGain( gain, after ) {

		after = this._started ? ( after || 0.00001 ) : 0;

		//this._gainNode.gain.value = gain;

		let time = audioCtx.currentTime + 0.05;//after;
		this._gainNode.gain.cancelAndHoldAtTime( audioCtx.currentTime );
		this._gainNode.gain.exponentialRampToValueAtTime( gain || 0.0000000001, time );

		if ( gain > 0.01 ) this._audioElement.play();
		else this._audioElement.pause();

	}

	isActive() {

		return this._gainNode.gain.value > 0.00001;

	}

	start( after ) {

		this._started = true;

		after = after || 0;
		let startTime = audioCtx.currentTime + after;

		this._source.start( startTime );

	}

	setInactive( after ) {

		this.setGain( 0, after );

	}

	stop( after ) {

		after = after || 0;
		let stopTime = audioCtx.currentTime + after;

		this.setGain( 0, stopTime );
		this._source.stop( stopTime );
		this._started = false;

	}

	reset() {

		if ( this._started ) this.stop();

		this._source.disconnect( this._gainNode );
		this._source = new Audio( 'audio/audiocheck.net_pinknoise.wav' );
		this._source.connect( this._gainNode );

	}

}

export default PinkNoise;
