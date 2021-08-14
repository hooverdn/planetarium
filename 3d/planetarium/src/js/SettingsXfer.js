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
	Quaternion,
} from '../../js/three.js/three.module.js';

import { time } from './Time.js';
import SSettings from './SSettings.js';
import { isPlanetOrMoonName } from './Planet.js';
import Utils from './Utils.js';
import Viewer from './Viewer.js';

function deepCopy( obj ) {

	return JSON.parse( JSON.stringify( obj ) );

}

const quaternion = new Quaternion();

class SettingsXfer {

	static exportSettings( settings ) {

		const exports = deepCopy( settings.settings );

		switch ( exports.view.tracking ) {

		case 'none':
			exports.view.cwq = undefined;
			exports.view.pcq = undefined;
			exports.view.rt_ascension = undefined;
			exports.view.declination = undefined;
			exports.view.bearing = undefined;
			exports.view.rotation = - exports.view.rotation + 90;
			break;

		case 'point':
			exports.view.cwq = undefined;
			exports.view.pcq = undefined;
			exports.view.elevation = undefined;
			exports.view.rotation = undefined;
			exports.view.roll = undefined;
			break;

		default: // a planet
			exports.view.cwq = undefined;
			exports.view.rt_ascension = undefined;
			exports.view.declination = undefined;
			exports.view.bearing = undefined;
			exports.view.elevation = undefined;
			exports.view.rotation = undefined;
			exports.view.roll = undefined;
			quaternion.copy( exports.view.pcq );
			const equ = Utils.quaternionToEquatorial( quaternion );
			exports.view.rel_rt_ascension = equ.ra;
			exports.view.rel_declination = equ.decl;
			exports.view.rel_bearing = equ.bearing;
			exports.view.pcq = undefined;

			break;

		}

		if ( exports.time.realtime ) {

			exports.time.rate = undefined;
			exports.time.stopped = undefined;

		}

		if ( exports.time.local_time ) {

			exports.time.gmt_offset = undefined;

		}

		if ( exports.time.timeset ) {

			exports.time.datetime = new Date( exports.time.timeset );
			exports.time.timeset = undefined;

		}

		return JSON.stringify( exports, null, 2 );

	}

	static checkSettings( settings ) {

		let errorStr = '';

		if ( settings.general !== undefined ) {

			if ( typeof settings.general !== 'object' ||
				 settings.general === null ||
				 Array.isArray( settings.general ) ) {

				errorStr += 'Section "general" must be a non-null, non-Array  object.\n';

			} else {

				let general = settings.general;

				if ( general.version !== undefined &&
					 general.version !== '2.0' ) {

					errorStr += '\tgeneral.version must be "2.0" if defined.\n';

				}

			}

		}

		if ( settings.location !== undefined ) {

			if ( typeof settings.location !== 'object' ||
				 settings.location === null ||
				 Array.isArray( settings.location ) ) {

				errorStr += 'Section "location" must be a non-null, non-Array  object.\n';

			} else {

				let location = settings.location;

				if ( location.floating !== undefined &&
					 typeof location.floating !== 'string' ) {

					errorStr += '\tlocation.floating must be a string value ' +
						'(\'Fixed\', \'Floating\', or \'Free\', capitalized, with single quotes) if defined.\n';

				}

				// XXX: give an actual list
				if ( location.planet !== undefined &&
					 typeof location.planet !== 'string' ) {

					errorStr +=
						'\tlocation.planet must be a supported planet or moon if defined.\n';

				}

				if ( location[ 'location-decimals' ] !== undefined &&
					 ( typeof location[ 'location-decimals' ] !== 'string' ||
					   Math.round( location[ 'location-decimals' ] ) !== location[ 'location-decimals' ] ||
					   location[ 'location-decimals' ] < '0' ||
					   location[ 'location-decimals' ] > '4' ) ) {

					errorStr += '\tlocation[ \'location-decimals\' ] must be a single ' +
						'character representing a number between 0 and 4, if defined.\n';

				}

				// the accuracy should be based on decimals
				if ( location.latitude !== undefined &&
					 ( typeof location.latitude !== 'number' ||
					   location.latitude < - 89.9999 ||
					   location.latitude > 89.9999 ) ) {

					errorStr += '\tlocation.latitude must be an number ' +
						'between -89.9999 and 89.9999 if defined.\n';

				}

				if ( location.longitude !== undefined &&
					 ( typeof location.longitude !== 'number' ||
					   location.longitude < - 180 ||
					   location.longitude > 180 ) ) {

					errorStr += '\tlocation.longitude must be an number ' +
						'between -180  and 180 if defined.\n';

				}

				if ( location.altitude !== undefined &&
					 ( typeof location.altitude !== 'number' ||
					   location.altitude < 1 ||
					   location.altitude > 100000 ) ) {

					errorStr += '\tlocation.altitude must be an number ' +
						'between 1 and 100000 if defined.\n';

				}

			}

		}

		if ( settings.view !== undefined ) {

			if ( typeof settings.view !== 'object' ||
				 settings.view === null ||
				 Array.isArray( settings.view ) ) {

				errorStr += 'Section "view" must be a non-null, non-Array  object.\n';

			} else {

				let view = settings.view;

				if ( view.tracking !== undefined &&
					 view.tracking !== 'none' &&
					 view.tracking !== 'point' &&
					 ! isPlanetOrMoonName( view.tracking ) ) {

					errorStr += '\tview.tracking must be "none", "point", or the name of ' +
						'a planet or moon, if it is defined at all.\n';

				}

				if ( view[ 'view-decimals' ] !== undefined &&
					 ( typeof view[ 'view-decimals' ] !== 'string' ||
					   Math.round( view[ 'view-decimals' ] ) !== view[ 'view-decimals' ] ||
					   view[ 'view-decimals' ] < '0' ||
					   view[ 'view-decimals' ] > '4' ) ) {

					errorStr += '\tview[ \'view-decimals\' ] must be a single ' +
						'character representing a number between 0 and 4, if defined.\n';

				}

				if ( view.elevation !== undefined ||
					 view.rotation !== undefined ||
					 view.roll !== undefined ) {

					if ( view.tracking !== 'none' ) {

						errorStr += '\tview.elevation, view.rotation, ' +
							'and view.roll must not be defined ' +
							'unless view.tracking is "none".';

					} else {

						if ( view.elevation === undefined ||
							 view.rotation === undefined ||
							 view.roll === undefined ) {

								 errorStr += '\tview.elevation, view.rotation, ' +
									 'and view.roll must all be defined ' +
									 'unless view.tracking is "none".\n' +
									 '\t\t-89.9 <= elevation <= 89.9' +
									 '\t\t-180 <= rotation <= 180' +
									 '\t\t-180 <= roll <= 180';

						}

					}

				}

				if ( view.elevation !== undefined &&
					 ( typeof view.elevation !== 'number' ||
					   view.elevation < - 90 ||
					   view.elevation > 90 )
				   ) {

					errorStr +=
						'\tview.elevation must be a number between -90 and 90, if defined.\n';

				}

				if ( view.rotation !== undefined &&
					 ( typeof view.rotation !== 'number' ||
					   view.rotation < - 180 ||
					   view.rotation > 180 )
				   ) {

					errorStr +=
						'\tview.rotation must be a number between -180 and 180, if defined.\n';

				}

				if ( view.roll !== undefined &&
					 ( typeof view.roll !== 'number' ||
					   view.roll < - 180 ||
					   view.roll > 180 )
				   ) {

					errorStr +=
						'\tview.roll must be a number between -180 and 180, if defined.\n';

				}

				if ( view.zoom !== undefined &&
					 ( typeof view.zoom !== 'number' ||
					   view.zoom < - 180 ||
					   view.zoom > 180 )
				   ) {

					errorStr +=
						'\tview.zoom must be a number between 1 and 100000, if defined.\n';

				}

				if ( view.rt_ascension !== undefined ||
					 view.declination !== undefined ||
					 view.bearing !== undefined ) {

					if ( view.tracking !== 'point' ) {

						errorStr += '\tview.rt_ascension, view.declination, ' +
							'and view.bearing must not be defined ' +
							'unless view.tracking is "point".';

					} else {

						if ( view.rt_ascension === undefined ||
							 view.declination === undefined ||
							 view.bearing === undefined ) {

								 errorStr += '\tview.rt_ascension, view.declination, ' +
									 'and view.bearing must all be defined ' +
									 'unless view.tracking is "point".\n' +
									 '\t\t0 <= rt_ascension <= 360' +
									 '\t\t-90 <= declination <= 90' +
									 '\t\t-180 <= bearing <= 180';

						} else {

							view.cwq = {};
							Utils.equatorialToQuaternionObject(
								view.rt_ascension, view.declination, view.bearing,
								view.cwq );

						}

					}

				}

				if ( view.rel_rt_ascension !== undefined ||
					 view.rel_declination !== undefined ||
					 view.rel_bearing !== undefined ) {

					if ( ! isPlanetOrMoonName( view.tracking ) ) {

						errorStr += '\tview.rel_rt_ascension, view.rel_declination, ' +
							'and view.rel_bearing must not be defined ' +
							'unless view.tracking is a planet or moon name.';

					} else {

						if ( view.rel_rt_ascension === undefined ||
							 view.rel_declination === undefined ||
							 view.rel_bearing === undefined ) {

								 errorStr += '\tview.rel_rt_ascension, view.rel_declination, ' +
									 'and view.rel_bearing must all be defined ' +
									 'unless view.rel_tracking is planet or moon name.\n' +
									 '\t\t0 <= rel_rt_ascension <= 360' +
									 '\t\t-90 <= rel_declination <= 90' +
									 '\t\t-180 <= rel_bearing <= 180';

						} else {

							view.pcq = {};
							Utils.equatorialToQuaternionObject(
								view.rel_rt_ascension, view.rel_declination, view.rel_bearing,
								view.pcq );
							view.rel_rt_ascension = undefined;
							view.rel_declination = undefined;
							view.rel_bearing = undefined;

						}

					}

				}

			}

		}

		if ( settings.time !== undefined ) {

			if ( typeof settings.time !== 'object' ||
				 settings.time === null ||
				 Array.isArray( settings.time ) ) {

				errorStr += 'Section "time" must be a non-null, non-Array  object.\n';

			} else {

				let time = settings.time;
				if ( typeof time.realtime !== 'boolean' ) {

					errorStr += '\tIf there is a time section, if must containg a field ' +
						'time.realtime that has boolean type.\n';

				} else {

					if ( time.realtime ) {

						if ( time.rate !== undefined ) {

							errorStr += '\tIf time.realtime is true, ' +
								'time.rate must not be defined';

						}

						if ( time.timeset !== undefined ) {

							errorStr += '\tIf time.realtime is true, ' +
								'time.timeset must not be defined';

						}

						if ( time.stopped !== undefined ) {

							errorStr += '\tIf time.realtime is true, ' +
								'time.stopped must not be defined';

						}

					} else {

						if ( typeof time.rate !== 'number' ||
							 time.rate < - 500 || time.rate > 500 ) {

							errorStr += '\tIf time.realtime is false, ' +
								'time.rate must be a number between -500 and 500.\n';

						}

						try {

							time.timeset = new Date( time.timeset ).getTime();

						} catch ( ex ) {

							errorStr += '\tIf time.realtime is false, ' +
								'time.timeset must be a valid JavaScript date string.\n' +
								'\t' + ex + '\n';

						}

						if ( typeof time.stopped !== 'boolean' ) {

							errorStr += '\tIf time.realtime is , ' +
								'time.stopped must be a boolean field.\n';

						}

					}

				}

				if ( typeof time.local_time !== 'boolean' ) {

					errorStr += '\tIf there is a time section, if must contain a field ' +
						'time.local_time that has boolean type.\n';

				} else {

					if ( time.local_time ) {

						if ( time.gmt_offset !== undefined ) {

							errorStr += '\tIf time.local_time is true, ' +
								'time.local_time must not be defined';

						}

					} else {

						if ( ! isTimeOffset( time.gmt_offset ) ) {

							errorStr += '\tIf time.local_time is false, time.gmt_offset ' +
								'must be a multiple of 0.25 between -12 and 14.\n';

						}

					}

				}

			}

		}

		if ( settings.planets !== undefined ) {

			const planets = settings.planets;
			if ( typeof planets !== 'object' ||
				 planets === null ||
				 Array.isArray( planets ) ) {

				errorStr += '\nSection planets, if defined, must be ' +
					'a non-null, non-array object.\n';

			} else {

				if ( planets.planetmag !== undefined && typeof planets.planetmag !== 'number' &&
					 ( planets.planetmag < 1 || planets.planetmag > 1000 ) ) {

					errorStr += '\tplanets.planetmag must be a number between 1 and 1000.\n';

				}

				if ( planets.localsystemmag !== undefined &&
					 typeof planets.localsystemmag !== 'number' &&
					 ( planets.localsystemmag < 1 || planets.localsystemmag > 1000 ) ) {

					errorStr += '\tplanets.localsystemmag must be a number ' +
						'between 1 and 1000.\n';

				}

				if ( planets.sunmoonmag !== undefined &&
					 typeof planets.sunmoonmag !== 'number' &&
					 ( planets.sunmoonmag < 1 || planets.sunmoonmag > 1000 ) ) {

					errorStr += '\tplanets.sunmoonmag must be a number between 1 and 100.\n';

				}

				if ( planets.sunbrightness !== undefined &&
					 typeof planets.sunbrightness !== 'number' &&
					 ( planets.sunbrightness < 1 || planets.sunbrightness > 1000 ) ) {

					errorStr += '\tplanets.sunbrightness must be ' +
						'a number between 0.5 and 20.\n';

				}

			}

		}

		if ( settings.stars !== undefined ) {

			const stars = settings.stars;
			if ( typeof stars !== 'object' || stars === null || Array.isArray( stars ) ) {

				errorStr += '\nSection stars, if defined, must be ' +
					'a non-null, non-array object.\n';

			} else {

				if ( stars.starbrightness !== undefined &&
					 typeof stars.starbrightness !== 'number' &&
					 ( stars.starbrightness < 1 || stars.starbrightness > 1000 ) ) {

					errorStr += '\tstars.starbrightness must be a number between 1 and 200.\n';

				}

				if ( stars.colorlevel !== undefined &&
					 typeof stars.colorlevel !== 'number' &&
					 ( stars.colorlevel < 1 || stars.colorlevel > 1000 ) ) {

					errorStr += '\tstars.colorlevel must be a number between 0 and 10.\n';

				}

			}

		}

		if ( settings.information !== undefined ) {

			const information = settings.information;
			if ( typeof information !== 'object' ||
				 information === null ||
				 Array.isArray( information ) ) {

				errorStr += '\nSection information, if defined, must be ' +
					'a non-null, non-array object.\n';

			} else {

				if ( information.lines !== undefined &&
					 typeof information.lines !== 'boolean' ) {

					errorStr += '\tinformation.lines must be a boolean value.\n';

				}

				if ( information.labels !== undefined &&
					 information.labels !== 'none' &&
					 information.labels !== 'all' &&
					 information.labels !== 'planetsonly' ) {

					errorStr += '\tinformation.labels must be a "none", ' +
						'"all", or "planetsonly".\n';

				}

				if ( information.labelpalette !== undefined &&
					 information.labelpalette !== 'equispaced' &&
					 information.labelpalette !== 'alternate' ) {

					errorStr += '\tinformation.labelpalette must be a "equispaced" ' +
						'or "alternate".\n';

				}

				if ( information.directions !== undefined &&
					 typeof information.directions !== 'boolean' ) {

					errorStr += '\tinformation.directions must be a boolean value.\n';

				}

			}

		}

		return errorStr;

	}

	static importSettings( settings, settingsStr ) {

		const imports = JSON.parse( settingsStr );
		const errStr = SettingsXfer.checkSettings( imports );
		if ( errStr.length > 0 ) return errStr;

		if ( imports.time.datetime ) {

			imports.time.realtime = false;
			imports.time.timeset = new Date( imports.time.datetime ).getTime();
			imports.time.datetime = undefined;

		} else {

			imports.time.timeset = Date.now();

		}

		// switch ( imports.view.tracking ) {

		// case 'none':
		// 	imports.view.cwq = { x: 0, y: 0, z: 0, w: 1 };
		// 	imports.view.pcq = { x: 0, y: 0, z: 0, w: 1 };
		// 	break;

		// case 'point':
		// 	imports.view.pcq = { x: 0, y: 0, z: 0, w: 1 };
		// 	break;

		// default:
		// 	imports.view.cwq = { x: 0, y: 0, z: 0, w: 1 };
		// 	break;

		// }

		if ( imports.view && imports.view.rotation ) {

			imports.view.rotation = - imports.view.rotation + 90;

		}

		time.stop();
		settings.importSettings( imports );

		let viewer = Viewer.getViewer();
		if ( imports.location ) {

			if ( imports.location.planet !== undefined ) {

				viewer.setHomePlanet( imports.location.planet );

			}

			if ( imports.location.latitude !== undefined &&
				 imports.location.longtude !== undefined ) {

				viewer.setLatLong( imports.location.latitude, imports.location.longitude );

			}

			if ( imports.location.altitude !== undefined ) {

				viewer.setAltitude( imports.location.altitude );

			}

		}

		if ( imports.view ) {

			if ( imports.view.elevation !== undefined &&
				 imports.view.rotation !== undefined &&
				 imports.view.roll !== undefined ) {

				viewer.rotateDegrees(
					imports.view.elevation,
					imports.view.rotation,
					imports.view.roll
				);

			} else if (
				imports.view.rt_ascension !== undefined &&
					imports.view.declination !== undefined &&
					imports.view.bearing !== undefined ) {

				viewer.rotateEquatorial(
					imports.view.rt_ascension,
					imports.view.declination,
					imports.view.bearing );

			} else if ( imports.view.pcq !== undefined ) {

				viewer.setPlanetCameraQuaternion( imports.view.pcq );

			}

		}

		if ( settings.get( 'time', 'stopped' ) === false ) {

			time.start();

		}

		return '';

	}

}

function isTimeOffset( offset ) {

	return offset >= - 12 && offset <= 14 && Math.round( 4.0 * offset ) === 4.0 * offset;

}

export default SettingsXfer;
