/*
 * (MIT License)
 * Copyright © 2017-2019  Douglas N. Hoover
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

import Utils from './Utils.js';
import { ssettings } from './SSettings.js';
import StarLabel from './StarLabel.js';
import Time from './Time.js';
import { viewer } from './Viewer.js';
import Bands from './Bands.js';
import LabelManager from './LabelManager.js';
import { dismissContextMenu } from './ContextMenu.js';
import { MOUSE } from 'three';

let isMobile = navigator && navigator.userAgent ?
	navigator.userAgent.indexOf( 'Mobile' ) >= 0 : false;
let devicePosition = undefined;
let roundToStepAsString = Utils.roundToStepAsString;

let savedView = {};

let geolocateDone = true;

let lastYear = undefined;
let lastMonth = undefined;
let lastDate = undefined;
let lastHours = undefined;
let lastMinutes = undefined;
let lastSeconds = undefined;

let decimalsToStep = { 0: '1', 1: '.1', 2: '.01', 3: '.001', 4: '.0001' };

// make reloading page a safe way to escape from high time rate eating
// up too many cycles.
let rate = ssettings.get( 'time', 'rate' );
if ( rate > 1 ) ssettings.set( 'time', 'rate', 1.0 );
let zoom = ssettings.get( 'view', 'zoom' );
if ( zoom > 5 ) ssettings.set( 'view', 'zoom', 5.0 );

var time;

if ( ssettings.get( 'time', 'realtime' ) ) {

	time = new Time( Date.now(), ssettings.get( 'time', 'rate' ) );

} else {

	time = new Time(
		ssettings.get( 'time', 'timeset' ),
		ssettings.get( 'time', 'rate' ),
		ssettings.get( 'time', 'stopped' )
	);

}


class HtmlController {

	static updateNumber( section, item, type1, type2, lower, upper ) {

		let input = document.getElementById( item + '-' + type1 );

		if ( input ) {

			let value = parseFloat( input.value );
			if ( isNaN( value ) ) return;

			if ( lower !== undefined && upper !== undefined ) {

				if ( value < lower ) {

					value += upper - lower;
					input.value = '' + value;

				} else if ( value > upper ) {

					value -= upper - lower;
					input.value = '' + value;

				}

			}
			let disp = document.getElementById( item + '-' + type2 );
			if ( disp ) {

				disp.value = input.value;

			}

			switch ( section + '-' + item ) {

			case 'location-latitude':
				viewer.setLatLong( value, ssettings.get( 'location', 'longitude' ) );
				break;

			case 'location-longitude':
				viewer.setLatLong( ssettings.get( 'location', 'latitude' ), value );
				break;

			case 'view-elevation':
				viewer.rotateDegrees(
					value,
					ssettings.get( 'view', 'rotation' ),
					ssettings.get( 'view', 'roll' )
				);
				break;

			case 'view-rotation':
				value = - value + 90;
				if ( value > 180 ) value -= 360;
				viewer.rotateDegrees(
					ssettings.get( 'view', 'elevation' ),
					value,
					ssettings.get( 'view', 'roll' )
				);
				break;

			case 'view-declination':
				viewer.rotateEquatorial( ssettings.get( 'view', 'rt_ascension' ), value );
				break;

			case 'view-rt_ascension':
				viewer.rotateEquatorial( value, ssettings.get( 'view', 'declination' ) );
				break;

			case 'view-roll':
				viewer.rotateDegrees(
					ssettings.get( 'view', 'elevation' ),
					ssettings.get( 'view', 'rotation' ),
					value
				);
				break;


			default:
				ssettings.set( section, item, value );

			}

		}

	}

	/**
	 *  For setting a type1 field containing the base 10 logarithm of
	 *  the "real" number.  The "real" value goes into settings and into
	 *  the type2 field.
	 */
	static updateNumberExponential( section, item, type1, type2 ) {

		let input = document.getElementById( item + '-' + type1 );

		if ( input ) {

			let val = Math.pow( 10, parseFloat( input.value ) );
			if ( isNaN( val ) ) return;

			var disp = document.getElementById( item + '-' + type2 );
			if ( disp ) {

				disp.value = roundToStepAsString( val, disp.step );

			}
			switch ( section + '-' + item ) {

			case 'location-altitude':
				viewer.setAltitude( val );
				break;

			case 'view-zoom':
				Bands.bands.setZoom( val );
				viewer.setZoom( val );
				break;

			default:
				ssettings.set( section, item, val );

			}

		}

	}

	/**
	 *  For setting a type1 field containing the "real" number.  The
	 *  value goes into settings, the base 10 logarithm of the value goes to type2.
	 */
	static updateNumberLogarithmic( section, item, type1, type2 ) {


		var input = document.getElementById( item + '-' + type1 );

		if ( input ) {

			var disp = document.getElementById( item + '-' + type2 );
			if ( disp ) {

				let log = Math.log10( input.value );
				disp.value = roundToStepAsString( log, disp.step );

			}
			let val = parseFloat( input.value );
			if ( isNaN( val ) ) return;

			switch ( section + '-' + item ) {

			case 'location-altitude':
				viewer.setAltitude( val );
				break;

			case 'view-zoom':
				// Viewer.setZoom renders - must adjust band width first.
				Bands.bands.setZoom( val );
				viewer.setZoom( val );
				break;

			default:
				ssettings.set( section, item, val );

			}

		}

	}

	static setNumber( section, item, value ) {

		value = value || ssettings.get( section, item );

		if ( section === 'view' && item === 'rotation' ) {

			value = - value + 90;
			if ( value > 180 ) value -= 360;

		}
		var range = document.getElementById( item + '-range' );
		if ( range ) range.value = roundToStepAsString( value, range.step );

		var number = document.getElementById( item + '-number' );
		if ( number ) number.value = roundToStepAsString( value, number.step );

	}

	static setNumberLogarithmic( section, item, value ) {

		value = value || ssettings.get( section, item );

		var range = document.getElementById( item + '-number' );
		if ( range ) range.value = roundToStepAsString( value, range.step );

		var number = document.getElementById( item + '-range' );
		if ( number ) {

			let exp = Math.log10( value );
			number.value = roundToStepAsString( exp, number.step );

		}

	}

	static updateMode() {

		let mode = Thizz.updateValue( 'general', 'mode' );
		Thizz.applyMode( mode );
		return mode;

	}

	static applyMode( mode ) {

		mode = mode || ssettings.get( 'general', 'mode' );

		switch ( mode ) {

		case 'st':
			// turn on extra UI
			if ( document.getElementById( 'home-planet' ) ) {

				document.getElementById( 'viewer-location' ).title =
					'Latitude, longitude, and altitude of the viewer and whether ' +
					'the location is fixed or floating.';
				document.getElementById( 'view-span' ).title =
					'Direction of view, roll, zoom, view planet, tracking.';
				document.getElementById( 'restoreViewDefaults' ).title =
					'Set elevation 22, rotation 90 (due East), roll 0, zoom 1, no tracking.';
				document.getElementById( 'screen-decorations' ).title =
					'Lines, labels, label colors, onscreen controls.';
				document.getElementById( 'restoreDecorationDefaults' ).title =
					'Lines ON, labels OFF, equi-spaced colors, onscreen controls ON.';


				document.getElementById( 'home-planet' ).style.display = '';
				document.getElementById( 'altitude-row' ).style.display = '';
				document.getElementById( 'roll-row' ).style.display = '';
				document.getElementById( 'float-row' ).style.display = '';
				document.getElementById( 'geolocate' ).style.display =
					( ! viewer.homePlanet || viewer.homePlanet.name === 'Earth'
					  ? '' : 'none' );
				document.getElementById( 'tracking-row' ).style.display = '';
				viewer.setDirectionTextVisible();

				// onscreen
				document.getElementById( 'os-float' ).style.display = '';
				document.getElementById( 'os-look-down' ).style.display = '';
				document.getElementById( 'os-planet' ).style.display = '';
				document.getElementById( 'os-tracking' ).style.display = '';

			}
			break;

		default:
			// stargazer mode
			// turn off unwanted UI and set roll to 0, tracking to off?
			if ( document.getElementById( 'home-planet' ) ) {

				document.getElementById( 'viewer-location' ).title =
					'Latitude and longitude of the viewer.';
				document.getElementById( 'view-span' ).title =
					'Direction of view, zoom, view planet.';
				document.getElementById( 'restoreViewDefaults' ).title =
					'Set elevation 22, rotation 90, zoom 1.';
				document.getElementById( 'screen-decorations' ).title =
					'Lines, labels, label colors, onscreen controls, direction markings.';
				document.getElementById( 'restoreDecorationDefaults' ).title =
					'Lines ON, labels OFF, equi-spaced colors, ' +
					'direction markings ON, onscreen controls ON.';

				document.getElementById( 'home-planet' ).style.display = 'none';
				document.getElementById( 'altitude-row' ).style.display = 'none';
				document.getElementById( 'roll-row' ).style.display = 'none';
				document.getElementById( 'float-row' ).style.display = 'none';
				document.getElementById( 'geolocate' ).style.display = '';
				document.getElementById( 'tracking-row' ).style.display = 'none';
				//document.getElementById( 'sun_mag_row' ).style.display = '';

				// More trouble about init - setLocationValues is up here
				// so setHomePlanet doesn't set it from zenith first.
				ssettings.set( 'location', 'planet', 'earth' );
				ssettings.set( 'location', 'float', false );
				Thizz.setLocationValues();
				if ( viewer ) {

					viewer.rotateDegrees(
						ssettings.get( 'view', 'elevation' ),
						ssettings.get( 'view', 'rotation' ),
						0
					);
					viewer.setAltitude( 1 );
					ssettings.set( 'view', 'tracking', 'none' );
					viewer.setTracking( 'none' );
					viewer.setHomePlanet( 'earth' );
					Bands.bands.setPlanet( 'earth' );

				}
				Thizz.setViewValues();
				Thizz.setDecorationValues();
				viewer.setDirectionTextVisible();

				// onscreen
				document.getElementById( 'os-float' ).style.display = 'none';
				document.getElementById( 'os-look-down' ).style.display = 'none';
				document.getElementById( 'os-planet' ).style.display = 'none';
				document.getElementById( 'os-tracking' ).style.display = 'none';
				document.getElementById( 'os-tracking' ).value = 'none';
				ssettings.set( 'view', 'tracking', 'none' );

			}

		}
		ssettings.set( 'general', 'mode', mode );

	}

	static viewPlanet( section, item, ev ) {


		let planet;
		if ( ev ) {

			// From os-controls, element still has old value.
			planet = ev.target.value;

		} else {

			planet = document.getElementById( item ).value;

		}
		if ( planet !== 'none' ) {

			viewer.viewPlanet( planet );

		} else if ( savedView.elevation !== undefined ) {

			viewer.rotateDegrees(
				savedView.elevation,
				savedView.rotation,
				savedView.roll
			);

		}

		document.getElementById( 'view-planet' ).value = planet;
		document.getElementById( 'os-view-planet' ).value = planet;

	}

	static updateValue( section, item, ev ) {

		let value;
		if ( ev ) {

			ev.preventDefault();
			ev.stopPropagation();
			value = ev.target.value;

		} else {

			// For Onscreen Controls, this gives old value from the
			// control panel, hence we get it from the event, above.
			value = document.getElementById( item ).value;

		}
		switch ( section + '-' + item ) {

		case 'location-planet':
			Bands.bands.setPlanet( value );

			document.getElementById( 'geolocate' ).style.display =
				value === 'earth' ? '' : 'none';

			if ( value === 'sun' ) {

				document.getElementById( 'sun_mag_row' ).style.display = 'none';
				document.getElementById( 'restorePlanetDefaults' ).title =
					'Planet mag. 40, Sun brightness 3.';

			} else {

				document.getElementById( 'sun_mag_row' ).style.display = '';
				let planetIndicator =
					value === 'earth' ? 'Sun/Moon'
						: ( value === 'moon' ? 'Sun/Earth'
							: 'Sun' );

				document.getElementById( 'sun_mag' ).innerHTML =
					planetIndicator + ' Magnification&nbsp;&nbsp;';
				document.getElementById( 'restorePlanetDefaults' ).title =
					'Planet mag. 40, ' +
					planetIndicator +
					' mag. 5, Sun brightness 3.';

			}
			viewer.setHomePlanet( value );
			ssettings.set( section, item, value );
			document.getElementById( 'planet' ).value = value;
			document.getElementById( 'os-planet' ).value = value;
			break;

		case 'location-decimals':
			let step = decimalsToStep[ value ];
			document.getElementById( 'latitude-range' ).step = step;
			document.getElementById( 'latitude-number' ).step = step;
			document.getElementById( 'longitude-range' ).step = step;
			document.getElementById( 'longitude-number' ).step = step;
			document.getElementById( 'altitude-range' ).step = step;
			document.getElementById( 'altitude-number' ).step = step;
			ssettings.set( section, item, value );
			break;

		case 'view-tracking':
			document.getElementById( 'tracking' ).value = value;
			document.getElementById( 'os-tracking' ).value = value;
			ssettings.set( section, item, value );
			break;

		case 'time-gmt_offset':
			ssettings.set( section, item, value );
			ssettings.set( 'time', 'local_time', false );
			Thizz.setTimeValues();
			break;

		default:
			ssettings.set( section, item, value );

		}
		return value;

	}

	static setValue( section, item, value ) {

		value = value || ssettings.get( section, item );
		let elem = document.getElementById( item );
		if ( elem ) {

			if ( typeof value === 'number' &&
				 ( elem.type === 'number' || elem.type === 'range' ) ) {

				let step = elem.step;
				value = roundToStepAsString( value, step );

			}
			elem.value = value;

		}
		if ( section === 'location' && item === 'planet' ) {

			if ( value === 'sun' ) {

				document.getElementById( 'sun_mag_row' ).style.display = 'none';
				document.getElementById( 'restorePlanetDefaults' ).title =
					'Planet mag. 40, Sun brightness 3.';

			} else {

				document.getElementById( 'sun_mag_row' ).style.display = '';

				document.getElementById( 'sun_mag' ).innerHTML =
					( value === 'earth' ? 'Sun/Moon' : 'Sun' ) +
					' Magnification&nbsp;&nbsp;';

				document.getElementById( 'restorePlanetDefaults' ).title =
					'Planet mag. 40, Sun/Moon/Earth mag. 5, Sun brightness 3.';

			}

		}
		if ( section === 'location' && item === 'decimals' ) {

			let step = decimalsToStep[ value ];
			document.getElementById( 'latitude-range' ).step = step;
			document.getElementById( 'latitude-number' ).step = step;
			document.getElementById( 'longitude-range' ).step = step;
			document.getElementById( 'longitude-number' ).step = step;
			document.getElementById( 'altitude-range' ).step = step;
			document.getElementById( 'altitude-number' ).step = step;

		}

		return value;

	}

	static updateBoolean( section, item ) {


		let value = document.getElementById( item ).value === 'true';
		ssettings.set( section, item, value );

		switch ( item ) {

		case 'float':
			document.getElementById( 'os-float' ).value =
				value ? 'Floating' : 'Fixed';
			break;

		// case 'colorblind':
		// 	document.getElementById( 'os-colorblind' ).value =
		// 		value ? 'Alt-Color' : 'Equi-Color';
		// 	break;

		}

	}

	static setBoolean( section, item, value ) {

		value = value || ssettings.get( section, item );
		var elem = document.getElementById( item );
		if ( elem ) elem.value = ( value ? 'true' : 'false' );

		switch ( item ) {

		case 'float':
			document.getElementById( 'os-float' ).value =
				value ? 'Floating' : 'Fixed';
			break;

		// case 'colorblind':
		// 	document.getElementById( 'os-colorblind' ).value =
		// 		value ? 'Alt-Color' : 'Equi-Color';
		// 	break;

		}

	}

	static toggleFloat( ev ) {

		ev.preventDefault();
		ev.stopPropagation();
		let floating = ! ssettings.get( 'location', 'float' );
		ssettings.set( 'location', 'float', floating );
		Thizz.setBoolean( 'location', 'float', floating );
		document.getElementById( 'os-float' ).value =
			floating ? 'Floating' : 'Fixed';

	}

	static toggleLines( ev ) {

		ev.preventDefault();
		ev.stopPropagation();
		let linesOn = ! ssettings.get( 'decoration', 'lines' );
		ssettings.set( 'decoration', 'lines', linesOn );
		Thizz.setBoolean( 'decoration', 'lines', linesOn );
		Bands.bands.setVisible( linesOn );

	}

	static lookDown( ev ) {

		ev.preventDefault();
		ev.stopPropagation();
		viewer.rotateDegrees(
			- 90,
			ssettings.get( 'view', 'rotation' ),
			ssettings.get( 'view', 'roll' )
		);

	}

	static straighten( ev ) {

		ev.preventDefault();
		ev.stopPropagation();
		viewer.rotateDegrees(
			ssettings.get( 'view', 'elevation' ),
			ssettings.get( 'view', 'rotation' ),
			0
		);

	}

	static toggleColors( ev ) {

		ev.preventDefault();
		ev.stopPropagation();
		let colorblind = ! ssettings.get( 'decoration', 'colorblind' );
		StarLabel.setColorScheme( colorblind );
		Thizz.setBoolean( 'decoration', 'colorblind', colorblind );

	}

	static updateColorblind( section, item ) {

		let colorblind = document.getElementById( item ).value === 'true';
		StarLabel.setColorScheme( colorblind );

	}

	static updateLines( section, item ) {

		let linesOn = document.getElementById( item ).value === 'true';
		Bands.bands.setVisible( linesOn );

	}

	static updateLabels( section, item ) {

		let labelsOn = document.getElementById( item ).value;
		LabelManager.getLabelManager().setLabels( labelsOn );

	}

	static updateDirectionMarkers( section, item ) {

		let markersOn = document.getElementById( item ).value === 'true';
		viewer.setDirectionTextVisible( markersOn );

	}

	static updateOsControls( section, item ) {

		let osControlsOn = document.getElementById( item ).value === 'true';
		ssettings.set( 'decoration', 'os-controls-on', osControlsOn );
		let display = osControlsOn ? 'block' : 'none';
		document.getElementById( 'os-time' ).style.display = display;
		document.getElementById( 'os-controls' ).style.display = display;
		document.getElementById( 'os-planets' ).style.display = display;
		document.getElementById( 'os-equ-pos' ).style.display = display;

	}

	static setOsControls( section, item, value ) {

		let osControlsOn =
			value
			|| ssettings.get( 'decoration', 'os-controls-on' );
		document.getElementById( item ).value
			= osControlsOn ? 'true' : 'false';
		let display = osControlsOn ? 'block' : 'none';
		document.getElementById( 'os-time' ).style.display = display;
		document.getElementById( 'os-controls' ).style.display = display;
		document.getElementById( 'os-planets' ).style.display = display;
		document.getElementById( 'os-equ-pos' ).style.display = display;

	}

	static geolocate() {

		if ( ssettings.get( 'location', 'planet' ) === 'earth' &&
			 navigator && navigator.geolocation ) {

			// In case we geolocated successfully before but fail now
			// due to network failure.
			if ( devicePosition ) {

				Thizz.successCallback( devicePosition );

			}

			geolocateDone = false;
			navigator.geolocation.getCurrentPosition(
				Thizz.successCallback,
				Thizz.errorCallback
			);

			return true;

		}

		return false;

	}

	static setGeneralValues() {

		let mode = Thizz.setValue( 'general', 'mode' );
		Thizz.applyMode( mode );

	}

	static setLocationValues( forceGeolocate ) {

		var latitude = ssettings.get( 'location', 'latitude' );
		var longitude = ssettings.get( 'location', 'longitude' );
		if ( forceGeolocate ) {

			Thizz.geolocate();

		} else if ( latitude == 500 || longitude == 500 ) {

			// geolocate
			if ( ! Thizz.geolocate() ) {

				// use backup values
				ssettings.set( 'location', 'latitude', 40.0 );
				ssettings.set( 'location', 'longitude', - 100.0 );

			}

		}

		Thizz.setValue( 'location', 'decimals' );
		Thizz.setNumber( 'location', 'latitude' );
		Thizz.setNumber( 'location', 'longitude' );

		if ( document.getElementById( 'home-planet' ) ) {

			Thizz.setNumberLogarithmic( 'location', 'altitude' );
			Thizz.setBoolean( 'location', 'float' );
			Thizz.setValue( 'location', 'planet' );

		}
		Thizz.setHomePlanet();

	}

	static successCallback( position ) {

		let latitude = position.coords.latitude;
		let longitude = position.coords.longitude;
		devicePosition = position;
		viewer.setLatLong( latitude, longitude );
		Thizz.setNumber( 'location', 'latitude' );
		Thizz.setNumber( 'location', 'longitude' );
		geolocateDone = true;

	}

	static errorCallback() {

		var latitude = ssettings.get( 'location', 'latitude' );
		var longitude = ssettings.get( 'location', 'longitude' );

		if ( latitude == 500 || longitude == 500 ) {

			// fake values, use backup values

			ssettings.set( 'location', 'latitude', 40.0 );
			ssettings.set( 'location', 'longitude', - 100.0 );
			Thizz.setNumber( 'location', 'latitude', 40.0 );
			Thizz.setNumber( 'location', 'longitude', - 100.0 );

		}
		// otherwise no change

		geolocateDone = true;

	}

	static setViewValues() {

		Thizz.setTracking();
		Thizz.setNumber( 'view', 'elevation' );
		Thizz.setNumber( 'view', 'rotation' );
		Thizz.setNumber( 'view', 'roll' );
		Thizz.setNumberLogarithmic( 'view', 'zoom' );

		Thizz.setRaAndDecl();

	}

	static setDecorationValues() {

		Thizz.setOsControls( 'decoration', 'os-controls-on' );
		Thizz.setBoolean( 'decoration', 'lines' );
		Thizz.setValue( 'decoration', 'labels' );
		Thizz.setBoolean( 'decoration', 'colorblind' );
		Thizz.setBoolean( 'decoration', 'directions' );

	}

	static setRaAndDecl( ra, decl ) {

		ra = ra || ssettings.get( 'view', 'rt_ascension' );
		decl = decl || ssettings.get( 'view', 'declination' );
		let elem = document.getElementById( 'os-RA' );
		if ( elem ) {

			elem.innerHTML =
				'RA: ' + Utils.roundToStepAsString( ra, 0.01 );

		}
		elem = document.getElementById( 'os-D' );
		if ( elem ) {

			elem.innerHTML =
				'D: ' + Utils.roundToStepAsString( decl, 0.01 );

		}
		Thizz.setNumber( 'view', 'declination' );
		Thizz.setNumber( 'view', 'rt_ascension' );

	}

	static setHomePlanet( planetName ) {

		if ( document.getElementById( 'home-planet' ) ) {

			planetName = planetName || ssettings.get( 'location', 'planet' );
			document.getElementById( 'os-planet' ).value = planetName;
			Thizz.setValue( 'location', 'planet' );

		}

	}

	static setTracking( trackingName ) {

		if ( document.getElementById( 'tracking' ) ) {

			trackingName = trackingName || ssettings.get( 'view', 'tracking' );
			document.getElementById( 'tracking' ).value = trackingName;
			document.getElementById( 'os-tracking' ).value = trackingName;
			Thizz.setValue( 'view', 'tracking' );

		}

	}

	static updateTimeRate( section, item ) {

		var val;
		if ( typeof item === 'number' ) {

			val = item;

		} else {

			val = parseFloat( document.getElementById( item ).value );
			if ( isNaN( val ) ) return;

		}
		if ( typeof val === 'number' && ! isNaN( val ) ) {

			time.setRate( val );

		}

	}

	static scrollTimeRate( ev ) {

		ev.preventDefault();
		ev.stopPropagation();

		if ( ev.deltaY === 0 ) return;
		let offset = ( ev.deltaY < 0 ? 1 : - 1 ) * parseFloat( ev.target.step );

		let value = parseFloat( ev.target.value ) + offset;
		value = Math.round( 100 * value ) / 100;
		if ( parseFloat( ev.target.min ) <= value && value <= parseFloat( ev.target.max ) )
			ev.target.value = value;

		time.setRate( value );

	}

	static toggleTimeStopped() {

		if ( time.stopped ) {

			time.start();

		} else {

			time.stop();

		}
		document.getElementById( 'toggle-clock' ).value =
			time.stopped ? 'Start Clock' : 'Stop Clock';
		document.getElementById( 'clock-state' ).innerHTML =
			time.stopped ? 'Clock is Stopped' : 'Clock is Started';

	}

	static intToString( number, minDigits ) {

		var str = '' + number;
		if ( number >= 0 ) {

			for ( var ct = minDigits - str.length; ct > 0; ct -- ) {

				str = '0' + str;

			}

		}
		return str;

	}

	static setLocalTime() {

		//ev.stopPropagation();
		let offsetStr = '' + ( - Math.round( new Date().getTimezoneOffset() / 30 ) / 2 );
		ssettings.set( 'time', 'gmt_offset', offsetStr );
		ssettings.set( 'time', 'local_time', true );
		Thizz.setTimeValues();

	}

	static realTime( ev ) {

		ev.preventDefault();
		ev.stopPropagation();
		time.setRate( 1 );
		time.start();
		time.setTime( Date.now() );
		ssettings.set( 'time', 'realtime', true );
		Thizz.setTimeValues();
		Thizz.setTimeRate();

	}

	static changeTime( timeMod ) {

		time.incrementTime( timeMod );

	}

	static changeTimeNumber( ev ) {

		ev.preventDefault();
		ev.stopPropagation();

		let offset = 0;
		let local_time = ssettings.get( 'time', 'local_time' );
		if ( ! local_time ) {

			let gmtOffset = ssettings.get( 'time', 'gmt_offset' );
			offset = gmtOffset * 3600 * 1000;

		}
		let dateObj = Thizz.getDateObject( offset );
		let target = ev.target;

		switch ( target.id ) {

		case 'datetime-year':
		case 'os-year':
			let value = target.value;
			if ( value < 0 ) value += 1;
			if ( local_time ) dateObj.setFullYear( value );
			else dateObj.setUTCFullYear( value );
			break;

		case 'datetime-month':
		case 'os-month':
			if ( local_time ) dateObj.setMonth( target.value - 1 );
			else dateObj.setUTCMonth( target.value - 1 );
			break;

		case 'datetime-date':
		case 'os-date':
			if ( local_time ) dateObj.setDate( target.value );
			else dateObj.setUTCDate( target.value );
			break;

		case 'datetime-hours':
		case 'os-hours':
			if ( local_time ) dateObj.setHours( target.value );
			else dateObj.setUTCHours( target.value );
			break;

		case 'datetime-minutes':
		case 'os-minutes':
			if ( local_time ) dateObj.setMinutes( target.value );
			else dateObj.setUTCMinutes( target.value );
			break;

		case 'datetime-seconds':
		case 'os-seconds':
			if ( local_time ) dateObj.setSeconds( target.value );
			else dateObj.setUTCSeconds( target.value );
			break;

		}

		time.setTime( dateObj.getTime() - offset );
		ssettings.set( 'time', 'realtime', false );
		Thizz.setTimeValues();

	}


	static cycleTimeNumber( ev ) {

		ev.preventDefault();
		ev.stopPropagation();

		if ( ev.deltaY === 0 ) return;
		if ( ev.target.step === '' ) ev.target.step = '1'; // default step
		let offset = ( ev.deltaY < 0 ? 1 : - 1 ) * parseFloat( ev.target.step );

		ev.target.value = parseFloat( ev.target.value ) + offset;

		Thizz.changeTimeNumber( ev );

	}

	static scrollNumber( ev ) {

		ev.preventDefault();
		ev.stopPropagation();

		if ( ev.deltaY === 0 ) return;
		let offset = ( ev.deltaY < 0 ? 1 : - 1 ) * parseFloat( ev.target.step );

		let value = parseFloat( ev.target.value ) + offset;
		if ( parseFloat( ev.target.min ) <= value && value <= parseFloat( ev.target.max ) )
			ev.target.value = value;

		Thizz.updateValue( 'time', 'gmt_offset', ev );

	}



	static increm( ev ) {

		if ( ev.type === 'touchstart' ) return 1;
		if ( ev.button === MOUSE.LEFT ) return 1;
		return - 1;

	}

	static enableOptionElement( elem, enabled ) {

		if ( enabled ) {

			elem.style = {};
			elem.className = 'option';
			elem.onclick = Thizz.realTime;

		} else {

			elem.style.color = 'grey';
			elem.className = 'nonoption';
			elem.onclick = null;

		}

	}

	static setTimeRate() {

		document.getElementById( 'time-rate' ).value = '' + time.getRate();

	}

	static getDateObject( offset ) {

		offset = offset || 0;
		return new Date( time.getTime() + offset );

	}

	static setTimeValues() {

		let realTimeButton = document.getElementById( 'real-time' );
		if ( realTimeButton ) {

			Thizz.enableOptionElement(
				realTimeButton,
				! ( ssettings.get( 'time', 'realtime' ) &&
					time.getRate() === 1 && ! time.stopped ) );

			let local_time = ssettings.get( 'time', 'local_time' );
			// if local_time, need to set gmt_offset to offset for current time.
			if ( local_time ) {

				let offsetStr = '' + ( - Math.round( new Date( time.getTime() ).getTimezoneOffset() / 30 ) / 2 );
				ssettings.set( 'time', 'gmt_offset', offsetStr );

			}
			let gmtOffset = ssettings.get( 'time', 'gmt_offset' );
			document.getElementById( 'gmt_offset' ).value = gmtOffset;
			let offset = gmtOffset * 3600 * 1000;
			let datetime = Thizz.getDateObject( local_time ? 0 : offset );

			let offsetElem = document.getElementById( 'gmt_offset' );
			let offsetStr = '' + ( - Math.round( new Date().getTimezoneOffset() / 30 ) / 2 );
			offsetElem.value = offsetStr;
			Thizz.enableOptionElement(
				document.getElementById( 'localtime' ),
				! local_time );

			/*
			 * We update time elements only if they have changed.  The hope is that that
			 * will keep these updates from interfering with user changes wheh the refresh rate
			 * is high.
			 */
			let value = local_time ? datetime.getFullYear() : datetime.getUTCFullYear();
			if ( value <= 0 ) value -= 1;
			let year = Thizz.intToString(
				value,
				1
			);
			if ( year !== lastYear ) {

				document.getElementById( 'datetime-year' ).value = year;
				document.getElementById( 'os-year' ).value = year;
				lastYear = year;

			}

			let month = Thizz.intToString(
				local_time
					? datetime.getMonth() + 1
					: datetime.getUTCMonth() + 1,
				2
			);
			if ( month !== lastMonth ) {

				document.getElementById( 'datetime-month' ).value = month;
				document.getElementById( 'os-month' ).value = month;
				lastMonth = month;

			}

			let date = Thizz.intToString(
				local_time
					? datetime.getDate()
					: datetime.getUTCDate(),
				2
			);
			if ( date !== lastDate ) {

				document.getElementById( 'datetime-date' ).value = date;
				document.getElementById( 'os-date' ).value = date;
				lastDate = date;

			}

			let hours = Thizz.intToString(
				local_time
					? datetime.getHours()
					: datetime.getUTCHours(),
				2 );
			if ( hours !== lastHours ) {

				document.getElementById( 'datetime-hours' ).value = hours;
				document.getElementById( 'os-hours' ).value = hours;
				lastHours = hours;

			}

			let minutes = Thizz.intToString(
				local_time
					? datetime.getMinutes()
					: datetime.getUTCMinutes(),
				2 );
			if ( minutes !== lastMinutes ) {

				document.getElementById( 'datetime-minutes' ).value = minutes;
				document.getElementById( 'os-minutes' ).value = minutes;
				lastMinutes = minutes;

			}

			// I don't think seconds or millis can be different between timezones.
			let seconds = Thizz.intToString( datetime.getUTCSeconds(), 2 );
			if ( seconds !== lastSeconds ) {

				document.getElementById( 'datetime-seconds' ).value = seconds;
				lastSeconds = seconds;

			}

		    document.getElementById( 'toggle-clock' ).value =
				time.stopped ? 'Start Clock' : 'Stop Clock';
			document.getElementById( 'clock-state' ).innerHTML =
				time.stopped ? 'Clock is Stopped' : 'Clock is Started';

			document.getElementById( 'time-rate' ).value = '' + time.getRate();
			document.getElementById( 'gmt_offset' ).value =
				'' + ssettings.get( 'time', 'gmt_offset' );

		}

	}

	static setStarValues() {

		//Thizz.setNumber( 'stars', 'starradius' );
		Thizz.setNumber( 'stars', 'starbrightness' );
		Thizz.setNumber( 'stars', 'colorlevel' );

	}

	static setPlanetValues() {

		Thizz.setNumber( 'planets', 'planetmag' );
		Thizz.setValue( 'planets', 'planetcolor' );
		Thizz.setNumber( 'planets', 'sunmoonmag' );
		Thizz.setNumber( 'planets', 'sunbrightness' );

	}

	static initValues( window, isMobileIn ) {

		isMobile = isMobileIn;

		// initialize controls from settings
		Thizz.setLocationValues();
		function timeoutFunc() {

			if ( geolocateDone ) {

				Thizz.initOtherValues();

			} else {

				setTimeout( timeoutFunc, 100 );

			}

		}
		timeoutFunc();

	}
	static initOtherValues() {

		Thizz.setGeneralValues();
		Thizz.setViewValues();
		Thizz.setDecorationValues();
		Thizz.setTimeValues();
		Thizz.setStarValues();
		Thizz.setPlanetValues();

		if ( document.getElementById( 'os-time' )
			 && ssettings.get( 'decoration', 'os-controls-on' ) ) {

			document.getElementById( 'os-time' ).style.display = 'block';
			document.getElementById( 'os-controls' ).style.display = 'block';
			document.getElementById( 'os-planets' ).style.display = 'block';
			document.getElementById( 'os-equ-pos' ).style.display = 'block';

		}

	}

	static showFullScreenMenu() {

		var menu = document.querySelector( '#fullscreen' );

		//menu.style.alignSelf = 'center';
		menu.style.left = '0';
		menu.style.right = '0';
		menu.style.top = '0';
		menu.style.bottom = '0';
		menu.style.margin = 'auto';
		menu.style.height = '180px';
		menu.style.width = '200px';
		menu.style.display = 'block';

	}

	static dismissFullScreenMenu( event ) {

		event.preventDefault();
		event.stopPropagation();

		var menu = document.querySelector( '#fullscreen' );
		menu.style.display = 'none';

	}

	static restoreGeneralDefaults() {

		ssettings.set( 'general', 'mode', 'sg' );
		Thizz.setGeneralValues();

	}

	static restoreLocationDefaults() {

		ssettings.restoreDefaults( 'location' );
		Thizz.setLocationValues( true );

	}

	static restoreViewDefaults() {

		ssettings.restoreDefaults( 'view', false );
		// Wait for tracking to turn off in Viewer before setting view elements.
		setTimeout( function () {

			let zoom = ssettings.get( 'view', 'zoom' );
			time.setUpdateInterval( 5000 / zoom );
			Thizz.setViewValues();
			viewer.saveViewElements(
				ssettings.get( 'view', 'elevation' ) * Math.PI / 180,
				ssettings.get( 'view', 'rotation' ) * Math.PI / 180,
				ssettings.get( 'view', 'roll' ) * Math.PI / 180
			);

		}, 250 ); // 100 ms is not enough

	}

	static restoreDecorationDefaults() {

		ssettings.restoreDefaults( 'decoration' );
		Thizz.setDecorationValues();

	}

	static restoreTimeDefaults() {

		ssettings.restoreDefaults( 'time' );

		time.setRate( ssettings.get( 'time', 'rate' ) );
		if ( ssettings.get( 'time', 'stopped' ) ) {

			time.stop();

		} else {

			time.start();

		}
		if ( ssettings.get( 'time', 'realtime' ) ) {

			time.setTime( Date.now() );

		} else {

			time.setTime( ssettings.get( 'time', 'timeset' ) );

		}
		let offsetStr = '' + ( - Math.round( new Date().getTimezoneOffset() / 15 ) / 4 );
		ssettings.set( 'time', 'gmt_offset', offsetStr );
		ssettings.set( 'time', 'local_time', true );

		Thizz.setTimeValues();

	}

	static restoreStarDefaults() {

		ssettings.restoreDefaults( 'stars' );
		Thizz.setStarValues();

	}

	static restorePlanetDefaults() {

		ssettings.restoreDefaults( 'planets' );
		Thizz.setPlanetValues();

	}

	static restoreAllDefaults() {

		// XXX: Problem here: restoreGeneralDefaults and
		// restoreViewDefaults both trigger callbacks from setting
		// viewer values.  Those from restoreGeneralDefaults have the
		// wrong values and are executed after restoreViewerDefaults.
		// The longer timeout below plus saveViewElements with Euler
		// values seems to fix things, but is a hack.
		// Need to straighten out the callbacks.
		Thizz.restoreGeneralDefaults();
		// wait for home planet callback to be processed by Viewer
		// before geolocating.
		setTimeout( function () {

			Thizz.restoreTimeDefaults();
			Thizz.restoreLocationDefaults();
			setTimeout( Thizz.restoreViewDefaults, 150 );

			Thizz.restoreStarDefaults();
			Thizz.restorePlanetDefaults();
			Thizz.restoreDecorationDefaults();

		}, 500 );

	}

	static dismissContextMenu() {

		dismissContextMenu();

	}

	static offsetSelect( elem, offset ) {

		let index = elem.selectedIndex + offset;
		let len = elem.length;
		if ( index >= 0 ) {

			index %= len;

		} else {

			index += ( 1 + Math.round( index / len ) ) * len;

		}
		elem.selectedIndex = index;

	}

}

let Thizz = HtmlController;

export default HtmlController;
export { time };
