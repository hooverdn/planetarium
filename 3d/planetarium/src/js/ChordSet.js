import Chord from './Chord.js';
import { ssettings, } from './SSettings.js';

class ChordSet {

	constructor( chordCt ) {

		this._chordPool = [];
		for ( let idx = 0; idx < chordCt; idx ++ ) {

			let chord = new Chord( 2 );
			//chord.start();
			this._chordPool.push( chord );

		}

		this._starChordMap = {};

		this._chordCt = chordCt;
		this._pos = 0;

	}

	setActive( stars, after ) {

		this._chordPool.forEach( chord => chord.active = false );

		let starChordMap = this._starChordMap;
		stars.forEach( star => {

			let chord = starChordMap[ star.bsNo ];
			if ( chord ) chord.active = true;

		} );

		this._chordPool.forEach( chord => {

			if ( ! chord.active ) {

				let star = chord.star;
				if ( star ) {

					chord.setInactive( after );
					delete starChordMap[ star.bsNo ];
					chord.star = undefined;

				}

			}

		} );

		let chordPool = this._chordPool;
		let len = chordPool.length;
		let pos = this._pos;
		let chordIdx = 0;
		let zoom = ssettings.get( 'view', 'zoom' );

		stars.forEach( star => {

			if ( starChordMap[ star.bsNo ] ) return;
			// A second rho Ophiuchi has this.  A bug?
			if ( star.b_v === undefined ) return;

			while ( chordIdx < chordPool.length &&
					chordPool[ ( chordIdx + pos ) % len ].active )
				chordIdx ++;

			if ( chordIdx < chordPool.length ) {

				let chord = chordPool[ ( chordIdx + pos ) % len ];
				starChordMap[ star.bsNo ] = chord;
				chord.star = star;
				let color = star.mesh.material.color;
				chord.setFromRGB( color.r, color.g, color.b, after, Math.min( star.intensity * zoom, 0.3 ) );

			} else {

				// For debugging.
				console.log( 'failed', star.getLongName() );

			}

			pos = ( chordIdx + pos + 1 ) % len;

		} );

		this._pos = pos;

	}

}

export default ChordSet;
