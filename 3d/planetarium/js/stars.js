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
    longName += ' ' + this.getConstellationName('gen'); // genitive form of constell
            
    var starName = this.getCommonName();
    if (starName) {
        longName += ' (' + starName + ')';
    }
    
    return longName;
};

Star.prototype.getShortName = function () {

    //var shortName = '';

    //var shortName = this.getGreekLetter() || this.desigNo || ( 'BS' + this.bsNo );
    var shortName = greekAlpha[ this.letter ] || '';// || this.desigNo || ( 'BS' + this.bsNo );
    //shortName += ( this.constell ? ' ' + this.constell : '' );
            
    var starName = this.getCommonName();
    if (starName) {
        shortName += ' ' + starName;
        //shortName += '&thinsp;(' + starName + ')';
    }
    
    return shortName;
    
};

Star.prototype.getLetter = function () {

    return this.getGreekLetter() || this.desigNo || ('Bright Star #' + this.bsNo);

};

Star.prototype.getDataString = function () {
    var data = this.getLongName();

    data += '; RA: ' + roundTo2(this.longitude) + '&deg;, D: ' +
        roundTo2(this.latitude) + '&deg;';
    if (this.magnitude) {
        data += '; mag: ' + this.magnitude;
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
        gamma: 'Bellatrix',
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

Star.prototype.starExplan = {

    Aql: {
        alpha: 'Summer Triangle',
    },
    CMa: {
        alpha: 'Dog Star',
    },
    Cyg: {
        alpha: 'Tail, Summer Triangle',
    },
    Lyr: {
        alpha: 'Summer Triangle',
    },
    Ori: {
        gamma: 'Xena Warrior Princess',
    },
};

Star.prototype.starGroups = {

    

};

// Get the star's common name, if there is one.
Star.prototype.getCommonName = function () {
    var letter = this.letter || this.desigNo;
    if (this.constell) {
        var constellStars = this.starNames[this.constell];
        return constellStars && constellStars[letter];
    }
    return undefined;
}

function h2c( hue) {

    return 'hsl(' + hue + ',100%,75%)';

}


var hue = 0;
function nextColor() {
    hue += 208; // 180 + 28
    hue %= 360;
    
    return h2c( hue );
}

var constellations = {
    // [ nominative, genitive ]
    And: { abbr: 'And', nom: 'Andromeda', gen: 'Andromedae', color: nextColor() },
    Ant: { abbr: 'Ant', nom: ' Antlia', gen: 'Antliae', color: nextColor() },
    Aps: { abbr: 'Aps', nom: ' Apus', gen: 'Apodis', color: nextColor() },
    Aqr: { abbr: 'Aqr', nom: ' Aquarius', gen: 'Aquarii', color: nextColor() },
    Aql: { abbr: 'Aql', nom: ' Aquila', gen: 'Aquilae', color: nextColor() },
    Ara: { abbr: 'Ara', nom: ' Ara', gen: 'Arae', color: nextColor() },
    Ari: { abbr: 'Ari', nom: ' Aries', gen: 'Arietis', color: nextColor() },
    Aur: { abbr: 'Aur', nom: ' Auriga', gen: 'Aurigae', color: nextColor() },
    Boo: { abbr: 'Boo', nom: ' Bo&#xf6;tes', gen: 'Bo&#xf6;tis', color: nextColor() },
    Cae: { abbr: 'Cae', nom: ' Caelum', gen: 'Caeli', color: nextColor() },
    Cam: { abbr: 'Cam', nom: ' Camelopardalis', gen: 'Camelopardalis', color: nextColor() },
    Cnc: { abbr: 'Cnc', nom: ' Cancer', gen: 'Cancri', color: nextColor() },
    CVn: { abbr: 'CVn', nom: ' Canes Venatici', gen: 'Canum Venaticorum', color: nextColor() },
    CMa: { abbr: 'CMa', nom: ' Canis Major', gen: 'Canis Majoris', color: nextColor() },
    CMi: { abbr: 'CMi', nom: ' Canis Minor', gen: 'Canis Minoris', color: nextColor() },
    Cap: { abbr: 'Cap', nom: ' Capricornus', gen: 'Capricorni', color: nextColor() },
    Car: { abbr: 'Car', nom: ' Carina', gen: 'Carinae', color: nextColor() },
    Cas: { abbr: 'Cas', nom: ' Cassiopeia', gen: 'Cassiopeiae', color: nextColor() },
    Cen: { abbr: 'Cen', nom: ' Centaurus', gen: 'Centauri', color: nextColor() },
    Cep: { abbr: 'Cep', nom: ' Cepheus', gen: 'Cephei', color: nextColor() },
    Cet: { abbr: 'Cet', nom: ' Cetus', gen: 'Ceti', color: nextColor() },
    Cha: { abbr: 'Cha', nom: ' Chamaeleon', gen: 'Chamaeleontis', color: nextColor() },
    Cir: { abbr: 'Cir', nom: ' Circinus', gen: 'Circini', color: nextColor() },
    Col: { abbr: 'Col', nom: ' Columba', gen: 'Columbae', color: nextColor() },
    Com: { abbr: 'Com', nom: ' Coma Berenices', gen: 'Comae Berenices', color: nextColor() },
    CrA: { abbr: 'CrA', nom: ' Corona Australis', gen: 'Coronae Australis', color: nextColor() },
    CrB: { abbr: 'CrB', nom: ' Corona Borealis', gen: 'Coronae Borealis', color: nextColor() },
    Crv: { abbr: 'Crv', nom: ' Corvus', gen: 'Corvi', color: nextColor() },
    Crt: { abbr: 'Crt', nom: ' Crater', gen: 'Crateris', color: nextColor() },
    Cru: { abbr: 'Cru', nom: ' Crux', gen: 'Crucis', color: nextColor() },
    Cyg: { abbr: 'Cyg', nom: ' Cygnus', gen: 'Cygni', color: nextColor() },
    Del: { abbr: 'Del', nom: ' Delphinus', gen: 'Delphini', color: nextColor() },
    Dor: { abbr: 'Dor', nom: ' Dorado', gen: 'Doradus', color: nextColor() },
    Dra: { abbr: 'Dra', nom: ' Draco', gen: 'Draconis', color: nextColor() },
    Equ: { abbr: 'Equ', nom: ' Equuleus', gen: 'Equulei', color: nextColor() },
    Eri: { abbr: 'Eri', nom: ' Eridanus', gen: 'Eridani', color: nextColor() },
    For: { abbr: 'For', nom: ' Fornax', gen: 'Forancis', color: nextColor() },
    Gem: { abbr: 'Gem', nom: ' Gemini', gen: 'Geminorum', color: nextColor() },
    Gru: { abbr: 'Gru', nom: ' Grus', gen: 'Gruis', color: nextColor() },
    Her: { abbr: 'Her', nom: ' Hercules', gen: 'Herculis', color: nextColor() },
    Hor: { abbr: 'Hor', nom: ' Horologium', gen: 'Horologii', color: nextColor() },
    Hya: { abbr: 'Hya', nom: ' Hydra', gen: 'Hydrae', color: nextColor() },
    Hyi: { abbr: 'Hyi', nom: ' Hydrus', gen: 'Hydri', color: nextColor() },
    Ind: { abbr: 'Ind', nom: ' Indus', gen: 'Indi', color: nextColor() },
    Lac: { abbr: 'Lac', nom: ' Lacerta', gen: 'Lacertae', color: nextColor() },
    Leo: { abbr: 'Leo', nom: ' Leo', gen: 'Leonis', color: nextColor() },
    LMi: { abbr: 'LMi', nom: ' Leo Minor', gen: 'Leonis Minoris', color: nextColor() },
    Lep: { abbr: 'Lep', nom: ' Lepus', gen: 'Leporis', color: nextColor() },
    Lib: { abbr: 'Lib', nom: ' Libra', gen: 'Librae', color: nextColor() },
    Lup: { abbr: 'Lup', nom: ' Lupus', gen: 'Lupi', color: nextColor() },
    Lyn: { abbr: 'Lyn', nom: ' Lynx', gen: 'Lyncis', color: nextColor() },
    Lyr: { abbr: 'Lyr', nom: ' Lyra', gen: 'Lyrae', color: nextColor() },
    Men: { abbr: 'Men', nom: ' Mensa', gen: 'Mensae', color: nextColor() },
    Mic: { abbr: 'Mic', nom: ' Microscopium', gen: 'Microscopii', color: nextColor() },
    Mon: { abbr: 'Mon', nom: ' Monoceros', gen: 'Monocerotis', color: nextColor() },
    Mus: { abbr: 'Mus', nom: ' Musca', gen: 'Muscae', color: nextColor() },
    Nor: { abbr: 'Nor', nom: ' Norma', gen: 'Normae', color: nextColor() },
    Oct: { abbr: 'Oct', nom: ' Octans', gen: 'Octantis', color: nextColor() },
    Oph: { abbr: 'Oph', nom: ' Ophiuchus', gen: 'Ophiuchi', color: nextColor() },
    Ori: { abbr: 'Ori', nom: ' Orion', gen: 'Orionis', color: nextColor() },
    Pav: { abbr: 'Pav', nom: ' Pavo', gen: 'Pavonis', color: nextColor() },
    Peg: { abbr: 'Peg', nom: ' Pegasus', gen: 'Pegasi', color: nextColor() },
    Per: { abbr: 'Per', nom: ' Perseus', gen: 'Persei', color: nextColor() },
    Phe: { abbr: 'Phe', nom: ' Phoenix', gen: 'Phoenicis', color: nextColor() },
    Pic: { abbr: 'Pic', nom: ' Pictor', gen: 'Pictoris', color: nextColor() },
    Psc: { abbr: 'Psc', nom: ' Pisces', gen: 'Piscium', color: nextColor() },
    PsA: { abbr: 'PsA', nom: ' Piscis Austrinus', gen: 'Piscis Austrini', color: nextColor() },
    Pup: { abbr: 'Pup', nom: ' Puppis', gen: 'Puppis', color: nextColor() },
    Pyx: { abbr: 'Pyx', nom: ' Pyxis', gen: 'Pyxidis', color: nextColor() },
    Ret: { abbr: 'Ret', nom: ' Reticulum', gen: 'Reticuli', color: nextColor() },
    Sge: { abbr: 'Sge', nom: ' Sagitta', gen: 'Sagittae', color: nextColor() },
    Sgr: { abbr: 'Sgr', nom: ' Sagittarius', gen: 'Sagittarii', color: nextColor() },
    Sco: { abbr: 'Sco', nom: ' Scorpius', gen: 'Scorpii', color: nextColor() },
    Scl: { abbr: 'Scl', nom: ' Sculptor', gen: 'Sculptoris', color: nextColor() },
    Sct: { abbr: 'Sct', nom: ' Scutum', gen: 'Scuti', color: nextColor() },
    Ser: { abbr: 'Ser', nom: ' Serpens', gen: 'Serpentis', color: nextColor() },
    Sex: { abbr: 'Sex', nom: ' Sextans', gen: 'Sextantis', color: nextColor() },
    Tau: { abbr: 'Tau', nom: ' Taurus', gen: 'Tauri', color: nextColor() },
    Tel: { abbr: 'Tel', nom: ' Telescopium', gen: 'Telescopii', color: nextColor() },
    Tri: { abbr: 'Tri', nom: ' Triangulum', gen: 'Trianguli', color: nextColor() },
    TrA: { abbr: 'TrA', nom: ' Triangulum Australe', gen: 'Trianguli Austalis', color: nextColor() },
    Tuc: { abbr: 'Tuc', nom: ' Tucana', gen: 'Tucanae', color: nextColor() },
    UMa: { abbr: 'UMa', nom: ' Ursa Major', gen: 'Ursae Majoris', color: nextColor() },
    UMi: { abbr: 'UMi', nom: ' Ursa Minor', gen: 'Ursae Minoris', color: nextColor() },
    Vel: { abbr: 'Vel', nom: ' Vela', gen: 'Velorum', color: nextColor() },
    Vir: { abbr: 'Vir', nom: ' Virgo', gen: 'Virginis', color: nextColor() },
    Vol: { abbr: 'Vol', nom: ' Volans', gen: 'Volantis', color: nextColor() },
    Vul: { abbr: 'Vul', nom: ' Vulpecula', gen: 'Vulpeculae', color: nextColor() },
};

Star.prototype.getConstellationName = function (idx) {
    if (this.constell) {
        var name = constellations[this.constell][idx];
        return name ? name : this.constell;
    } else {
        return 'No constellation';
    }
}


var grey = new THREE.Color( 0x7f7f7f );
Star.prototype.getConstellationColor = function () {
    if ( this.constell ) {
        return constellations[ this.constell ].color;
    } else {
        return grey;
    }
}
