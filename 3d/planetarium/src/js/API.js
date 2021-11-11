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
import Tone from './Tone.js';
import { audioCtx } from './Tone.js';
import ChordSet from './ChordSet.js';
import Chord from './Chord.js';

let chordSet = null;
let planetChord = null;
let devicePosition = undefined;
let tmp = new Vector3();

const DISABLED = 0;
const POINTER = 1;
const CENTER = 2;
let audioState = DISABLED;
let audioActive = false;
let audioForward = new Vector3();
let audioUpward = new Vector3();

class API {

	static initTime() {

		Time.init();

	}

	static setLatLong( lat, longt ) {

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

		if ( viewer ) viewer.setAltitude( alt );

	}

	static viewPlanet( planet ) {

		viewer.viewPlanet( planet );
		// XXX: How do we trigger viewed planet change?
		// Or should we not bother?  Harms nothing.
		// SettingsView.viewPlanet();

	}

	static setHomePlanet( planetName, jaunt ) {

		planetName = planetName || ssettings.get( 'location', 'planet' );
		if ( viewer.setHomePlanet( planetName, jaunt ) ) {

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

	static toggleAnnotate( doCallbacks ) {

		let annotation = ! ssettings.get( 'information', 'annotate' );
		ssettings.set( 'information', 'annotate', annotation, doCallbacks );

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

		StarLabel.setColorScheme( labelpalette );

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
			viewer.setZoom( ssettings.get( 'view', 'zoom' ) );
			// Wait for tracking to turn off in Viewer before setting view elements.
			//setTimeout( function () {

			let zoom = ssettings.get( 'view', 'zoom' );
			time.setUpdateInterval( 5000 / zoom );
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
			'' + ( - Math.round( API.getTimezoneOffsetMins() / 30 ) / 2 );

		ssettings.set( 'time', 'gmt_offset', offsetStr, false );
		ssettings.set( 'time', 'local_time', true );

	}

	static setTimezoneOffset( value ) {

		ssettings.set( 'time', 'local_time', false, false );
		ssettings.set( 'time', 'gmt_offset', '' + value );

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
		if ( initialized ) {

			viewer.setLatLong(
				ssettings.get( 'location', 'latitude' ),
				ssettings.get( 'location', 'longitude' )
			);
			viewer.setAltitude( ssettings.get( 'location', 'altitude' ) );

		}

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

		if ( ( planet1 === 'earth' && ( planet2 === 'earth-moon' || planet2 === 'moon' ) ) ||
			 ( planet2 === 'earth' && ( planet1 === 'earth-moon' || planet1 === 'moon' ) ) ||
			 ( planet1 === 'moon' && planet2 === 'earth-moon' ) ||
			 ( planet2 === 'moon' && planet1 === 'earth-moon' ) ) {

			return true;

		}

		planet1 = planets[ planet1 ] || moons[ planet1 ];
		planet2 = planets[ planet2 ] || moons[ planet2 ];

		return planet1.parentPlanet === planet2 ||
			planet2.parentPlanet === planet1 ||
			( planet1.parentPlanet !== undefined &&
			  planet1.parentPlanet === planet2.parentPlanet );

	}

	static isMoon( planetName ) {

		return planetName === 'moon' || planetName === 'earth-moon' ||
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

	static getPointerPlanetChord() {

		return audioActive && audioState === POINTER ? planetChord : null;

	}

	static getCenterPlanetChord() {

		return audioActive && audioState === CENTER ? planetChord : null;

	}

	static getPlanetChord() {

		return audioActive && audioState === DISABLED ? null : planetChord;

	}

	static getPointerChordSet() {

		return audioActive && audioState === POINTER ? chordSet : undefined;

	}

	static getCenterChordSet() {

		return audioActive && audioState === CENTER ? chordSet : undefined;

	}

	static setAudioActive( active ) {

		audioActive = active;
		if ( ! active ) {

			if ( planetChord ) planetChord.setInactive( 0.3 );
			if ( chordSet ) chordSet.setActive( [], 0.3 );

		}

	}

	static getChordSet( force ) {

		return ( audioState !== DISABLED ) || force ? chordSet : undefined;

	}

	static createChordSet( chordCt ) {

		// Should we signal an error if existing chordSet has wrong
		// chordCt?

		if ( ! audioCtx ) {

			Tone.createAudioContext();
			audioState = DISABLED;
			audioCtx.suspend();

		}

		chordSet = chordSet || new ChordSet( chordCt );
		planetChord = planetChord || new Chord( 2 );
		return chordSet;

	}

	static cycleAudio() {

		audioState = ( audioState + 1 ) % 3;
		chordSet.setActive( [], 0.3 );

		if ( audioState === DISABLED ) {

			audioCtx.suspend();

		} else if ( audioState === POINTER ) {

			audioCtx.resume();

		}

		return audioState;

	}

	/**
	 *  FwdDir is optional so we can set "forward" to direction of raycaster ray.
	 */
	static setupAudioListener( wPos, wQ, fwdDir ) {

		if ( audioCtx ) {

			let listener = audioCtx.listener;

			listener.positionX.linearRampToValueAtTime( wPos.x, audioCtx.currentTime + 0.3 );
			listener.positionY.linearRampToValueAtTime( wPos.y, audioCtx.currentTime + 0.3 );
			listener.positionZ.linearRampToValueAtTime( wPos.z, audioCtx.currentTime + 0.3 );

			if ( fwdDir ) {

				audioForward.copy( fwdDir );

			} else {

				audioForward.set( 0, 0, - 1 ).applyQuaternion( wQ );

			}

			listener.forwardX.linearRampToValueAtTime( audioForward.x, audioCtx.currentTime + 0.3 );
			listener.forwardY.linearRampToValueAtTime( audioForward.y, audioCtx.currentTime + 0.3 );
			listener.forwardZ.linearRampToValueAtTime( audioForward.z, audioCtx.currentTime + 0.3 );

			audioUpward.set( 0, 1, 0 ).applyQuaternion( wQ );
			listener.upX.linearRampToValueAtTime( audioUpward.x, audioCtx.currentTime + 0.3 );
			listener.upY.linearRampToValueAtTime( audioUpward.y, audioCtx.currentTime + 0.3 );
			listener.upZ.linearRampToValueAtTime( audioUpward.z, audioCtx.currentTime + 0.3 );

		}

	}

}


API.getTimezoneOffsetMins = function () {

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
export { time };
