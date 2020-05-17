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

	static setHomePlanet( planet ) {

		Bands.bands.setPlanet( planet );
		viewer.setHomePlanet( planet );
		ssettings.set( 'location', 'planet', planet );

	}

	static setDecimals( num ) {

		ssettings.set( 'location', 'decimals', num );

	}
	static setZoom( zoom ) {

		ssettings.set( 'view', 'zoom', zoom );

		// Just use setSetting?

	}
	static setSetting( section, item, val ) {

		ssettings.set( section, item, val );

	}
	static toggleLines() {

		let linesOn = ! ssettings.get( 'decoration', 'lines' );
		ssettings.set( 'decoration', 'lines', linesOn );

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

}

export default API;
