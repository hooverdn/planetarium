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

var greekAlpha = {
    Alpha: '\u0391',
    Beta: '\u0392',
    Gamma: '\u0393',
    Delta: '\u0394',
    Epsilon: '\u0395',
    Zeta: '\u0396',
    Eta: '\u0397',
    Theta: '\u0398',
    Iota: '\u0399',
    Kappa: '\u039A',
    Lambda: '\u039B',
    Mu: '\u039C',
    Nu: '\u039D',
    Xi: '\u039E',
    Omicron: '\u039F',
    Pi: '\u03A0',
    Rho: '\u03A1',
    Sigma: '\u03A3',
    Tau: '\u03A4',
    Upsilon: '\u03A5',
    upsih: '\u03D2',
    Phi: '\u03A6',
    Chi: '\u03A7',
    Psi: '\u03A8',
    Omega: '\u03A9',
    alpha: '\u03B1',
    beta: '\u03B2',
    gamma: '\u03B3',
    delta: '\u03B4',
    epsilon: '\u03B5',
    zeta: '\u03B6',
    eta: '\u03B7',
    theta: '\u03B8',
    thetasym:	'\u03D1',
    iota: '\u03B9',
    kappa: '\u03BA',
    lambda: '\u03BB',
    mu: '\u03BC',
    nu: '\u03BD',
    xi: '\u03BE',
    omicron: '\u03BF',
    pi: '\u03C0',
    piv: '\u03D6',
    rho: '\u03C1',
    sigmaf: '\u03C2',
    sigma: '\u03C3',
    tau: '\u03C4',
    upsilon: '\u03C5',
    phi: '\u03C6',
    chi: '\u03C7',
    psi: '\u03C8',
    omega: '\u03C9',
};

function roundTo2(num) {
    return Math.round(num * 100)/100;
}

var Star = function(values) {
    if (values) {
        Object.assign(this, values);
        if (this.magnitude) {
            this.brightness = Math.pow(10, -(this.magnitude + 1.44)/2.5);
        } else {
            console.log('star without magnitude');
        }
    }
}
        
Star.prototype.constructor = Star;

Star.prototype.getGreekLetter = function () {
    var superscript = '';
    var letter = this.letter;
    if (!letter) return undefined;
    // superscripts currently being filtered out in parsing.
    //var idx = letter.indexOf('^');
    //if (idx != -1) {
        //var superscript = letter.substr(idx);
        //superscript = superscript.slice(2, superscript.length - 1);
    //    letter = letter.slice(0, idx);
    //}
    return (greekAlpha[letter] || letter);// + (superscript && ('(' + superscript + ')')); 
};

Star.prototype.getLongName = function () {
    var longName = '';

    longName += this.getGreekLetter() || this.desigNo || ('Bright Star #' + this.bsNo);
    longName += ' ' + this.getConstellationName(1); // genitive form of constell
            
    var starName = this.getName();
    if (starName) {
        longName += ' (' + starName + ')';
    }
    
    return longName;
};

Star.prototype.getDataString = function () {
    var data = this.getLongName();

    data += '; RA: ' + roundTo2(this.longitude) + '&deg;, D: ' +
        roundTo2(this.latitude) + '&deg;';
    if (this.magnitude) {
        data += '; Magnitude: ' + this.magnitude;
    }
    return data;
};

Star.prototype.starNames = {
    And: {
        alpha: 'Alpheratz',
        beta: 'Mirach',
    },
    Aql: {
        alpha: 'Altair',
    },
    Ari: {
        alpha: 'Hamal',
    },
    Aur: {
        alpha: 'Capella',
    },
    Boo: {
        alpha: 'Arcturus',
        beta: 'Nekkar',
        gamma: 'Seginus',
    },
    CMa: {
        alpha: 'Sirius',
        beta: 'Mirzam',
    },
    CMi: {
        alpha: 'Procyon',
        beta: 'Gomeisa',
    },
    CVn: {
        alpha: 'Cor Caroli',
    },
    Cas: {
        alpha: 'Schedar',
    },
    Car: {
        alpha: 'Canopus',
    },
    Cen: {
        alpha: 'Rigil Kentaurus',
    },
    Cep: {
        alpha: 'Alderamin',
    },
    Cet: {
        alpha: 'Menkar',
    },
    CrB: {
        alpha: 'Alphecca',
    },
    Cru: {
        alpha: 'Acrux',
        beta: 'Mimosa',
        gamma: 'Gacrux',
    },
    Cyg: {
        alpha: 'Deneb',
        beta: 'Albireo',
        gamma: 'Sadr',
    },
    Gem: {
        alpha: 'Castor',
        beta: 'Pollux',
    },
    Her: {
        alpha: 'Ras Algethi',
    },
    Hya: {
        alpha: 'Alphard',
    },
    Leo: {
        alpha: 'Regulus',
        beta: 'Denebola',
        gamma: 'Algieba',
        delta: 'Zosma',
    },
    Lyr: {
        alpha: 'Vega',
        beta: 'Sheliak',
        gamma: 'Sulafat',
        eta: 'Aladfar',
        mu: 'Alathfar',
    },
    Ori: {
        alpha: 'Betelgeuse',
        beta: 'Rigel',
        gamma: 'Bellatrix, "Xena Warrior Princess"',
        delta: 'Mintaka',
        epsilon: 'Alnilam',
        zeta: 'Alnitak',
    },
    Peg: {
        alpha: 'Markab',
        beta: 'Scheat',
        gamma: 'Algenib',
        epsilon: 'Enif',
        zeta: 'Homam',
        theta: 'Biham',
        eta: 'Matar',
        
    },
    Per: {
        alpha: 'Mirfak',
        beta: 'Algol',
    },
    PsA: {
        alpha: 'Fomalhaut',
    },
    Sco: {
        alpha: 'Antares',
    },
    Tau: {
        alpha: 'Aldebaran',
        beta: 'Elnath',
        eta: 'Alcyone',
        '20': 'Maia',
        '21': 'Asterope',
        '22': 'Sterope',
        '23': 'Merope',
        '27': 'Atlas',
        '28': 'Pleione',
    },
    UMa: {
        alpha: 'Dubhe',
        beta: 'Merak',
        gamma: 'Phecda',
        delta: 'Megrez',
        epsilon: 'Alioth',
        eta: 'Alkaid',
        zeta: 'Mizar',
        xi: 'Alula Australis',
        iota: 'Talitha',
        nu: 'Alula Borealis',
        chi: 'Al Kaphrah',
        '80': 'Alcor',
    },
    UMi: {
        alpha: 'Polaris',
        beta: 'Kochab',
        gamma: 'Pherkad',
        delta: 'Yildun',
    },
    Vir: {
        alpha: 'Spica',
    },
};

Star.prototype.getName = function () {
    var letter = this.letter || this.desigNo;
    if (this.constell) {
        var constellStars = this.starNames[this.constell];
        return constellStars && constellStars[letter];
    }
    return undefined;
}

Star.prototype.constellationNames = {
    // [ nominative, genitive ]
    And: ['Andromeda', 'Andromedae'],
    Ant: ['Antlia', 'Antliae'],
    Aps: ['Apus', 'Apodis'],
    Aqr: ['Aquarius', 'Aquarii'],
    Aql: ['Aquila', 'Aquilae'],
    Ara: ['Ara', 'Arae'],
    Ari: ['Aries', 'Arietis'],
    Aur: ['Auriga', 'Aurigae'],
    Boo: ['Bo&#xf6;tes', 'Bo&#xf6;tis'],
    Cae: ['Caelum', 'Caeli'],
    Cam: ['Camelopardalis', 'Camelopardalis'],
    Cnc: ['Cancer', 'Cancri'],
    CVn: ['Canes Venatici', 'Canum Venaticorum'],
    CMa: ['Canis Major', 'Canis Majoris'],
    CMi: ['Canis Minor', 'Canis Minoris'],
    Cap: ['Capricornus', 'Capricorni'],
    Car: ['Carina', 'Carinae'],
    Cas: ['Cassiopeia', 'Cassiopeiae'],
    Cen: ['Centaurus', 'Centauri'],
    Cep: ['Cepheus', 'Cephei'],
    Cet: ['Cetus', 'Ceti'],
    Cha: ['Chamaeleon', 'Chamaeleontis'],
    Cir: ['Circinus', 'Circini'],
    Col: ['Columba', 'Columbae'],
    Com: ['Coma Berenices', 'Comae Berenices'],
    CrA: ['Corona Australis', 'Coronae Australis'],
    CrB: ['Corona Borealis', 'Coronae Borealis'],
    Crv: ['Corvus', 'Corvi'],
    Crt: ['Crater', 'Crateris'],
    Cru: ['Crux', 'Crucis'],
    Cyg: ['Cygnus', 'Cygni'],
    Del: ['Delphinus', 'Delphini'],
    Dor: ['Dorado', 'Doradus'],
    Dra: ['Draco', 'Draconis'],
    Equ: ['Equuleus', 'Equulei'],
    Eri: ['Eridanus', 'Eridani'],
    For: ['Fornax', 'Forancis'],
    Gem: ['Gemini', 'Geminorum'],
    Gru: ['Grus', 'Gruis'],
    Her: ['Hercules', 'Herculis'],
    Hor: ['Horologium', 'Horologii'],
    Hya: ['Hydra', 'Hydrae'],
    Hyi: ['Hydrus', 'Hydri'],
    Ind: ['Indus', 'Indi'],
    Lac: ['Lacerta', 'Lacertae'],
    Leo: ['Leo', 'Leonis'],
    LMi: ['Leo Minor', 'Leonis Minoris'],
    Lep: ['Lepus', 'Leporis'],
    Lib: ['Libra', 'Librae'],
    Lup: ['Lupus', 'Lupi'],
    Lyn: ['Lynx', 'Lyncis'],
    Lyr: ['Lyra', 'Lyrae'],
    Men: ['Mensa', 'Mensae'],
    Mic: ['Microscopium', 'Microscopii'],
    Mon: ['Monoceros', 'Monocerotis'],
    Mus: ['Musca', 'Muscae'],
    Nor: ['Norma', 'Normae'],
    Oct: ['Octans', 'Octantis'],
    Oph: ['Ophiuchus', 'Ophiuchi'],
    Ori: ['Orion', 'Orionis'],
    Pav: ['Pavo', 'Pavonis'],
    Peg: ['Pegasus', 'Pegasi'],
    Per: ['Perseus', 'Persei'],
    Phe: ['Phoenix', 'Phoenicis'],
    Pic: ['Pictor', 'Pictoris'],
    Psc: ['Pisces', 'Piscium'],
    PsA: ['Piscis Austrinus', 'Piscis Austrini'],
    Pup: ['Puppis', 'Puppis'],
    Pyx: ['Pyxis', 'Pyxidis'],
    Ret: ['Reticulum', 'Reticuli'],
    Sge: ['Sagitta', 'Sagittae'],
    Sgr: ['Sagittarius', 'Sagittarii'],
    Sco: ['Scorpius', 'Scorpii'],
    Scl: ['Sculptor', 'Sculptoris'],
    Sct: ['Scutum', 'Scuti'],
    Ser: ['Serpens', 'Serpentis'],
    Sex: ['Sextans', 'Sextantis'],
    Tau: ['Taurus', 'Tauri'],
    Tel: ['Telescopium', 'Telescopii'],
    Tri: ['Triangulum', 'Trianguli'],
    TrA: ['Triangulum Australe', 'Trianguli Austalis'],
    Tuc: ['Tucana', 'Tucanae'],
    UMa: ['Ursa Major', 'Ursae Majoris'],
    UMi: ['Ursa Minor', 'Ursae Minoris'],
    Vel: ['Vela', 'Velorum'],
    Vir: ['Virgo', 'Virginis'],
    Vol: ['Volans', 'Volantis'],
    Vul: ['Vulpecula', 'Vulpeculae'],
};

Star.prototype.getConstellationName = function (idx) {
    if (this.constell) {
        var name = this.constellationNames[this.constell][idx];
        return name ? name : this.constell;
    } else {
        return 'No constellation';
    }
}
    
