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
import Utils from './Utils.js';
import API from './API.js';
import HtmlController from './HtmlController.js';
//import { viewer } from './Viewer.js';

let isMobile = navigator && navigator.userAgent ?
	navigator.userAgent.indexOf( 'Mobile' ) >= 0 : false;

let roundToStepAsString = Utils.roundToStepAsString;

let decimalsToStep = { 0: '1', 1: '.1', 2: '.01', 3: '.001', 4: '.0001' };

class HtmlView {

	static init() {

		// ssettings.addListener( 'general', 'mode', function () {


		// } );
		ssettings.addListener( 'location', 'latitude', function ( lat ) {

			Thizz.setNumber( 'location', 'latitude', lat );

		} );
		ssettings.addListener( 'location', 'longitude', function ( longt ) {

			Thizz.setNumber( 'location', 'longitude', longt );

		} );

		ssettings.addListener( 'view', 'elevation', function ( elev ) {

			Thizz.setNumber( 'view', 'elevation', elev );

		} );
		ssettings.addListener( 'view', 'rotation', function ( rot ) {

			Thizz.setNumber( 'view', 'rotation', rot );

		} );
		ssettings.addListener( 'view', 'roll', function ( roll ) {

			Thizz.setNumber( 'view', 'roll', roll );

		} );

		ssettings.addListener( 'location', 'altitude', function ( val ) {

			Thizz.setNumberLogarithmic( 'location', 'altitude', val );

		} );

		ssettings.addListener( 'view', 'tracking', Thizz.setTracking );

		ssettings.addListener( 'view', 'declination', function ( decl ) {

			Thizz.setNumber( 'view', 'declination', decl );
			Thizz.setRaAndDecl( ssettings.get( 'view', 'rt_ascension' ), decl );

		} );
		ssettings.addListener( 'view', 'rt_ascension', function ( ra ) {

			Thizz.setNumber( 'view', 'rt_ascension', ra );
			Thizz.setRaAndDecl(
				ra, ssettings.get( 'view', 'declination' )
			);

		} );
		ssettings.addListener( 'view', 'zoom', function ( val ) {

			Thizz.setNumberLogarithmic( 'view', 'zoom', val );

		} );
		ssettings.addListener( 'decoration', 'lines', function ( val ) {

			Thizz.setBoolean( 'decoration', 'lines', val );

		} );
		ssettings.addListener( 'decoration', 'labels', function ( val ) {

			Thizz.setValue( 'decoration', 'labels', val );

		} );
		ssettings.addListener( 'decoration', 'colorblind', function ( val ) {

			Thizz.setBoolean( 'decoration', 'colorblind', val );

		} );
		ssettings.addListener( 'decoration', 'directions', function ( val ) {

			Thizz.setBoolean( 'decoration', 'decorations', val );

		} );
		ssettings.addListener(
			'location', 'planet',
			Thizz.setHomePlanet
		);

		ssettings.addListener(
			'location', 'decimals',
			Thizz.setLocationDecimals
		);
		ssettings.addListener(
			'view', 'restore',
			Thizz.setViewValues
		);
		ssettings.addListener(
			'decoration', 'os-controls-on',
			Thizz.setOsControls
		);
		ssettings.addListener(
			'decoration', 'restore',
			Thizz.setDecorationValues
		);

		ssettings.addListener(
			'stars', 'starbrightness',
			function ( bb ) {

				Thizz.setNumber( 'stars', 'starbrightness', bb );

			}

		);
		ssettings.addListener(
			'stars', 'colorlevel',
			function ( cl ) {

				Thizz.setNumber( 'stars', 'colorlevel', cl );

			}

		);
		ssettings.addListener(
			'stars', 'restore',
			Thizz.setStarValues
		);
		ssettings.addListener(
			'planets', 'restore',
			Thizz.setPlanetValues
		);

		ssettings.addListener(
			'planets', 'planetmag',
			( mag ) => Thizz.setNumber( 'planets', 'planetmag', mag )
		);
		ssettings.addListener(
			'planets', 'planetmag',
			( pc ) => Thizz.setValue( 'planets', 'planetcolor', pc )
		);
		ssettings.addListener(
			'planets', 'sunmoonmag',
			( mag ) => Thizz.setNumber( 'planets', 'sunmoonmag', mag )
		);
		ssettings.addListener(
			'planets', 'sunbrightness',
			( sb ) => Thizz.setNumber( 'planets', 'sunbrigheness', sb )
		);
		ssettings.addListener(
			'time', 'rate',
			Thizz.setTimeRate
		);
		ssettings.addListener(
			'time', 'gmt_offset',
			Thizz.setTimeValues
		);

	}

	static setOsControls( osControlsOn ) {

		Thizz.setBoolean( 'decoration', 'os-controls-on', osControlsOn );
		let display = osControlsOn ? 'block' : 'none';
		document.getElementById( 'os-time' ).style.display = display;
		document.getElementById( 'os-controls' ).style.display = display;
		document.getElementById( 'os-planets' ).style.display = display;
		document.getElementById( 'os-equ-pos' ).style.display = display;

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
	static setBoolean( section, item, value ) {

		value = value || ssettings.get( section, item );
		var elem = document.getElementById( item );
		if ( elem ) elem.value = ( value ? 'true' : 'false' );

		switch ( item ) {

		case 'float':
			document.getElementById( 'os-float' ).value =
				value ? 'Floating' : 'Fixed';
			break;

		}

	}


	// static applyMode( mode ) {

	// 	mode = mode || ssettings.get( 'general', 'mode' );

	// 	switch ( mode ) {

	// 	case 'st':
	// 		// turn on extra UI
	// 		if ( document.getElementById( 'home-planet' ) ) {

	// 			document.getElementById( 'viewer-location' ).title =
	// 				'Latitude, longitude, and altitude of the viewer and ' +
	// 				'whether the location is fixed or floating.';
	// 			document.getElementById( 'view-span' ).title =
	// 				'Direction of view, roll, zoom, view planet, tracking.';
	// 			document.getElementById( 'restoreViewDefaults' ).title =
	// 				'Set elevation 22, rotation 90 (due East), roll 0, ' +
	// 				'zoom 1, no tracking.';
	// 			document.getElementById( 'screen-decorations' ).title =
	// 				'Lines, labels, label colors, onscreen controls.';
	// 			document.getElementById( 'restoreDecorationDefaults' ).title =
	// 				'Lines ON, labels OFF, equi-spaced colors, ' +
	// 				'onscreen controls ON.';


	// 			document.getElementById( 'home-planet' ).style.display = '';
	// 			document.getElementById( 'altitude-row' ).style.display = '';
	// 			document.getElementById( 'roll-row' ).style.display = '';
	// 			document.getElementById( 'float-row' ).style.display = '';
	// 			document.getElementById( 'geolocate' ).style.display =
	// 				( ! viewer.homePlanet || viewer.homePlanet.name === 'Earth'
	// 				  ? '' : 'none' );
	// 			document.getElementById( 'tracking-row' ).style.display = '';
	// 			viewer.setDirectionTextVisible();

	// 			// onscreen
	// 			document.getElementById( 'os-float' ).style.display = '';
	// 			document.getElementById( 'os-look-down' ).style.display = '';
	// 			document.getElementById( 'os-planet' ).style.display = '';
	// 			document.getElementById( 'os-tracking' ).style.display = '';

	// 		}
	// 		break;

	// 	default:
	// 		// stargazer mode
	// 		// turn off unwanted UI and set roll to 0, tracking to off?
	// 		if ( document.getElementById( 'home-planet' ) ) {

	// 			document.getElementById( 'viewer-location' ).title =
	// 				'Latitude and longitude of the viewer.';
	// 			document.getElementById( 'view-span' ).title =
	// 				'Direction of view, zoom, view planet.';
	// 			document.getElementById( 'restoreViewDefaults' ).title =
	// 				'Set elevation 22, rotation 90, zoom 1.';
	// 			document.getElementById( 'screen-decorations' ).title =
	// 				'Lines, labels, label colors, onscreen controls, ' +
	// 				'direction markings.';
	// 			document.getElementById( 'restoreDecorationDefaults' ).title =
	// 				'Lines ON, labels OFF, equi-spaced colors, ' +
	// 				'direction markings ON, onscreen controls ON.';

	// 			document.getElementById( 'home-planet' ).style.display = 'none';
	// 			document.getElementById( 'altitude-row' ).style.display
	// 				= 'none';
	// 			document.getElementById( 'roll-row' ).style.display = 'none';
	// 			document.getElementById( 'float-row' ).style.display = 'none';
	// 			document.getElementById( 'geolocate' ).style.display = '';
	// 			document.getElementById( 'tracking-row' ).style.display
	// 				= 'none';
	// 			//document.getElementById( 'sun_mag_row' ).style.display = '';

	// 			// More trouble about init - setLocationValues is up here
	// 			// so setHomePlanet doesn't set it from zenith first.
	// 			ssettings.set( 'location', 'planet', 'earth' );
	// 			ssettings.set( 'location', 'float', false );
	// 			SettingsControl.setLocationValues();
	// 			if ( viewer ) {

	// 				viewer.rotateDegrees(
	// 					ssettings.get( 'view', 'elevation' ),
	// 					ssettings.get( 'view', 'rotation' ),
	// 					0
	// 				);
	// 				viewer.setAltitude( 1 );
	// 				ssettings.set( 'view', 'tracking', 'none' );
	// 				viewer.setTracking( 'none' );
	// 				viewer.setHomePlanet( 'earth' );
	// 				Bands.bands.setPlanet( 'earth' );

	// 			}
	// 			SettingsControl.setViewValues();
	// 			SettingsControl.setDecorationValues();
	// 			viewer.setDirectionTextVisible();

	// 			// onscreen
	// 			document.getElementById( 'os-float' ).style.display = 'none';
	// 			document.getElementById( 'os-look-down' ).style.display
	// 				= 'none';
	// 			document.getElementById( 'os-planet' ).style.display = 'none';
	// 			document.getElementById( 'os-tracking' ).style.display = 'none';
	// 			document.getElementById( 'os-tracking' ).value = 'none';
	// 			ssettings.set( 'view', 'tracking', 'none' );

	// 		}

	// 	}
	// 	ssettings.set( 'general', 'mode', mode );

	// }

	static viewPlanet( planet ) {

		document.getElementById( 'view-planet' ).value = planet;
		document.getElementById( 'os-view-planet' ).value = planet;

	}

	static setHomePlanet( planet ) {

		document.getElementById( 'geolocate' ).style.display =
			planet === 'earth' ? '' : 'none';

		if ( planet === 'sun' ) {

			document.getElementById( 'sun_mag_row' ).style.display = 'none';
			document.getElementById( 'restorePlanetDefaults' ).title =
				'Planet mag. 40, Sun brightness 3.';

		} else {

			document.getElementById( 'sun_mag_row' ).style.display = '';
			let planetIndicator =
				planet === 'earth' ? 'Sun/Moon'
					: ( planet === 'moon' ? 'Sun/Earth' : 'Sun' );

			document.getElementById( 'sun_mag' ).innerHTML =
				planetIndicator + ' Magnification&nbsp;&nbsp;';
			document.getElementById( 'restorePlanetDefaults' ).title =
				'Planet mag. 40, ' +
				planetIndicator +
				' mag. 5, Sun brightness 3.';

		}
		document.getElementById( 'planet' ).value = planet;
		document.getElementById( 'os-planet' ).value = planet;

	}

	static setLocationDecimals( num ) {

		let step = decimalsToStep[ num ];

		document.getElementById( 'location-decimals', num );
		document.getElementById( 'latitude-range' ).step = step;
		document.getElementById( 'latitude-number' ).step = step;
		document.getElementById( 'longitude-range' ).step = step;
		document.getElementById( 'longitude-number' ).step = step;
		document.getElementById( 'altitude-range' ).step = step;
		document.getElementById( 'altitude-number' ).step = step;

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
		//Thizz.setNumber( 'view', 'declination' );
		//Thizz.setNumber( 'view', 'rt_ascension' );

	}

	static setTracking( trackingName ) {

		if ( document.getElementById( 'tracking' ) ) {

			trackingName = trackingName || ssettings.get( 'view', 'tracking' );
			document.getElementById( 'tracking' ).value = trackingName;
			document.getElementById( 'os-tracking' ).value = trackingName;

		}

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

	static setPlanetValues() {

		Thizz.setNumber( 'planets', 'planetmag' );
		Thizz.setValue( 'planets', 'planetcolor' );
		Thizz.setNumber( 'planets', 'sunmoonmag' );
		Thizz.setNumber( 'planets', 'sunbrightness' );

	}

	static setStarValues() {

		//Thizz.setNumber( 'stars', 'starradius' );
		Thizz.setNumber( 'stars', 'starbrightness' );
		Thizz.setNumber( 'stars', 'colorlevel' );

	}

	static setDecorationValues() {

		Thizz.setOsControls( 'decoration', 'os-controls-on' );
		Thizz.setBoolean( 'decoration', 'lines' );
		Thizz.setValue( 'decoration', 'labels' );
		Thizz.setBoolean( 'decoration', 'colorblind' );
		Thizz.setBoolean( 'decoration', 'directions' );

	}
	static setViewValues() {

		Thizz.setTracking();
		Thizz.setNumber( 'view', 'elevation' );
		Thizz.setNumber( 'view', 'rotation' );
		Thizz.setNumber( 'view', 'roll' );
		Thizz.setNumberLogarithmic( 'view', 'zoom' );

		//Thizz.setRaAndDecl();

	}
	static setTimeValues() {

		let realTimeButton = document.getElementById( 'real-time' );
		if ( realTimeButton ) {

			Thizz.enableOptionElement( realTimeButton, ! API.isRealTime() );

			let local_time = API.isLocalTime();
			// if local_time, need to set gmt_offset to offset for current time.
			if ( local_time ) {

				let halfHours = API.getTimezoneOffsetMins() / 30;
				let offsetStr
					= '' + ( - Math.round( halfHours ) / 2 );
				ssettings.set( 'time', 'gmt_offset', offsetStr );

			}
			let gmtOffset = ssettings.get( 'time', 'gmt_offset' );
			document.getElementById( 'gmt_offset' ).value = gmtOffset;
			let offset = gmtOffset * 3600 * 1000;
			let datetime = API.getDateObject( local_time ? 0 : offset );

			let offsetElem = document.getElementById( 'gmt_offset' );
			let offsetStr =
				'' +
				( - Math.round( API.getTimezoneOffsetMins() / 30 ) / 2 );
			offsetElem.value = offsetStr;
			Thizz.enableOptionElement(
				document.getElementById( 'localtime' ),
				! local_time );

			/*
			 * We update time elements only if they have changed.  The
			 * hope is that that will keep these updates from
			 * interfering with user changes wheh the refresh rate is
			 * high.
			 */
			let value =
				local_time ? datetime.getFullYear() : datetime.getUTCFullYear();
			if ( value <= 0 ) value -= 1;
			let year = Thizz.intToString(
				value,
				1
			);
			document.getElementById( 'datetime-year' ).value = year;
			document.getElementById( 'os-year' ).value = year;

			let month = Thizz.intToString(
				local_time
					? datetime.getMonth() + 1
					: datetime.getUTCMonth() + 1,
				2
			);
			document.getElementById( 'datetime-month' ).value = month;
			document.getElementById( 'os-month' ).value = month;

			let date = Thizz.intToString(
				local_time
					? datetime.getDate()
					: datetime.getUTCDate(),
				2
			);
			document.getElementById( 'datetime-date' ).value = date;
			document.getElementById( 'os-date' ).value = date;

			let hours = Thizz.intToString(
				local_time
					? datetime.getHours()
					: datetime.getUTCHours(),
				2 );
			document.getElementById( 'datetime-hours' ).value = hours;
			document.getElementById( 'os-hours' ).value = hours;

			let minutes = Thizz.intToString(
				local_time
					? datetime.getMinutes()
					: datetime.getUTCMinutes(),
				2 );
			document.getElementById( 'datetime-minutes' ).value = minutes;
			document.getElementById( 'os-minutes' ).value = minutes;

			// Seconds or millis can't differ between timezones.
			let seconds = Thizz.intToString( datetime.getUTCSeconds(), 2 );
			document.getElementById( 'datetime-seconds' ).value = seconds;

			document.getElementById( 'toggle-clock' ).value =
				API.isTimeStopped() ? 'Start Clock' : 'Stop Clock';
			document.getElementById( 'clock-state' ).innerHTML =
				API.isTimeStopped() ? 'Clock is Stopped' : 'Clock is Started';

			document.getElementById( 'time-rate' ).value =
				'' + API.getTimeRate();
			document.getElementById( 'gmt_offset' ).value =
				'' + ssettings.get( 'time', 'gmt_offset' );

		}

	}
	static initValues( window, isMobileIn ) {

		isMobile = isMobileIn;

		// initialize controls from settings
		Thizz.setLocationValues();
		// function timeoutFunc() {

		// 	if ( geolocateDone ) {

		// 		Thizz.initOtherValues();

		// 	} else {

		// 		setTimeout( timeoutFunc, 100 );

		// 	}

		// }
		// timeoutFunc();
		Thizz.initOtherValues();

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

	static setLocationValues( forceGeolocate ) {

		var latitude = ssettings.get( 'location', 'latitude' );
		var longitude = ssettings.get( 'location', 'longitude' );
		if ( forceGeolocate ) {

			API.geolocate();

		} else if ( latitude == 500 || longitude == 500 ) {

			// geolocate
			if ( ! API.geolocate() ) {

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

	static setGeneralValues() {

		HtmlController.setGeneralValues();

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

	static intToString( number, minDigits ) {

		var str = '' + number;
		if ( number >= 0 ) {

			for ( var ct = minDigits - str.length; ct > 0; ct -- ) {

				str = '0' + str;

			}

		}
		return str;

	}

	static setTimeRate( rate ) {

		document.getElementById( 'time-rate' ).value = '' + rate;

	}

}

let Thizz = HtmlView;

export default HtmlView;
