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

var unit = 10000;  // stands for 1 AU
var distance = 500.0*unit;

function getStarPosition( ra, decl, point ) {

    var theta = ra * Math.PI/180;
    var phi = ( 90 - decl ) * Math.PI/180;
    var x = distance * Math.cos( theta ) * Math.sin( phi );
    var y = distance * Math.cos( phi );
    var z = - distance * Math.sin( theta ) * Math.sin( phi );

    point = point || new THREE.Vector3();

    point.x = x;
    point.y = y;
    point.z = z;

    return point;

}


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
    //return (greekAlpha[letter] || letter);// + (superscript && ('(' + superscript + ')'));
    
    return greekAlpha[ letter ];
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
    var shortName = greekAlpha[ this.letter ] || this.desigNo;// || ( 'BS' + this.bsNo );
    //shortName += ( this.constell ? ' ' + this.constell : '' );
            
    var starName = this.getCommonName();
    if (starName) {
        shortName += ' ' + starName;
        //shortName += '&thinsp;(' + starName + ')';
    }
    
    return shortName;
    
};

Star.prototype.getBrightStarNumber = function () {

    var number = ('000' + this.bsNo);
    return number.substring( number.length - 4 );

};

Star.prototype.getLetter = function () {

    return this.getGreekLetter() || this.desigNo;
    // || this.getBrightStarNumber();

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

    'Guard Stars': [ 5563, 5735 ],
    'Pointer Stars': [ 4301, 4295 ],
    'Hyades': [ 1412, 1394, 1346, 1376, 1373, 1389, 1409 ],
    'Pleiades': [ 27, 1165, 1156, 1142, 1145, 1149 ],
    'Belt': [ 1948, 1903, 1852 ],
    'Sword': [ 1899, 1890, 1931 ],
    'The Kids': [ 1605, 1612, 1641 ],
    'Horse and Rider': [ 5054, 5062 ],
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

var color0 = 'hsl(0,100%,75%)';
var color1 = 'hsl(45,100%,75%)';
var color2 = 'hsl(90,100%,75%)';
var color3 = 'hsl(135,100%,75%)';
var color4 = 'hsl(180,100%,75%)';
var color5 = 'hsl(225,100%,75%)';
var color6 = 'hsl(270,100%,75%)';
var color7 = 'hsl(315,100%,75%)';

var constellations = {
    // [ nominative, genitive ]
    And: { abbr: 'And', nom: 'Andromeda', gen: 'Andromedae', color: color0 },
    Ant: { abbr: 'Ant', nom: 'Antlia', gen: 'Antliae', color: color0,
           explan: 'Pump' },
    Aps: { abbr: 'Aps', nom: 'Apus', gen: 'Apodis', color: color2,
           explan: 'Bird of Paradise' },
    Aqr: { abbr: 'Aqr', nom: 'Aquarius', gen: 'Aquarii', color: color3,
           explan: 'Water Bearer' },
    Aql: { abbr: 'Aql', nom: 'Aquila', gen: 'Aquilae', color: color4,
           explan: 'Eagle' },
    Ara: { abbr: 'Ara', nom: 'Ara', gen: 'Arae', color: color1,
           explan: 'Altar' },
    Ari: { abbr: 'Ari', nom: 'Aries', gen: 'Arietis', color: color6 },
    Aur: { abbr: 'Aur', nom: 'Auriga', gen: 'Aurigae', color: color7,
           explan: 'Charioteer' },
    Boo: { abbr: 'Boo', nom: 'Bo&#xf6;tes', gen: 'Bo&#xf6;tis', color: color1,
           explan: 'Ploughman' },
    Cae: { abbr: 'Cae', nom: 'Caelum', gen: 'Caeli', color: color1,
           explan: 'Sky' },
    Cam: { abbr: 'Cam', nom: 'Camelopardalis', gen: 'Camelopardalis',
           color: color1, explan: 'Giraffe' },
    Cnc: { abbr: 'Cnc', nom: 'Cancer', gen: 'Cancri', color: color3 },
    CVn: { abbr: 'CVn', nom: 'Canes Venatici', gen: 'Canum Venaticorum',
           color: color4, explan: 'Hunting Dogs' },
    CMa: { abbr: 'CMa', nom: 'Canis Major', gen: 'Canis Majoris',
           color: color5, explan: 'Greater Dog',
           labelLoc: [ [ 98, -26], [ 109.5, -21.5 ] ] },
    CMi: { abbr: 'CMi', nom: 'Canis Minor', gen: 'Canis Minoris',
           color: color6, explan: 'Lesser Dog' },
    Cap: { abbr: 'Cap', nom: 'Capricornus', gen: 'Capricorni', color: color7 },
    Car: { abbr: 'Car', nom: 'Carina', gen: 'Carinae', color: color0,
           explan: 'Keel' },
    Cas: { abbr: 'Cas', nom: 'Cassiopeia', gen: 'Cassiopeiae', color: color4 },
    Cen: { abbr: 'Cen', nom: 'Centaurus', gen: 'Centauri', color: color2 },
    Cep: { abbr: 'Cep', nom: 'Cepheus', gen: 'Cephei', color: color6 },
    Cet: { abbr: 'Cet', nom: 'Cetus', gen: 'Ceti', color: color6,
           explan: 'Sea Monster' },
    Cha: { abbr: 'Cha', nom: 'Chamaeleon', gen: 'Chamaeleontis', color: color4 },
    Cir: { abbr: 'Cir', nom: 'Circinus', gen: 'Circini', color: color6,
           explan: 'Compasses' },
    Col: { abbr: 'Col', nom: 'Columba', gen: 'Columbae', color: color7,
           explan: 'Dove' },
    Com: { abbr: 'Com', nom: 'Coma Berenices', gen: 'Comae Berenices',
           color: color0, explan: 'Berenice\'s Hair' },
    CrA: { abbr: 'CrA', nom: 'Corona Australis', gen: 'Coronae Australis',
           color: color1, explan: 'Southern Crown' },
    CrB: { abbr: 'CrB', nom: 'Corona Borealis', gen: 'Coronae Borealis',
           color: color4, explan: 'Northern Crown' },
    Crv: { abbr: 'Crv', nom: 'Corvus', gen: 'Corvi', color: color3,
           explan: 'Crow' },
    Crt: { abbr: 'Crt', nom: 'Crater', gen: 'Crateris', color: color4,
           explan: 'Mixing Bowl' },
    Cru: { abbr: 'Cru', nom: 'Crux', gen: 'Crucis', color: color5,
           explan: 'Cross;' },
    Cyg: { abbr: 'Cyg', nom: 'Cygnus', gen: 'Cygni', color: color6,
           explan: 'Swan' },
    Del: { abbr: 'Del', nom: 'Delphinus', gen: 'Delphini', color: color7,
           explan: 'Dolphin' },
    Dor: { abbr: 'Dor', nom: 'Dorado', gen: 'Doradus', color: color0 },
    Dra: { abbr: 'Dra', nom: 'Draco', gen: 'Draconis', color: color4,
           explan: 'Dragon' },
    Equ: { abbr: 'Equ', nom: 'Equuleus', gen: 'Equulei', color: color2,
           explan: 'Foal' },
    Eri: { abbr: 'Eri', nom: 'Eridanus', gen: 'Eridani', color: color3 },
    For: { abbr: 'For', nom: 'Fornax', gen: 'Forancis', color: color4,
           explan: 'Furnace' },
    Gem: { abbr: 'Gem', nom: 'Gemini', gen: 'Geminorum', color: color5 },
    Gru: { abbr: 'Gru', nom: 'Grus', gen: 'Gruis', color: color6,
           explan: 'Crane' },
    Her: { abbr: 'Her', nom: 'Hercules', gen: 'Herculis', color: color7 },
    Hor: { abbr: 'Hor', nom: 'Horologium', gen: 'Horologii', color: color0,
           explan: 'Clock' },
    Hya: { abbr: 'Hya', nom: 'Hydra', gen: 'Hydrae', color: color1 },
    Hyi: { abbr: 'Hyi', nom: 'Hydrus', gen: 'Hydri', color: color2,
           explan: 'Water Snake' },
    Ind: { abbr: 'Ind', nom: 'Indus', gen: 'Indi', color: color3 },
    Lac: { abbr: 'Lac', nom: 'Lacerta', gen: 'Lacertae', color: color2,
           explan: 'Lizard' },
    Leo: { abbr: 'Leo', nom: 'Leo', gen: 'Leonis', color: color5 },
    LMi: { abbr: 'LMi', nom: 'Leo Minor', gen: 'Leonis Minoris',
           color: color7, explan: 'Lesser Lion' },
    Lep: { abbr: 'Lep', nom: 'Lepus', gen: 'Leporis', color: color6,
           explan: 'Hare', labelLoc: [ [ 83, -14.5 ] ]  },
    Lib: { abbr: 'Lib', nom: 'Libra', gen: 'Librae', color: color7 },
    Lup: { abbr: 'Lup', nom: 'Lupus', gen: 'Lupi', color: color0,
           explan: 'Wolf' },
    Lyn: { abbr: 'Lyn', nom: 'Lynx', gen: 'Lyncis', color: color1 },
    Lyr: { abbr: 'Lyr', nom: 'Lyra', gen: 'Lyrae', color: color2 },
    Men: { abbr: 'Men', nom: 'Mensa', gen: 'Mensae', color: color3,
           explan: 'Table' },
    Mic: { abbr: 'Mic', nom: 'Microscopium', gen: 'Microscopii', color: color4 },
    Mon: { abbr: 'Mon', nom: 'Monoceros', gen: 'Monocerotis', color: color0,
           explan: 'Unicorn',
           labelLoc: [ [ 109, -10 ], [ 109, 3 ] ] },
    Mus: { abbr: 'Mus', nom: 'Musca', gen: 'Muscae', color: color6,
           explan: 'Fly' },
    Nor: { abbr: 'Nor', nom: 'Norma', gen: 'Normae', color: color2,
           explan: 'Set Square' },
    Oct: { abbr: 'Oct', nom: 'Octans', gen: 'Octantis', color: color7 },
    Oph: { abbr: 'Oph', nom: 'Ophiuchus', gen: 'Ophiuchi', color: color1,
           explan: 'Snake Handler' },
    Ori: { abbr: 'Ori', nom: 'Orion', gen: 'Orionis', color: color2,
           labelLoc: [ [ 80, 13 ], [ 87, 4.5 ], [ 82, -11 ] ]},
    Pav: { abbr: 'Pav', nom: 'Pavo', gen: 'Pavonis', color: color4,
           explan: 'Peacock' },
    Peg: { abbr: 'Peg', nom: 'Pegasus', gen: 'Pegasi', color: color4 },
    Per: { abbr: 'Per', nom: 'Perseus', gen: 'Persei', color: color5 },
    Phe: { abbr: 'Phe', nom: 'Phoenix', gen: 'Phoenicis', color: color6 },
    Pic: { abbr: 'Pic', nom: 'Pictor', gen: 'Pictoris', color: color3,
           explan: 'Painter' },
    Psc: { abbr: 'Psc', nom: 'Pisces', gen: 'Piscium', color: color2,
           explan: 'Fishes' },
    PsA: { abbr: 'PsA', nom: 'Piscis Austrinus', gen: 'Piscis Austrini',
           color: color1, explan: 'Southern Fish' },
    Pup: { abbr: 'Pup', nom: 'Puppis', gen: 'Puppis', color: color2,
           explan: 'Poopdeck' },
    Pyx: { abbr: 'Pyx', nom: 'Pyxis', gen: 'Pyxidis', color: color7,
           explan: 'Compass' },
    Ret: { abbr: 'Ret', nom: 'Reticulum', gen: 'Reticuli', color: color4,
           explan: 'Crosshairs' },
    Sge: { abbr: 'Sge', nom: 'Sagitta', gen: 'Sagittae', color: color6,
           explan: 'Arrow'},
    Sgr: { abbr: 'Sgr', nom: 'Sagittarius', gen: 'Sagittarii', color: color6 },
    Sco: { abbr: 'Sco', nom: 'Scorpius', gen: 'Scorpii', color: color7 },
    Scl: { abbr: 'Scl', nom: 'Sculptor', gen: 'Sculptoris', color: color0 },
    Sct: { abbr: 'Sct', nom: 'Scutum', gen: 'Scuti', color: color0,
           explan: 'Shield' },
    Ser: { abbr: 'Ser', nom: 'Serpens', gen: 'Serpentis', color: color2 },
    Sex: { abbr: 'Sex', nom: 'Sextans', gen: 'Sextantis', color: color3 },
    Tau: { abbr: 'Tau', nom: 'Taurus', gen: 'Tauri', color: color4 },
    Tel: { abbr: 'Tel', nom: 'Telescopium', gen: 'Telescopii', color: color5 },
    Tri: { abbr: 'Tri', nom: 'Triangulum', gen: 'Trianguli', color: color6 },
    TrA: { abbr: 'TrA', nom: 'Triangulum Australe', gen: 'Trianguli Austalis', color: color7 },
    Tuc: { abbr: 'Tuc', nom: 'Tucana', gen: 'Tucanae', color: color0 },
    UMa: { abbr: 'UMa', nom: 'Ursa Major', gen: 'Ursae Majoris',
           color: color0, explan: 'Greater Bear, Big Dipper, Seven Stars' },
    UMi: { abbr: 'UMi', nom: 'Ursa Minor', gen: 'Ursae Minoris', color: color2,
           explan: 'Lesser Bear, Little Dipper' },
    Vel: { abbr: 'Vel', nom: 'Vela', gen: 'Velorum', color: color5,
           explan: 'Sails' },
    Vir: { abbr: 'Vir', nom: 'Virgo', gen: 'Virginis', color: color4 },
    Vol: { abbr: 'Vol', nom: 'Volans', gen: 'Volantis', color: color6,
           explan: 'Flying Fish' },
    Vul: { abbr: 'Vul', nom: 'Vulpecula', gen: 'Vulpeculae', color: color5,
           explan: 'Fox Cub' },
    // No constellation
    '': { abbr: '', nom: '', gen: '', color: 'grey' },
};

var starGroups = {



};

Star.prototype.getConstellationName = function (idx) {
    if (this.constell) {
        var name = constellations[this.constell][idx];
        return name ? name : this.constell;
    } else {
        return '';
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
