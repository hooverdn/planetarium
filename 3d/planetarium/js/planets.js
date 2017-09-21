'use_strict';

/*
 * (MIT License)
 * Copyright 2017  Douglas N. Hoover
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

// Determine offsets of sky given latitude, longitude date-time.
// We should be adjusting the north pole for precession.

// Everything here should be in "mathematical" coordinates - x = to right,
// y = horizontally away, z = up.

var secsPerDay = 24 * 60 * 60
var millisPerDay = secsPerDay * 1000;
var j2000 = new Date('2000-01-01T11:58:55.816Z'); // = 12:00:00.000 TDT
var j2000_millis = j2000.getTime();
// Astronomical Unit in KM.
var AU = 149597870.700;

// degrees
var j2000obliquity = 23.43928;

// possibly we should start J2000 on Jan 0 at 00:00:00.000 for this
// one instead of 11:58 on Jan 1.
var julianCenturiesSinceJ2000 = function ( unixtime ) {
    var millisSinceJ2000 = unixtime - j2000_millis;

    var nj = millisSinceJ2000/millisPerDay;

    // Julian centuries since Jan. 1, 2000 - Julian year = 365.25 days.
    return nj/36525; 
};

var siderealTimeAtGreenwichDegrees = function (unixtime ) {
    var millisSinceJ2000 = unixtime - j2000_millis;

    var nj = millisSinceJ2000/millisPerDay;
    var gmstHours = 18.697374558 + 24.06570982441908 * nj;
    //gmst %= 24;
    var gmstDays = gmstHours/24;
    gmst = (gmstDays - Math.floor(gmstDays)) * 24;
    
    return gmst * 15 - 0.2682; // empirical correction to degrees from testing
};

    
var Planet = function(
    name,
    diamKM, color,
    a_0, a_dot, e_0, e_dot, i_0, i_dot, l_0, l_dot,
    obar_0, obar_dot, oMega_0, oMega_dot,
    b, c, s, f
) {
    this.radius = diamKM/(2*AU);
    this.color = color;
    this.name = name;
    this.a_0 = a_0;
    this.a_dot = a_dot;
    this.e_0 =e_0;
    this.e_dot = e_dot;
    this.i_0 = i_0;
    this.i_dot = i_dot;
    this.l_0 = l_0;
    this.l_dot = l_dot,
    this.obar_0 = obar_0;
    this.obar_dot = obar_dot;
    this.oMega_0 = oMega_0;
    this.oMega_dot = oMega_dot;
    if (b) {
        this.b = b;
        this.c = c || 0;
        this.s = s || 0;
        this.f = f || 0;
    }
}

Planet.prototype = {}; // Object.create(Star.prototype);

Planet.prototype.constructor = Planet;

Planet.prototype.getName = function () { return this.name; };

Planet.prototype.getShortName = Planet.prototype.getName;

Planet.prototype.getLongName = function () { return this.name; };
    
Planet.prototype.solveKeplerEquation = function(M, e) {
    // solve M = E - degrees(e) * sind(E)) for E, iteratively
    var e_deg = degrees(e);
    var E = M + e_deg * sind(M);

    while (true) {
        var dM = M - (E - e_deg * sind(E));
        // paper has just e in the next, but that must be wrong
        var dE = dM/(1 - e * cosd(E));
        E += dE;
        if (Math.abs(dE) < this.kepler_eq_tol) {
            break;
        }
    }
        
    return E;
},

Planet.prototype.kepler_eq_tol = 0.000001;
    
Planet.prototype.keplerEclipticCoords = function(unixtime, T) {
    T = T || julianCenturiesSinceJ2000(unixtime);

    var a = this.a_0 + this.a_dot * T;
    var e = this.e_0 + this.e_dot * T;
    var i = this.i_0 + this.i_dot * T;
    var l = this.l_0 + this.l_dot * T;
    var obar = this.obar_0 + this.obar_dot * T;
    var oMega = this.oMega_0 + this.oMega_dot * T;

    var omega = obar - oMega;
    var M = l - obar;
    if (this.b) {
        M += this.b*T*T + this.c * cosd(this.f*T) + this.s * sind(this.f*T);
    }
    M %= 360;
    M = M <= -180 ? M + 360 : M;
    M = M > 180 ? M - 360 : M;
    
    // sind and cosd take degrees, which I think is intended.
    var E = this.solveKeplerEquation(M, e);

    var xpr = a * (cosd(E) - e);
    var ypr = a * Math.sqrt(1 - e*e) * sind(E);
    var zpr = 0;
    
    // coords in J2000 ecliptic plane, x-axis pointing to spring equinox
    var xecl =
        (cosd(omega)*cosd(oMega) - sind(omega)*sind(oMega)*cosd(i)) * xpr +
        ( - sind(omega)*cosd(oMega) - cosd(omega)*sind(oMega)*cosd(i)) * ypr;
    
    var yecl =
        (cosd(omega)*sind(oMega) + sind(omega)*cosd(oMega)*cosd(i)) * xpr +
        ( - sind(omega)*sind(oMega) + cosd(omega)*cosd(oMega)*cosd(i)) * ypr;

    var zecl = sind(omega)*sind(i)*xpr + cosd(omega)*sind(i)*ypr;
    this.ecl = new THREE.Vector3(xecl, yecl, zecl);
}

Planet.prototype.keplerEphemeris = function(unixtime, T) {
    if (this.unixtime && unixtime === this.unixtime) {
        // ephemeris already up-to-date
        return;
    }
    this.unixtime = unixtime;
    var T = T || julianCenturiesSinceJ2000(this.unixtime);

    this.keplerEclipticCoords(this.unixtime, T);
    if (this === earth) {
        this.distance = 0;
        // ra and decl undefined
        return;
    }
    earth.keplerEphemeris(this.unixtime, T);
    var xecl = this.ecl.x - earth.ecl.x;
    var yecl = this.ecl.y - earth.ecl.y;
    var zecl = this.ecl.z - earth.ecl.z;
    
    // J2000 equatorial coordinates
    // Should j2000obliquity be brought up to date?    
    var xeq = xecl;
    var yeq = cosd(j2000obliquity) * yecl - sind(j2000obliquity) * zecl;
    var zeq = sind(j2000obliquity) * yecl + cosd(j2000obliquity) * zecl;

    // now convert to r, RA, D and adjust as in skyAngle?

    var result = {};
    this.distance = Math.sqrt(xeq*xeq + yeq*yeq + zeq*zeq);
    this.ra = acosd(xeq/Math.sqrt(xeq*xeq + yeq*yeq)); // sign?
    if (yeq < 0) this.ra *= -1;
    if (this.ra < 0) this.ra += 360;
    this.decl = 90 - acosd(zeq/Math.sqrt(xeq*xeq + yeq*yeq + zeq*zeq));
};

// Planet.mesh must be set, probably by createPlanet, before calling
// this function.
Planet.prototype.getPosition = function (unit, unixtime) {
    this.keplerEphemeris(unixtime);
    var ecl = this.ecl.clone();
    ecl.multiplyScalar(unit);
    return ecl;
};

Planet.prototype.getDataString = function (unixtime) {
    this.keplerEphemeris(unixtime);
    return this.name + '; RA: ' + roundTo2(this.ra) + '&deg;, D: ' + roundTo2(this.decl) +
        '&deg;, dist. ' + roundTo2(this.distance) + ' AU';
};

// Planets:
// a in astronomical units = mean distance ctr earth to ctr sun
// Should avg of color components = albedo?

var mercury = new Planet(
    'Mercury',
    4879,                     // diam in km
    0x635e58,                 // color in hex; albedo 0.06
    0.38709927, 0.00000037,   // a
    0.20563593, 0.00001906,   // e
    7.00497902, -0.00594749,  // I
    252.25032350, 149472.67411175, // L
    77.45779628, 0.16047689,  // omega_bar
    48.33076593, -0.12534081  // Omega
);

var venus = new Planet(
    'Venus',
    12104,                    // diam in km
    0xf9d77d,                 // color in hex; albedo 0.75
    0.72333566, 0.00000390,   // a
    0.00677672, -0.00004107,  // e
    3.39467605, -0.00078890,  // I
    181.97909950, 58517.81538729, // L
    131.60246718, 0.00268329, // omega_bar149597870.700
    76.67984255, -0.27769418  // Omega
);

var earth_moon = new Planet(
    'Earth-Moon Barycenter',
    12756,                    // diameter in km
    0x6b7084,                 // color in hex; est. albedo 0.30
    1.00000261, 0.00000562,   // a
    0.01671123, -0.00004392,  // e
    -0.00001531, -0.01294668, // I
    100.46457166, 35999.37244981, // L
    102.93768193, 0.32327364, // omega_bar    
    0.0,          0.0         // Omega
);

var earth = new Planet(
    'Earth',
    12756,                    // diameter in km
    0x151d65  //0x6b7084,                 // color in hex; est. albedo 0.30
    // the rest can be undefined
);

var mars = new Planet(
    'Mars',
    6792,                     // diameter in km
    0x795b34,                 // color in hex, albedo 0.12
    1.52371034, 0.00001847,   // a
    0.09339410, 0.00007882,   // e
    1.84969142, -0.00813131,  // I
    -4.55343205, 19140.30268499, // L
    -23.94362959, 0.44441088,  // omega_bar
    49.55953891, -0.29257343   // Omega
);

// Don't need extra fields for now, since
// we are just using Table 2, valid 1800-2050.

var jupiter = new Planet(
    'Jupiter',
    142984,                  // diameter in km
    0xc84b90,                // color in hex, albedo 0.52
    5.20288700, -0.00011607, // a
    0.04838624, -0.00013253, // e
    1.30439695, -0.00183714, // I
    34.39644051, 3034.74612775, // L
    14.72847983, 0.21252668, // omega_bar
    100.47390909, 0.20469106, // Omega
    -0.00012452,              // b
    0.06064060,               // c
    -0.35635438,              // s
    38.35125000               // f
);

var saturn = new Planet(
    'Saturn',
    120536,                   // diameter in km
    0xb89f76,                 // color in hex; albedo 0.47
    9.53667594, -0.00125060, // a
    0.05386179, -0.00050991, // e
    2.48599187, 0.00193609,  // I
    49.95424423, 1222.49362201, // L
    92.59887831, -0.41897216, // omega_bar
    113.66242448, -0.28867794 // Omega
);

var uranus = new Planet(
    'Uranus',
    50724,                  // volumetric mean diameter in km
    0x0087d5,               // from http://maps.jpl.nasa.gov/uranus.html
     19.18916464,  -0.00196176, // a
      0.04725744,   0.00004397, // e
      0.77263783,  -0.00242939, // I
    313.23810451, 428.48202785, // L
    170.95427630,   0.40805281, // omega_bar
     74.01692503,   0.04240589  // Omega
);

var neptune = new Planet(
    'Neptune',
    49266,                      // volumetric mean diameter in km
    0x2fa0ff,
    30.06992276, 0.00026291,    // a
    0.00859048, 0.00005105,     // e
    1.77004347, 0.00035372,     // I
    -55.12002969, 218.45945325, // L
    44.96476227, -0.32241464,   // omega_bar
    131.78422574, -0.00508664   // Omega
);

// Should Sun be a different class?
var sun = new Planet(
    'Sun',
    1391400, 0xffff00,
    0.0, 0.0, // a
    0.0, 0.0, // e
    0.0, 0.0, // I
    0.0, 0.0, // L
    0.0, 0.0, // omega_bar - long. or perihelion
    0.0, 0.0  // Omega - long of ascending node
);

sun.b_v = 0.656;
sun.luminosity = 382.8e24;  // Joules/sec. = watts


var moon = new Planet('Moon', 3474, 0x251e25);

moon.keplerEclipticCoords = function (unixtime, T) {
    T = T || julianCenturiesSinceJ2000(unixtime);

    var elements = moonElements(T);

    var a = elements.a;
    var e = elements.e;
    var oMega = elements.o;
    var omega = elements.w;
    var i = elements.i
    var M = elements.M;
    M = M <= -180 ? M + 360 : M;
    M = M > 180 ? M - 360 : M;

    var E = this.solveKeplerEquation(M, e);

    // coords in own ecliptic plane
    var xpr = a * (cosd(E) - e);
    var ypr = a * Math.sqrt(1 - e*e) * sind(E);
    var zpr = 0;
    
    // coords in J2000 earth ecliptic plane, x-axis pointing to spring equinox
    var xecl =
        (cosd(omega)*cosd(oMega) - sind(omega)*sind(oMega)*cosd(i)) * xpr +
        ( - sind(omega)*cosd(oMega) - cosd(omega)*sind(oMega)*cosd(i)) * ypr;
    
    var yecl =
        (cosd(omega)*sind(oMega) + sind(omega)*cosd(oMega)*cosd(i)) * xpr +
        ( - sind(omega)*sind(oMega) + cosd(omega)*cosd(oMega)*cosd(i)) * ypr;

    var zecl = sind(omega)*sind(i)*xpr + cosd(omega)*sind(i)*ypr;
    this.ecl = new THREE.Vector3(xecl/(AU*1000), yecl/(AU*1000), zecl/(AU*1000));
};

earth.keplerEclipticCoords = function (unixtime, T) {

    earth_moon.keplerEclipticCoords(unixtime, T);
    moon.keplerEphemeris(unixtime, T);

    this.ecl = earth_moon.ecl.clone();
    this.ecl.sub(moon.ecl.clone().multiplyScalar(0.0123));
};

earth.getDataString = function () {
    return this.name;
};

moon.getDataString = function (unixtime) {
    this.keplerEphemeris(unixtime);
    var distanceFromEarth = this.ecl.length();
    return this.name + '; RA: ' + roundTo2(this.ra) + '&deg;, D: ' + roundTo2(this.decl) +
        '&deg;, dist. ' + Math.round(distanceFromEarth*100000)/100000 + ' AU';
};

// Compute ecl relative to earth from ELP osculating orbital elements.
moon.keplerEphemeris = function(unixtime, T) {
    if (this.unixtime && unixtime === this.unixtime) {
        // ephemeris already up-to-date
        return;
    }
    this.unixtime = unixtime;
    var T = T || julianCenturiesSinceJ2000(this.unixtime);

    this.keplerEclipticCoords(this.unixtime, T);
    var xecl = this.ecl.x;
    var yecl = this.ecl.y;
    var zecl = this.ecl.z;
    
    // J2000 equatorial coordinates
    // Should j2000obliquity be brought up to date?    
    var xeq = xecl;
    var yeq = cosd(j2000obliquity) * yecl - sind(j2000obliquity) * zecl;
    var zeq = sind(j2000obliquity) * yecl + cosd(j2000obliquity) * zecl;

    // now convert to r, RA, D and adjust as in skyAngle?

    this.distance = Math.sqrt(xeq*xeq + yeq*yeq + zeq*zeq);
    this.ra = acosd(xeq/Math.sqrt(xeq*xeq + yeq*yeq)); // sign?
    if (yeq < 0) this.ra *= -1;
    if (this.ra < 0) this.ra += 360;
    this.decl = 90 - acosd(zeq/Math.sqrt(xeq*xeq + yeq*yeq + zeq*zeq));
};

// moon.ecl is relative to earth, but getPosition returns ecl relative
// to Sun.
moon.getPosition = function (unit, unixtime) {
    earth.keplerEphemeris(unixtime);  // also calls our keplerEphemeris
    var ecl = this.ecl.clone().add(earth.ecl);
    ecl.multiplyScalar(unit);
    return ecl;
};

var planets = [ sun, mercury, venus, earth, moon, mars, jupiter, saturn ];

