import Tone from './Tone.js';
import { ssettings, } from './SSettings.js';

class ToneSet {

	constructor( toneCt ) {

		this._tonePool = [];
		for ( let idx = 0; idx < toneCt; idx ++ ) {

			let tone = new Tone();
			tone.start();
			this._tonePool.push( tone );

		}

		this._starToneMap = {};

		this._toneCt = toneCt;
		this._pos = 0;

	}

	setActive( stars ) {

		this._tonePool.forEach( tone => tone.active = false );

		let starToneMap = this._starToneMap;
		stars.forEach( star => {

			let tone = starToneMap[ star.bsNo ];
			if ( tone ) tone.active = true;

		} );

		this._tonePool.forEach( tone => {

			if ( ! tone.active ) {

				let star = tone.star;
				if ( star ) {

					tone.setInactive( 0.5 );
					delete starToneMap[ star.bsNo ];
					tone.star = undefined;

				}

			}

		} );

		let tonePool = this._tonePool;
		let len = tonePool.length;
		let pos = this._pos;
		let toneIdx = 0;
		let zoom = ssettings.get( 'view', 'zoom' );

		stars.forEach( star => {

			if ( starToneMap[ star.bsNo ] ) return;
			// A second rho Ophiuchi has this.  A bug?
			if ( star.b_v === undefined ) return;

			while ( toneIdx < tonePool.length &&
					tonePool[ ( toneIdx + pos ) % len ].isActive() )
				toneIdx ++;

			if ( toneIdx < tonePool.length ) {

				let tone = tonePool[ ( toneIdx + pos ) % len ];
				starToneMap[ star.bsNo ] = tone;
				tone.star = star;
				console.log(
					pos, ( pos + toneIdx ) % len, star.getLongName(),
					star.b_v, Tone.bvToTone( star.b_v ), star.intensity
				);
				tone.setFrequency( Tone.bvToTone( star.b_v ) );
				tone.setGain( Math.min( star.intensity * zoom, 0.2 ), 0.5 );

			}

			pos = ( toneIdx + pos + 1 ) % len;

		} );

		this._pos = pos;

	}

}

export default ToneSet;
