/*
 * (MIT License)
 * Copyright © 2017-2021  Douglas N. Hoover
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

import {
	Vector3,
} from '../../js/three.js/three.module.js';
import { ssettings } from './SSettings.js';
import SettingsXfer from './SettingsXfer.js';
import Time, { time } from './Time.js';
import { viewer } from './Viewer.js';
import Annotation from './Annotation.js';
import Geometry from './Geometry.js';
import Bands from './Bands.js';
import LabelManager from './LabelManager.js';
import StarLabel from './StarLabel.js';
import { planets, moons } from './DecoratedPlanet.js';
import { initialized, toggleControlPanel } from './planetarium.js';

import Tone, {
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
import { audioCtx } from './Tone.js';
import StarChordSet from './StarChordSet.js';
import PlanetChordSet from './PlanetChordSet.js';
import Chord from './Chord.js';

let chordSets = null;
let devicePosition = undefined;
let tmp = new Vector3();

const DISABLED = 0;
const POINTER = 1;
const CENTER = 2;
let audioState = DISABLED;
// Start active for touch-only as there is no enter/leave.
let audioActive = true;
let audioForward = new Vector3();
let audioUpward = new Vector3();

class API {

	static initTime() {

		Time.init();

	}

	static setLatLong( lat, longt ) {

		if ( viewer.slowJauntInProgress )
			return;

		lat = lat === undefined ? ssettings.get( 'location', 'latitude' ) : lat;
		longt = longt === undefined
			? ssettings.get( 'location', 'longitude' )
			: longt;
		if ( viewer ) viewer.setLatLong( lat, longt );

	}

	static rotate( elev, rot, roll ) {

		elev = elev === undefined ? ssettings.get( 'view', 'elevation' ) : elev;
		rot = rot === undefined ? ssettings.get( 'view', 'rotation' ) : rot;
		roll = roll === undefined ? ssettings.get( 'view', 'roll' ) : roll;
		if ( viewer ) viewer.rotateDegrees( elev, rot, roll );

	}

	static rotateEquatorial( ra, decl, bearing ) {

		ra = ra === undefined ? ssettings.get( 'view', 'rt_ascension' ) : ra;
		decl = decl === undefined
			? ssettings.get( 'view', 'declination' )
			: decl;
		bearing = bearing === undefined ? ssettings.get( 'view', 'bearing' ) : bearing;
		if ( viewer ) viewer.rotateEquatorial( ra, decl, bearing );

	}

	static getAltitude() {

		return API.getSetting( 'location', 'altitude' );

	}

	static setAltitude( alt ) {

		if ( viewer && ! viewer.slowJauntInProgress ) viewer.setAltitude( alt );

	}

	static viewPlanet( planet ) {

		viewer.viewPlanet( planet );
		// XXX: How do we trigger viewed planet change?
		// Or should we not bother?  Harms nothing.
		// SettingsView.viewPlanet();

	}

	static setHomePlanet( planetName, jaunt, touch ) {

		planetName = planetName || ssettings.get( 'location', 'planet' );
		if ( viewer.setHomePlanet( planetName, jaunt, touch ) ) {

			ssettings.set( 'location', 'planet', planetName );

		}

	}

	static getHomePlanet() {

		//if ( ! viewer.homePlanet ) return undefined;
		//return viewer.homePlanet.name;
		return ssettings.get( 'location', 'planet' );

	}

	static setLocationDecimals( num, doCallbacks ) {

		ssettings.set( 'location', 'location-decimals', num, doCallbacks );

	}
	static setViewDecimals( num, doCallbacks ) {

		ssettings.set( 'view', 'view-decimals', num, doCallbacks );

	}
	static setZoom( zoom, doCallbacks ) {

		API.setSetting( 'view', 'zoom', zoom, doCallbacks );
		// Just use setSetting?

	}
	static getSetting( section, item ) {

		return ssettings.get( section, item );

	}
	static setSetting( section, item, val, doCallbacks ) {

		ssettings.set( section, item, val, doCallbacks );

	}
	static addSettingsListener( section, item, listener ) {

		ssettings.addListener( section, item, listener );

	}

	static toggleLines( doCallbacks ) {

		let linesOn = ! ssettings.get( 'information', 'lines' );
		ssettings.set( 'information', 'lines', linesOn, doCallbacks );

	}

	static toggleRoll( doCallbacks ) {

		let noRoll = ! ssettings.get( 'view', 'noroll' );
		ssettings.set( 'view', 'noroll', noRoll, doCallbacks );

		if ( noRoll ) {

			viewer.rotateDegrees(
				ssettings.get( 'view', 'elevation' ),
				ssettings.get( 'view', 'rotation' ),
				0
			);

		}

	}

	static cycleAnnotate( doCallbacks ) {

		let annotation = ( ssettings.get( 'information', 'annotate' ) + 1 ) % 3 || 0;

		ssettings.set( 'information', 'annotate', annotation, doCallbacks );

	}

	static cycleInfoBars( doCallbacks ) {

		let state = ssettings.get( 'information', 'infobars' );
		switch ( state ) {

		case 'all':
			state = 'planets';
			break;

		case 'planets':
			state = 'none';
			break;

		default:
			state = 'all';
			break;

		}

		ssettings.set( 'information', 'infobars', state, doCallbacks );

	}

	static annotate( str, fadeClass ) {

		Annotation.annotate( str, fadeClass );

	}

	// static toggleEquMode( doCallbacks ) {

	// 	let equMode = ssettings.get( 'view', 'equMode' );
	// 	equMode = equMode === 'earth' ? 'planet' : 'earth';
	// 	ssettings.set( 'view', 'equMode', equMode, doCallbacks );

	// }

	static getNoRoll() {

		return viewer.noRoll();

	}

	static setFloat( locationMode, doCallbacks ) {

		ssettings.set( 'location', 'floating', locationMode, doCallbacks );

	}

	static cycleFloat( doCallbacks ) {

		let locationMode = ssettings.get( 'location', 'floating' );
		let modeCt = ssettings.get( 'location', 'floatModeCt' );

		locationMode ++;
		locationMode %= modeCt;

		ssettings.set( 'location', 'floating', locationMode, doCallbacks );

	}

	static lookDown() {

		viewer.rotateDegrees(
			- 90,
			ssettings.get( 'view', 'rotation' ),
			ssettings.get( 'view', 'roll' )
		);

	}

	static straighten() {

		viewer.rotateDegrees(
			ssettings.get( 'view', 'elevation' ),
			ssettings.get( 'view', 'rotation' ),
			0
		);

	}

	static setColorScheme( labelpalette ) {

		ssettings.set( 'information', 'labelpalette', labelpalette );

	}

	static setLabelState( labelState ) {

		ssettings.set( 'information', 'labels', labelState );

	}

	static nextLabelState() {

		LabelManager.getLabelManager().nextDisplayMode();

	}

	static setDirectionTextVisible( markersOn ) {

		viewer.setDirectionTextVisible( markersOn );

	}

	static restoreInformationDefaults() {

		ssettings.restoreDefaults( 'information' );
		if ( initialized ) {

			Bands.bands.setVisible( ssettings.get( 'information', 'lines' ) );
			LabelManager.getLabelManager()
				.setLabels( ssettings.get( 'information', 'labels' ) );
			StarLabel.setColorScheme( ssettings.get( 'information', 'labelpalette' ) );
			viewer.setDirectionTextVisible();

		}

	}

	static restoreOptionDefaults() {

		ssettings.restoreOptionDefaults();

	}

	static restoreDefaults( section ) {

		ssettings.restoreDefaults( section );

	}

	static geolocate() {

		if ( ssettings.get( 'location', 'planet' ) === 'earth' &&
			 navigator && navigator.geolocation ) {

			// In case we geolocated successfully before but fail now
			// due to network failure.
			if ( devicePosition ) {

				API.geolocateSuccess( devicePosition );

			}

			navigator.geolocation.getCurrentPosition(
				API.geolocateSuccess,
				API.geolocateError
			);

			return true;

		}

		return false;

	}
	static geolocateSuccess( position ) {

		let latitude = position.coords.latitude;
		let longitude = position.coords.longitude;
		devicePosition = position;
		viewer.setLatLong( latitude, longitude );
		ssettings.set( 'location', 'latitude', latitude, false );
		ssettings.set( 'location', 'longitude', longitude );

	}

	static geolocateError() {}

	static setTracking( tracked, doCallbacks ) {

		ssettings.set( 'view', 'tracking', tracked, doCallbacks );
		viewer.setTracking( tracked );

	}

	static setTimeUpdateInterval( millis ) {

		if ( millis === undefined ) {

			millis = ssettings.get( 'view', 'baseTimeUpdateInterval' );

		} else {

			ssettings.set( 'view', 'baseTimeUpdateInterval', millis );

		}

		time.setUpdateInterval( millis / ssettings.get( 'view', 'zoom' ) );

	}

	static restoreViewDefaults() {

		ssettings.restoreDefaults( 'view', false );
		if ( initialized ) {

			viewer.setTracking( ssettings.get( 'view', 'tracking' ) );
			viewer.rotateDegrees(
				ssettings.get( 'view', 'elevation' ),
				ssettings.get( 'view', 'rotation' ),
				ssettings.get( 'view', 'roll' )
			);

			Bands.bands.setZoom( ssettings.get( 'view', 'zoom' ) );
			let zoom = ssettings.get( 'view', 'zoom' );
			viewer.setZoom( zoom );
			// Wait for tracking to turn off in Viewer before setting view elements.
			//setTimeout( function () {

			API.setTimeUpdateInterval(
				ssettings.get( 'view', 'baseTimeUpdateInterval' ) );

			viewer.saveViewElements();

			//}, 250 ); // 100 ms is not enough

		}

	}
	static isRealTime() {

		return ssettings.get( 'time', 'realtime' ) &&
			time.getRate() === 1 && ! time.stopped;

	}
	static isLocalTime() {

		return ssettings.get( 'time', 'local_time' );

	}
	static isTimeStopped() {

		return time.stopped;

	}
	static getTimeRate() {

		return time.getRate();

	}
	static setTimeRate( rate, doCallbacks ) {

		let rate2 = rate === undefined ? ssettings.get( 'time', 'rate' ) : rate;
		time.setRate( rate2 );
		if ( rate !== undefined )
			ssettings.set( 'time', 'rate', rate, doCallbacks );
		return rate2;

	}

	static realTime() {

		ssettings.set( 'time', 'realtime', true );
		time.setRate( 1 );
		time.setTime( Date.now() );
		time.start();

	}

	static toggleTimeStopped( stop ) {

		if ( stop === undefined ) {

			stop = ! time.stopped;

		}

		if ( stop ) {

			time.stop();

		} else {

			time.start();

		}

		return time.stopped;

	}

	static changeTime( timeMod ) {

		time.incrementTime( timeMod );

	}


	static setTime( millis ) {

		time.setTime( millis );
		ssettings.set( 'time', 'realtime', false );

	}

	static getTime() {

		return time.getTime();

	}

	static getDateObject( offset, date ) {

		offset = offset || 0;
		return date.setTime( time.getTime() + offset );

	}

	static isRealTime() {

		return ssettings.get( 'time', 'realtime' ) &&
			time.getRate() === 1 && ! time.stopped;

	}

	static setLocalTime() {

		let offsetStr =
			'' + ( - Math.round( API.getLocalTimeOffsetMins() / 30 ) / 2 );

		ssettings.set( 'time', 'gmt_offset', offsetStr, false );
		ssettings.set( 'time', 'local_time', true );

	}

	static getTimezoneOffset() {

		return parseFloat( API.getSetting( 'time', 'gmt_offset' ) );

	}

	static setTimezoneOffset( value ) {

		API.setSetting( 'time', 'local_time', false, false );
		API.setSetting( 'time', 'gmt_offset', '' + value );

	}

	static restoreTimeDefaults() {

		if ( initialized ) {

			API.realTime();
			API.setLocalTime();

		}

		ssettings.restoreDefaults( 'time' );

	}

	static restoreLocationDefaults() {

		ssettings.restoreDefaults( 'location' );

	}

	static viewEquatorial( ra, decl, refPlanetName ) {

		let refPlanet = API.getPlanetOrMoon( refPlanetName || 'earth' );
		viewer.viewEquatorial( ra, decl, refPlanet );

	}

	static getViewEquatorial( refPlanetName, equ ) {

		let refPlanet = API.getPlanetOrMoon( refPlanetName || 'earth' );
		return viewer.getViewEquatorial( refPlanet, equ );

	}

	static getViewQuaternion( q ) {

		return q.copy( viewer.cameraWorldQuaternion );

	}

	static setViewQuaternion( wq ) {

		viewer.setCameraRotationByWorldQuaternion( wq );

	}

	static getPlanetOrMoon( planetName ) {

		return planets[ planetName ] || moons[ planetName ];

	}

	static isSystemPlanet( planetName ) {

		const planet = API.getPlanetOrMoon( planetName );
		return !! planet.parentPlanet || !! planet.moons;

	}

	static sameSystem( planet1, planet2 ) {

		let earthSystem = [ 'earth', 'moon', 'earth-moon', 'earth_l2' ];
		if ( planet1 !== planet2 &&
			 earthSystem.includes( planet1 ) && earthSystem.includes( planet2 ) )
			return true;

		if ( ( planet1 === 'sun' && planet2 === 'barycenter' ) ||
			 ( planet2 === 'sun' && planet1 === 'barycenter' ) )
			return true;

		planet1 = planets[ planet1 ] || moons[ planet1 ];
		planet2 = planets[ planet2 ] || moons[ planet2 ];

		return planet1.parentPlanet === planet2 ||
			planet2.parentPlanet === planet1 ||
			( planet1.parentPlanet !== undefined &&
			  planet1.parentPlanet === planet2.parentPlanet );

	}

	static isMoon( planetName ) {

		return planetName === 'barycenter' || planetName === 'moon' || planetName === 'earth-moon' || planetName === 'earth_l2' ||
			moons[ planetName ];

	}

	static isPlanetVisible( planetName, zoom ) {

		let planet = planets[ planetName ] || moons[ planetName ];
		return viewer.isPlanetVisible( planet, zoom );

	}

	static getWorldPosition( planetName, pos ) {

		return API.getPlanetOrMoon( planetName ).getWorldPosition( pos );

	}

	static getQuaternionToPoint( axis, upDir, wq ) {

		return viewer.getQuaternionToWorldPosition( axis, upDir, wq );

	}

	static findAscendingNode( planetName, normal, node ) {

		let planet = API.getPlanetOrMoon( planetName );
		return planet.findAscendingNode( normal || planet.northPole, node );

	}

	static findLocalRAAN( planetName ) {

		return API.getPlanetOrMoon( planetName ).findLocalRAAN();

	}

	static getNorthPole( planetName, sph ) {

		sph.copy( API.getPlanetOrMoon( planetName ).northPole );

		return sph;

	}

	/**
	 *  Get equatorial coordinates (from the camera's current position)
	 *  of the target planet, in the coordinate system of the reference
	 *  planet.  Return them in out.
	 */
	static getRaDecl( planetName, out, refPlanetName ) {

		let planet = API.getPlanetOrMoon( planetName );
		let refPlanet = API.getPlanetOrMoon( refPlanetName );
		let cameraWorldPos = API.getPositionInSolarSystem( viewer.camera, tmp );

		return planet.getRaDeclDistance(
			time.getTime(), cameraWorldPos, out, refPlanet
		);

	}

	// Should there be a planet arg? And in Viewer.
	static getLatLongFromWorldZenith( zenith, latLong ) {

		// let planet = API.getPlanetOrMoon( planetName );
		return viewer.getLatLongFromWorldZenith( zenith, latLong || {} );

	}

	/**
	 *  Create a quaternion which will point the camera in the given
	 *  direction with <code>up</code> pointing up on the screen.
	 *
	 *  <p><code>dir</code> and <code>up</code> must be either
	 *  <code>Vector3</code> or <code> Spherical</cdoe>, but must be
	 *  of unit length.  Quaternion <code>q</code> will be created of
	 *  not defined and will be returned.
	 */
	static dirAndUpToQ( dir, up, q ) {

		return Geometry.dirAndUpToQuaternion( dir, up, q );

	}

	static exportSettings() {

		return SettingsXfer.exportSettings( ssettings );

	}

	static importSettings( settingsText ) {

		return SettingsXfer.importSettings( ssettings, settingsText );

	}

	static toggleControlPanel() {

		toggleControlPanel();

	}

	static getPointerChordSets() {

		return audioActive && audioState === POINTER ? chordSets : undefined;

	}

	static getCenterChordSets() {

		return audioActive && audioState === CENTER ? chordSets : undefined;

	}

	static setAudioActive( active ) {

		audioActive = active;
		if ( ! active ) {

			if ( chordSets ) {

				chordSets.stars.setActive( [], 0.05 );
				chordSets.planets.setActive( [], 0.05 );
				chordSets.ringChord.setInactive( 0.05 );

			}

		}

	}

	static getChordSets( force ) {

		return ( audioState !== DISABLED ) || force ? chordSets : undefined;

	}

	static createChordSets( starChordCt, planetChordCt ) {

		// Should we signal an error if existing chordSets has wrong
		// chordCts?

		if ( ! audioCtx ) {

			Tone.createAudioContext();
			audioState = DISABLED;
			audioCtx.suspend();

		}

		if ( chordSets === null ) {

			chordSets = {
				stars: new StarChordSet( starChordCt ),
				planets: new PlanetChordSet( planetChordCt ),
				ringChord: new Chord( Bb, 0 ),
			};

			// let noiseHz = ssettings.get( 'audio', 'noiseHz' );
			// chordSets.stars.setNoiseHz( noiseHz );
			// chordSets.planets.setNoiseHz( noiseHz );
			// chordSets.ringChord.setNoiseHz( noiseHz );

		}

		return chordSets;

	}

	static disableAudio() {

		if ( audioState !== DISABLED ) {

			audioState = DISABLED;

			chordSets.stars.setActive( [], 0.05 );
			chordSets.planets.setActive( [], 0.05 );

			audioCtx.suspend();

		}

	}

	static setAudioState( audioState ) {

		if ( audioState === DISABLED ) {

			audioCtx.suspend();

		} else if ( audioState === POINTER ) {

			audioCtx.resume();

		}

	}

	static cycleAudio() {

		audioState = ( audioState + 1 ) % 3;
		chordSets.stars.setActive( [], 0.05 );
		chordSets.planets.setActive( [], 0.05 );

		API.setAudioState( audioState );

		return audioState;

	}

	// static setNoiseHz( hz ) {

	// 	chordSets.stars.setNoiseHz( hz );
	// 	chordSets.planets.setNoiseHz( hz );

	// 	API.setSetting( 'audio', 'noiseHz', hz );

	// }

}


API.getLocalTimeOffsetMins = function () {

	const datetime = new Date();
	return function () {

		datetime.setTime( time.getTime() );
		return datetime.getTimezoneOffset();

	};

}();

API.changeTimeComponent = function () {

	const dateObj = new Date();

	return function ( field, change ) {

		let offset = 0;
		let local_time = ssettings.get( 'time', 'local_time' );
		if ( ! local_time ) {

			let gmtOffset = parseFloat( ssettings.get( 'time', 'gmt_offset' ) );
			offset = gmtOffset * 3600 * 1000;

		}

		API.getDateObject( offset, dateObj );

		switch ( field ) {

		case 'year':
			let value = change;
			if ( value < 0 ) value += 1; // ??? should have negative years
			if ( local_time ) dateObj.setFullYear( value );
			else dateObj.setUTCFullYear( value );
			break;

		case 'month':
			if ( local_time ) dateObj.setMonth( change - 1 );
			else dateObj.setUTCMonth( change - 1 );
			break;

		case 'date':
			if ( local_time ) dateObj.setDate( change );
			else dateObj.setUTCDate( change );
			break;

		case 'hours':
			if ( local_time ) dateObj.setHours( change );
			else dateObj.setUTCHours( change );
			break;

		case 'minutes':
			if ( local_time ) dateObj.setMinutes( change );
			else dateObj.setUTCMinutes( change );
			break;

		case 'seconds':
			if ( local_time ) dateObj.setSeconds( change );
			else dateObj.setUTCSeconds( change );
			break;

		}

		API.setTime( dateObj.getTime() - offset );

	};

}();

export default API;
export { DISABLED, time };
