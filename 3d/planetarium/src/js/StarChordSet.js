
import {
	Vector3,
} from '../../js/three.js/three.module.js';

import {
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
} from './Tone.js';

import Chord from './Chord.js';
import { ssettings, } from './SSettings.js';
import { distance, unit } from './StarBase.js';
import { viewer } from './Viewer.js';
import Utils from './Utils.js';

let tmp = new Vector3();

class StarChordSet {

	constructor( chordCt ) {

		this._chordPool = [];
		for ( let idx = 0; idx < chordCt; idx ++ ) {

			let chord = new Chord( Ab,
								   ssettings.get( 'audio', 'starTones' ),
								   ssettings.get( 'audio', 'starWaveType' ),
								   ssettings.get( 'audio', 'starOscCt' ),
								   ssettings.get( 'audio', 'starCents' )
								 );

			//chord.start();
			this._chordPool.push( chord );

		}

		this._starChordMap = {};

		this._chordCt = chordCt;
		this._pos = 0;

		ssettings.addListener( 'audio', 'starWaveType', ( waveType ) => {

			this._chordPool.forEach( chord => chord.setWaveType( waveType ) );

		} );

		ssettings.addListener( 'audio', 'starOscCt', ( oscCt ) => {

			this._chordPool.forEach( chord => chord.setOscCt( oscCt ) );

		} );

		ssettings.addListener( 'audio', 'starCents', ( cents ) => {

			this._chordPool.forEach( chord => chord.setCents( cents ) );

		} );

		ssettings.addListener( 'audio', 'starTones', ( tones ) => {

			this._chordPool.forEach( chord => chord.setTones( tones ) );

		} );

	}

	setActive( stars, after ) {

		// First, sort out which chords have
		// stars that are still in the active list.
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
			// A second rho Ophiuchi has this.  Not given in BSC.
			if ( star.b_v === undefined ) return;

			while ( chordIdx < chordPool.length &&
					chordPool[ ( chordIdx + pos ) % len ].active )
				chordIdx ++;

			if ( chordIdx < chordPool.length ) {

				let chord = chordPool[ ( chordIdx + pos ) % len ];
				starChordMap[ star.bsNo ] = chord;
				chord.star = star;
				star.getPosition( tmp );
				chord.setPan( tmp.project( viewer.camera.camera ).x );

			} else {

				// For debugging.
				console.log( 'Failed to find chord', star.getLongName() );

			}

			pos = ( chordIdx + pos + 1 ) % len;

		} );

		let starHalo = ssettings.get( 'audio', 'starHalo' );
		this._chordPool.forEach( chord => {

			if ( chord.star ) {

				let star = chord.star;
				let radius = star.radius;
				let distToRay = star.distToRay;
				let gain;

				if ( ! starHalo ) {

					// starHalo undefined or 0
					gain = distToRay <= 0.9 * radius ? 1 :
						distToRay >= radius ? 0 : distToRay / radius - 0.9;

				} else {

					gain = 1 - Math.max( distToRay - 0.9 * radius, 0 ) / ( radius * starHalo );
					// ( 1 / starHalo ) * ( 1 - distToRay / radius );
					//gain = Utils.clamp( gain, 0, 1 );

				}

				//let color = star.mesh.material.color;
				//chord.setFromRGB( color.r, color.g, color.b, after, gain );
				chord.setFromBV(
					star.b_v, star.brightness, after,
					gain * ssettings.get( 'audio', 'starVolume' ) / 5
				);

			} else {

				chord.setInactive( 0.3 );

			}

		} );

		this._pos = pos;

	}

	updatePan() {

		let chordPool = this._chordPool;
		for ( let idx = 0; idx < chordPool.length; idx ++ ) {

			let chord = chordPool[ idx ];
			let star = chord.star;

			if ( star ) {

				star.getPosition( tmp );
				chord.setPan( tmp.project( viewer.camera.camera ).x );

			}

		}

	}

	// setNoiseHz( noiseHz ) {

	// 	let chordPool = this._chordPool;
	// 	for ( let idx = 0; idx < chordPool.length; idx ++ ) {

	// 		chordPool[ idx ].setNoiseHz( noiseHz );

	// 	}

	// }

}

export default StarChordSet;
