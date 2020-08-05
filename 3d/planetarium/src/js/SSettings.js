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

function deepCopy( obj ) {

	return JSON.parse( JSON.stringify( obj ) );

}


class SSettings {

	constructor( defaults, source ) {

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
					delete settings[ section ];

				} else {

					var settingsSection = settings[ section ];
					var defaultsSection = defaults[ section ];

					if ( typeof settingsSection === 'object' &&
						 typeof defaultsSection === 'object' ) {

						// Reconcile common sections.
						this.reconcile( settingsSection, defaultsSection );

					} else if ( typeof settingsSection !== typeof defaultsSection ) {

						// type has changed - settings section must be obsolete
						settings[ section ] = deepCopy( defaultsSection );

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

	scheduleUpdate( section, item ) {

		if ( ! this.updates[ section ] ) {

			this.updates[ section ] = {};

		}

		this.updates[ section ][ item ] = true;

		// Firing listeners in a callback makes Chrome (and other
		// webkit?)  "sticky" when dragging, so just fire the
		// listeners (or actually listener).
		// Is there a better way to group updates?
		// An object set, perhaps.
		this.fireListeners();

		// if ( this.scriptRunning ) {

		// 	this.fireListeners();

		// } else {

		// 	if ( ! this.callback ) {

		// 		self = this;

		// 		this.callback = setTimeout(
		// 			() => self.fireListeners(),
		// 			1
		// 		);

		// 	}

		// }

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

		// if ( this.callback ) {

		// 	clearTimeout( this.callback );
		// 	this.callback = null;

		// }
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

	set( section, item, value ) {

		if ( ! this.settings[ section ] ||
			 this.settings[ section ][ item ] !== value ) {

			if ( ! this.settings[ section ] ) {

				this.settings[ section ] = {};

			}

			// for an object, should we copy?
			this.settings[ section ][ item ] = value;

			if ( this.source ) {

				try {

					localStorage.setItem(
						this.source,
						JSON.stringify( this.settings ) );

				} catch ( e ) {}

			}

			this.scheduleUpdate( section, item );

		}

	}

	restoreDefaults( section ) {

		if ( section ) {

			if ( this.defaults.hasOwnProperty( section ) ) {

				// Set everything BUT the colorblind palette setting
				let colorblind = undefined;
				if ( section === 'decoration' )
					colorblind = this.settings[ section ].colorblind;

				// If geolocation doesn't work,  we want lat
				// and long to stay the same.
				let latitude = undefined;
				let longitude = undefined;
				if ( section === 'location' ) {

					latitude = this.settings[ section ].latitude;
					longitude = this.settings[ section ].longitude;


				}

				this.settings[ section ] = deepCopy( this.defaults[ section ] );

				if ( section === 'decoration' )
					this.settings[ section ].colorblind = colorblind;

				if ( section === 'location' ) {

					this.settings[ section ].latitude = latitude;
					this.settings[ section ].longitude = longitude;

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

}

var defaultSettings = {
	general: {
		mode: 'sg',
		kbAccessible: false,
	},
	location: {
		'float': false,
		planet: 'earth',
		decimals: '1',
		latitude: 500,
		longitude: 500,
		'home-planet-rotation': 0,
		altitude: 1,
	},
	view: {
		tracking: 'none',
		elevation: 22,
		rotation: 0,
		declination: 0,
		rt_ascension: 0,
		roll: 0,
		zoom: 1,
		cwq: { x: 0, y: 0, z: 0, w: 1 },
		pcq: { x: 0, y: 0, z: 0, w: 1 },
	},
	decoration: {
		lines: true,
		labels: 'false',
		colorblind: false,
		'os-controls-on': true,
		directions: true,
	},
	planets: {
		planetmag: 40,
		planetcolor: 'natural',
		sunmoonmag: 5,
		sunbrightness: 3,
	},
	stars: {
		starradius: 0.6,
		starbrightness: 80,
		colorlevel: 5,
	},
	time: {
		realtime: true,
		rate: 1,
		timeset: 0,
		stopped: false,
		gmt_offset: '' +
			( - Math.round( new Date().getTimezoneOffset() / 30 ) / 2 ),
		local_time: true,
	},
};

const ssettings = new SSettings( defaultSettings, 'settings' );

export { SSettings, ssettings, defaultSettings };
