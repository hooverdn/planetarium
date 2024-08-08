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

import { unit } from './StarBase.js';
import {
	Quaternion,
	Spherical,
	Vector3,
} from '../../js/three.js/three.module.js';
import {
	AVector,
	ASpherical,
} from './AVector.js';
import Utils from './Utils.js';
import { moonElements } from './MoonRealOrbit.js';
//import { moonCoordinates } from './ElpMeeus.js';

const sind = Utils.sind;
const cosd = Utils.cosd;
const degrees = Utils.degrees;

let earth;
let moon;

// Determine offsets of sky given latitude, longitude date-time.
// We should be adjusting the north pole for precession.

// Everything here should be in "mathematical" coordinates -- x = to right,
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
const invAU = 1 / AU;

// degrees
const j2000obliquity = 23.43928;
const j2000obliquityRadians = Utils.radians( j2000obliquity );
const cosObl = Math.cos( j2000obliquityRadians );
const sinObl = Math.sin( j2000obliquityRadians );

// From Lang, Astrophysical Data: Planets and Stars.
const earthMass = 5974200; // × 10^21 g
const moonMass = 73483; // x ×1021 g
const earthMoonOffset = moonMass / ( earthMass + moonMass );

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


const precessionSph = new ASpherical();
const precessionAxis = new Vector3();
const precessionQ = new Quaternion();
const qTmp = new Quaternion();
const tmp = new AVector();
const earth_keplerEclipticCoords = function () {

	return function earth_keplerEclipticCoords( unixtime, T ) {

		if ( unixtime === this.lastPositionTime ) return;
		this.lastPositionTime = unixtime;

		if ( T === undefined )
			T = julianCenturiesSinceEpoch( unixtime, j2000_millis );

		planetObjects[ 'earth-moon' ].keplerEclipticCoords( unixtime, T );
		moon.keplerEclipticCoords( unixtime, T );

		this.ecl.copy( planetObjects[ 'earth-moon' ].ecl );
		tmp.copy( moon.ecl );
		this.ecl.sub( tmp.multiplyScalar( earthMoonOffset ) );

		let precessionDegrees = this.precession( T );
		// if ( this.precessionPole ) {

		// 	precessionSph.phi = this.precessionPole.phi;
		// 	precessionSph.theta = this.precessionPole.theta;
		// 	precessionAxis.setFromSpherical( precessionSph );

		// } else {

		this.computeOrbitalPole( T, precessionAxis );

		// }

		// Using cumulative precession makes sense only if precession
		// pole stays more or less constant.
		precessionQ.setFromAxisAngle( precessionAxis, - Utils.radians( precessionDegrees ) );
		this._northPole.copy( this._northPoleOrig );
		this._northPole.applyQuaternion( precessionQ );

	};

}();

const orbitalPole = new Vector3();

const polar = new ASpherical();
const refPlaneNormal = new AVector();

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
		this.ecl = new AVector();

		this.lastPositionTime = 0;

		// Special cases - moon orbit is relative to earth and earth is
		// computed from moon and earth-moon barycenter.
		if ( this.name === 'Moon' ) {

			moon = this;

			// Moon kepler elems are relative to earth
			moon.keplerEclipticCoords = moon_keplerEclipticCoords;
			moon.getPosition = moon_getPosition;

		} else if ( this.name === 'Earth' ) {

			earth = this;
			earth.keplerEclipticCoords = earth_keplerEclipticCoords;

		}

		this.refQ = new Quaternion();
		if ( this.refPlane ) {

			polar.ra = this.refPlane.ra;
			polar.decl = this.refPlane.decl;
			refPlaneNormal.setFromSpherical( polar );

			// At this level, z-axis is the vertical pole.
			// Switches to y-axis in DecoratedPlanet.updatePosition.
			this.refQ.setFromUnitVectors( Utils.yaxis, refPlaneNormal );
			tmp.copy( this.refQ ).normalize();
			qTmp.setFromUnitVectors( Utils.xaxis, tmp );

			this.refQ.multiply( qTmp );

		} else {

			// Ref plane is J2000 ecliptic.
			this.refQ.setFromAxisAngle( Utils.xaxis, j2000obliquityRadians );

		}

	}

	get northPole() {

		// Account for precession?

		if ( this._northPole === undefined ) {

			let sph = new ASpherical();

			if ( this.celestialPole ) {

				sph.ra = this.celestialPole.ra;
				sph.decl = this.celestialPole.decl;

				this._northPole = new Vector3().setFromSpherical( sph );

			} else {

				this._northPole = planetObjects[ this.parent ].northPole.clone();

			}

			this._northPoleOrig = this._northPole.clone();

		}

		return this._northPole;

	}

	get poleQ() {

		if ( ! this._poleQ ) {

			this._poleQ = new Quaternion();
			this._poleQ.setFromUnitVectors( this.northPole, Utils.yaxis );

		}

		if ( this.hasPrecession ) {

			// World quaternion that rotates our north pole to the Y-axis.
			this._poleQ.setFromUnitVectors( this.northPole, Utils.yaxis );

		}

		return this._poleQ;

	}

	get orbitQ() {

		if ( ! this._orbitQ ) this._orbitQ = new Quaternion();

		this.computeOrbitalPole( undefined, orbitalPole );

		// Quaternion that will turn y-axis of our posGroup to our
		// actual orbital pole.
		this._orbitQ.setFromUnitVectors( Utils.yaxis, orbitalPole );

		return this._orbitQ;

	}

	get hasPrecession() {

		return this.precession0 !== undefined;

	}

	precession( T ) {

		let arcseconds = this.precession0 * T -
			this.precession1 * this.precessionPeriod *
			( Math.cos( 2 * Math.PI * T / this.precessionPeriod ) - 1 ) / ( 2 * Math.PI );

		return arcseconds / 3600;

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
			const dE = dM / ( 1 - e * cosd( E ) );
			E += dE;

			if ( Math.abs( dE ) < Planet.kepler_eq_tol ) {

				break;

			}

		}

		return E;

	}


	// Following https://ssd.jpl.nasa.gov/planets/approx_pos.html
	keplerEclipticCoords( unixtime, T ) {

		if ( unixtime === this.lastPositionTime ) return;
		this.lastPositionTime = unixtime;

		if ( T === undefined ) {

			const epochMillis =
				  this.epoch === undefined ? j2000_millis : this.epoch;
			T = julianCenturiesSinceEpoch( unixtime, epochMillis );

		}

		const a = this.a_0 + this.a_dot * T;
		const e = this.e_0 + this.e_dot * T;
		const i = this.i_0 + this.i_dot * T;
		const oMega = this.oMega_0 + this.oMega_dot * T;

		let obar;
		let omega;
		if ( this.omega_0 !== undefined ) {

			omega = this.omega_0 + this.omega_dot * T;

		} else {

			obar = this.obar_0 + this.obar_dot * T;
			omega = obar - oMega;

		}

		let M;
		if ( this.M_0 !== undefined ) {

			M = this.M_0 + this.M_dot * T;

		} else {

			const l = this.l_0 + this.l_dot * T;
			M = l - obar;

		}

		if ( this.b !== undefined ) {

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
		this.ecl.setA( xecl, yecl, zecl );

		// rotate to ascending node of ref plane.
		this.ecl.applyQuaternion( this.refQ );

	}

	getPosition( unixtime, pos ) {

		if ( this === planetObjects.barycenter ) {

			planetObjects.jupiter.getPosition( unixtime, pos );
			pos.multiplyScalar( 1 / ( 1 + 1047.348644 ) );

		} else {

			this.keplerEclipticCoords( unixtime );

			pos.copy( this.ecl );
			//pos.applyQuaternion( this.refQ );

		}

		pos.multiplyScalar( unit );

		if ( this.parent && this.parent !== 'sun' ) {

			planetObjects[ this.parent ].getPosition( unixtime, tmp );
			pos.add( tmp );

		}

		return pos;

	}


	getRotationInTime( millis ) {

		const nj = millis / millisPerDay;
		const gmstHours = 24.06570982441908 * nj;

		if ( this.rotationRate === 'synchronous' ) {

			// Rough measure - difference in mean anomaly.
			return ( gmstHours * this.M_dot / 36525 ) % 360;

		} else {

			return gmstHours * this.rotationRate;

		}

	}


	getRotationDegrees( unixtime ) {

		if ( this.rotationRate === undefined ) return 0;

		if ( this.rotationRate === 'synchronous' ) return 'synchronous';

		const nj = julianDaysSinceEpoch( unixtime, this.epoch );
		const gmstHours = 24.06570982441908 * nj;

		return ( gmstHours * this.rotationRate +
				 this.rotationAtEpoch ) % 360;

	}

	getWeatherRotationDegrees( unixtime ) {

		if ( this.weatherRotationRate === undefined ) return 0;

		const nj = julianDaysSinceEpoch( unixtime, this.epoch );
		const gmstHours = 24.06570982441908 * nj;

		return ( gmstHours * this.weatherRotationRate ) % 360;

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
		polarRadius: 695700, // 0.00465 AU
		eqRadius: 695700,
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
		radiiToNearest: 66.2, // to comute magnfication

	},
	mercury: {
		name: 'Mercury',
		diamKM: 4879, // diam in km
		polarRadius: 2439.7, // km
		eqRadius: 2439.7, // km
		color: 0xa78353, // color in hex; albedo 0.06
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
		radiiToNearest: 18498,
	},
	venus: {
		name: 'Venus',
		diamKM: 12104, // diam in km
		polarRadius: 6051.8,
		eqRadius: 6051.8,
		color: 0xbfa77b, // color in hex; albedo 0.75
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
		weatherRotationRate: - ( 355 / 6051.0 ) * 180 / Math.PI,
		rotationAtEpoch: 0,
		radiiToNearest: 6295.6
	},
	earth: {
		name: 'Earth',
		diamKM: 12756, // diameter in km
		polarRadius: 6356.752,
		eqRadius: 6378.137,
		color: 0x6b7084, // color in hex; est. albedo 0.30
		bondAlbedo: 0.306,
		// orbital elements undefined
		// rotation
		celestialPole: { ra: 0, decl: 90 }, //     celestial north pole, degrees
		rotationRate: 15, //                       degrees per earth hour
		// initial rotation at epoch
		rotationAtEpoch: 18.697374558 * 15 - 0.2682,
		radiiToNearest: 5973.5,
		radiiToMoon: 56.44,
		precession0: 5028.796195,
		precession1: 2.2108696,
		precessionPeriod: 41000,
	},
	mars: {
		name: 'Mars',
		polarRadius: 3376.2,
		eqRadius: 3396.2,
		diamKM: 6792, // diameter in km
		color: 0x8c5751, // color in hex, albedo 0.12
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
		radiiToNearest: 165,
	},

	// Don't need extra fields for now, since
	// we are just using Table 2, valid 1800-2050.
	jupiter: {
		name: 'Jupiter',
		diamKM: 142984, // diameter in km
		polarRadius: 66854,
		eqRadius: 71492,
		color: 0xab9d80, // color in hex, albedo 0.52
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
		radiiToNearest: 5000,
	},
	saturn: {
		name: 'Saturn',
		diamKM: 120536, // diameter in km
		polarRadius: 54364,
		eqRadius: 60268,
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
		radiiToNearest: 9684,
	},
	uranus: {
		name: 'Uranus',
		diamKM: 50724, // volumetric mean diameter in km
		polarRadius: 24973,
		eqRadius: 25559,
		color: 0x9ab6c1, // from http://maps.jpl.nasa.gov/uranus.html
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
		radiiToNearest: 39125,
	},
	neptune: {
		name: 'Neptune',
		diamKM: 49266, // volumetric mean diameter in km
		polarRadius: 24341,
		eqRadius: 24764,
		color: 0x5f80df,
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
		radiiToNearest: 59403,
	},
	barycenter: { // of solar system
		isPseudoplanet: true,
		parent: 'sun',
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
		// Solar System invariable pole.
		celestialPole: { ra: 273.85, decl: 66.99 },
	},
	moon: {
		name: 'Moon',
		parent: 'earth',
		diamKM: 3474,
		polarRadius: 1736.0,
		eqRadius: 1738.1,
		color: 0x7e7f7a, //251e25,
		bondAlbedo: 0.11,
		// rotation
		celestialPole: { ra: 266.86, decl: 65.64 },
		rotationRate: 'synchronous',
		rotationAtEpoch: 0,
		M_dot: 477198.86753,
		radiiToEarth: 209,
	},
	'earth-moon': { // barycenter
		isPseudoplanet: true,
		name: 'Earth-Moon',
		parent: 'earth',
		diamKM: 12756, // diameter in km
		color: 0x6b7084, // color in hex; est. albedo 0.30
		a_0: 1.00000261, a_dot: 0.00000562, // a
		e_0: 0.01671123, e_dot: - 0.00004392, // e
		i_0: - 0.00001531, i_dot: - 0.01294668, // I
		// l_dot has to be bigger than 36000, because a
		// Julian century is longer tha n a century.
		// Hence the correction.
		l_0: 100.46457166, l_dot: /* 360 / 365.2425 * 36525,*/ 35999.37244981, // L
		obar_0: 102.93768193, obar_dot: 0.32327364, // omega_bar
		oMega_0: 0.0, oMega_dot: 0.0, // Omega
		rotationRate: 'synchronous',
		rotationAtEpoch: 0,
		celestialPole: { ra: 0, decl: 90 },
		M_dot: 477198.86753, // same as moon
	},
	'earth_l2': { // Earth-Moon Lagrange point 2
		isPseudoplanet: true,
		name: 'Earth-L2',
		parent: 'earth',
		diamKM: 1,
		color: 0,
		rotationRate: 'synchronous',
		rotationAtEpoch: 0,
		celestialPole: { ra: 0, decl: 90 },
		M_dot: 0,
	},

};

// https://ssd.jpl.nasa.gov/?sat_elem
let moonInfo = {
	phobos: {
		parent: 'mars',
		name: 'Phobos',
		diamKM: 10.2 * 2,
		eqRadius1: 14.2,
		eqRadius2: 12.8,
		polarRadius: 9.1,
		color: 0x6e6e6e,
		epoch: j2000_millis,
		a_0: 9376 / AU, a_dot: 0,
		e_0: 0.0151, e_dot: 0,
		omega_0: 216.3, omega_dot: 360000000 / 11316,
		M_0: 189.6, M_dot: 360000000 * 36525 / 319033,
		i_0: 1.075, i_dot: 0,
		oMega_0: 169.2, oMega_dot: 360000000 / 22617,
		refPlane: { ra: 317.671, decl: 52.893 },
		rotationRate: 'synchronous', //1128.8447569 / 24, // synchronous
		rotationAtEpoch: 270,
	},
	deimos: {
		parent: 'mars',
		name: 'Deimos',
		diamKM: 6.2 * 2,
		eqRadius1: 8.9,
		eqRadius2: 7.0,
		polarRadius: 5.8,
		color: 0x6c6c6c,
		epoch: j2000_millis,
		a_0: 23458 / AU, a_dot: 0,
		e_0: 0.000, e_dot: 0,
		omega_0: 0, omega_dot: 0, //360000000 / 273703,
		M_0: 205.0, M_dot: 360000000 * 36525 / 1262361,
		i_0: 1.788, i_dot: 0,
		oMega_0: 54.4, oMega_dot: 360000000 / 545367,
		refPlane: { ra: 316.657, decl: 53.529 },
		rotationRate: 'synchronous', //285.1618790 / 24, // synchronous
		rotationAtEpoch: 270, //- 19.41,
	},
	io: {
		parent: 'jupiter',
		name: 'Io',
		diamKM: 1821.5 * 2,
		color: 0x90804d,
		epoch: j2000_millis,
		a_0: 421800 / AU, a_dot: 0,
		e_0: 0.0041, e_dot: 0,
		omega_0: 49.1, omega_dot: 36000000 / 1333,
		M_0: 330.9, M_dot: 360000000 * 36525 / 1762732,
		i_0: 0.0, i_dot: 0,
		oMega_0: 0, oMega_dot: 0,
		refPlane: { ra: 268.057, decl: 64.495 },
		rotationRate: 'synchronous', //203.4889583 / 24, // synchronous
		// axis not found
		rotationAtEpoch: 0,
	},
	europa: {
		parent: 'jupiter',
		name: 'Europa',
		diamKM: 1560.8 * 2,
		color: 0xbebebe,
		epoch: j2000_millis,
		a_0: 671100 / AU, a_dot: 0,
		e_0: 0.0094, e_dot: 0,
		omega_0: 45.0, omega_dot: 36000000 / 1394,
		M_0: 345.4, M_dot: 360000000 * 36525 / 3525463,
		i_0: 0.466, i_dot: 0,
		oMega_0: 184.0, oMega_dot: 36000000 / 30202,
		refPlane: { ra: 268.084, decl: 64.506 },
		rotationRate: 'synchronous', //101.3747242 / 24, // synchronous
		rotationAtEpoch: 0,
	},
	ganymede: {
		parent: 'jupiter',
		name: 'Ganymede',
		diamKM: 2631.2 * 2,
		color: 0x9f9f9f,
		epoch: j2000_millis,
		a_0: 1070400 / AU, a_dot: 0,
		e_0: 0.0013, e_dot: 0,
		omega_0: 198.3, omega_dot: 36000000 / 68301,
		M_0: 324.8, M_dot: 360000000 * 36525 / 7155588,
		i_0: 0.177, i_dot: 0,
		oMega_0: 58.5, oMega_dot: 36000000 / 137812,
		refPlane: { ra: 268.168, decl: 64.543 },
		rotationRate: 'synchronous', //50.3176072 / 24, // synchronous
		rotationAtEpoch: 0,
	},
	callisto: {
		parent: 'jupiter',
		name: 'Callisto',
		diamKM: 2410.3 * 2,
		color: 0x767676,
		epoch: j2000_millis,
		a_0: 1882700 / AU, a_dot: 0,
		e_0: 0.0074, e_dot: 0,
		omega_0: 43.8, omega_dot: 36000000 / 277921,
		M_0: 87.4, M_dot: 360000000 * 36525 / 16690440,
		i_0: 0.3, i_dot: 0,
		oMega_0: 309.1, oMega_dot: 36000000 / 577264,
		refPlane: { ra: 268.639, decl: 64.749 },
		rotationRate: 'synchronous', //21.5710728 / 24, // synchronous
		rotationAtEpoch: 0,
	},
	amalthea: {
		parent: 'jupiter',
		name: 'Amalthea',
		diamKM: 87 * 2,
		eqRadius1: 145, // 125
		eqRadius2: 73,
		polarRadius: 64,
		color: 0xb96934,
		epoch: j2000_millis,
		a_0: 181400 / AU, a_dot: 0,
		e_0: 0.0032, e_dot: 0,
		i_0: 0.380, i_dot: 0,
		M_0: 310.6, M_dot: 360000000 * 36525 / 499918,
		omega_0: 180.1, omega_dot: 36000000 / 196,
		oMega_0: 282.9, oMega_dot: 36000000 / 393,
		refPlane: { ra: 268.057, decl: 64.495 },
		//celestialPole: { ra: 268.639, decl: 64.749 }, // zero tilt
		rotationRate: 'synchronous', //15000 / 498, // synchronous
		rotationAtEpoch: 0,
	},
	thebe: {
		parent: 'jupiter',
		name: 'Thebe',
		diamKM: 50 * 2,
		eqRadius1: 58,
		eqRadius2: 49,
		polarRadius: 42,
		color: 0x878787,
		epoch: j2000_millis,
		a_0: 221900 / AU, a_dot: 0,
		e_0: 0.0176, e_dot: 0,
		i_0: 1.080, i_dot: 0,
		M_0: 182.1, M_dot: 360000000 * 36525 / 676105,
		omega_0: 26.6, omega_dot: 36000000 / 390,
		oMega_0: 340.4, oMega_dot: 36000000 / 797,
		refPlane: { ra: 268.057, decl: 64.495 },
		//celestialPole: { ra: 268.639, decl: 64.749 },
		rotationRate: 'synchronous', //15000 / 498, // synchronous
		rotationAtEpoch: 0,
	},
	titan: {
		parent: 'saturn',
		name: 'Titan',
		diamKM: 2575 * 2,
		color: 0xc69e59,
		epoch: j2000_millis,
		a_0: 1221900 / AU, a_dot: 0,
		e_0: 0.0288, e_dot: 0,
		omega_0: 78.3, omega_dot: 3600000 / 34668,
		M_0: 11.7, M_dot: 360000000 * 36525 / 15945448,
		i_0: 0.306, i_dot: 0,
		oMega_0: 78.6, oMega_dot: 36000 / 68737,
		refPlane: { ra: 36.4, decl: 83.949 },
		rotationRate: 'synchronous', //22.5769756 / 24, // synchronous
		rotationAtEpoch: 0,
	},
	rhea: {
		parent: 'saturn',
		name: 'Rhea',
		diamKM: 763 * 2,
		eqRadius1: 765,
		eqRadius2: 763,
		polarRadius: 762,
		color: 0x777664,
		epoch: j2000_millis,
		a_0: 527200 / AU, a_dot: 0,
		e_0: 0.001, e_dot: 0,
		omega_0: 44.3, omega_dot: 36000000 / 33939,
		M_0: 31.5, M_dot: 360000000 * 36525 / 4517503,
		i_0: 0.333, i_dot: 0,
		oMega_0: 133.7, oMega_dot: 36000000 / 35775,
		refPlane: { ra: 40.6, decl: 83.5 },
		rotationRate: 'synchronous', //79.6900459 / 24, // synchronous
		rotationAtEpoch: 0,
	},
	tethys: {
		parent: 'saturn',
		name: 'Tethys',
		diamKM: 530 * 2,
		eqRadius1: 538,
		eqRadius2: 528,
		polarRadius: 526,
		color: 0x807e71,
		epoch: j2000_millis,
		a_0: 295000 / AU, a_dot: 0,
		e_0: 0.001, e_dot: 0,
		omega_0: 335.3, omega_dot: 36000000 / 5,
		M_0: 0, M_dot: 360000000 * 36525 / 1887802,
		i_0: 1.091, i_dot: 0,
		oMega_0: 273.0, oMega_dot: 36000000 / 4982,
		refPlane: { ra: 40.578, decl: 83.537 },
		rotationRate: 'synchronous', //190.6979109 / 24, // synchronous
		rotationAtEpoch: 0,
	},
	// dione: {
	// 	parent: 'saturn',
	// 	name: 'Dione',
	// 	diamKM: 561.5 * 2,
	// 	eqRadius1: 563,
	// 	eqRadius2: 561,
	// 	polarRadius: 560,
	// 	color: 0x7f7f7f,
	// 	epoch: j2000_millis,
	// 	a_0: 377415 / AU, a_dot: 0,
	// 	e_0: 0.0022, e_dot: 0,
	// 	omega_0: 284.315, omega_dot: 36000000 / 5852,
	// 	M_0: 322.232, M_dot: 131.5349307 * 36525,
	// 	i_0: 0.028, i_dot: 0,
	// 	oMega_0: 290.415, oMega_dot: 36000000 / 11709,
	// 	refPlane: { ra: 40.544, decl: 83.540 },
	// 	celestialPole: { ra: 40.544, decl: 83.540 },
	// 	rotationRate: 'synchronous', //131.5349307 / 24, // synchronous
	// 	rotationAtEpoch: 0,
	// },
	iapetus: {
		parent: 'saturn',
		name: 'Iapetus',
		diamKM: 734 * 2,
		eqRadius: 746,
		polarRadius: 712,
		color: 0x6e6b64,
		epoch: j2000_millis,
		a_0: 3561700 / AU, a_dot: 0,
		e_0: 0.028, e_dot: 0,
		omega_0: 254.5, omega_dot: 360000 / 16629,
		M_0: 74.8, M_dot: 360000000 * 36525 / 79331002,
		i_0: 7.6, i_dot: 0,
		oMega_0: 86.5, oMega_dot: 36000000 / 3130302,
		refPlane: { ra: 288.7, decl: 78.9 },
		rotationRate: 'synchronous', //4.5379416 / 24, // synchronous
		rotationAtEpoch: 0,
	},
	enceladus: {
		parent: 'saturn',
		name: 'Enceladus',
		diamKM: 252 * 2,
		eqRadius1: 257,
		eqRadius2: 251,
		polarRadius: 248,
		color: 0x948a80,
		epoch: j2000_millis,
		a_0: 238400 / AU, a_dot: 0,
		e_0: 0.005, e_dot: 0,
		omega_0: 119.5, omega_dot: 36000000 / 2916,
		M_0: 57.6, M_dot: 360000000 * 36525 / 1370218,
		i_0: 0.0, i_dot: 0,
		oMega_0: 0, oMega_dot: 0,
		refPlane: { ra: 40.586, decl: 83.536 },
		rotationRate: 'synchronous', //262.7318978 / 24, // synchronous
		rotationAtEpoch: 0,
	},
	// methone: {
	// 	parent: 'saturn',
	// 	name: 'Methone',
	// 	diamKM: 1.6 * 2,
	// 	color: 0x7f7f7f,
	// 	epoch: j2000_millis,
	// 	a_0: 194402 / AU, a_dot: 0,
	// 	e_0: 0.0, e_dot: 0,
	// 	i_0: 0.013, i_dot: 0,
	// 	M_0: 71.189, M_dot: 356.5949252 * 36525,
	// 	omega_0: 134.636, omega_dot: 36000000 / 250,
	// 	oMega_0: 313.562, oMega_dot: 3600000 / 1158,
	// 	refPlane: { ra: 40.589, decl: 83.536 },
	// 	rotationRate: 'synchronous', //262.7318978 / 24, // synchronous
	// 	rotationAtEpoch: 0,
	// },
	mimas: {
		parent: 'saturn',
		name: 'Mimas',
		diamKM: 197 * 2,
		eqRadius1: 208,
		eqRadius2: 197,
		polarRadius: 191,
		color: 0x8a8a8a,
		epoch: j2000_millis,
		a_0: 186000 / AU, a_dot: 0,
		e_0: 0.026, e_dot: 0,
		omega_0: 160.4, omega_dot: 36000000 / 493,
		M_0: 275.3, M_dot: 360000000 * 36525 / 942422,
		i_0: 1.574, i_dot: 0,
		oMega_0: 66.2, oMega_dot: 36000000 / 986,
		refPlane: { ra: 40.589, decl: 83.536 },
		rotationRate: 'synchronous', //262.7318978 / 24, // synchronous
		rotationAtEpoch: 0,
	},
	// anthe: {
	// 	parent: 'saturn',
	// 	name: 'Anthe',
	// 	diamKM: 1 * 2,
	// 	color: 0x7f7f7f,
	// 	epoch: j2000_millis,
	// 	a_0: 196888 / AU, a_dot: 0,
	// 	e_0: 0.0011, e_dot: 0,
	// 	i_0: 0.015, i_dot: 0,
	// 	M_0: 190.473, M_dot: 347.3587167 * 36525,
	// 	omega_0: 138.902, omega_dot: 36000000 / 942,
	// 	oMega_0: 287.852, oMega_dot: 3600000 / 1232,
	// 	refPlane: { ra: 40.583, decl: 83.537 },
	// 	rotationRate: 'synchronous', //262.7318978 / 24, // synchronous
	// 	rotationAtEpoch: 0,
	// },
	pallene: {
		parent: 'saturn',
		name: 'Pallene',
		diamKM: 2.6 * 2,
		eqRadius1: 2.9,
		eqRadius2: 2.8,
		polarRadius: 2.0,
		color: 0x878787,
		epoch: j2000_millis,
		a_0: 212282 / AU, a_dot: 0,
		e_0: 0.0040, e_dot: 0,
		i_0: 0.013, i_dot: 0,
		omega_0: 194.9, omega_dot: 36000000 / 1582,
		M_0: 2.0, M_dot: 360000000 * 36525 / 1156059,
		oMega_0: 304.3, oMega_dot: 36000000 / 1582,
		refPlane: { ra: 40.579, decl: 83.537 },
		rotationRate: 'synchronous', //262.7318978 / 24, // synchronous
		rotationAtEpoch: 0,
	},
	atlas: {
		parent: 'saturn',
		name: 'Atlas',
		diamKM: 16 * 2,
		eqRadius1: 20,
		eqRadius2: 18,
		polarRadius: 9,
		color: 0x878787,
		epoch: j2000_millis,
		a_0: 137700 / AU, a_dot: 0,
		e_0: 0.0011, e_dot: 0,
		omega_0: 82.3, omega_dot: 36000000 / 342,
		M_0: 289.1, M_dot: 360000000 * 36525 / 604602,
		i_0: 0.0, i_dot: 0,
		oMega_0: 0, oMega_dot: 0.0,
		refPlane: { ra: 40.585, decl: 83.538 },
		rotationRate: 'synchronous', //262.7318978 / 24, // synchronous
		rotationAtEpoch: 0,
	},
	daphnis: {
		parent: 'saturn',
		name: 'Daphnis',
		diamKM: 3.8 * 2,
		eqRadius1: 4.3,
		eqRadius2: 4.1,
		polarRadius: 3.2,
		color: 0x878787,
		epoch: j2000_millis,
		a_0: 136504 / AU, a_dot: 0,
		e_0: 0.0000, e_dot: 0,
		omega_0: 0, omega_dot: 0,
		M_0: 153.6, M_dot: 36000000 * 36525 / 59408,
		i_0: 0, i_dot: 0,
		oMega_0: 0, oMega_dot: 0,
		refPlane: { ra: 40.583, decl: 83.538 },
		rotationRate: 'synchronous', //262.7318978 / 24, // synchronous
		rotationAtEpoch: 0,
	},
	pan: {
		parent: 'saturn',
		name: 'Pan',
		diamKM: 14 * 2,
		eqRadius1: 17,
		eqRadius2: 16,
		polarRadius: 10,
		color: 0x878787,
		epoch: j2000_millis,
		//a_0: 133585 / AU, a_dot: 0,
		a_0: 133600 / AU, a_dot: 0, // adjusted
		e_0: 0.0000, e_dot: 0,
		omega_0: 0, omega_dot: 0,
		M_0: 146.6, M_dot: 360000000 * 36525 / 575051,
		i_0: 0.000, i_dot: 0,
		oMega_0: 0, oMega_dot: 0,
		refPlane: { ra: 40.583, decl: 83.538 },
		rotationRate: 'synchronous', //262.7318978 / 24, // synchronous
		rotationAtEpoch: 0,
	},
	prometheus: {
		parent: 'saturn',
		name: 'Prometheus',
		diamKM: 45 * 2,
		eqRadius1: 74.9,
		eqRadius2: 49,
		polarRadius: 31.5,
		color: 0xacacac,
		epoch: j2000_millis,
		a_0: 139400 / AU, a_dot: 0,
		e_0: 0.0022, e_dot: 0,
		omega_0: 341.9, omega_dot: 36000000 / 357,
		M_0: 135.4, M_dot: 360000000 * 36525 / 615878,
		i_0: 0.0, i_dot: 0,
		oMega_0: 0, oMega_dot: 0,
		refPlane: { ra: 40.585, decl: 83.538 },
		rotationRate: 'synchronous', //262.7318978 / 24, // synchronous
		rotationAtEpoch: 0,
	},
	pandora: {
		parent: 'saturn',
		name: 'Pandora',
		diamKM: 42 * 2,
		eqRadius1: 58,
		eqRadius2: 42.5,
		polarRadius: 33.5,
		color: 0xc7bbaf,
		epoch: j2000_millis,
		a_0: 141700 / AU, a_dot: 0,
		e_0: 0.0042, e_dot: 0,
		omega_0: 217.9, omega_dot: 36000000 / 379,
		M_0: 123.9, M_dot: 360000000 * 36525 / 631369,
		i_0: 0.000, i_dot: 0,
		oMega_0: 0, oMega_dot: 0,
		refPlane: { ra: 40.585, decl: 83.538 },
		// Axial tilt unknown
		rotationRate: 'synchronous', //262.7318978 / 24, // synchronous
		rotationAtEpoch: 0,
	},
	janus: {
		parent: 'saturn',
		name: 'Janus',
		diamKM: 87 * 2,
		eqRadius1: 125,
		eqRadius2: 110,
		polarRadius: 76,
		color: 0xa28371,
		epoch: j2000_millis,
		a_0: 151500 / AU, a_dot: 0,
		e_0: 0.007, e_dot: 0,
		omega_0: 11.1, omega_dot: 3600000 / 24,
		M_0: 111.7, M_dot: 360000000 * 36525 / 697353,
		i_0: 0.2, i_dot: 0,
		oMega_0: 159.9, oMega_dot: 36000000 / 482,

		efPlane: { ra: 40.585, decl: 83.538 },
		rotationRate: 'synchronous', //262.7318978 / 24, // synchronous
		rotationAtEpoch: 0,
	},
	epimetheus: {
		parent: 'saturn',
		name: 'Epimetheus',
		diamKM: 58 * 2,
		eqRadius1: 85,
		eqRadius2: 65,
		polarRadius: 53,
		color: 0x878787,
		epoch: j2000_millis,
		a_0: 151400 / AU, a_dot: 0,
		e_0: 0.02, e_dot: 0,
		omega_0: 96.3, omega_dot: 3600000 / 24,
		M_0: 197.2, M_dot: 360000000 * 36525 / 697012,
		i_0: 0.3, i_dot: 0,
		oMega_0: 189.8, oMega_dot: 36000000 / 482,
		refPlane: { ra: 40.585, decl: 83.538 },
		rotationRate: 'synchronous', //262.7318978 / 24, // synchronous
		rotationAtEpoch: 0,
	},
	// Uranus
	// South pole for reference planes, because these moons orbit clockwise.
	miranda: {
		parent: 'uranus',
		name: 'Miranda',
		diamKM: 235 * 2,
		eqRadius1: 240,
		eqRadius2: 234.2,
		polarRadius: 232.9,
		color: 0x737373,
		epoch: j2000_millis,
		a_0: 129900 / AU, a_dot: 0,
		e_0: 0.0013, e_dot: 0,
		omega_0: 156.6, omega_dot: 36000000 / 8936,
		M_0: 72.4, M_dot: 360000000 * 36525 / 1413784,
		i_0: 4.4, i_dot: 0,
		oMega_0: 100.7, oMega_dot: 36000000 / 17780,
		refPlane: { ra: 77.31, decl: 15.18 }, // Uranus's south pole
		rotationRate: 'synchronous', //254.6906576 / 24, // synchronous
		rotationAtEpoch: 0,
	},
	ariel: {
		parent: 'uranus',
		name: 'Ariel',
		diamKM: 578 * 2,
		eqRadius1: 581.1,
		eqRadius2: 577.9,
		polarRadius: 577.7,
		color: 0x707070,
		epoch: j2000_millis,
		a_0: 190900 / AU, a_dot: 0,
		e_0: 0.0012, e_dot: 0,
		omega_0: 83.3, omega_dot: 36000000 / 57778,
		M_0: 119.8, M_dot: 360000000 * 36525 / 2520680,
		i_0: 0.041, i_dot: 0,
		oMega_0: 0.0, oMega_dot: 0,
		refPlane: { ra: 77.31, decl: 15.18 }, // Uranus's south pole
		rotationRate: 'synchronous', //142.8356579 / 24, // synchronous
		rotationAtEpoch: 0,
	},
	umbriel: {
		parent: 'uranus',
		name: 'Umbriel',
		diamKM: 584.7 * 2,
		color: 0x898989,
		epoch: j2000_millis,
		a_0: 266000 / AU, a_dot: 0,
		e_0: 0.0039, e_dot: 0,
		omega_0: 157.5, omega_dot: 36000000 / 65761,
		M_0: 258.3, M_dot: 360000000 * 36525 / 4144548,
		i_0: 0.128, i_dot: 0,
		oMega_0: 195.5, oMega_dot: 36000000 / 136799,
		refPlane: { ra: 77.31, decl: 15.18 }, // Uranus's south pole
		rotationRate: 'synchronous', //86.8688879 / 24, // synchronous
		rotationAtEpoch: 0,
	},
	titania: {
		parent: 'uranus',
		name: 'Titania',
		diamKM: 788.9 * 2,
		color: 0x898989,
		epoch: j2000_millis,
		a_0: 436300 / AU, a_dot: 0,
		e_0: 0.0011, e_dot: 0,
		omega_0: 202.400, omega_dot: 36000000 / 367905,
		M_0: 53.2, M_dot: 360000000 * 36525 / 8706444,
		i_0: 0.079, i_dot: 0,
		oMega_0: 26.4, oMega_dot: 36000000 / 17295870,
		refPlane: { ra: 77.31, decl: 15.18 }, // Uranus's south pole
		rotationRate: 'synchronous', //41.3514246 / 24, // synchronous
		rotationAtEpoch: 0,
	},
	oberon: {
		parent: 'uranus',
		name: 'Oberon',
		diamKM: 761.4 * 2,
		color: 0x8d8d8d,
		epoch: j2000_millis,
		a_0: 583400 / AU, a_dot: 0,
		e_0: 0.0014, e_dot: 0,
		omega_0: 182.4, omega_dot: 36000000 / 522476,
		M_0: 139.7, M_dot: 360000000 * 36525 / 13463606,
		i_0: 0.068, i_dot: 0,
		oMega_0: 30.5, oMega_dot: 36000000 / 855045,
		refPlane: { ra: 77.31, decl: 15.18 }, // Uranus's south pole
		rotationRate: 'synchronous', //26.7394888 / 24, // synchronous
		rotationAtEpoch: 0,
	},
	cordelia: {
		parent: 'uranus',
		name: 'Cordelia',
		diamKM: 20 * 2,
		color: 0x878787,
		epoch: j2000_millis,
		a_0: 49800 / AU, a_dot: 0,
		e_0: 0.0003, e_dot: 0,
		omega_0: 0, omega_dot: 0,
		M_0: 95.0, M_dot: 360000000 * 36525 / 334569,
		i_0: 0.2, i_dot: 0,
		oMega_0: 271.4, oMega_dot: 36000000 / 657,
		refPlane: { ra: 77.31, decl: 15.18 }, // Uranus's south pole
		rotationRate: 'synchronous', //26.7394888 / 24, // synchronous
		rotationAtEpoch: 0,
	},
	ophelia: {
		parent: 'uranus',
		name: 'Ophelia',
		diamKM: 21 * 2,
		color: 0x878787,
		epoch: j2000_millis,
		a_0: 53800 / AU, a_dot: 0,
		e_0: 0.011, e_dot: 0,
		omega_0: 344.3, omega_dot: 36000000 / 431,
		M_0: 280.5, M_dot: 360000000 * 36525 / 376855,
		i_0: 0.104, i_dot: 0,
		oMega_0: 266.5, oMega_dot: 36000000 / 862,
		refPlane: { ra: 77.31, decl: 15.18 }, // Uranus's south pole
		rotationRate: 'synchronous', //26.7394888 / 24, // synchronous
		rotationAtEpoch: 0,
	},
	margaret: {
		parent: 'uranus',
		name: 'Margaret',
		diamKM: 10 * 2,
		color: 0x878787,
		epoch: j2000_millis,
		a_0: 14425000 / AU, a_dot: 0,
		e_0: 0.642, e_dot: 0,
		omega_0: 90.7, omega_dot: 0,
		M_0: 115.9, M_dot: 36000000 * 36525 / 1655163399,
		i_0: 60.5, i_dot: 0,
		oMega_0: 0.9, oMega_dot: 36000000 / 1001518,
		refPlane: { ra: 90, decl: - 66.560708333 }, // Ecliptic south pole
		// elements referred to ecliptic
		// Axial tilt 7 degrees.
		rotationRate: 'synchronous', // for convenience - actually unknown
		rotationAtEpoch: 0,
	},
	// Neptune
	triton: {
		parent: 'neptune',
		name: 'Triton',
		diamKM: 1353.4 * 2,
		color: 0x575852,
		epoch: j2000_millis,
		a_0: 354759 / AU, a_dot: 0,
		e_0: 0, e_dot: 0,
		omega_0: 66.142, omega_dot: 36000000 / 386371,
		M_0: 352.257, M_dot: 61.2572638 * 36525,
		i_0: 156.865, i_dot: 0,
		oMega_0: 177.608, oMega_dot: 36000000 / 687446,
		refPlane: { ra: 299.456, decl: 43.414 },
		// celestialPole same as orbital pole.
		rotationRate: 'synchronous', //- 61.2572638 / 24, // synchronous, backwards
		rotationAtEpoch: 0,
	},
	proteus: {
		parent: 'neptune',
		name: 'Proteus',
		diamKM: 210 * 2,
		eqRadius1: 233,
		eqRadius2: 200,
		polarRadius: 200,
		color: 0xa56b5d,
		epoch: j2000_millis,
		a_0: 117646 / AU, a_dot: 0,
		e_0: 0.0005, e_dot: 0,
		i_0: 0.075, i_dot: 0,
		M_0: 250.938, M_dot: 320.7656245 * 36525,
		omega_0: 67.968, omega_dot: 36000000 / 6380,
		oMega_0: 315.131, oMega_dot: 36000000 / 12727,
		refPlane: { ra: 299.456, decl: 43.414 },
		celestialPole: { ra: 299.406, decl: 42.432 }, // Should be same as orbital pole
		rotationRate: 'synchronous', //15000 / 1122, // synchronous, backwards
		rotationAtEpoch: 0,
	},
	larissa: {
		parent: 'neptune',
		name: 'Larissa',
		diamKM: 100 * 2,
		eqRadius1: 106,
		eqRadius2: 96.6,
		polarRadius: 89,
		color: 0x878787,
		epoch: j2000_millis,
		a_0: 73548 / AU, a_dot: 0,
		e_0: 0.0014, e_dot: 0,
		i_0: 0.205, i_dot: 0,
		M_0: 166.246, M_dot: 649.0540770 * 36525,
		omega_0: 249.891, omega_dot: 36000000 / 1257,
		oMega_0: 308.127, oMega_dot: 36000000 / 2516,
		refPlane: { ra: 299.456, decl: 43.414 },
		//celestialPole: { ra: 299.456, decl: 43.414 },  // should be orbital pole
		rotationRate: 'synchronous', //15000 / 1122, // synchronous, backwards
		rotationAtEpoch: 0,
	},
};


planetInfo.mars.moonNames = [ 'phobos', 'deimos' ];
planetInfo.jupiter.moonNames =
	[ 'io', 'europa', 'ganymede', 'callisto', 'amalthea', 'thebe' ];
planetInfo.saturn.moonNames =
	[ 'titan', 'rhea', /*'dione',*/ 'tethys', 'iapetus', 'enceladus',
	  'mimas', 'atlas', 'daphnis', 'pan',
	  // 'methone', 'anthe',
	  'pallene',
	  'prometheus', 'pandora', 'janus', 'epimetheus', ];
planetInfo.neptune.moonNames =
	[ 'larissa', 'proteus', 'triton' ];

let planetObjects = {};
for ( let key in planetInfo ) {

	planetObjects[ key ] = new Planet( planetInfo[ key ] );

}

let moonObjects = {};
for ( let key in moonInfo ) {

	moonObjects[ key ] = new Planet( moonInfo[ key ] );

}


// let vtr = new Vector3();
// let sphericalCoords = new Spherical();
// let astro = {};

// function printSpherical( x, y, z ) {

// 	let ySave = y;
// 	y = cosObl * y + sinObl * z;
// 	z = sinObl * ySave + cosObl * z;
// 	vtr.set( x, z, y );
// 	//vtr.applyAxisAngle( Utils.xaxis, j2000obliquityRadians );
// 	console.log( vtr.x, - vtr.z, vtr.y );
// 	sphericalCoords.setFromVector3( vtr ); //CartesianCoords( vtr.x, - vtr.z, vtr.y );
// 	Utils.sphericalToAstro( sphericalCoords, 0, astro );
// 	console.log( astro.ra, astro.decl, astro.distance );
// 	let hours = astro.ra / 15;
// 	let hoursFloor = Math.floor( hours );
// 	let minutes = ( hours - hoursFloor ) * 60;
// 	let minutesFloor = Math.floor( minutes );
// 	let seconds = ( minutes - minutesFloor ) * 60;

// 	let absDecl = Math.abs( astro.decl );

// 	let decMinutes = ( absDecl - Math.floor( absDecl ) ) * 60;
// 	let decSeconds = ( decMinutes - Math.floor( decMinutes ) ) * 60;
// 	absDecl = Math.floor( absDecl );
// 	if ( astro.decl < 0 ) absDecl *= - 1;
// 	console.log( hoursFloor, minutesFloor, seconds, ' ',
// 				 absDecl, Math.floor( decMinutes ), decSeconds );

// }

function moon_keplerEclipticCoords( unixtime, T ) {

	if ( unixtime === this.lastPositionTime ) return;
	this.lastPositionTime = unixtime;

	// use default epoch = J2000
	T = T ? T : julianCenturiesSinceEpoch( unixtime );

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

	// ELP produces Coords in earth ecliptic plane of date, x-axis
	// pointing to spring equinox of date.  We will treat ecliptic
	// plane as fixed (i.e. that of J2000).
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

	// Rotate so xecl2 and yecl2 are the values with x-axis pointing
	// to J2000 equinox.
	const precessionDegrees = earth.precession( T );
	const xecl2 = xecl * cosd( precessionDegrees ) + yecl * sind( precessionDegrees );
	const yecl2 = yecl * cosd( precessionDegrees ) - xecl * sind( precessionDegrees );

	this.ecl.setA(
		xecl2 / ( AU * 1000 ), yecl2 / ( AU * 1000 ), zecl / ( AU * 1000 ) );

	this.ecl.applyQuaternion( this.refQ );

}

// const coords = {};
// function moon_keplerEclipticCoords( unixtime, T ) {

// 	// use default epoch = J2000
// 	T = T ? T : julianCenturiesSinceEpoch( unixtime );

// 	moonCoordinates( T, coords );

// 	moon.ecl.x = coords.dist * sind( 90 - coords.lat ) * cosd( coords.longt );
// 	moon.ecl.y = coords.dist * sind( 90 - coords.lat ) * sind( coords.longt );
// 	moon.ecl.z = coords.dist * cosd( 90 - coords.lat );

// 	moon.ecl.multiplyScalar( invAU );

// }

// moon.ecl is relative to earth, but getPosition returns ecl relative
// to Sun.
function moon_getPosition( unixtime, pos ) {

	// also computes our keplerEclipticCoords
	moon.keplerEclipticCoords( unixtime );
	earth.keplerEclipticCoords( unixtime );

	// According to book moon.ecl is position relative to center of Earth.
	pos.addVectors( this.ecl, earth.ecl );
	pos.multiplyScalar( unit );

	return pos;

}

function isPlanetOrMoonName( name ) {

	return planetObjects[ name ] || moonObjects[ name ];

}

Planet.prototype.computeOrbitalPole = function () {

	const stmpRAAN = new ASpherical();
	const tmp = new AVector();
	const tmp2 = new AVector();

	return function computeOrbitalPole( unixtime, vtr ) {

		let planet = this;
		if ( this === planetObjects.moon ||
			 this === planetObjects.earth ||
			 this === planetObjects.earth_l2 ) {

			// can't compute for earth and moon, so use the barycenter
			planet = planetObjects[ 'earth-moon' ];

		} else if ( this === planetObjects.sun || this === planetObjects.barycenter ) {

			// For Sun, we would like it to be pole of weighted
			// average all the earth's orbits.  Use Jupiter as best
			// approximation since it has most of the planetary mass.
			planet = planetObjects.jupiter;

		}

		let T = unixtime === undefined ? 0 : julianCenturiesSinceEpoch( unixtime );

		// For moons, we must do all this relative to the moon's
		// reference plane instead of Earth's ecliptic.
		// Should work the same for planets except with earth's
		// ecliptic as the ref plane.

		// RAAN wrt refPlane.
		let oMega = planet.oMega_0 + planet.oMega_dot * T;

		// Inclination
		let i = planet.i_0 + planet.i_dot * T;

		// Long. of ascending node wrt refPlane
		stmpRAAN.decl = 0;
		stmpRAAN.ra = oMega;
		tmp.setFromSpherical( stmpRAAN );

		tmp2.copy( Utils.yaxis );
		tmp2.applyAxisAngle( tmp, Utils.radians( i ) );

		// Now rotate to standard coordinates.
		tmp2.applyQuaternion( this.refQ );

		vtr.copy( tmp2 );

		return vtr;

	};

}();

// Ascending node is wrt some plane, defined here by its normal.
// Usually the plane is the equator and the normal is the north pole.
Planet.prototype.findAscendingNode = function () {

	const orbitalPole = new Vector3();
	const axis = new Vector3();
	return function findAscendingNode( normal, node ) {

		let polePlanet = this.parent === undefined || this.parent === 'sun'
			? this
			: planetObjects[ this.parent ];
		polePlanet.computeOrbitalPole( undefined, orbitalPole );

		if ( normal )
			axis.setFromSpherical( normal );
		else
			axis.copy( this._northPole );

		node.copy( orbitalPole );
		node.cross( axis ).multiplyScalar( - 1 ).normalize();

		return node;

	};

}();

export {
	AU,
	Planet,
	planetObjects,
	moonObjects,
	moonInfo,
	isPlanetOrMoonName,
	j2000obliquityRadians,
	julianCenturiesSinceEpoch,
};
