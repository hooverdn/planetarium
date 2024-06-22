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
	MOUSE,
	Euler,
	Quaternion
} from '../../js/three.js/three.module.js';

import API from './API.js';
import DecoratedPlanet from './DecoratedPlanet.js';
import Utils from './Utils.js';

const roundToStepAsString = Utils.roundToStepAsString;
let dateTimeInterval = undefined;
let dateTimeTimeout = undefined;
let altInterval = undefined;

let minAlt = 0;

let obj = {};
let euler = new Euler( 0, 0, 0, 'YXZ' );
let conversionQ = new Quaternion();

function convertLocalCoordsToStandard( obj, euler ) {

	if ( API.getSetting( 'view', 'coordStyle' ) !== 'Home Planet' ) return;

	//console.log( `local to std before ${obj.ra}, ${obj.decl}, ${obj.bearing},` );

	obj.decl = Utils.clamp( obj.decl, - 89.9999, 89.9999 );
	euler.y = ( obj.ra - 180 ) * Math.PI / 180;
	euler.x = obj.decl / 180 * Math.PI;
	euler.z = obj.bearing / 180 * Math.PI;

	let q2 = DecoratedPlanet.homePlanet.poleQ.conjugate();
	conversionQ.setFromEuler( euler );
	conversionQ.premultiply( q2 );
	q2.conjugate();

	euler.setFromQuaternion( conversionQ );
	obj.ra = euler.y / Math.PI * 180 + 90;
	if ( obj.ra < 0 ) obj.ra += 360;
	if ( obj.ra >= 360 ) obj.ra -= 360;
	obj.decl = euler.x / Math.PI * 180;
	obj.bearing = euler.z / Math.PI * 90;

	//console.log( `local to std after ${obj.ra}, ${obj.decl}, ${obj.bearing},` );
	return obj;

}

function getTimeUnit( ev ) {

	let id = ev.target.id;

	if ( id.indexOf( 'year' ) >= 0 ) return 'year';
	if ( id.indexOf( 'month' ) >= 0 ) return 'month';
	if ( id.indexOf( 'date' ) >= 0 ) return 'date';
	if ( id.indexOf( 'hours' ) >= 0 ) return 'hours';
	if ( id.indexOf( 'minutes' ) >= 0 ) return 'minutes';
	if ( id.indexOf( 'seconds' ) >= 0 ) return 'seconds';
	return undefined;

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

				} else if ( value > upper ) {

					value -= upper - lower;

				}

			}

			switch ( section + '-' + item ) {

			case 'location-latitude':
				API.setLatLong( value, undefined );
				break;

			case 'location-longitude':
				API.setLatLong( undefined, value );
				break;

			case 'view-elevation':
				API.rotate( value, undefined, undefined );
				break;

			case 'view-rotation':
				API.rotate( undefined, value, undefined );
				break;

			case 'view-declination':
				obj.decl = value;
				obj.ra = document.getElementById( 'rt_ascension-number' ).value;
				obj.bearing = document.getElementById( 'bearing-number' ).value;

				convertLocalCoordsToStandard( obj, euler );

				API.rotateEquatorial( obj.ra, obj.decl, obj.bearing );
				break;

			case 'view-rt_ascension':
				obj.ra = value;
				obj.decl = document.getElementById( 'declination-number' ).value;
				obj.bearing = document.getElementById( 'bearing-number' ).value;

				convertLocalCoordsToStandard( obj, euler );

				API.rotateEquatorial( obj.ra, obj.decl, obj.bearing );
				break;

			case 'view-bearing':
				obj.ra = document.getElementById( 'rt_ascension-number' ).value;
				obj.decl = document.getElementById( 'declination-number' ).value;
				obj.bearing = value;

				convertLocalCoordsToStandard( obj, euler );

				API.rotateEquatorial( obj.ra, obj.decl, obj.bearing );
				break;

			case 'view-roll':
				API.rotate( undefined, undefined, value );
				break;

			default:
				API.setSetting( section, item, value );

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

			switch ( section + '-' + item ) {

			case 'location-altitude':
				API.setAltitude( val );
				break;

			default:
				API.setSetting( section, item, val );

			}

		}

	}

	/**
	 *  For setting a type1 field containing the "real" number.  The
	 *  value goes into settings, the base 10 logarithm of the value
	 *  goes to type2.
	 */
	static updateNumberLogarithmic( section, item, type1, type2 ) {


		let input = document.getElementById( item + '-' + type1 );
		let step = Math.min( parseFloat( input.step ), 0.07 );
		let min = parseFloat( input.min );
		let max = parseFloat( input.max );

		if ( input ) {

			let valOld = API.getSetting( section, item );
			let val = parseFloat( input.value );

			// surface is alt 0 on UI but 1 in settings.
			if ( section === 'location' && item === 'altitude' ) val += minAlt;

			if ( val !== max && val !== min ) {

				if ( Math.abs( val - ( valOld + step ) ) < step / 2 ) {

					val = Math.min( Math.max( valOld * ( 1 + step ), valOld + step ), max );
					input.value = roundToStepAsString( val, step );

				} else if ( Math.abs( val - ( valOld - step ) ) < step / 2 ) {

					val = Math.max( Math.min( valOld * ( 1 - step ), valOld - step ), min );
					input.value = roundToStepAsString( val, step );

				}

			}

			var disp = document.getElementById( item + '-' + type2 );
			if ( disp ) {

				let log = Math.log10( input.value + 1 - minAlt );
				disp.value = roundToStepAsString( log, disp.step );

			}

			if ( isNaN( val ) ) {

				console.log(
					`updateNumberLogarithmic( ${section}, ${item}, ${type1}, ${type2} ), isNaN`
				);
				return;

			}

			switch ( section + '-' + item ) {

			case 'location-altitude':
				API.setAltitude( val );
				break;

			case 'view-zoom':
				// Viewer.setZoom renders - must adjust band width first.
				API.setZoom( val );
				break;

			default:
				API.setSetting( section, item, val );

			}

		}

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

			API.viewPlanet( planet );

		}

		document.getElementById( 'view-planet' ).value = planet;
		//document.getElementById( 'os-view-planet' ).value = planet;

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
			API.setHomePlanet( value );
			break;

		case 'location-location-decimals':
			API.setLocationDecimals( value );
			break;

		case 'view-view-decimals':
			API.setViewDecimals( value );
			break;

		case 'view-tracking':
			API.setTracking( value );
			break;

		case 'time-gmt_offset':
			API.setTimezoneOffset( value );
			break;

		case 'location-jauntSpeed':
			API.setSetting( section, item, parseFloat( value ) );
			break;

		default:
			API.setSetting( section, item, value );

		}

		return value;

	}

	static updateBoolean( section, item ) {

		let value = document.getElementById( item ).value === 'true';
		API.setSetting( section, item, value );

	}
	static setBoolean( section, item, value ) {

		API.setSetting( section, item, value );

	}

	// static cycleViewMode( ev ) {

	// 	ev.preventDefault();
	// 	ev.stopPropagation();
	// 	API.cycleViewMode();

	// }

	// static toggleEquMode( ev ) {

	// 	ev.preventDefault();
	// 	ev.stopPropagation();
	// 	API.toggleEquMode();

	// }

	static cycleFloat( ev ) {

		ev.preventDefault();
		ev.stopPropagation();
		API.cycleFloat( true );

	}

	static toggleLines( ev ) {

		ev.preventDefault();
		ev.stopPropagation();
		API.toggleLines();

	}

	static toggleRoll( ev ) {

		ev.preventDefault();
		ev.stopPropagation();
		API.toggleRoll();

	}

	static cycleAnnotate( ev ) {

		ev.preventDefault();
		ev.stopPropagation();
		API.cycleAnnotate();

	}

	static cycleInfoBars( ev ) {

		ev.preventDefault();
		ev.stopPropagation();
		API.cycleInfoBars();

	}

	static lookDown( ev ) {

		ev.preventDefault();
		ev.stopPropagation();
		API.lookDown();

	}

	static straighten( ev ) {

		ev.preventDefault();
		ev.stopPropagation();
		API.straighten();

	}

	static updateLabelpalette( section, item ) {

		let labelpalette = API.getSetting( section, item );
		labelpalette = labelpalette === 'equispaced' ? 'alternate' : 'equispaced';
		API.setColorScheme( labelpalette );

	}

	static updateLines( section, item ) {

		let linesOn = document.getElementById( item ).value === 'true';
		API.setSetting( 'information', 'lines', linesOn );

	}

	static nextLabelState() {

		API.nextLabelState();

	}

	static toggleTrackball() {

		let trackballOn = API.getSetting( 'information', 'trackball' );
		API.setSetting( 'information', 'trackball', ! trackballOn );

	}

	static toggleCrosshairs() {

		let on = API.getSetting( 'information', 'crosshairs' );
		API.setSetting( 'information', 'crosshairs', ! on );

	}

	static toggleControlsTab() {

		let on = API.getSetting( 'information', 'controlstab' );
		API.setSetting( 'information', 'controlstab', ! on );

	}

	static updateDirectionMarkers( section, item ) {

		let markersOn = ! API.getSetting( section, item );
		API.setSetting( section, item, markersOn );

	}

	static updateMagStyle() {

		let magStyle = undefined;

		switch ( document.getElementById( 'magstyle' ).value ) {

		case 'Gradual':
			magStyle = 'Exact';
			break;

		default: // 'Exact'
			magStyle = 'Gradual';
			break;

		}

		if ( magStyle )
			API.setSetting( 'planets', 'magstyle', magStyle );

	}

	static updateCoordStyle() {

		let coordStyle = undefined;

		switch ( document.getElementById( 'coordStyle' ).value ) {

		case 'Earth':
			coordStyle = 'Home Planet';
			break;

		default: // 'Home Planet'
			coordStyle = 'Earth';
			break;

		}

		if ( coordStyle )
			API.setSetting( 'view', 'coordStyle', coordStyle );

	}

	static updateAltBase() {

		let altBase = undefined;

		switch ( document.getElementById( 'altBase' ).value ) {

		case 'Center':
			altBase = 'Surface';
			minAlt = 1;
			break;

		default: // 'Surface'
			altBase = 'Center';
			minAlt = 0;
			break;

		}

		if ( altBase )
			API.setSetting( 'location', 'altBase', altBase );

	}

	static updateOsControls() {

		let osControlsState;
		switch ( document.getElementById( 'os_controls_on' ).value ) {

		case 'Maybe':
			osControlsState = 'yes';
			break;

		case 'Yes':
			osControlsState = 'no';
			break;

		case 'No':
			osControlsState = 'maybe';
			break;

		}

		API.setSetting( 'information', 'os_controls_on', osControlsState );

	}

	static updateFreeModeEnabled() {

		let elem = document.getElementById( 'free_mode_enabled' );
		if ( elem.value === 'Enabled' ) {

			API.setSetting( 'location', 'floatModeCt', 2 );
			if ( API.getSetting( 'location', 'floating' ) >= 2 ) {

				API.setSetting( 'location', 'floating', 1 );

			}

		} else {

			API.setSetting( 'location', 'floatModeCt', 3 );

		}

	}

	static geolocate() {

		API.geolocate();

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

			API.setTimeRate( val );

		}

	}

	static scrollTimeRate( ev ) {

		ev.preventDefault();
		ev.stopPropagation();

		if ( ev.deltaY === 0 ) return;
		let offset = ( ev.deltaY < 0 ? 1 : - 1 ) * parseFloat( ev.target.step );

		let value = parseFloat( ev.target.value ) + offset;
		value = Math.round( 100 * value ) / 100;
		if ( parseFloat( ev.target.min ) <= value &&
			 value <= parseFloat( ev.target.max ) )
			ev.target.value = value;

		API.setTimeRate( value );

	}

	static toggleTimeStopped() {

		return API.toggleTimeStopped();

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

	/**
	 *  Toggle between local time and UTC.
	 */
	static toggleUTC() {

		//ev.stopPropagation();
		let offset = API.getTimezoneOffset();

		if ( offset ) {

			API.setTimezoneOffset( 0 );

		} else {

			API.setLocalTime();

		}

	}

	static realTime( ev ) {

		ev.preventDefault();
		ev.stopPropagation();
		API.realTime();

	}

	static changeTimeNumber( ev ) {

		ev.preventDefault();
		ev.stopPropagation();

		let target = ev.target;
		let field;
		switch ( target.id ) {

		case 'datetime-year':
		//case 'os-year':
			field = 'year';
			break;

		case 'datetime-month':
		//case 'os-month':
			field = 'month';
			break;

		case 'datetime-date':
		//case 'os-date':
			field = 'date';
			break;

		case 'datetime-hours':
		//case 'os-hours':
			field = 'hours';
			break;

		case 'datetime-minutes':
		//case 'os-minutes':
			field = 'minutes';
			break;

		case 'datetime-seconds':
		//case 'os-seconds':
			field = 'seconds';
			break;

		}

		API.changeTimeComponent( field, target.value );

	}

	static changeDateTime( unit, ch ) {

		let val = parseInt( document.getElementById( 'datetime-' + unit ).value );

		API.changeTimeComponent( unit, val + ch );

	}


	static startIncrementAltitude( ev ) {

		ev.preventDefault();
		ev.stopPropagation();

		let input = document.getElementById( 'altitude-number' );
		let step = parseFloat( input.step );
		let max = parseFloat( input.max );

		altInterval = window.setInterval( () => {

			let val = Math.min( API.getAltitude() * ( 1 + step ), max );
			API.setAltitude( val );

		}, 50 );

	}

	static stopIncrementAltitude( ev ) {

		ev.preventDefault();
		ev.stopPropagation();

		if ( altInterval !== undefined ) window.clearInterval( altInterval );
		altInterval = undefined;

	}

	static startDecrementAltitude( ev ) {

		ev.preventDefault();
		ev.stopPropagation();

		let input = document.getElementById( 'altitude-number' );
		let step = parseFloat( input.step );
		// For altitude, min is 0 in UI and 1 internally.
		let min = parseFloat( input.min + 1 );

		altInterval = window.setInterval( () => {

			let val = Math.max( API.getAltitude() * ( 1 - step ), min );
			API.setAltitude( val );

		}, 50 );

	}

	static stopDecrementAltitude( ev ) {

		HtmlController.stopIncrementAltitude( ev );

	}

	static startIncrementDateTime( ev ) {

		ev.preventDefault();
		ev.stopPropagation();
		let unit = getTimeUnit( ev );

		HtmlController.changeDateTime( unit, 1 );

		dateTimeTimeout = window.setTimeout( function () {

			if ( dateTimeTimeout ) {

				dateTimeTimeout = undefined;

				dateTimeInterval = window.setInterval( function () {

					HtmlController.changeDateTime( unit, 1 );

				}, 100 );

			}

		}, 150 );

	}

	static startDecrementDateTime( ev ) {

		ev.preventDefault();
		ev.stopPropagation();
		let unit = getTimeUnit( ev );

		HtmlController.changeDateTime( unit, - 1 );

		dateTimeTimeout = window.setTimeout( function () {

			if ( dateTimeTimeout ) {

				dateTimeInterval = window.setInterval( function () {

					HtmlController.changeDateTime( unit, - 1 );

				}, 100 );

			}

		}, 150 );

	}

	static stopIncrementDateTime( ev ) {

		ev.preventDefault();
		ev.stopPropagation();

		if ( dateTimeTimeout !== undefined ) window.clearTimeout( dateTimeTimeout );
		if ( dateTimeInterval !== undefined ) window.clearInterval( dateTimeInterval );
		dateTimeTimeout = undefined;
		dateTimeInterval = undefined;

	}

	static stopDecrementDateTime( ev ) {

		HtmlController.stopIncrementDateTime( ev );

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
		if ( parseFloat( ev.target.min ) <= value &&
			 value <= parseFloat( ev.target.max ) )
			ev.target.value = value;

		Thizz.updateValue( 'time', 'gmt_offset', ev );

	}



	static increm( ev ) {

		if ( ev.type === 'touchstart' ) return 1;
		if ( ev.button === MOUSE.LEFT ) return 1;
		return - 1;

	}

	static enableOptionElement( elem, enabled ) {

		elem.disabled = ! enabled;
		if ( enabled ) {

			elem.style = {};
			elem.className = 'option';

		} else {

			elem.style.color = 'grey';
			elem.className = 'nonoption';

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

	static restoreLocationDefaults() {

		API.restoreLocationDefaults();

	}

	static restoreViewDefaults() {

		API.restoreViewDefaults();

	}

	static restoreInformationDefaults() {

		API.restoreInformationDefaults();

	}

	static restoreOptionDefaults() {

		API.restoreOptionDefaults();

	}

	static restoreTimeDefaults() {

		API.restoreTimeDefaults();

	}

	static restoreStarDefaults() {

		API.restoreDefaults( 'stars' );
		//Thizz.setStarValues();

	}

	static restorePlanetDefaults() {

		API.restoreDefaults( 'planets' );

	}

	static restoreAllDefaults() {

		Thizz.restoreTimeDefaults();
		Thizz.restoreLocationDefaults();
		Thizz.restoreViewDefaults();

		Thizz.restoreStarDefaults();
		Thizz.restorePlanetDefaults();
		Thizz.restoreInformationDefaults();

	}

	static dismissContextMenu() {

		API.toggleControlPanel();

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

	static exportSettings() {

		return API.exportSettings();

	}

	static importSettings( settingsText ) {

		return API.importSettings( settingsText );

	}

}

let Thizz = HtmlController;

export default HtmlController;
export { minAlt };
