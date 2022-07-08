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

let wPos = new Vector3();

class PlanetChordSet {

	constructor( chordCt ) {

		this._chordPool = [];
		for ( let idx = 0; idx < chordCt; idx ++ ) {

			let chord = new Chord( Gf / 2,
								   ssettings.get( 'audio', 'planetTones' ),
								   ssettings.get( 'audio', 'planetWaveType' ),
								   ssettings.get( 'audio', 'planetOscCt' ),
								   ssettings.get( 'audio', 'planetCents' )
								 );

			//chord.start();
			this._chordPool.push( chord );

		}

		this._planetChordMap = {};

		this._chordCt = chordCt;
		this._pos = 0;

		ssettings.addListener( 'audio', 'planetWaveType', ( waveType ) => {

			this._chordPool.forEach( chord => chord.setWaveType( waveType ) );

		} );

		ssettings.addListener( 'audio', 'planetOscCt', ( oscCt ) => {

			this._chordPool.forEach( chord => chord.setOscCt( oscCt ) );

		} );

		ssettings.addListener( 'audio', 'planetCents', ( cents ) => {

			this._chordPool.forEach( chord => chord.setCents( cents ) );

		} );

		ssettings.addListener( 'audio', 'planetTones', ( tones ) => {

			this._chordPool.forEach( chord => chord.setTones( tones ) );

		} );

	}

	setActive( planets, after ) {

		//console.log( planets.map( planet => planet.name ) );
		// First, sort out which chords have
		// planets that are still in the active list.
		this._chordPool.forEach( chord => chord.active = false );

		let planetChordMap = this._planetChordMap;
		planets.forEach( planet => {

			let chord = planetChordMap[ planet.name ];
			if ( chord ) chord.active = true;

		} );

		let chordPool = this._chordPool;
		let len = chordPool.length;

		chordPool.forEach( chord => {

			if ( ! chord.active ) {

				let planet = chord.planet;
				if ( planet ) {

					chord.setInactive( after );
					delete planetChordMap[ planet.name ];
					chord.planet = undefined;

				}

			}

		} );

		let pos = this._pos;
		let chordIdx = 0;
		let zoom = ssettings.get( 'view', 'zoom' );

		planets.forEach( planet => {

			if ( planetChordMap[ planet.name ] ) return;

			while ( chordIdx < chordPool.length &&
					chordPool[ ( chordIdx + pos ) % len ].active )
				chordIdx ++;

			if ( chordIdx < chordPool.length ) {

				let chord = chordPool[ ( chordIdx + pos ) % len ];
				planetChordMap[ planet.name ] = chord;
				chord.planet = planet;
				planet.getWorldPosition( wPos );
				chord.setPan( wPos.project( viewer.camera.camera ).x );

			} else {

				// For debugging.
				console.log( 'Failed to find chord', planet.getLongName() );

			}

			pos = ( chordIdx + pos + 1 ) % len;

		} );

		let planetHalo = ssettings.get( 'audio', 'planetHalo' );
		chordPool.forEach( chord => {

			if ( chord.planet ) {

				let planet = chord.planet;
				let radius = planet.magnifiedRadius;
				let distToRay = planet.distToRay;
				let gain;

				if ( ! planetHalo ) { //=== 0 ) {

					gain = distToRay <= radius ? 1 : 0;

				} else {

					gain = 1 - Math.max( distToRay - radius, 0 ) / ( radius * planetHalo );
					// gain = 1 + ( 1 / planetHalo ) * ( 1 - distToRay / radius );
					//gain = Math.sqrt( Utils.clamp( gain, 0, 1 ) );

				}

				if ( planet.name === 'Sun' ) {

					console.error( 'Sun - should be go through StarChordSet.' );
					let color = planet.mesh.material.color;
					chord.setFromRGB(
						color.r, color.g, color.b,
						after, gain * ssettings.get( 'audio', 'planetVolume' )
					);

				} else {

					let color = planet.audioColor;
					chord.setFromRGB(
						( color >> 16 ) / 255,
						( 0xFF & ( color >> 8 ) ) / 255,
						( 0xFF & color ) / 255,
						after, gain * ssettings.get( 'audio', 'planetVolume' )
					);

				}

			} else {

				chord.setInactive( 1.3 );

			}

		} );

		this._pos = pos;

	}

	updatePan() {

		let chordPool = this._chordPool;
		for ( let idx = 0; idx < chordPool.length; idx ++ ) {

			let chord = chordPool[ idx ];
			let planet = chord.planet;

			if ( planet ) {

				planet.getWorldPosition( wPos );
				chord.setPan( wPos.project( viewer.camera.camera ).x );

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

export default PlanetChordSet;
