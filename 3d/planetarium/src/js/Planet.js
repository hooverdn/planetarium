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

import {
	Vector3,
	Quaternion,
} from '../../js/three.js/three.module.js';
import Utils from './Utils.js';
import { moonElements } from './MoonRealOrbit.js';

const sind = Utils.sind;
const cosd = Utils.cosd;
const degrees = Utils.degrees;

let earth;
let moon;

// Determine offsets of sky given latitude, longitude date-time.
// We should be adjusting the north pole for precession.

// Everything here should be in "mathematical" coordinates - x = to right,
// y = horizontally away, z = up.

const secsPerDay = 24 * 60 * 60;
const millisPerDay = secsPerDay * 1000;
const j2000 = new Date( '2000-01-01T11:58:55.816Z' ); // = 12:00:00.000 TDT
const j2000_millis = j2000.getTime();

// Approx conversion from TT, 64.184 seconds ahead, to UTC.
// http://njsas.org/projects/speed_of_light/roemer/tt-utc.html
const e1997_01_16_00TT =
	  new Date( '1997-01-16T00:00:00.000Z' ).getTime() - 64184;
const e1986_01_19_50TT =
	  new Date( '1986-01-19T12:00:00.000Z' ).getTime() - 64184;
const e1980_01_01_00TT =
	  new Date( '1980-01-01T00:00:00.000Z' ).getTime() - 64184;
const e1950_01_01_00TT =
	  new Date( '1957-01-01T00:00:00.000Z' ).getTime() - 64184;
// Astronomical Unit in KM.
const AU = 149597870.700;

// degrees
const j2000obliquity = 23.43928;

function julianDaysSinceEpoch( unixtime, epoch ) {

	epoch = epoch === undefined ? j2000_millis : epoch;
	const millisSinceEpoch = unixtime - epoch;

	return millisSinceEpoch / millisPerDay;

}

// possibly we should start J2000 on Jan 0 at 00:00:00.000 for this
// one instead of 11:58 on Jan 1.
const julianCenturiesSinceEpoch = function ( unixtime, epochMillis ) {

	const nj = julianDaysSinceEpoch( unixtime, epochMillis );

	// Julian centuries since epoch, 2000 - Julian year = 365.25 days.
	return nj / 36525;

};

const earth_keplerEclipticCoords = function () {

	const tmp = new Vector3();
	return function ( unixtime, T ) {

		planetObjects.earth_moon.keplerEclipticCoords( unixtime, T );
		moon.keplerEclipticCoords( unixtime, T );

		this.ecl.copy( planetObjects.earth_moon.ecl );
		tmp.copy( moon.ecl );
		this.ecl.sub( tmp.multiplyScalar( 0.0123 ) );

	};

}();

class Planet {

	constructor( planetInfoItem ) {

		Object.assign( this, planetInfoItem );
		this.radius = this.diamKM / ( 2 * AU );
		// If one of this.eqRadius1, this.eqRadius2 is defined, so
		// must be the othe.
		this.eqRadius = this.eqRadius ? this.eqRadius / AU :
			this.eqRadius1 ? this.eqRadius1 / AU : this.radius;
		this.eqRadius1 = this.eqRadius1 ? this.eqRadius1 / AU : this.eqRadius;
		this.eqRadius2 = this.eqRadius2 ? this.eqRadius2 / AU : this.eqRadius;
		this.polarRadius =
			this.polarRadius ? this.polarRadius / AU : this.radius;
		this.meanDistance *= 1000000 / AU;
		if ( this.rings ) {

			this.rings.innerRadius /= AU;
			this.rings.outerRadius /= AU;

		}
		this.ecl = new Vector3();

		// Special cases - moon orbit is relative to earth and earth is
		// computed from moon and earth_moon barycenter.
		if ( this.name === 'Moon' ) {

			moon = this;

			// Moon kepler elems are relative to earth
			moon.keplerEclipticCoords = moon_keplerEclipticCoords;
			moon.getPosition = moon_getPosition;

		} else if ( this.name === 'Earth' ) {

			earth = this;
			earth.keplerEclipticCoords = earth_keplerEclipticCoords;

		}

		if ( this.refPlane ) {

			this.refQ = new Quaternion();
			// At this level, z-axis is the vertical pole.
			// Switches to y-axis in DecoratedPlanet.updatePosition.
			this.refQ.setFromAxisAngle( Utils.zaxis, Utils.radians( this.refPlane.ra ) );

		}

	}

	getName() {

		return this.name;

	}

	getShortName() {

		return this.name;

	}

	getLongName() {

		return this.name;

	}

	solveKeplerEquation( M, e ) {

		// solve M = E - degrees(e) * sind(E)) for E, iteratively
		const e_deg = degrees( e );
		let E = M + e_deg * sind( M );

		// Avoid infinite loop on failure to converge - helps if
		// called with invalid elements.
		for ( let idx = 0; idx < 100; idx ++ ) {

			const dM = M - ( E - e_deg * sind( E ) );
			// paper has just e in the next, but that must be wrong
			const dE = dM / ( 1 - e * cosd( E ) );
			E += dE;
			if ( Math.abs( dE ) < Planet.kepler_eq_tol ) {

				break;

			}

		}

		return E;

	}


	keplerEclipticCoords( unixtime, T ) {

		if ( T === undefined ) {

			const epochMillis =
				  this.epoch === undefined ? j2000_millis : this.epoch;
			T = julianCenturiesSinceEpoch( unixtime, epochMillis );

		}
		const a = this.a_0 + this.a_dot * T;
		const e = this.e_0 + this.e_dot * T;
		const i = this.i_0 + this.i_dot * T;
		const obar = this.obar_0 + this.obar_dot * T;
		const oMega = this.oMega_0 + this.oMega_dot * T;

		const omega = obar - oMega;
		let M;
		if ( this.M_0 ) {

			M = this.M_0 + this.M_dot * T;

		} else {

			const l = this.l_0 + this.l_dot * T;
			M = l - obar;

		}
		if ( this.b ) {

			M += this.b * T * T +
				this.c * cosd( this.f * T ) + this.s * sind( this.f * T );

		}
		M %= 360;
		M = M <= - 180 ? M + 360 : M;
		M = M > 180 ? M - 360 : M;

		// sind and cosd take degrees, which I think is intended.
		const E = this.solveKeplerEquation( M, e );

		const xpr = a * ( cosd( E ) - e );
		const ypr = a * Math.sqrt( 1 - e * e ) * sind( E );

		// coords in J2000 ecliptic plane, x-axis pointing to spring equinox
		const xecl =
			( cosd( omega ) * cosd( oMega ) -
			  sind( omega ) * sind( oMega ) * cosd( i ) ) * xpr +
			( - sind( omega ) * cosd( oMega ) -
			  cosd( omega ) * sind( oMega ) * cosd( i ) ) * ypr;

		const yecl =
			( cosd( omega ) * sind( oMega ) +
			  sind( omega ) * cosd( oMega ) * cosd( i ) ) * xpr +
			( - sind( omega ) * sind( oMega ) +
			  cosd( omega ) * cosd( oMega ) * cosd( i ) ) * ypr;

		const zecl = sind( omega ) * sind( i ) * xpr +
			cosd( omega ) * sind( i ) * ypr;
		this.ecl.set( xecl, yecl, zecl );

		// rotate to node of ref plane if applicable
		if ( this.refQ ) this.ecl.applyQuaternion( this.refQ );

	}

	getPosition( unixtime, pos ) {

		if ( this === planetObjects.barycenter ) {

			planetObjects.jupiter.getPosition( unixtime, pos );
			pos.multiplyScalar( 1 / ( 1 + 1047.348644 ) );

		} else {

			this.keplerEclipticCoords( unixtime );

			pos.copy( this.ecl );

		}
		return pos;

	}

	getRotationDegrees( unixtime ) {

		if ( this.rotationRate === undefined ) return 0;

		if ( this.rotationRate === 'synchronous' ) return 'synchronous';

		const nj = julianDaysSinceEpoch( unixtime, this.epoch );
		const gmstHours = 24.06570982441908 * nj;

		return ( gmstHours * this.rotationRate +
				 this.rotationAtEpoch ) % 360;

	}

}

Planet.kepler_eq_tol = 0.000001;


// Planets:
// a in astronomical units = mean distance ctr earth to ctr sun
// Should avg of color components = albedo?
// Orbital poles from https://en.wikipedia.org/wiki/Orbital_pole

const planetInfo = {
	sun: {
		name: 'Sun',
		diamKM: 1391400,
		polarRadius: 695700,
		eqRadius: 695700,
		meanDistance: 0.0,
		color: 0xffff00,
		a_0: 0.0, a_dot: 0.0, // a
		e_0: 0.0, e_dot: 0.0, // e
		i_0: 0.0, i_dot: 0.0, // I
		l_0: 0.0, l_dot: 0.0, // L
		obar_0: 0.0, obar_dot: 0.0, // omega_bar - long. of perihelion
		oMega_0: 0.0, oMega_dot: 0.0, // Omega - long of ascending node
		b_v: 0.656,
		luminosity: 382.8e24, // Joules/sec. = watts
		celestialPole: { ra: 286.13, decl: 63.87 },
		rotationRate: 360 / ( 25.05 * 24 ),
		rotationAtEpoch: 0,

	},
	mercury: {
		name: 'Mercury',
		diamKM: 4879, // diam in km
		polarRadius: 2439.7, // km
		eqRadius: 2439.7, // km
		meanDistance: 57.9, // millions of km
		color: 0x635e58, // color in hex; albedo 0.06
		bondAlbedo: 0.068,
		// orbital elements
		a_0: 0.38709927, a_dot: 0.00000037, // a
		e_0: 0.20563593, e_dot: 0.00001906, // e
		i_0: 7.00497902, i_dot: - 0.00594749, // I
		l_0: 252.25032350, l_dot: 149472.67411175, // L
		obar_0: 77.45779628, obar_dot: 0.16047689, // omega_bar
		oMega_0: 48.33076593, oMega_dot: - 0.12534081, // Omega
		// rotation
		celestialPole: { ra: 281.01, decl: 61.41 },
		rotationRate: 360 / 1407.6,
		rotationAtEpoch: 0,
	},
	venus: {
		name: 'Venus',
		diamKM: 12104, // diam in km
		polarRadius: 6051.8,
		eqRadius: 6051.8,
		meanDistance: 108.2, // millions of km
		color: 0xf9d77d, // color in hex; albedo 0.75
		bondAlbedo: 0.77,
		a_0: 0.72333566, a_dot: 0.00000390, // a
		e_0: 0.00677672, e_dot: - 0.00004107, // e
		i_0: 3.39467605, i_dot: - 0.00078890, // I
		l_0: 181.97909950, l_dot: 58517.81538729, // L
		obar_0: 131.60246718, obar_dot: 0.00268329, // omega_bar149597870.700
		oMega_0: 76.67984255, oMega_dot: - 0.27769418, // Omega
		// rotation
		celestialPole: { ra: 272.76, decl: 67.16 },
		rotationRate: - 360 / 5832.5,
		rotationAtEpoch: 0,
	},
	earth: {
		name: 'Earth',
		diamKM: 12756, // diameter in km
		polarRadius: 6356.752,
		eqRadius: 6378.137,
		meanDistance: 149.6, // millions of km
		color: 0x151d65, //0x6b7084, color in hex; est. albedo 0.30
		bondAlbedo: 0.306,
		// orbital elements undefined
		// rotation
		celestialPole: { ra: 0, decl: 90 }, //     celestial north pole, degrees
		rotationRate: 15, //                       degrees per earth hour
		// initial rotation at epoch
		rotationAtEpoch: 18.697374558 * 15 - 0.2682,
	},
	mars: {
		name: 'Mars',
		polarRadius: 3376.2,
		eqRadius: 3396.2,
		diamKM: 6792, // diameter in km
		meanDistance: 227.9, // millions of km
		color: 0x795b34, // color in hex, albedo 0.12
		bondAlbedo: 0.250,
		a_0: 1.52371034, a_dot: 0.00001847, // a
		e_0: 0.09339410, e_dot: 0.00007882, // e
		i_0: 1.84969142, i_dot: - 0.00813131, // I
		l_0: - 4.55343205, l_dot: 19140.30268499, // L
		obar_0: - 23.94362959, obar_dot: 0.44441088, // omega_bar
		oMega_0: 49.55953891, oMega_dot: - 0.29257343, // Omega
		// rotation
		celestialPole: { ra: 317.68, decl: 52.89 },
		rotationRate: 360 / 24.6,
		rotationAtEpoch: 0,
	},

	// Don't need extra fields for now, since
	// we are just using Table 2, valid 1800-2050.
	jupiter: {
		name: 'Jupiter',
		diamKM: 142984, // diameter in km
		polarRadius: 66854,
		eqRadius: 71492,
		meanDistance: 778.6, // millions of km
		color: 0xc84b90, // color in hex, albedo 0.52
		bondAlbedo: 0.343,
		a_0: 5.20288700, a_dot: - 0.00011607, // a
		e_0: 0.04838624, e_dot: - 0.00013253, // e
		i_0: 1.30439695, i_dot: - 0.00183714, // I
		l_0: 34.39644051, l_dot: 3034.74612775, // L
		obar_0: 14.72847983, obar_dot: 0.21252668, // omega_bar
		oMega_0: 100.47390909, oMega_dot: 0.20469106, // Omega
		b: - 0.00012452, // b
		c: 0.06064060, // c
		s: - 0.35635438, // s
		f: 38.35125000, // f
		// rotation
		celestialPole: { ra: 268.06, decl: 64.50 },
		rotationRate: 360 / 9.9,
		rotationAtEpoch: 0,
	},
	saturn: {
		name: 'Saturn',
		diamKM: 120536, // diameter in km
		polarRadius: 54364,
		eqRadius: 60268,
		meanDistance: 1433.5, // millions of km
		color: 0xb89f76, // color in hex; albedo 0.47
		bondAlbedo: 0.342,
		a_0: 9.53667594, a_dot: - 0.00125060, // a
		e_0: 0.05386179, e_dot: - 0.00050991, // e
		i_0: 2.48599187, i_dot: 0.00193609, // I
		l_0: 49.95424423, l_dot: 1222.49362201, // L
		obar_0: 92.59887831, obar_dot: - 0.41897216, // omega_bar
		oMega_0: 113.66242448, oMega_dot: - 0.28867794, // Omega
		// rotation
		celestialPole: { ra: 40.60, decl: 83.54 },
		rotationRate: 360 / 10.7,
		rotationAtEpoch: 0,
		rings: { innerRadius: 74500, outerRadius: 140040 /* F-ring */}, // in KM, adjusted
		// rings: { innerRadius: 74500, outerRadius: 140220 /* F-ring */}, // in KM
	},
	uranus: {
		name: 'Uranus',
		diamKM: 50724, // volumetric mean diameter in km
		polarRadius: 24973,
		eqRadius: 25559,
		meanDistance: 2872.5, // millions of km
		color: 0x0087d5, // from http://maps.jpl.nasa.gov/uranus.html
		bondAlbedo: 0.300,
		a_0: 19.18916464, a_dot: - 0.00196176, // a
		e_0: 0.04725744, e_dot: 0.00004397, // e
		i_0: 0.77263783, i_dot: - 0.00242939, // I
		l_0: 313.23810451, l_dot: 428.48202785, // L
		obar_0: 170.95427630, obar_dot: 0.40805281, // omega_bar
		oMega_0: 74.01692503, oMega_dot: 0.04240589, // Omega
		// rotation
		celestialPole: { ra: 257.31, decl: - 15.18 },
		rotationRate: - 360 / 17.2,
		rotationAtEpoch: 0,
		rings: { innerRadius: 26839.6, outerRadius: 51197.2 /* 51245.4*/ }, // epsilon
		// ring + avg(?) width//97700 }, // in KM
	},
	neptune: {
		name: 'Neptune',
		diamKM: 49266, // volumetric mean diameter in km
		polarRadius: 24341,
		eqRadius: 24764,
		meanDistance: 4495.1, // millions of km
		color: 0x2fa0ff,
		bondAlbedo: 0.290,
		a_0: 30.06992276, a_dot: 0.00026291, // a
		e_0: 0.00859048, e_dot: 0.00005105, // e
		i_0: 1.77004347, i_dot: 0.00035372, // I
		l_0: - 55.12002969, l_dot: 218.45945325, // L
		obar_0: 44.96476227, obar_dot: - 0.32241464, // omega_bar
		oMega_0: 131.78422574, oMega_dot: - 0.00508664, // Omega
		// rotation
		celestialPole: { ra: 299.36, decl: 43.46 },
		rotationRate: 360 / 16.1,
		rotationAtEpoch: 0,
	},
	barycenter: { // of solar system
		pseudoplanet: true,
		name: 'Barycenter',
		diamKM: 1391400,
		polarRadius: 695700,
		eqRadius: 695700,
		color: 0x00000000,
		a_0: 0.0, a_dot: 0.0, // a
		e_0: 0.04838624, e_dot: - 0.00013253, // e
		i_0: 1.30439695, i_dot: - 0.00183714, // I
		l_0: 34.39644051, l_dot: 3034.74612775, // L
		obar_0: 14.72847983, obar_dot: 0.21252668, // omega_bar
		oMega_0: 100.47390909, oMega_dot: 0.20469106, // Omega
		b: - 0.00012452, // b
		c: 0.06064060, // c
		s: - 0.35635438, // s
		f: 38.35125000, // f
		luminosity: 0, // Joules/sec. = watts
		rotationRate: 0,
		rotationAtEpoch: 0,

	},
	moon: {
		name: 'Moon',
		diamKM: 3474,
		polarRadius: 1736.0,
		eqRadius: 1738.1,
		meanDistance: 149.6, // millions of km
		color: 0x251e25,
		bondAlbedo: 0.11,
		// rotation
		celestialPole: { ra: 270, decl: 66 + 33 / 60 + 33.55 / 3600 },
		// added empirical correction term because I can't get actual
		// synchronous rotation to work
		rotationRate: 'synchronous', //360 / 655.719864 - 360 / ( 28 * 365.2425 * 24 ),
		rotationAtEpoch: 0,
	},
	earth_moon: { // barycenter
		pseudoplanet: true,
		name: 'Earth-Moon',
		diamKM: 12756, // diameter in km
		meanDistance: 149.6, // millions of km
		color: 0x6b7084, // color in hex; est. albedo 0.30
		a_0: 1.00000261, a_dot: 0.00000562, // a
		e_0: 0.01671123, e_dot: - 0.00004392, // e
		i_0: - 0.00001531, i_dot: - 0.01294668, // I
		l_0: 100.46457166, l_dot: 35999.37244981, // L
		obar_0: 102.93768193, obar_dot: 0.32327364, // omega_bar
		oMega_0: 0.0, oMega_dot: 0.0 // Omega
	},

};

// https://ssd.jpl.nasa.gov/?sat_elem
let moonInfo = {
	phobos: {
		planet: 'mars',
		name: 'Phobos',
		diamKM: 10.2 * 2,
		eqRadius1: 13.0,
		eqRadius2: 11.4,
		polarRadius: 9.1,
		meanDistance: 227.9, // millions of km
		color: 0xff0000,
		epoch: e1950_01_01_00TT,
		a_0: 9376 / AU, a_dot: 0,
		e_0: 0.0151, e_dot: 0,
		obar_0: 150.057, obar_dot: 360000000 / 11316,
		M_0: 91.059, M_dot: 1128.8447569 * 36525,
		i_0: 1.075, i_dot: 0,
		oMega_0: 207.784, oMega_dot: 360000000 / 22617,
		refPlane: { ra: 317.671, decl: 52.893 },
		celestialPole: { ra: 317.671, decl: 52.893 },
		rotationRate: 'synchronous', //1128.8447569 / 24, // synchronous
		rotationAtEpoch: 270,
	},
	deimos: {
		planet: 'mars',
		name: 'Deimos',
		diamKM: 6.2 * 2,
		eqRadius1: 7.8,
		eqRadius2: 6.0,
		polarRadius: 5.1,
		meanDistance: 227.9, // millions of km
		color: 0x00ff00,
		epoch: e1950_01_01_00TT,
		a_0: 23458 / AU, a_dot: 0,
		e_0: 0.0002, e_dot: 0,
		obar_0: 260.729, obar_dot: 36000 / 27.3703,
		M_0: 325.329, M_dot: 285.1618790 * 36525,
		i_0: 1.788, i_dot: 0,
		oMega_0: 24.525, oMega_dot: 360000000 / 545367,
		refPlane: { ra: 316.657, decl: 53.529 },
		celestialPole: { ra: 317.671, decl: 52.893 },
		rotationRate: 'synchronous', //285.1618790 / 24, // synchronous
		rotationAtEpoch: 270, //- 19.41,
	},
	io: {
		planet: 'jupiter',
		name: 'Io',
		diamKM: 1821.5 * 2,
		meanDistance: 778.6, // millions of km, same as jupiter
		color: 0xff0000,
		epoch: e1997_01_16_00TT,
		a_0: 421800 / AU, a_dot: 0,
		e_0: 0.0041, e_dot: 0,
		obar_0: 84.129, obar_dot: 36000000 / 1625,
		M_0: 342.021, M_dot: 203.4889583 * 36525,
		i_0: 0.036, i_dot: 0,
		oMega_0: 43.977, oMega_dot: 36000000 / 7420,
		refPlane: { ra: 268.057, decl: 64.495 },
		celestialPole: { ra: 268.057, decl: 64.495 },
		rotationRate: 'synchronous', //203.4889583 / 24, // synchronous
		rotationAtEpoch: 270,
	},
	europa: {
		planet: 'jupiter',
		name: 'Europa',
		diamKM: 1560.8 * 2,
		meanDistance: 778.6, // millions of km, same as jupiter
		color: 0x00ff00,
		epoch: e1997_01_16_00TT,
		a_0: 671100 / AU, a_dot: 0,
		e_0: 0.0094, e_dot: 0,
		obar_0: 88.970, obar_dot: 36000000 / 1394,
		M_0: 171.016, M_dot: 101.3747242 * 36525,
		i_0: 0.466, i_dot: 0,
		oMega_0: 219.106, oMega_dot: 36000000 / 30184,
		refPlane: { ra: 268.084, decl: 64.506 },
		celestialPole: { ra: 268.084, decl: 64.506 },
		rotationRate: 'synchronous', //101.3747242 / 24, // synchronous
		rotationAtEpoch: 0,
	},
	ganymede: {
		planet: 'jupiter',
		name: 'Ganymede',
		diamKM: 2631.2 * 2,
		meanDistance: 778.6, // millions of km, same as jupiter
		color: 0x0000ff,
		epoch: e1997_01_16_00TT,
		a_0: 1070400 / AU, a_dot: 0,
		e_0: 0.0013, e_dot: 0,
		obar_0: 192.417, obar_dot: 36000000 / 63549,
		M_0: 317.540, M_dot: 50.3176072 * 36525,
		i_0: 0.177, i_dot: 0,
		oMega_0: 63.552, oMega_dot: 36000000 / 132654,
		refPlane: { ra: 268.168, decl: 64.543 },
		celestialPole: { ra: 268.168, decl: 64.543 },
		rotationRate: 'synchronous', //50.3176072 / 24, // synchronous
		rotationAtEpoch: 0,
	},
	callisto: {
		planet: 'jupiter',
		name: 'Callisto',
		diamKM: 2410.3 * 2,
		meanDistance: 778.6, // millions of km, same as jupiter
		color: 0xffff00,
		epoch: e1997_01_16_00TT,
		a_0: 1882700 / AU, a_dot: 0,
		e_0: 0.0074, e_dot: 0,
		obar_0: 52.643, obar_dot: 36000000 / 205750,
		M_0: 181.408, M_dot: 21.5710728 * 36525,
		i_0: 0.192, i_dot: 0,
		oMega_0: 298.848, oMega_dot: 36000000 / 338820,
		refPlane: { ra: 268.639, decl: 64.749 },
		celestialPole: { ra: 268.639, decl: 64.749 },
		rotationRate: 'synchronous', //21.5710728 / 24, // synchronous
		rotationAtEpoch: 0,
	},
	// amalthea: {
	// 	planet: 'jupiter',
	// 	name: 'Amalthea',
	// 	diamKM: 87 * 2,
	// 	meanDistance: 778.6, // millions of km, same as jupiter
	// 	color: 0xffff00,
	// 	epoch: e1997_01_16_00TT,
	// 	a_0: 181400 / AU, a_dot: 0,
	// 	e_0: 0.0032, e_dot: 0,
	// 	i_0: 0.380, i_dot: 0,
	// 	M_0: 185.194, M_dot: 722.6317143 * 36525,
	// 	obar_0: 155.873, obar_dot: 36000000 / 196,
	// 	oMega_0: 108.946, oMega_dot: 36000000 / 393,
	// 	refPlane: { ra: 268.057, decl: 64.495 },
	// 	celestialPole: { ra: 268.639, decl: 64.749 },
	// 	rotationRate: 'synchronous', //15000 / 498, // synchronous
	// 	rotationAtEpoch: 0,
	// },
	titan: {
		planet: 'saturn',
		name: 'Titan',
		diamKM: 2575 * 2,
		meanDistance: 1433.5, // millions of km
		color: 0x7f7f7f,
		epoch: j2000_millis,
		a_0: 1221865 / AU, a_dot: 0,
		e_0: 0.0288, e_dot: 0,
		obar_0: 180.532, obar_dot: 3600000 / 35212,
		M_0: 163.310, M_dot: 22.5769756 * 36525,
		i_0: 0.306, i_dot: 0,
		oMega_0: 28.060, oMega_dot: 3600000 / 70460,
		refPlane: { ra: 36.214, decl: 83.949 },
		celestialPole: { ra: 36.214, decl: 83.949 },
		rotationRate: 'synchronous', //22.5769756 / 24, // synchronous
		rotationAtEpoch: 0,
	},
	rhea: {
		planet: 'saturn',
		name: 'Rhea',
		diamKM: 763 * 2,
		eqRadius1: 765,
		eqRadius2: 763,
		polarRadius: 762,
		meanDistance: 1433.5, // millions of km
		color: 0x7f7f7f,
		epoch: j2000_millis,
		a_0: 527068 / AU, a_dot: 0,
		e_0: 0.0002, e_dot: 0,
		obar_0: 241.619, obar_dot: 36000000 / 17939,
		M_0: 179.781, M_dot: 79.6900459 * 36525,
		i_0: 0.333, i_dot: 0,
		oMega_0: 351.042, oMega_dot: 36000000 / 35832,
		refPlane: { ra: 40.328, decl: 83.559 },
		celestialPole: { ra: 40.328, decl: 83.559 },
		rotationRate: 'synchronous', //79.6900459 / 24, // synchronous
		rotationAtEpoch: 0,
	},
	tethys: {
		planet: 'saturn',
		name: 'Tethys',
		diamKM: 530 * 2,
		eqRadius1: 538,
		eqRadius2: 528,
		polarRadius: 526,
		meanDistance: 1433.5, // millions of km
		color: 0x7f7f7f,
		epoch: j2000_millis,
		a_0: 294672 / AU, a_dot: 0,
		e_0: 0.0001, e_dot: 0,
		obar_0: 45.202, obar_dot: 3600000 / 249,
		M_0: 243.367, M_dot: 190.6979109 * 36525,
		i_0: 1.091, i_dot: 0,
		oMega_0: 259.842, oMega_dot: 36000000 / 4982,
		refPlane: { ra: 40.578, decl: 83.537 },
		celestialPole: { ra: 40.578, decl: 83.537 },
		rotationRate: 'synchronous', //190.6979109 / 24, // synchronous
		rotationAtEpoch: 0,
	},
	dione: {
		planet: 'saturn',
		name: 'Dione',
		diamKM: 561.5 * 2,
		eqRadius1: 563,
		eqRadius2: 561,
		polarRadius: 560,
		meanDistance: 1433.5, // millions of km
		color: 0x7f7f7f,
		epoch: j2000_millis,
		a_0: 377415 / AU, a_dot: 0,
		e_0: 0.0022, e_dot: 0,
		obar_0: 284.315, obar_dot: 36000000 / 5852,
		M_0: 322.232, M_dot: 131.5349307 * 36525,
		i_0: 0.028, i_dot: 0,
		oMega_0: 290.415, oMega_dot: 36000000 / 11709,
		refPlane: { ra: 40.544, decl: 83.540 },
		celestialPole: { ra: 40.544, decl: 83.540 },
		rotationRate: 'synchronous', //131.5349307 / 24, // synchronous
		rotationAtEpoch: 0,
	},
	iapetus: {
		planet: 'saturn',
		name: 'Iapetus',
		diamKM: 734 * 2,
		eqRadius: 746,
		polarRadius: 712,
		meanDistance: 1433.5, // millions of km
		color: 0x7f7f7f,
		epoch: j2000_millis,
		a_0: 3560854 / AU, a_dot: 0,
		e_0: 0.0293, e_dot: 0,
		obar_0: 271.606, obar_dot: 3600000 / 167669,
		M_0: 201.789, M_dot: 4.5379416 * 36525,
		i_0: 8.298, i_dot: 0,
		oMega_0: 81.105, oMega_dot: 3600000 / 343873,
		refPlane: { ra: 284.715, decl: 78.749 },
		celestialPole: { ra: 284.715, decl: 78.749 },
		rotationRate: 'synchronous', //4.5379416 / 24, // synchronous
		rotationAtEpoch: 0,
	},
	enceladus: {
		planet: 'saturn',
		name: 'Enceladus',
		diamKM: 252 * 2,
		eqRadius1: 257,
		eqRadius2: 251,
		polarRadius: 248,
		meanDistance: 1433.5, // millions of km
		color: 0x7f7f7f,
		epoch: j2000_millis,
		a_0: 238042 / AU, a_dot: 0,
		e_0: 0.0, e_dot: 0,
		obar_0: 0.076, obar_dot: 36000000 / 1184,
		M_0: 199.686, M_dot: 262.7318978 * 36525,
		i_0: 0.003, i_dot: 0,
		oMega_0: 342.507, oMega_dot: 3600000 / 236,
		refPlane: { ra: 40.586, decl: 83.536 },
		celestialPole: { ra: 40.586, decl: 83.536 },
		rotationRate: 'synchronous', //262.7318978 / 24, // synchronous
		rotationAtEpoch: 0,
	},
	// methone: {
	// 	planet: 'saturn',
	// 	name: 'Methone',
	// 	diamKM: 1.6 * 2,
	// 	meanDistance: 1433.5, // millions of km
	// 	color: 0x7f7f7f,
	// 	epoch: j2000_millis,
	// 	a_0: 194402 / AU, a_dot: 0,
	// 	e_0: 0.0, e_dot: 0,
	// 	i_0: 0.013, i_dot: 0,
	// 	M_0: 71.189, M_dot: 356.5949252 * 36525,
	// 	obar_0: 134.636, obar_dot: 36000000 / 250,
	// 	oMega_0: 313.562, oMega_dot: 3600000 / 1158,
	// 	refPlane: { ra: 40.589, decl: 83.536 },
	// 	celestialPole: { ra: 40.586, decl: 83.536 },
	// 	rotationRate: 'synchronous', //262.7318978 / 24, // synchronous
	// 	rotationAtEpoch: 0,
	// },
	mimas: {
		planet: 'saturn',
		name: 'Mimas',
		diamKM: 197 * 2,
		eqRadius1: 208,
		eqRadius2: 197,
		polarRadius: 191,
		meanDistance: 1433.5, // millions of km
		color: 0x7f7f7f,
		epoch: j2000_millis,
		a_0: 185539 / AU, a_dot: 0,
		e_0: 0.0196, e_dot: 0,
		obar_0: 332.499, obar_dot: 36000000 / 493,
		M_0: 14.848, M_dot: 381.9944948 * 36525,
		i_0: 1.574, i_dot: 0,
		oMega_0: 173.027, oMega_dot: 36000000 / 986,
		refPlane: { ra: 40.589, decl: 83.536 },
		celestialPole: { ra: 40.586, decl: 83.536 },
		rotationRate: 'synchronous', //262.7318978 / 24, // synchronous
		rotationAtEpoch: 0,
	},
	// anthe: {
	// 	planet: 'saturn',
	// 	name: 'Anthe',
	// 	diamKM: 1 * 2,
	// 	meanDistance: 1433.5, // millions of km
	// 	color: 0x7f7f7f,
	// 	epoch: j2000_millis,
	// 	a_0: 196888 / AU, a_dot: 0,
	// 	e_0: 0.0011, e_dot: 0,
	// 	i_0: 0.015, i_dot: 0,
	// 	M_0: 190.473, M_dot: 347.3587167 * 36525,
	// 	obar_0: 138.902, obar_dot: 36000000 / 942,
	// 	oMega_0: 287.852, oMega_dot: 3600000 / 1232,
	// 	refPlane: { ra: 40.583, decl: 83.537 },
	// 	celestialPole: { ra: 40.583, decl: 83.537 },
	// 	rotationRate: 'synchronous', //262.7318978 / 24, // synchronous
	// 	rotationAtEpoch: 0,
	// },
	// pallene: {
	// 	planet: 'saturn',
	// 	name: 'Pallene',
	// 	diamKM: 2.6 * 2,
	// 	eqRadius1: 2.9,
	// 	eqRadius2: 2.8,
	// 	polarRadius: 2.0,
	// 	meanDistance: 1433.5, // millions of km
	// 	color: 0x7f7f7f,
	// 	epoch: j2000_millis,
	// 	a_0: 212282 / AU, a_dot: 0,
	// 	e_0: 0.0040, e_dot: 0,
	// 	i_0: 0.013, i_dot: 0,
	// 	M_0: 134.636, M_dot: 312.0270737 * 36525,
	// 	obar_0: 16.074, obar_dot: 36000000 / 862,
	// 	oMega_0: 123.180, oMega_dot: 3600000 / 1899,
	// 	refPlane: { ra: 40.579, decl: 83.537 },
	// 	celestialPole: { ra: 40.579, decl: 83.537 },
	// 	rotationRate: 'synchronous', //262.7318978 / 24, // synchronous
	// 	rotationAtEpoch: 0,
	// },
	atlas: {
		planet: 'saturn',
		name: 'Atlas',
		diamKM: 16 * 2,
		eqRadius1: 20,
		eqRadius2: 18,
		polarRadius: 9,
		meanDistance: 1433.5, // millions of km
		color: 0x7f7f7f,
		epoch: j2000_millis,
		a_0: 137774 / AU, a_dot: 0,
		e_0: 0.0011, e_dot: 0,
		obar_0: 210.851, obar_dot: 36000000 / 171,
		M_0: 283.282, M_dot: 598.3147505 * 36525,
		i_0: 0.003, i_dot: 0,
		oMega_0: 236.422, oMega_dot: 36000000 / 344,
		refPlane: { ra: 40.585, decl: 83.538 },
		celestialPole: { ra: 40.583, decl: 83.538 },
		rotationRate: 'synchronous', //262.7318978 / 24, // synchronous
		rotationAtEpoch: 0,
	},
	daphnis: {
		planet: 'saturn',
		name: 'Daphnis',
		diamKM: 3.8 * 2,
		eqRadius1: 4.3,
		eqRadius2: 4.1,
		polarRadius: 3.2,
		meanDistance: 1433.5, // millions of km
		color: 0x7f7f7f,
		epoch: j2000_millis,
		a_0: 136504 / AU, a_dot: 0,
		e_0: 0.0000, e_dot: 0,
		obar_0: 266.931, obar_dot: 36000000 / 166,
		M_0: 113.790, M_dot: 605.9791512 * 36525,
		i_0: 0.003, i_dot: 0,
		oMega_0: 132.867, oMega_dot: 36000000 / 334,
		refPlane: { ra: 40.583, decl: 83.538 },
		celestialPole: { ra: 40.583, decl: 83.538 },
		rotationRate: 'synchronous', //262.7318978 / 24, // synchronous
		rotationAtEpoch: 0,
	},
	pan: {
		planet: 'saturn',
		name: 'Pan',
		diamKM: 14 * 2,
		eqRadius1: 17,
		eqRadius2: 16,
		polarRadius: 10,
		meanDistance: 1433.5, // millions of km
		color: 0x7f7f7f,
		epoch: j2000_millis,
		//a_0: 133585 / AU, a_dot: 0,
		a_0: 133770 / AU, a_dot: 0, // adjusted
		e_0: 0.0000, e_dot: 0,
		obar_0: 103.331, obar_dot: 36000000 / 154,
		M_0: 351.187, M_dot: 626.0317341 * 36525,
		i_0: 0.000, i_dot: 0,
		oMega_0: 52.076, oMega_dot: 36000000 / 309,
		refPlane: { ra: 40.583, decl: 83.538 },
		celestialPole: { ra: 40.583, decl: 83.538 },
		rotationRate: 'synchronous', //262.7318978 / 24, // synchronous
		rotationAtEpoch: 0,
	},
	prometheus: {
		planet: 'saturn',
		name: 'Prometheus',
		diamKM: 45 * 2,
		eqRadius1: 68,
		eqRadius2: 40,
		polarRadius: 30,
		meanDistance: 1433.5, // millions of km
		color: 0x7f7f7f,
		epoch: j2000_millis,
		a_0: 139429 / AU, a_dot: 0,
		e_0: 0.0022, e_dot: 0,
		obar_0: 37.514, obar_dot: 36000000 / 179,
		M_0: 96.886, M_dot: 587.2860142 * 36525,
		i_0: 0.007, i_dot: 0,
		oMega_0: 319.176, oMega_dot: 36000000 / 359,
		refPlane: { ra: 40.585, decl: 83.538 },
		celestialPole: { ra: 40.585, decl: 83.538 },
		rotationRate: 'synchronous', //262.7318978 / 24, // synchronous
		rotationAtEpoch: 0,
	},
	pandora: {
		planet: 'saturn',
		name: 'Pandora',
		diamKM: 42 * 2,
		eqRadius1: 52,
		eqRadius2: 41,
		polarRadius: 32,
		meanDistance: 1433.5, // millions of km
		color: 0x7f7f7f,
		epoch: j2000_millis,
		a_0: 141810 / AU, a_dot: 0,
		e_0: 0.0042, e_dot: 0,
		obar_0: 66.248, obar_dot: 36000000 / 190,
		M_0: 125.112, M_dot: 572.7878754 * 36525,
		i_0: 0.000, i_dot: 0,
		oMega_0: 147.272, oMega_dot: 36000000 / 381,
		refPlane: { ra: 40.585, decl: 83.538 },
		celestialPole: { ra: 40.585, decl: 83.538 },
		rotationRate: 'synchronous', //262.7318978 / 24, // synchronous
		rotationAtEpoch: 0,
	},
	janus: {
		planet: 'saturn',
		name: 'Janus',
		diamKM: 87 * 2,
		eqRadius1: 102,
		eqRadius2: 93,
		polarRadius: 76,
		meanDistance: 1433.5, // millions of km
		color: 0x7f7f7f,
		epoch: j2000_millis,
		a_0: 151450 / AU, a_dot: 0,
		e_0: 0.0098, e_dot: 0,
		obar_0: 16.012, obar_dot: 36000000 / 240,
		M_0: 17.342, M_dot: 518.3431513 * 36525,
		i_0: 0.165, i_dot: 0,
		oMega_0: 154.175, oMega_dot: 36000000 / 482,
		refPlane: { ra: 40.585, decl: 83.538 },
		celestialPole: { ra: 40.585, decl: 83.538 },
		rotationRate: 'synchronous', //262.7318978 / 24, // synchronous
		rotationAtEpoch: 0,
	},
	epimetheus: {
		planet: 'saturn',
		name: 'Epimetheus',
		diamKM: 58 * 2,
		eqRadius1: 65,
		eqRadius2: 57,
		polarRadius: 53,
		meanDistance: 1433.5, // millions of km
		color: 0x7f7f7f,
		epoch: j2000_millis,
		a_0: 151450 / AU, a_dot: 0,
		e_0: 0.0161, e_dot: 0,
		obar_0: 88.975, obar_dot: 36000000 / 240,
		M_0: 80.377, M_dot: 518.0979676 * 36525,
		i_0: 0.353, i_dot: 0,
		oMega_0: 192.762, oMega_dot: 36000000 / 482,
		refPlane: { ra: 40.585, decl: 83.538 },
		celestialPole: { ra: 40.585, decl: 83.538 },
		rotationRate: 'synchronous', //262.7318978 / 24, // synchronous
		rotationAtEpoch: 0,
	},
	miranda: {
		planet: 'uranus',
		name: 'Miranda',
		diamKM: 235 * 2,
		eqRadius1: 240,
		eqRadius2: 234.2,
		polarRadius: 232.9,
		meanDistance: 2872.5, // millions of km
		color: 0x7f7f7f,
		epoch: e1980_01_01_00TT,
		a_0: 129900 / AU, a_dot: 0,
		e_0: 0.0013, e_dot: 0,
		obar_0: 68.312, obar_dot: 36000000 / 8913,
		M_0: 311.330, M_dot: 254.6906576 * 36525,
		i_0: 4.338, i_dot: 0,
		oMega_0: 326.438, oMega_dot: 36000000 / 17727,
		// refPlane: { ra: 284.715, decl: 78.749 }, // Uranus's equatorial plane
		celestialPole: { ra: 257.31, decl: - 15.18 }, // same as Uranus
		rotationRate: 'synchronous', //254.6906576 / 24, // synchronous
		rotationAtEpoch: 0,
	},
	ariel: {
		planet: 'uranus',
		name: 'Ariel',
		diamKM: 578 * 2,
		eqRadius1: 581.1,
		eqRadius2: 577.9,
		polarRadius: 577.7,
		meanDistance: 2872.5, // millions of km
		color: 0x7f7f7f,
		epoch: e1980_01_01_00TT,
		a_0: 190900 / AU, a_dot: 0,
		e_0: 0.0012, e_dot: 0,
		obar_0: 115.349, obar_dot: 36000000 / 28788,
		M_0: 39.481, M_dot: 142.8356579 * 36525,
		i_0: 0.041, i_dot: 0,
		oMega_0: 22.394, oMega_dot: 36000000 / 57248,
		celestialPole: { ra: 257.31, decl: - 15.18 }, // same as Uranus
		rotationRate: 'synchronous', //142.8356579 / 24, // synchronous
		rotationAtEpoch: 0,
	},
	umbriel: {
		planet: 'uranus',
		name: 'Umbriel',
		diamKM: 584.7 * 2,
		meanDistance: 2872.5, // millions of km
		color: 0x7f7f7f,
		epoch: e1980_01_01_00TT,
		a_0: 266000 / AU, a_dot: 0,
		e_0: 0.0039, e_dot: 0,
		obar_0: 84.709, obar_dot: 36000000 / 63146,
		M_0: 12.469, M_dot: 86.8688879 * 36525,
		i_0: 0.128, i_dot: 0,
		oMega_0: 33.485, oMega_dot: 36000000 / 126951,
		celestialPole: { ra: 257.31, decl: - 15.18 }, // same as Uranus
		rotationRate: 'synchronous', //86.8688879 / 24, // synchronous
		rotationAtEpoch: 0,
	},
	titania: {
		planet: 'uranus',
		name: 'Titania',
		diamKM: 788.9 * 2,
		meanDistance: 2872.5, // millions of km
		color: 0x7f7f7f,
		epoch: e1980_01_01_00TT,
		a_0: 436300 / AU, a_dot: 0,
		e_0: 0.0011, e_dot: 0,
		obar_0: 284.400, obar_dot: 36000000 / 161525,
		M_0: 24.614, M_dot: 41.3514246 * 36525,
		i_0: 0.079, i_dot: 0,
		oMega_0: 99.771, oMega_dot: 36000000 / 195369,
		celestialPole: { ra: 257.31, decl: - 15.18 }, // same as Uranus
		rotationRate: 'synchronous', //41.3514246 / 24, // synchronous
		rotationAtEpoch: 0,
	},
	oberon: {
		planet: 'uranus',
		name: 'Oberon',
		diamKM: 761.4 * 2,
		meanDistance: 2872.5, // millions of km
		color: 0x7f7f7f,
		epoch: e1980_01_01_00TT,
		a_0: 583500 / AU, a_dot: 0,
		e_0: 0.0014, e_dot: 0,
		obar_0: 104.400, obar_dot: 36000000 / 161520,
		M_0: 283.088, M_dot: 26.7394888 * 36525,
		i_0: 0.068, i_dot: 0,
		oMega_0: 279.771, oMega_dot: 36000000 / 195370,
		celestialPole: { ra: 257.31, decl: - 15.18 }, // same as Uranus
		rotationRate: 'synchronous', //26.7394888 / 24, // synchronous
		rotationAtEpoch: 0,
	},
	cordelia: {
		planet: 'uranus',
		name: 'Cordelia',
		diamKM: 20 * 2,
		meanDistance: 2872.5, // millions of km
		color: 0x7f7f7f,
		epoch: e1986_01_19_50TT,
		a_0: 49800 / AU, a_dot: 0,
		e_0: 0.0003, e_dot: 0,
		obar_0: 136.827, obar_dot: 36000000 / 328,
		M_0: 254.805, M_dot: 1074.5183162 * 36525,
		i_0: 0.085, i_dot: 0,
		oMega_0: 38.374, oMega_dot: 36000000 / 657,
		celestialPole: { ra: 257.31, decl: - 15.18 }, // same as Uranus
		rotationRate: 'synchronous', //26.7394888 / 24, // synchronous
		rotationAtEpoch: 0,
	},
	ophelia: {
		planet: 'uranus',
		name: 'Ophelia',
		diamKM: 21 * 2,
		meanDistance: 2872.5, // millions of km
		color: 0x7f7f7f,
		epoch: e1986_01_19_50TT,
		a_0: 53800 / AU, a_dot: 0,
		e_0: 0.0099, e_dot: 0,
		obar_0: 17.761, obar_dot: 36000000 / 376,
		M_0: 116.259, M_dot: 956.4283330 * 36525,
		i_0: 0.104, i_dot: 0,
		oMega_0: 164.048, oMega_dot: 36000000 / 862,
		celestialPole: { ra: 257.31, decl: - 15.18 }, // same as Uranus
		rotationRate: 'synchronous', //26.7394888 / 24, // synchronous
		rotationAtEpoch: 0,
	},
	margaret: {
		planet: 'uranus',
		name: 'Margaret',
		diamKM: 10 * 2,
		meanDistance: 2872.5, // millions of km
		color: 0x7f7f7f,
		epoch: e1986_01_19_50TT,
		a_0: 14146700 / AU, a_dot: 0,
		e_0: 0.6772, e_dot: 0,
		obar_0: 90.017, obar_dot: 36000000 / 12057739220,
		M_0: 122.187, M_dot: 0.2167366 * 36525,
		i_0: 57.367, i_dot: 0,
		oMega_0: 7.067, oMega_dot: 36000000 / 987.080,
		celestialPole: { ra: 270, decl: 66 + 33 / 60 + 38.84 / 3600 }, // earth's orbital pole
		refPlane: { ra: 270, decl: 66 + 33 / 60 + 38.84 / 3600 }, // earth's orbital pole
		rotationRate: 0, // unknown
		rotationAtEpoch: 0,
	},
	triton: {
		planet: 'neptune',
		name: 'Triton',
		diamKM: 1353.4 * 2,
		meanDistance: 4495.1, // millions of km
		color: 0x7f7f7f,
		epoch: j2000_millis,
		a_0: 354759 / AU, a_dot: 0,
		e_0: 0, e_dot: 0,
		obar_0: 66.142, obar_dot: 36000000 / 386371,
		M_0: 352.257, M_dot: 61.2572638 * 36525,
		i_0: 156.865, i_dot: 0,
		oMega_0: 177.608, oMega_dot: 36000000 / 687446,
		refPlane: { ra: 299.456, decl: 43.414 },
		celestialPole: { ra: 299.456, decl: 43.414 },
		rotationRate: 'synchronous', //- 61.2572638 / 24, // synchronous, backwards
		rotationAtEpoch: 0,
	},
	// proteus: {
	// 	planet: 'neptune',
	// 	name: 'Proteus',
	// 	diamKM: 210 * 2,
	// 	meanDistance: 4495.1, // millions of km
	// 	color: 0x7f7f7f,
	// 	epoch: j2000_millis,
	// 	a_0: 117646 / AU, a_dot: 0,
	// 	e_0: 0.0005, e_dot: 0,
	// 	i_0: 0.075, i_dot: 0,
	// 	M_0: 250.938, M_dot: 320.7656245 * 36525,
	// 	obar_0: 67.968, obar_dot: 36000000 / 6380,
	// 	oMega_0: 315.131, oMega_dot: 36000000 / 12727,
	// 	refPlane: { ra: 299.456, decl: 43.414 },
	// 	celestialPole: { ra: 299.406, decl: 42.432 },
	// 	rotationRate: 'synchronous', //15000 / 1122, // synchronous, backwards
	// 	rotationAtEpoch: 0,
	// },
};


planetInfo.mars.moonNames = [ 'phobos', 'deimos' ];
planetInfo.jupiter.moonNames =
	[ 'io', 'europa', 'ganymede', 'callisto', 'amalthea' ];
planetInfo.saturn.moonNames =
	[ 'titan', 'rhea', 'dione', 'tethys', 'iapetus', 'enceladus',
	  'mimas', 'atlas', 'daphnis', 'pan',
	  // 'methone', 'anthe', 'pallene',
	  'prometheus', 'pandora', 'janus', 'epimetheus', ];
planetInfo.neptune.moonNames =
	[ 'triton', 'proteus' ];

let planetObjects = {};
for ( let key in planetInfo ) {

	planetObjects[ key ] = new Planet( planetInfo[ key ] );

}

let moonObjects = {};
for ( let key in moonInfo ) {

	moonObjects[ key ] = new Planet( moonInfo[ key ] );

}

function moon_keplerEclipticCoords( unixtime, T ) {

	// use default epoch = J2000
	T = T || julianCenturiesSinceEpoch( unixtime );

	const elements = moonElements( T );

	const a = elements.a;
	const e = elements.e;
	const oMega = elements.o;
	const omega = elements.w;
	const i = elements.i;
	let M = elements.M;
	M = M <= - 180 ? M + 360 : M;
	M = M > 180 ? M - 360 : M;

	const E = this.solveKeplerEquation( M, e );

	// coords in own ecliptic plane
	const xpr = a * ( cosd( E ) - e );
	const ypr = a * Math.sqrt( 1 - e * e ) * sind( E );

	// coords in J2000 earth ecliptic plane, x-axis pointing to spring equinox
	const xecl =
        ( cosd( omega ) * cosd( oMega ) -
		  sind( omega ) * sind( oMega ) * cosd( i ) ) * xpr +
        ( - sind( omega ) * cosd( oMega ) -
		  cosd( omega ) * sind( oMega ) * cosd( i ) ) * ypr;

	const yecl =
        ( cosd( omega ) * sind( oMega ) +
		  sind( omega ) * cosd( oMega ) * cosd( i ) ) * xpr +
        ( - sind( omega ) * sind( oMega ) +
		  cosd( omega ) * cosd( oMega ) * cosd( i ) ) * ypr;

	const zecl = sind( omega ) * sind( i ) * xpr +
		cosd( omega ) * sind( i ) * ypr;
	this.ecl.set(
		xecl / ( AU * 1000 ), yecl / ( AU * 1000 ), zecl / ( AU * 1000 ) );

}

// moon.ecl is relative to earth, but getPosition returns ecl relative
// to Sun.
function moon_getPosition( unixtime, pos ) {

	// also computes our keplerEclipticCoords
	earth.keplerEclipticCoords( unixtime );

	pos.addVectors( this.ecl, earth.ecl );

	return pos;

}

export {
	AU,
	Planet,
	planetObjects,
	moonObjects,
	moonInfo,
	j2000obliquity,
	julianCenturiesSinceEpoch,
};
