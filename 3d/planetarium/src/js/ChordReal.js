import Tone from './Tone.js';

class ChordReal {

	constructor( destination, pitches ) {

		this._pitches = pitches;
		this._tones = [];

		pitches.forEach( pitch => {

			let tone = new Tone( destination );
			tone.setFrequency( pitch, 0 );
			this._tones.push( tone );

		} );

	}

	start() {

		this._tones.forEach( tone => {

			tone.start();

		} );

	}

	setEnergy( energy, after ) {

		const fraction = 1 / this._tones.length;
		this._tones.forEach( tone => tone.setEnergy( energy * fraction, after ) );

	}

	setInactive( after ) {

		this._tones.forEach( tone => tone.setInactive( after ) );

	}

}

export default ChordReal;
