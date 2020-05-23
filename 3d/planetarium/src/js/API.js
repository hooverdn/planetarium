/*
 * (MIT License)
 * Copyright © 2017-2020  Douglas N. Hoover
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

import { ssettings } from './SSettings.js';
import Time from './Time.js';
import { viewer } from './Viewer.js';
import Bands from './Bands.js';
import LabelManager from './LabelManager.js';
import StarLabel from './StarLabel.js';

let rate = ssettings.get( 'time', 'rate' );
if ( rate > 1 ) ssettings.set( 'time', 'rate', 1.0 );
let zoom = ssettings.get( 'view', 'zoom' );
if ( zoom > 5 ) ssettings.set( 'view', 'zoom', 5.0 );

let time;
if ( ssettings.get( 'time', 'realtime' ) ) {

	time = new Time( Date.now(), ssettings.get( 'time', 'rate' ) );

} else {

	time = new Time(
		ssettings.get( 'time', 'timeset' ),
		ssettings.get( 'time', 'rate' ),
		ssettings.get( 'time', 'stopped' )
	);

}

let devicePosition = undefined;
let geolocateDone = true;


class API {

	static setLatLong( lat, longt ) {

		lat = lat || ssettings.get( 'location', 'latitude' );
		longt = longt || ssettings.get( 'location', 'longitude' );
		viewer.setLatLong( lat, longt );

	}

	static rotate( elev, rot, roll ) {

		elev = elev || ssettings.get( 'view', 'elevation' );
		rot = rot || ssettings.get( 'view', 'rotation' );
		roll = roll || ssettings.get( 'view', 'roll' );
		viewer.rotateDegrees( elev, rot, roll );

	}

	static rotateEquatorial( ra, decl ) {

		ra = ra || ssettings.get( 'view', 'rt_ascension' );
		decl = decl || ssettings.get( 'view', 'declination' );
		viewer.rotateEquatorial( ra, decl );

	}

	static setAltitude( alt ) {

		viewer.setAltitude( alt );

	}

	static setZoom( zoom ) {

		Bands.bands.setZoom( zoom );
		viewer.setZoom( zoom );

	}

	static viewPlanet( planet ) {

		viewer.viewPlanet( planet );
		ssettings.set( 'view', 'planet', planet );
		// XXX: How do we trigger viewed planet change?
		// Or should we not bother?  Harms nothing.
		// SettingsView.viewPlanet();

	}

	static setHomePlanet( planetName ) {

		planetName = planetName || ssettings.get( 'location', 'planet' );
		Bands.bands.setPlanet( planetName );
		viewer.setHomePlanet( planetName );
		ssettings.set( 'location', 'planet', planetName );

	}

	static getHomePlanet() {

		//if ( ! viewer.homePlanet ) return undefined;
		//return viewer.homePlanet.name;
		return ssettings.get( 'location', 'planet' );

	}

	static setDecimals( num ) {

		ssettings.set( 'location', 'decimals', num );

	}
	static setZoom( zoom ) {

		ssettings.set( 'view', 'zoom', zoom );

		// Just use setSetting?

	}
	static getSetting( section, item ) {

		return ssettings.get( section, item );

	}
	static setSetting( section, item, val ) {

		ssettings.set( section, item, val );

	}
	static addSettingsListener( section, item, listener ) {

		ssettings.addListener( section, item, listener );

	}
	static toggleLines() {

		let linesOn = ! ssettings.get( 'decoration', 'lines' );
		ssettings.set( 'decoration', 'lines', linesOn );

	}

	static toggleFloat() {

		let floatOn = ! ssettings.get( 'location', 'float' );
		ssettings.set( 'location', 'float', floatOn );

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

	static setColorScheme( colorblind ) {

		StarLabel.setColorScheme( colorblind );

	}

	static setLabelState( labelState ) {

		LabelManager.getLabelManager().setLabels( labelState );

	}

	static setDirectionTextVisible( markersOn ) {

		viewer.setDirectionTextVisible( markersOn );

	}

	static restoreDecorationDefaults() {

		ssettings.restoreDefaults( 'decoration' );
		Bands.bands.setVisible( ssettings.get( 'decoration', 'lines' ) );
		LabelManager.getLabelManager()
			.setLabels( ssettings.get( 'decoration', 'labels' ) );
		StarLabel.setColorScheme( ssettings.get( 'decoration', 'colorblind' ) );
		viewer.setDirectionTextVisible();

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

			geolocateDone = false;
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
		geolocateDone = true;

	}

	static geolocateError() {

		var latitude = ssettings.get( 'location', 'latitude' );
		var longitude = ssettings.get( 'location', 'longitude' );

		if ( latitude == 500 || longitude == 500 ) {

			// fake values, use backup values

			ssettings.set( 'location', 'latitude', 40.0 );
			ssettings.set( 'location', 'longitude', - 100.0 );

		}
		// otherwise no change

		geolocateDone = true;

	}

	static setTracking( tracked ) {

		ssettings.set( 'view', 'tracking', tracked );
		viewer.setTracking( tracked );

	}

	static restoreViewDefaults() {

		ssettings.restoreDefaults( 'view', false );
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
		viewer.saveViewElements(
			ssettings.get( 'view', 'elevation' ) * Math.PI / 180,
			ssettings.get( 'view', 'rotation' ) * Math.PI / 180,
			ssettings.get( 'view', 'roll' ) * Math.PI / 180
		);

		//}, 250 ); // 100 ms is not enough

	}
	static getTimezoneOffsetMins() {

		return new Date( time.getTime() ).getTimezoneOffset();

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
	static setTimeRate( rate ) {

		let rate2 = rate || ssettings.get( 'time', 'rate' );
		time.setRate( rate2 );
		if ( rate !== undefined ) ssettings.set( 'time', 'rate', rate );
		return rate2;

	}

	static realTime() {

		time.setRate( 1 );
		time.start();
		time.setTime( Date.now() );
		ssettings.set( 'time', 'realtime', true );

	}

	static toggleTimeStopped() {

		if ( time.stopped ) {

			time.start();

		} else {

			time.stop();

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

	static getDateObject( offset ) {

		offset = offset || 0;
		return new Date( time.getTime() + offset );

	}

	static isRealTime() {

		return ssettings.get( 'time', 'realtime' ) &&
			time.getRate() === 1 && ! time.stopped;

	}

	static setLocalTime() {

		let offsetStr =
			'' + ( - Math.round( new Date().getTimezoneOffset() / 30 ) / 2 );

		ssettings.set( 'time', 'gmt_offset', offsetStr );
		ssettings.set( 'time', 'local_time', true );

	}

	static setTimezoneOffset( value ) {

		ssettings.set( 'time', 'gmt_offset', value );
		ssettings.set( 'time', 'local_time', false );

	}

	static changeTimeComponent( field, change ) {

		let offset = 0;
		let local_time = ssettings.get( 'time', 'local_time' );
		if ( ! local_time ) {

			let gmtOffset = ssettings.get( 'time', 'gmt_offset' );
			offset = gmtOffset * 3600 * 1000;

		}
		let dateObj = API.getDateObject( offset );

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

	}

	static restoreTimeDefaults() {

		ssettings.restoreDefaults( 'time' );

	}

	static restoreLocationDefaults() {

		ssettings.restoreDefaults( 'location' );
		API.geolocate();

	}

	static getMode() {

		return ssettings.get( 'general', 'mode' );

	}

	static setMode( mode ) {

		API.applyMode( mode );

	}

	static applyMode( mode ) {

		if ( mode !== undefined ) {

			ssettings.set( 'general', 'mode', mode );

		} else {

			mode = ssettings.get( 'general', 'mode' );

		}
		if ( mode === 'sg' ) {

			ssettings.set( 'location', 'planet', 'earth' );
			ssettings.set( 'location', 'float', false );
			if ( viewer ) {

				viewer.rotateDegrees(
					ssettings.get( 'view', 'elevation' ),
					ssettings.get( 'view', 'rotation' ),
					0
				);
				API.setAltitude( 1 );
				ssettings.set( 'view', 'tracking', 'none' );
				viewer.setTracking( 'none' );
				viewer.setHomePlanet( 'earth' );
				Bands.bands.setPlanet( 'earth' );
				viewer.setDirectionTextVisible();

			}

		}
		viewer.setDirectionTextVisible();

	}

}

export default API;
export { time };
