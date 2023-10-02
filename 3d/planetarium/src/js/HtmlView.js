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

import Utils from './Utils.js';
import API from './API.js';
import Annotation from './Annotation.js';

const floatModeNames = Utils.floatModeNames;

let isMobile = navigator && navigator.userAgent ?
	navigator.userAgent.indexOf( 'Mobile' ) >= 0 : false;

const roundToStepAsString = Utils.roundToStepAsString;

const decimalsToStep = { 1: '.1', 2: '.01', 3: '.001', 4: '.0001' };
const decimalsToWidth = { 0: '3.2em', 1: '4em', 2: '4em', 3: '4.6em', 4: '5.2em' };
const datetime = new Date();

const monthNames = [ 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
					 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec' ];

const blanks = [ '', '\u00a0', '\u00a0\u00a0', '\u00a0\u00a0\u00a0', '\u00a0\u00a0\u00a0\u00a0' ];

// Table of visibility of moons.  Planets not in the table are always
// visible and listed in drop menus.
const planetVisibilityMap = {
	barycenter: false,
	'earth-moon': false,
	earth_l2: false,
	moon: false,
	phobos: false,
	deimos: false,
	thebe: false,
	amalthea: false,
	io: false,
	europa: false,
	ganymede: false,
	callisto: false,
	titan: false,
	iapetus: false,
	rhea: false,
	//dione: false,
	tethys: false,
	enceladus: false,
	// methone: false,
	// anthe: false,
	pallene: false,
	mimas: false,
	atlas: false,
	daphnis: false,
	pan: false,
	prometheus: false,
	pandora: false,
	janus: false,
	epimetheus: false,
	titania: false,
	oberon: false,
	ariel: false,
	umbriel: false,
	miranda: false,
	cordelia: false,
	ophelia: false,
	margaret: false,
	larissa: false,
	proteus: false,
	triton: false,
};

function capitalize( str ) {

	return str[ 0 ].toUpperCase() + str.substring( 1 );

}

class HtmlView {

	static init() {

		API.addSettingsListener( 'location', 'floating', function ( mode ) {

			Thizz.setValue( 'location', 'floating', mode );

		} );
		API.addSettingsListener( 'location', 'floatModeCt', function ( modeCt ) {

			Thizz.setValue( 'location', 'floatModeCt', modeCt );

		} );
		API.addSettingsListener( 'location', 'latitude', function ( lat ) {

			Thizz.setNumber( 'location', 'latitude', lat );

		} );
		API.addSettingsListener( 'location', 'longitude', function ( longt ) {

			Thizz.setNumber( 'location', 'longitude', longt );

		} );
		API.addSettingsListener( 'location', 'jauntSpeed', function ( speed ) {

			Thizz.setValue( 'location', 'jauntSpeed', speed );

		} );
		API.addSettingsListener( 'location', 'jauntAltFactor', function ( speed ) {

			Thizz.setNumber( 'location', 'jauntAltFactor', speed );

		} );
		API.addSettingsListener( 'location', 'altitude', function ( val ) {

			Thizz.setNumberLogarithmic( 'location', 'altitude', val );
			//Thizz.setVisibilityByAltitude( val );
			Thizz.setNoRoll();

		} );
		API.addSettingsListener( 'location', 'location-decimals', function ( decimals ) {

			Thizz.setValue( 'location', 'location-decimals', decimals );

		} );

		API.addSettingsListener( 'view', 'view-decimals', function ( decimals ) {

			Thizz.setValue( 'view', 'view-decimals', decimals );

		} );

		API.addSettingsListener(
			'view', 'baseTimeUpdateInterval', function ( millis ) {

				Thizz.setNumber( 'view', 'baseTimeUpdateInterval', millis );

			}
		);

		// API.addSettingsListener( 'view', 'equMode', function( equMode ) {

		// 	switch ( equMode ) {

		// 	case 'earth':
		// 		Thizz.setValue( 'view', 'equMode', 'Earth-Equatorial' );
		// 		break;

		// 	case 'planet':
		// 		Thizz.setValue( 'view', 'equMode', 'Planet-Equatorial' );
		// 		break;

		// 	}

		// } );
		// API.addSettingsListener( 'view', 'viewMode', function( viewMode ) {

		// 	switch ( viewMode ) {

		// 	case 'alt-az':
		// 		Thizz.setValue( 'view', 'viewMode', 'Natural' );
		// 		document.getElementById( 'looking-at-row' ).style.display = '';
		// 		document.getElementById( 'elevation-row' ).style.display = '';
		// 		document.getElementById( 'rotation-row' ).style.display = '';
		// 		document.getElementById( 'roll-row' ).style.display = '';
		// 		document.getElementById( 'decl-row' ).style.display = 'none';
		// 		document.getElementById( 'ra-row' ).style.display = 'none';
		// 		document.getElementById( 'bearing-row' ).style.display = 'none';
		// 		break;

		// 	case 'equatorial':
		// 		Thizz.setValue( 'view', 'viewMode', 'Equatorial' );
		// 		document.getElementById( 'looking-at-row' ).style.display = 'none';
		// 		document.getElementById( 'elevation-row' ).style.display = 'none';
		// 		document.getElementById( 'rotation-row' ).style.display = 'none';
		// 		document.getElementById( 'roll-row' ).style.display = 'none';
		// 		document.getElementById( 'decl-row' ).style.display = '';
		// 		document.getElementById( 'ra-row' ).style.display = '';
		// 		document.getElementById( 'bearing-row' ).style.display = '';
		// 		break;

		// 	case 'both':
		// 		Thizz.setValue( 'view', 'viewMode', 'Both' );
		// 		document.getElementById( 'looking-at-row' ).style.display = 'none';
		// 		document.getElementById( 'elevation-row' ).style.display = '';
		// 		document.getElementById( 'rotation-row' ).style.display = '';
		// 		document.getElementById( 'roll-row' ).style.display = '';
		// 		document.getElementById( 'decl-row' ).style.display = '';
		// 		document.getElementById( 'ra-row' ).style.display = '';
		// 		document.getElementById( 'bearing-row' ).style.display = '';
		// 		break;

		// 	case 'none':
		// 		Thizz.setValue( 'view', 'viewMode', 'None' );
		// 		document.getElementById( 'looking-at-row' ).style.display = '';
		// 		document.getElementById( 'elevation-row' ).style.display = 'none';
		// 		document.getElementById( 'rotation-row' ).style.display = 'none';
		// 		document.getElementById( 'roll-row' ).style.display = 'none';
		// 		document.getElementById( 'decl-row' ).style.display = 'none';
		// 		document.getElementById( 'ra-row' ).style.display = 'none';
		// 		document.getElementById( 'bearing-row' ).style.display = 'none';
		// 		break;

		// 	}

		// } );
		// API.addSettingsListener( 'view', 'elevation', function ( elev ) {

		// 	Thizz.setNumber( 'view', 'elevation', elev );

		// } );
		// API.addSettingsListener( 'view', 'rotation', function ( rot ) {

		// 	Thizz.setNumber( 'view', 'rotation', rot );

		// } );
		// API.addSettingsListener( 'view', 'roll', function ( roll ) {

		// 	Thizz.setNumber( 'view', 'roll', roll );

		// } );

		API.addSettingsListener( 'view', 'noroll', function () {

			Thizz.setNoRoll();

		} );

		API.addSettingsListener( 'information', 'annotate', function ( value ) {

			Thizz.setValue( 'information', 'annotate', value );

		} );

		API.addSettingsListener( 'information', 'os_controls_on', function ( value ) {

			Thizz.setValue( 'information', 'os_controls_on', value );

		} );

		API.addSettingsListener( 'view', 'tracking', Thizz.setTracking );

		API.addSettingsListener( 'view', 'declination', function ( decl ) {

			Thizz.setNumber( 'view', 'declination', decl );
			Thizz.setRaAndDecl(
				API.getSetting( 'view', 'rt_ascension' ),
				decl,
				API.getSetting( 'view', 'bearing' )
			);

		} );
		API.addSettingsListener( 'view', 'rt_ascension', function ( ra ) {

			Thizz.setNumber( 'view', 'rt_ascension', ra );
			Thizz.setRaAndDecl(
				ra,
				API.getSetting( 'view', 'declination' ),
				API.getSetting( 'view', 'bearing' )
			);

		} );
		API.addSettingsListener( 'view', 'bearing', function ( bearing ) {

			Thizz.setNumber( 'view', 'bearing', bearing );
			Thizz.setRaAndDecl(
				API.getSetting( 'view', 'rt_ascension' ),
				API.getSetting( 'view', 'declination' ),
				bearing
			);

		} );
		API.addSettingsListener( 'view', 'zoom', function ( val ) {

			Thizz.setNumberLogarithmic( 'view', 'zoom', val );
			Thizz.setPlanetOptionVisibility( undefined, val );

		} );

		API.addSettingsListener( 'information', 'lines', function ( val ) {

			Thizz.setBoolean( 'information', 'lines', val );

		} );
		API.addSettingsListener( 'information', 'labels', function ( val ) {

			Thizz.setValue( 'information', 'labels', val );

		} );
		API.addSettingsListener( 'information', 'labelpalette', function ( val ) {

			Thizz.setValue( 'information', 'labelpalette', val );

		} );
		API.addSettingsListener( 'information', 'directions', function ( val ) {

			Thizz.setBoolean( 'information', 'directions', val );

		} );
		API.addSettingsListener( 'information', 'trackball', function ( val ) {

			Thizz.setBoolean( 'information', 'trackball', val );

		} );
		API.addSettingsListener( 'information', 'infobars', function ( val ) {

			Thizz.setValue( 'information', 'infobars', val );

		} );
		API.addSettingsListener( 'information', 'crosshairs', function ( val ) {

			Thizz.setBoolean( 'information', 'crosshairs', val );

		} );
		API.addSettingsListener( 'information', 'controlstab', function ( val ) {

			Thizz.setBoolean( 'information', 'controlstab', val );

		} );
		// API.addSettingsListener(
		// 	'information', 'os-controls-on',
		// 	Thizz.setOsControls
		// );
		API.addSettingsListener(
			'information', 'restore',
			Thizz.setInformationValues
		);
		API.addSettingsListener(
			'location', 'planet',
			Thizz.setHomePlanet
		);

		API.addSettingsListener(
			'location', 'restore',
			Thizz.setLocationValues
		);
		API.addSettingsListener(
			'view', 'restore',
			Thizz.setViewValues
		);

		API.addSettingsListener(
			'stars', 'starbrightness',
			function ( bb ) {

				Thizz.setNumber( 'stars', 'starbrightness', bb );

			}

		);
		API.addSettingsListener(
			'stars', 'colorlevel',
			function ( cl ) {

				Thizz.setNumber( 'stars', 'colorlevel', cl );

			}

		);
		API.addSettingsListener(
			'stars', 'restore',
			Thizz.setStarValues
		);

		// API.addSettingsListener(
		// 	'audio', 'noiseHz',
		// 	function ( cl ) {

		// 		Thizz.setNumber( 'audio', 'noiseHz', cl );

		// 	}

		// );

		// API.addSettingsListener(
		// 	'audio', 'planetHalo',
		// 	function ( cl ) {

		// 		Thizz.setNumber( 'audio', 'planetHalo', cl );

		// 	}

		// );

		API.addSettingsListener(
			'audio', 'planetVolume',
			function ( cl ) {

				Thizz.setNumber( 'audio', 'planetVolume', cl );

			}

		);

		API.addSettingsListener(
			'audio', 'starVolume',
			function ( cl ) {

				Thizz.setNumber( 'audio', 'starVolume', cl );

			}

		);

		API.addSettingsListener(
			'audio', 'starHalo',
			function ( cl ) {

				Thizz.setNumber( 'audio', 'starHalo', cl );

			}

		);

		API.addSettingsListener(
			'audio', 'restore',
			() => {

				API.disableAudio();
				Thizz.setValue( 'audio', 'audio_enabled', 'Disabled' );
				Thizz.setAudioValues();

			}
		);

		API.addSettingsListener(
			'planets', 'restore',
			Thizz.setPlanetValues
		);

		API.addSettingsListener(
			'planets', 'planetmag',
			( mag ) => {

				Thizz.setNumber( 'planets', 'planetmag', mag );
				Thizz.setPlanetOptionVisibility();

			}

		);
		API.addSettingsListener(
			'planets', 'localsystemmag',
			( mag ) => Thizz.setNumber( 'planets', 'localsystemmag', mag )
		);
		API.addSettingsListener(
			'planets', 'sunmoonmag',
			( mag ) => Thizz.setNumber( 'planets', 'sunmoonmag', mag )
		);
		API.addSettingsListener(
			'planets', 'sunbrightness',
			( sb ) => Thizz.setNumber( 'planets', 'sunbrightness', sb )
		);
		API.addSettingsListener(
			'planets', 'magstyle',
			( sb ) => Thizz.setValue( 'planets', 'magstyle', sb )
		);
		API.addSettingsListener(
			'time', 'rate',
			Thizz.setTimeRate
		);
		API.addSettingsListener(
			'time', 'gmt_offset',
			Thizz.setTimeValues
		);
		API.addSettingsListener(
			'time', 'timeset',
			Thizz.setTimeValues
		);

		API.addSettingsListener(
			'time', 'stopped',
			Thizz.setTimeValues
		);

		API.addSettingsListener(
			'audio', 'show_audio',
			Thizz.showAudio
		);

	}

	// static setOsControls( osControlsOn ) {

	// 	osControlsOn = osControlsOn === undefined ?
	// 		API.getSetting( 'information', 'os-controls-on' ) :
	// 		osControlsOn;
	// 	Thizz.setBoolean( 'information', 'os-controls-on', osControlsOn );
	// 	let display = osControlsOn ? 'block' : 'none';
	// 	document.getElementById( 'os-time' ).style.display = display;
	// 	document.getElementById( 'os-controls' ).style.display = display;
	// 	document.getElementById( 'os-planets' ).style.display = display;
	// 	document.getElementById( 'os-equ-pos' ).style.display = display;

	// }

	static setNumber( section, item, value ) {

		value = value || API.getSetting( section, item );

		const range = document.getElementById( item + '-range' );
		if ( range ) range.value = roundToStepAsString( value, range.step );

		const number = document.getElementById( item + '-number' );
		const span = document.getElementById( item + '-span' );
		if ( number ) {

			let numVal = typeof number.value === 'number' ?
				number.value : parseFloat( number.value );
			let roundedString = roundToStepAsString( value, number.step );
			if ( number !== document.activeElement ||
				 Math.abs( numVal - value ) >= number.step / 2 ) {

				// if ( ! [ 'declination', 'rt_ascension', 'bearing' ].includes( item ) ) {

				// 	console.log( item, number.value, value, roundToStepAsString( value, number.step ) );

				// }
				number.value = roundToStepAsString( value, number.step );

			}

			if ( span ) {

				roundedString = roundToStepAsString( value, 0.1 );
				switch ( item ) {

				case 'longitude':

					if ( roundedString.charAt( 0 ) === '-' ) {

						roundedString = roundedString.substr( 1 ) + ' W';

					} else {

						roundedString += ' E';

					}

					break;

				case 'latitude':
					if ( roundedString.charAt( 0 ) === '-' ) {

						roundedString = roundedString.substr( 1 ) + ' S';

					} else {

						roundedString += ' N';

					}

					break;

				case 'rt_ascension':
				case 'declination':

					if ( roundedString.length < 6 ) {

						roundedString = blanks[ 6 - roundedString.length ] + roundedString;

					}

					break;

				}

				span.innerHTML = roundedString;

			}

		}

	}

	static setNumberLogarithmic( section, item, value ) {

		value = value === undefined ? API.getSetting( section, item ) : value;
		let offset = section === 'location' && item === 'altitude' ? 1 : 0;

		var number = document.getElementById( item + '-number' );
		if ( number ) {

			const roundedString = roundToStepAsString( value - offset, number.step );
			if ( number.value == value - offset || number.value === roundedString )
				return; // neither number nor range needs update

			//if ( number !== document.activeElement ||

			number.value = roundedString;

		}

		var range = document.getElementById( item + '-range' );
		if ( range ) {

			const log = Math.log10( value );
			range.value = roundToStepAsString( log, range.step );

		}

	}

	static blurNumber( blurEvent ) {

		const number = blurEvent.target;
		number.value = roundToStepAsString( parseFloat( number.value ), parseFloat( number.step ) );

	}

	static setBoolean( section, item, value ) {

		value = value === undefined ? API.getSetting( section, item ) : value;
		var elem = document.getElementById( item );
		if ( elem ) elem.value = ( value ? 'true' : 'false' );

		switch ( item ) {

		case 'lines':
			document.getElementById( 'os-lines' ).value =
				value ? 'Lines' : 'No Lines';
			break;

		case 'directions':
		case 'trackball':
		case 'controlstab':
			document.getElementById( item ).value = value ? 'ON' : 'OFF';
			break;

		case 'crosshairs':
			document.getElementById( 'crosshairs-button' ).value =
				value ? 'ON' : 'OFF';
			break;

		}

	}

	static viewPlanet( planet ) {

		document.getElementById( 'view-planet' ).value = planet;
		//document.getElementById( 'os-view-planet' ).value = planet;

	}

	static setHomePlanet( planet ) {

		planet = planet || API.getHomePlanet();
		document.getElementById( 'geolocate' ).style.display =
			planet === 'earth' ? '' : 'none';

		document.getElementById( 'planet' ).value = planet;
		document.getElementById( 'oscplanet' ).value = planet;

		let sunMag = document.getElementById( 'sun_mag' );
		switch ( planet ) {

		case 'earth':
			sunMag.innerHTML = 'Sun/Moon';
			break;

		case 'moon':
		case 'earth_l2':
			sunMag.innerHTML = 'Sun/Earth';
			break;

		default:
			sunMag.innerHTML = 'Sun';
			break;

		}

		Thizz.setPlanetOptionVisibility( planet );

	}

	static updatePlanetVisibilityMap( homePlanet, zoom ) {

		for ( name in planetVisibilityMap ) {

			// Earth-Moon barycenter should be interesting iff moon is.
			let name2 = name === 'earth-moon' || name === 'earth_l2' ? 'moon' : name;
			planetVisibilityMap[ name ] =
				! API.isMoon( name ) ||
				API.sameSystem( name, homePlanet ) ||
				( name !== 'barycenter' && API.isPlanetVisible( name2, zoom ) );

		}

	}

	static setPlanetOptionVisibility( homePlanet, zoom ) {

		homePlanet = homePlanet || API.getHomePlanet();


		Thizz.updatePlanetVisibilityMap( homePlanet, zoom );

		// Thizz.setPlanetSelectOptionVisibility( 'os-planet' );
		// Thizz.setPlanetSelectOptionVisibility( 'os-view-planet' );
		// Thizz.setPlanetSelectOptionVisibility( 'os-tracking' );
		Thizz.setPlanetSelectOptionVisibility( 'planet' );
		Thizz.setPlanetSelectOptionVisibility( 'oscplanet' );
		Thizz.setPlanetSelectOptionVisibility( 'view-planet' );
		Thizz.setPlanetSelectOptionVisibility( 'tracking' );

	}

	static setPlanetSelectOptionVisibility( id ) {

		const children = document.getElementById( id ).children;
		for ( let idx = 0; idx < children.length; idx ++ ) {

			const child = children[ idx ];

			// Passing zoom to isPlanetVisible is a hack because
			// camera.zoom doesn't get updated till after this.
			let name = child.value === 'earth-moon' || child.value === 'earth_l2' ?
				'moon' : child.value;

			const visible = planetVisibilityMap[ name ];

			child.style.display = ( visible === undefined || visible ) ? 'block' : 'none';

		}

	}

	static setRaAndDecl( ra, decl, bearing ) {

		ra = ra || API.getSetting( 'view', 'rt_ascension' );
		decl = decl || API.getSetting( 'view', 'declination' );
		bearing = bearing || API.getSetting( 'view', 'bearing' );
		let elem = document.getElementById( 'os-RA' );
		if ( elem ) {

			elem.innerHTML =
				'RA: ' + roundToStepAsString( ra, 0.01 );

		}

		elem = document.getElementById( 'os-D' );
		if ( elem ) {

			elem.innerHTML =
				'D: ' + roundToStepAsString( decl, 0.01 );

		}
		// elem = document.getElementById( 'os-B' );
		// if ( elem ) {

		// 	elem.innerHTML =
		// 		'Bearing: ' + roundToStepAsString( bearing, 0.01 );

		// }
		Thizz.setNumber( 'view', 'declination', decl );
		Thizz.setNumber( 'view', 'rt_ascension', ra );
		Thizz.setNumber( 'view', 'bearing', bearing );

	}

	static setDisplayById( id, display ) {

		const elem = document.getElementById( id );
		if ( elem ) elem.style.display = display;

	}

	//static setVisibilityByAltitude( alt ) {

	// if ( alt < 1.5 ) {

	// 	Thizz.setDisplayById( 'looking-at-row', '' );
	// 	Thizz.setDisplayById( 'elevation-row', '' );
	// 	Thizz.setDisplayById( 'rotation-row', '' );
	// 	Thizz.setDisplayById( 'roll-row', '' );
	// 	Thizz.setDisplayById( 'decl-row', 'none' );
	// 	Thizz.setDisplayById( 'ra-row', 'none' );
	// 	Thizz.setDisplayById( 'bearing-row', 'none' );

	// } else {

	// 	Thizz.setDisplayById( 'looking-at-row', 'none' );
	// 	Thizz.setDisplayById( 'elevation-row', 'none' );
	// 	Thizz.setDisplayById( 'rotation-row', 'none' );
	// 	Thizz.setDisplayById( 'roll-row', 'none' );
	// 	Thizz.setDisplayById( 'decl-row', '' );
	// 	Thizz.setDisplayById( 'ra-row', '' );
	// 	Thizz.setDisplayById( 'bearing-row', '' );

	// }

	// if ( alt < 2.5 ) {

	// 	Thizz.setDisplayById( 'lat-row', '' );
	// 	Thizz.setDisplayById( 'long-row', '' );

	// } else {

	// 	Thizz.setDisplayById( 'lat-row', 'none' );
	// 	Thizz.setDisplayById( 'long-row', 'none' );

	// }

	//}

	static setTracking( trackingName ) {

		if ( document.getElementById( 'tracking' ) ) {

			trackingName = trackingName || API.getSetting( 'view', 'tracking' );
			document.getElementById( 'tracking' ).value = trackingName;
			//document.getElementById( 'os-tracking' ).value = trackingName;

		}

	}

	static setValue( section, item, value ) {

		value = value || API.getSetting( section, item );

		let elem = document.getElementById( item );
		if ( elem ) {

			if ( typeof value === 'number' &&
				 ( elem.type === 'number' || elem.type === 'range' ) ) {

				let step = elem.step;
				value = roundToStepAsString( value, step );

			}

			elem.value = value;

		}

		if ( section === 'location' && item === 'location-decimals' ) {

			let step = decimalsToStep[ value ];
			let width = decimalsToWidth[ value ];
			document.getElementById( 'latitude-range' ).step = step;
			let latElement = document.getElementById( 'latitude-number' );
			latElement.step = step;
			latElement.style.width = width;
			document.getElementById( 'longitude-range' ).step = step;
			let longElement = document.getElementById( 'longitude-number' );
			longElement.step = step;
			longElement.style.width = width;
			document.getElementById( 'altitude-range' ).step = step;
			let altElement = document.getElementById( 'altitude-number' );
			altElement.step = step;
			altElement.style.width = width;

		}

		if ( section === 'location' && item === 'floatModeCt' ) {

			document.getElementById( 'free_mode_enabled' ).value =
				value === 3 ? 'Enabled' : 'Disabled';

		}

		if ( section === 'location' && item === 'floating' ) {

			value = floatModeNames[ value ];

			document.getElementById( 'floating' ).value = value;
			document.getElementById( 'os-floating' ).value = value;

		}

		if ( section === 'view' && item === 'view-decimals' ) {

			let step = decimalsToStep[ value ];
			let width = decimalsToWidth[ value ];
			// document.getElementById( 'elevation-range' ).step = step;
			// document.getElementById( 'elevation-number' ).step = step;
			// document.getElementById( 'rotation-range' ).step = step;
			// document.getElementById( 'rotation-number' ).step = step;
			// document.getElementById( 'roll-range' ).step = step;
			// document.getElementById( 'roll-number' ).step = step;
			document.getElementById( 'declination-range' ).step = step;
			let declElement = document.getElementById( 'declination-number' );
			declElement.step = step;
			declElement.style.width = width;
			document.getElementById( 'rt_ascension-range' ).step = step;
			let raElement = document.getElementById( 'rt_ascension-number' );
			raElement.step = step;
			raElement.style.width = width;
			document.getElementById( 'bearing-range' ).step = step;
			let bearingElement = document.getElementById( 'bearing-number' );
			bearingElement.step = step;
			bearingElement.style.width = width;
			document.getElementById( 'zoom-range' ).step = step;
			let zoomElement = document.getElementById( 'zoom-number' );
			zoomElement.step = step;
			zoomElement.style.width = width;

		}

		if ( section === 'information' && item === 'labels' ) {

			document.getElementById( 'labels' ).value =
				value === 'all' ? 'All Labels' :
					value === 'planetsonly' ? 'Planet Labels' :
						'No Labels';

		}

		if ( section === 'information' && item === 'labelpalette' ) {

			document.getElementById( 'labelpalette' ).value =
				value === 'equispaced' ? 'Equi-spaced' : 'Alternate';

		}

		if ( section === 'information' && item === 'os_controls_on' ) {

			document.getElementById( 'os_controls_on' ).value = capitalize( value );
			if ( value === 'yes' ||
				 ( value === 'maybe' &&
				   document.getElementById( 'controls' ).style.display === 'none' ) ) {

				document.getElementById( 'os-time' ).style.display = 'block';

			} else {

				document.getElementById( 'os-time' ).style.display = 'none';

			}

		}

		if ( section === 'audio' && item === 'show_audio' ) {

			document.getElementById( 'show_audio' ).value =
				value ? 'Enabled' : 'Disabled';

			document.getElementById( 'audio' ).style.display =
				value ? 'block' : 'none';
			document.getElementById( 'audio_heading' ).style.display =
				value ? 'block' : 'none';

		}

		if ( section === 'information' && item === 'annotate' ) {

			let valStr;

			switch ( value ) {

			case Annotation.ERRORS:
				valStr = 'Warn';
				break;

			case Annotation.ALL:
				valStr = 'All';
				break;

			case Annotation.NONE:
				valStr = 'None';
				break;

			}

			document.getElementById( 'annotate' ).value = valStr;

		}

		if ( section === 'information' && item === 'infobars' ) {

			let valStr;

			switch ( value ) {

			case 'all':
				valStr = 'All';
				break;

			case 'planets':
				valStr = 'Planets';
				break;

			case 'none':
				valStr = 'None';
				break;

			}

			document.getElementById( 'infobars' ).value = valStr;

		}

		return value;

	}

	static setPlanetValues() {

		Thizz.setNumber( 'planets', 'planetmag' );
		Thizz.setNumber( 'planets', 'localsystemmag' );
		Thizz.setNumber( 'planets', 'sunmoonmag' );
		Thizz.setNumber( 'planets', 'sunbrightness' );
		Thizz.setValue( 'planets', 'magstyle' );

	}

	static setStarValues() {

		//Thizz.setNumber( 'stars', 'starradius' );
		Thizz.setNumber( 'stars', 'starbrightness' );
		Thizz.setNumber( 'stars', 'colorlevel' );

	}

	static setAudioValues() {

		Thizz.setValue( 'audio', 'show_audio' );
		//Thizz.setNumber( 'audio', 'noiseHz' );
		//Thizz.setNumber( 'audio', 'planetHalo' );
		Thizz.setNumber( 'audio', 'starVolume' );
		Thizz.setNumber( 'audio', 'starHalo' );
		Thizz.setValue( 'audio', 'starWaveType' );
		Thizz.setValue( 'audio', 'starOscCt' );
		Thizz.setValue( 'audio', 'starCents' );
		Thizz.setValue( 'audio', 'starTones' );
		Thizz.setNumber( 'audio', 'planetVolume' );
		Thizz.setValue( 'audio', 'planetWaveType' );
		Thizz.setValue( 'audio', 'planetOscCt' );
		Thizz.setValue( 'audio', 'planetCents' );
		Thizz.setValue( 'audio', 'planetTones' );

	}

	static setInformationValues() {

		//Thizz.setOsControls();
		Thizz.setBoolean( 'information', 'lines' );
		Thizz.setValue( 'information', 'labels' );
		Thizz.setValue( 'information', 'labelpalette' );
		Thizz.setBoolean( 'information', 'directions' );
		Thizz.setBoolean( 'information', 'trackball' );
		Thizz.setValue( 'information', 'infobars' );
		Thizz.setBoolean( 'information', 'crosshairs' );
		Thizz.setBoolean( 'information', 'controlstab' );
		Thizz.setValue( 'information', 'annotate' );
		Thizz.setValue( 'information', 'os_controls_on' );

	}
	static setViewValues() {

		Thizz.setTracking();
		//Thizz.setNumber( 'view', 'elevation' );
		//Thizz.setNumber( 'view', 'rotation' );
		//Thizz.setNumber( 'view', 'roll' );
		Thizz.setValue( 'view', 'view-decimals' );
		Thizz.setNumber( 'view', 'declination' );
		Thizz.setNumber( 'view', 'rt_ascension' );
		Thizz.setNumber( 'view', 'bearing' );
		Thizz.setNumberLogarithmic( 'view', 'zoom' );
		Thizz.setNumber( 'view', 'baseTimeUpdateInterval' );
		Thizz.setPlanetOptionVisibility();
		//Thizz.setVisibilityByAltitude( API.getSetting( 'location', 'altitude' ) );
		Thizz.setNoRoll();

		//Thizz.setRaAndDecl();

	}
	static setTimeValues() {

		let realTimeButton = document.getElementById( 'real-time' );
		let osRealTimeButton = document.getElementById( 'os-real-time' );
		if ( realTimeButton ) {

			const realTime = API.isRealTime();
			Thizz.enableOptionElement( realTimeButton, ! realTime );
			if ( osRealTimeButton ) {

				osRealTimeButton.style.opacity = realTime ? 0.5 : 1.0;
				osRealTimeButton.disabled = realTime;

			}

			let local_time = API.isLocalTime();
			// if local_time, need to set gmt_offset to offset for current time.
			if ( local_time ) {

				let halfHours = API.getLocalTimeOffsetMins() / 30;
				let offsetStr
					= '' + ( - Math.round( halfHours ) / 2 );
				API.setSetting( 'time', 'gmt_offset', offsetStr );

			}

			let gmtOffset = API.getSetting( 'time', 'gmt_offset' );
			document.getElementById( 'gmt_offset' ).value = gmtOffset;
			let offset = local_time ? 0 : parseFloat( gmtOffset ) * 3600 * 1000;
			API.getDateObject( offset, datetime );

			let offsetElem = document.getElementById( 'gmt_offset' );
			let offsetStr =
				'' +
				( - Math.round( API.getLocalTimeOffsetMins() / 30 ) / 2 );
			offsetElem.value = offsetStr;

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
			document.getElementById( 'os-year' ).innerHTML = year;

			// let month = '' + Thizz.intToString(
			// 	local_time
			// 		? datetime.getMonth() + 1
			// 		: datetime.getUTCMonth() + 1,
			// 	2
			// );
			let month =
				local_time
					? datetime.getMonth()
					: datetime.getUTCMonth();
			document.getElementById( 'datetime-month' ).value = '' + ( month + 1 );
			document.getElementById( 'os-month' ).innerHTML = monthNames[ month ];

			let date = Thizz.intToString(
				local_time
					? datetime.getDate()
					: datetime.getUTCDate(),
				2
			);
			document.getElementById( 'datetime-date' ).value = date;
			document.getElementById( 'os-date' ).innerHTML = date;

			let hours = Thizz.intToString(
				local_time
					? datetime.getHours()
					: datetime.getUTCHours(),
				2 );
			document.getElementById( 'datetime-hours' ).value = hours;
			document.getElementById( 'os-hours' ).innerHTML = hours;

			let minutes = Thizz.intToString(
				local_time
					? datetime.getMinutes()
					: datetime.getUTCMinutes(),
				2 );
			document.getElementById( 'datetime-minutes' ).value = minutes;
			document.getElementById( 'os-minutes' ).innerHTML = minutes;

			// Seconds or millis can't differ between timezones.
			let seconds = Thizz.intToString( datetime.getUTCSeconds(), 2 );
			document.getElementById( 'datetime-seconds' ).value = seconds;
			document.getElementById( 'os-seconds' ).innerHTML = seconds;

			document.getElementById( 'toggle-clock' ).value =
				API.isTimeStopped() ? 'Clock Stopped' : 'Clock Running';

			document.getElementById( 'time-rate' ).value =
				'' + API.getTimeRate();
			offset = API.getSetting( 'time', 'gmt_offset' );
			document.getElementById( 'gmt_offset' ).value = offset;

			document.getElementById( 'timezone-span' ).innerHTML =
				local_time ?
					'Local' :
					( offset === '0' ? 'UTC' :
					  offset > 0 ? 'U +' + offset :
					  'U ' + offset );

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

		if ( HtmlView.initValuesCallback ) HtmlView.initValuesCallback();

	}
	static initOtherValues() {

		Thizz.setGeneralValues();
		Thizz.setViewValues();
		Thizz.setInformationValues();
		Thizz.setTimeValues();
		Thizz.setStarValues();
		Thizz.setPlanetValues();
		Thizz.setAudioValues();

		// if ( document.getElementById( 'os-time' )
		// 	 && API.getSetting( 'information', 'os-controls-on' ) ) {

		// 	document.getElementById( 'os-time' ).style.display = 'block';
		// 	document.getElementById( 'os-controls' ).style.display = 'block';
		// 	document.getElementById( 'os-planets' ).style.display = 'block';
		// 	document.getElementById( 'os-equ-pos' ).style.display = 'block';

		// }

	}

	static setLocationValues( forceGeolocate ) {

		if ( forceGeolocate ) {

			API.geolocate();

		}

		Thizz.setValue( 'location', 'location-decimals' );
		Thizz.setNumber( 'location', 'latitude' );
		Thizz.setNumber( 'location', 'longitude' );
		Thizz.setValue( 'location', 'floatModeCt' );
		Thizz.setValue( 'location', 'jauntSpeed' );
		Thizz.setNumber( 'location', 'jauntAltFactor' );

		if ( document.getElementById( 'home-planet' ) ) {

			Thizz.setNumberLogarithmic( 'location', 'altitude' );
			Thizz.setValue( 'location', 'floating' );
			Thizz.setValue( 'location', 'planet' );

		}

		Thizz.setHomePlanet();

	}

	static setGeneralValues() {}

	static enableOptionElement( elem, enabled ) {

		if ( enabled ) {

			elem.style = {};
			elem.className = 'option';
			elem.disabled = false;

		} else {

			elem.style.color = 'grey';
			elem.className = 'nonoption';
			elem.disabled = true;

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

	static setNoRoll() {

		const rollable = document.getElementById( 'rollable' );

		const altitude = API.getSetting( 'location', 'altitude' );

		if ( altitude >= 1.2 ) {

			API.setSetting( 'view', 'noroll', false );
			rollable.style.display = 'none';

		} else {

			rollable.style.display = '';

		}

		const noRollSet = API.getSetting( 'view', 'noroll' );
		rollable.value = noRollSet ? 'No Roll' : 'Can Roll';
		// document.getElementById( 'roll-range' ).disabled = API.getNoRoll();
		// document.getElementById( 'roll-number' ).disabled = API.getNoRoll();
		document.getElementById( 'bearing-range' ).disabled = API.getNoRoll();
		document.getElementById( 'bearing-number' ).disabled = API.getNoRoll();

	}

	static showAudio( show ) {

		let elem = document.getElementById( 'show_audio' );
		if ( show ) {

			elem.value = 'Enabled';
			document.getElementById( 'audio' ).style.display = 'block';
			document.getElementById( 'audio_heading' ).style.display = 'block';

		} else {

			document.getElementById( 'audio' ).style.display = 'none';
			document.getElementById( 'audio_heading' ).style.display = 'none';
			elem.value = 'Disabled';

		}

	}

}

let Thizz = HtmlView;

export default HtmlView;
