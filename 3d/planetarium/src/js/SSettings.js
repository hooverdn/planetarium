/*
 * (MIT License)
 * Copyright © 2017-2024  Douglas N. Hoover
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

function deepCopy( obj ) {

	return JSON.parse( JSON.stringify( obj ) );

}

/**
 *  I think this function covers arrays, though not efficiently,
 *  because they are objects, too.  But we don't presently have any
 *  arrays, anyway.
 */
function equal( a, b ) {

	if ( typeof a !== 'object' ) return a === b;

	if ( typeof b !== 'object' ) return false;

	let key;

	for ( key in a ) {

		if ( a.hasOwnProperty( key ) ) {

			if ( ! b.hasOwnProperty( key ) || a[ key ] !== b[ key ] )
				return false;

		}

	}

	for ( key in b ) {

		if ( b.hasOwnProperty( key ) ) {

			if ( ! a.hasOwnProperty( key ) || a[ key ] !== b[ key ] )
				return false;

		}

	}

	return true;

}


class SSettings {

	constructor( defaults, source ) {

		this.callbackDisabling = 0;
		this.saveSettings = true;
		this.source = source;
		try {

			var settingsJSON = source ? localStorage.getItem( source ) : null;
			this.settings = ( settingsJSON && JSON.parse( settingsJSON ) ) || {};

		} catch ( e ) {

			// TODO: Use a message box of our own instead of alert().
			alert( 'Exception reading in ssettings ' + e );
			this.settings = {};

		}

		if ( defaults ) {

			this.defaults = deepCopy( defaults );
			SSettings.reconcile( this.settings, this.defaults );
			try {

				localStorage.setItem( source, JSON.stringify( this.settings ) );

			} catch ( e ) {

				alert( 'Exception saving reconciled ssettings ' + e );

			}

		}

		this.listeners = {};
		this.callback = null;
		this.updates = {};

	}

	disableCallbacks() {

		this.callbackDisabling ++;

	}

	enableCallbacks() {

		if ( this.callbackDisabling > 0 )
			this.callbackDisabling --;

		if ( this.callbackDisabling === 0 )
			this.fireListeners();

	}

	importSettings( imports ) {

		this.saveSettings = false;
		for ( let section in imports ) {

			for ( let item in imports[ section ] ) {

				this.set( section, item, imports[ section ][ item ], false );

			}

		}

		this.fireListeners();

	}

	setRender( render ) {

		this.render = render;

	}

	/**
	 *  When the structure of settings changes &ndash; sections are
	 *  added or removed or values within a section are changed
	 *  &ndash; this will be reflected in changes to the default.
	 *  Method <code>reconcile</code> removes from
	 *  <code>settings</code> any settings or values that do not occur
	 *  in the defaults because they are obsolete.  Any sections or
	 *  values that occur in <code>defaults</code> but not in
	 *  <code>settings</code> are new and will be deep-copied into
	 *  <code>settings</code>.
	 *
	 *  <p>TO DO: Add a name mapping so that if there is just a name
	 *  change, no data in <code>settings</code> will be discarded.
	 */
	static reconcile( settings, defaults ) {

		var section;
		for ( section in settings ) {

			if ( settings.hasOwnProperty( section ) ) {

				if ( ! defaults.hasOwnProperty( section ) ) {

					// obsolete section
					// first check for a name change
					if ( section === 'colorblind' ) {

						settings.labelpalette =
							settings.colorblind ? 'alternate' : 'equispaced';
						delete settings[ section ];

					} else if ( section === 'float' ) {

						settings.floating = settings.float ? 1 : 0;
						delete settings[ section ];

					} else if ( section === 'floating' &&
								typeof settings.floating !== 'number' ) {

						settings.floating = settings.floating ? 1 : 0;

					} else {

						delete settings[ section ];

					}

				} else {

					var settingsSection = settings[ section ];
					var defaultsSection = defaults[ section ];

					if ( section === 'general' ) {

						settingsSection.version = defaultsSection.version;
						continue;

					}

					if ( Array.isArray( settingsSection ) &&
						 Array.isArray( defaultsSection ) ) {

						// Should do something to avoid mixups with
						// ordinary objects.

					} else if ( typeof settingsSection === 'object' &&
						 typeof defaultsSection === 'object' ) {

						// Reconcile common sections.
						this.reconcile( settingsSection, defaultsSection );

					} else if ( typeof settingsSection !== typeof defaultsSection ) {

						// type has changed - settings section must be obsolete
						settings[ section ] = deepCopy( defaultsSection );

					} else if ( section === 'labels' ) {

						switch ( settings[ section ] ) {

						case 'true':
							settings[ section ] = 'all';
							break;

						case 'false':
							settings[ section ] = 'none';
							break;

						}

					} else if ( ( section === 'location-decimals' || section === 'view-decimals' ) &&
								settings[ section ] === '0' ) {

						settings[ section ] = '1';

					}

				}

			}

		}

		// 3. Any default that is not in the settings is new -- add it.
		for ( section in defaults ) {

			if ( ! settings.hasOwnProperty( section ) && defaults.hasOwnProperty( section ) ) {

				settings[ section ] = deepCopy( defaults[ section ] );

			}

		}

	}

	/**
	 *  Add change listener for a section/item.  Does not remove duplicates!
	 */
	addListener( section, item, listener ) {

		if ( ! this.listeners[ section ] ) {

			this.listeners[ section ] = {};

		}

		if ( ! this.listeners[ section ][ item ] ) {

			this.listeners[ section ][ item ] = [ listener ];

		} else {

			this.listeners[ section ][ item ].push( listener );

		}

	}

	scheduleUpdate( section, item, doCallbacks ) {

		if ( ! this.updates[ section ] ) {

			this.updates[ section ] = {};

		}

		this.updates[ section ][ item ] = true;

		if ( this.callbackDisabling === 0 && ( doCallbacks || doCallbacks === undefined ) ) {

			this.fireListeners();

		}


	}

	/**
	 *  Remove change listener for section/item.
	 */
	//SSettings.prototype.removeListener( section, item, listener ) {
	//}

	/**
	 *  Fire callbacks for all registered updates.
	 */
	fireListeners() {

		let updates = this.updates;
		this.updates = {};
		for ( let section in updates ) {

			if ( ! updates.hasOwnProperty( section ) ) continue;

			for ( let item in updates[ section ] ) {

				if ( ! updates[ section ].hasOwnProperty( item ) )
					continue;

				let listeners =
					this.listeners[ section ]
						? this.listeners[ section ][ item ]
						: undefined;

				if ( listeners ) {

					let val = this.get( section, item );
					for ( var idx = 0; idx < listeners.length; idx ++ ) {

						listeners[ idx ]( val );

					}

				}

			}

		}

		if ( ! this.scriptRunning && this.render ) this.render();

	}

	get( section, item, defaultVal ) {

		var sec = this.settings[ section ];
		return sec ? sec[ item ] : defaultVal;

	}

	save() {

		if ( this.saveSettings && this.source ) {

			try {

				localStorage.setItem(
					this.source,
					JSON.stringify( this.settings ) );

			} catch ( e ) {

				console.error( e.stack );

			}

		}

	}

	set( section, item, value, doCallbacks ) {

		// Interesting, maybe valuable for debugging.
		// if ( item === 'altitude' ) {

		// 	console.log( section, item, value );

		// }

		if ( ! this.settings[ section ] ||
			 ! equal( this.settings[ section ][ item ], value ) ) {

			if ( ! this.settings[ section ] ) {

				this.settings[ section ] = {};

			}

			if ( Array.isArray( value ) &&
				 Array.isArray( this.settings[ section ][ item ] ) ) {

					 let settingArray = this.settings[ section ][ item ];
					 settingArray.length = 0;
					 for ( let idx = 0; idx < value.length; idx ++ ) {

						 settingArray.push( value[ idx ] );

					 }

			} else if ( typeof this.settings[ section ][ item ] === 'object' &&
						typeof value === 'object' ) {

				// For an object, should we copy?  This assumes that
				// existing setting has the same fields as value;
				Object.assign( this.settings[ section ][ item ], value );

			} else {

				this.settings[ section ][ item ] = value;

			}

			this.scheduleUpdate( section, item, doCallbacks );

		}

	}

	restoreDefaults( section ) {

		if ( section ) {

			if ( this.defaults.hasOwnProperty( section ) ) {

				// Set everything BUT information fields that are listed in options.
				let values;
				let options = ssettingsOptions[ section ];
				if ( options !== undefined ) {

					values = [];
					for ( let idx = 0; idx < options.length; idx ++ )
						values.push( this.settings[ section ][ options[ idx ] ] );

				}

				this.settings[ section ] = deepCopy( this.defaults[ section ] );

				if ( options !== undefined ) {

					for ( let idx = 0; idx < options.length; idx ++ )
						this.settings[ section ][ options[ idx ] ] = values[ idx ];

				}

				try {

					localStorage.setItem(
						this.source, JSON.stringify( this.settings )
					);

				} catch ( e ) {}

				this.scheduleUpdate( section, 'restore' );

			}

		} else {

			this.settings = deepCopy( this.defaults );
			try {

				localStorage.setItem(
					this.source,
					JSON.stringify( this.settings )
				);

			} catch ( e ) {}

		}

	}

	restoreOptionDefaults() {

		for ( let section in ssettingsOptions ) {

			let sectionOptions = ssettingsOptions[ section ];

			sectionOptions.forEach(
				option => {

					if ( section !== 'information' || option !== 'controlpanel' )
						this.set( section, option, defaultSettings[ section ][ option ] );

				}
			);

		}

	}

}

// Jaunt speeds
const SLOW = 0.5;
const NORMAL = 1;
const FAST = 2;
const VERY_FAST = 3;
const INSTANT = 0;


var defaultSettings = {
	general: {
		version: '3.4',
	},
	location: {
		floating: 0,
		floatModeCt: 2, // number of float modes that are enabled
		planet: 'earth',
		'location-decimals': '1',
		latitude: 0,
		longitude: 0,
		altitude: 4,
		cwp: { x: 0, y: 0, z: 0 },
		jauntSpeed: NORMAL,
		jauntAltFactor: 100,
		altBase: 'Surface',
	},
	view: {
		tracking: 'none',
		'view-decimals': '1',
		noroll: false,
		zoom: 1,
		cwq: { x: 0, y: 0, z: 0, w: 1 },
		pcq: { x: 0, y: 0, z: 0, w: 1 },
		baseTimeUpdateInterval: 1250,
		coordStyle: 'Home Planet',
	},
	time: {
		realtime: true,
		rate: 1,
		timeset: 0,
		stopped: false,
		gmt_offset: '' +
			( - Math.round( new Date().getTimezoneOffset() / 30 ) / 2 ),
		local_time: true,
		maxFps: 25,
	},
	planets: {
		planetmag: 40,
		localsystemmag: 5,
		sunmoonmag: 5,
		sunbrightness: 2,
		magstyle: 'Gradual',
		planetsize: 'Normal',
	},
	stars: {
		starbrightness: 60,
		colorlevel: 5,
	},
	information: {
		lines: true,
		labels: 'none',
		infobars: 'all',
		labelpalette: 'equispaced',
		os_controls_on: 'maybe',
		annotate: 0,
		trackball: true,
		controlpanel: false,
		crosshairs: true,
		controlstab: true,
	},
};

let ssettingsOptions = {
	location: [ 'floatModeCt', 'jauntAltFactor', 'altBase' ],
	view: [ 'coordStyle', ], //'baseTimeUpdateInterval', ],
	planets: [ 'magstyle' ],
	information: [ 'labelpalette', 'controlpanel', 'os_controls_on', ],
};

const ssettings = new SSettings( defaultSettings, 'settings' );

export default SSettings;
export { ssettings, defaultSettings };
