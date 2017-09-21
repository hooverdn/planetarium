var THREE = require( '/usr/lib/node_modules/three/build/three.min.js' );

var starsByConstellation = require( './starsByConstellation.js' );

var unit = 10000;  // stands for 1 AU
var distance = 500.0*unit;
var shellRadius = distance + unit;


function randomInt( n ) {

    return n === 1 ? 0 : Math.floor( n * Math.random() );

}


var constellations = {
    // [ nominative, genitive ]
    And: { abbr: 'And', nom: 'Andromeda', gen: 'Andromedae',
           spritePos: [ { latitude: 30, longitude: 5 } ],
           neighbors: [ 'Cas', 'Lac', 'Peg', 'Per', 'Psc', 'Tri' ],
           explan: '&AElig;thiopian Princess<br>To be Eaten by Cetus' },
    Ant: { abbr: 'Ant', nom: 'Antlia', gen: 'Antliae',
           spritePos: [ { latitude: -32, longitude: 147 } ],
           explan: 'Ship\'s Pump', neighbors: [ 'Crt', 'Hya', 'Pyx', 'Vel', ] },
    Aps: { abbr: 'Aps', nom: 'Apus', gen: 'Apodis',
           spritePos: [ { latitude: -80, longitude: -90 } ],
           explan: 'Bird of Paradise',
           neighbors: [ 'Cen', 'Cha', 'Cir', 'Mus', 'Oct', 'Pav', 'Psc', 'TrA', ] },
    Aqr: { abbr: 'Aqr', nom: 'Aquarius', gen: 'Aquarii',
           spritePos: [ { latitude: -16, longitude: -10 } ],
           explan: 'Water Bearer',
           neighbors: [ 'Aql', 'Cap', 'Cet', 'Equ', 'Peg', 'PsA', 'Scl', ] },
    Aql: { abbr: 'Aql', nom: 'Aquila', gen: 'Aquilae',
           spritePos: [ { latitude: 5, longitude: 302 } ],
           explan: 'Eagle',
           neighbors: [ 'Cap', 'Del', 'Equ', 'Her', 'Sct', 'Ser', 'Sge', 'Vul', ] },
    Ara: { abbr: 'Ara', nom: 'Ara', gen: 'Arae',
           spritePos: [ { latitude: -61, longitude: 258 } ],
           explan: 'Altar',
           neighbors: [ 'Cir', 'Nor', 'Pav', 'Sco', 'Tel', 'TrA',  ] },
    Ari: { abbr: 'Ari', nom: 'Aries', gen: 'Arietis',
           spritePos: [ { latitude: 18, longitude: 50 } ],
           neighbors: [ 'Cet', 'Per', 'Psc', 'Tau', 'Tri', ]},
    Aur: { abbr: 'Aur', nom: 'Auriga', gen: 'Aurigae',
           spritePos: [ { latitude: 47, longitude: 85 } ],
           explan: 'Charioteer',
           neighbors: [ 'Cam', 'Gem', 'Lyn', 'Per', 'Tau', ] },
    Boo: { abbr: 'Boo', nom: 'Bo\u00f6tes', gen: 'Bo&#xf6;tis',
           spritePos: [ { latitude: 30, longitude: 213 } ],
           explan: 'Ploughman',
           neighbors: [ 'Com', 'CrB', 'CVn', 'Dra', 'Her', 'Ser', 'UMa', 'Vir', ] },
    Cae: { abbr: 'Cae', nom: 'Caelum', gen: 'Caeli',
           spritePos: [ { latitude: -40, longitude: 67 } ],
           explan: 'Sky',
           neighbors: [ 'Col', 'Dor', 'Eri', 'For', 'Hor', 'Lep', 'Pic' ] },
    Cam: { abbr: 'Cam', nom: 'Camelopardalis', gen: 'Camelopardalis',
           spritePos: [ { latitude: 72, longitude: 103 } ],
           explan: 'Giraffe',
           neighbors: [ 'Cas', 'Cep', 'Lyn', 'Per', 'UMi', 'UMa' ] },
    Cnc: { abbr: 'Cnc', nom: 'Cancer', gen: 'Cancri',
           spritePos: [ { latitude: 14, longitude: 115 } ],
           neighbors: [ 'CMi', 'Gem', 'Hya', 'Leo', 'Lyn', ] },
    CVn: { abbr: 'CVn', nom: 'Canes Venatici', gen: 'Canum Venaticorum',
           spritePos: [ { latitude: 40, longitude: -175 } ],
           explan: 'Hunting Dogs',
           neighbors: [ 'Com', 'UMa', ] },
    CMa: { abbr: 'CMa', nom: 'Canis Major', gen: 'Canis Majoris',
           spritePos: [ { latitude: -19, longitude: 100 } ],
           explan: 'Orion\'s Larger Hunting Dog',
           neighbors: [ 'Col', 'Mon', 'Lep', 'Ori', 'Pup', ] },
    CMi: { abbr: 'CMi', nom: 'Canis Minor', gen: 'Canis Minoris',
           spritePos: [ { latitude: 4, longitude: 112 } ],
           explan: 'Orion\'s Smaller Hunting Dog',
           neighbors: [ 'Gem', 'Hya', 'Mon', ] },
    Cap: { abbr: 'Cap', nom: 'Capricornus', gen: 'Capricorni',
           spritePos: [ { latitude: -20, longitude: -33 } ],
           neighbors: [ 'Mic', 'PsA', 'Sgr', ] },
    Car: { abbr: 'Car', nom: 'Carina', gen: 'Carinae',
           spritePos: [ { latitude: -60, longitude: 118 } ],
           explan: 'Keel',
           neighbors: [ 'Cha', 'Mus', 'Pic', 'Pup', 'Vel', 'Vol' ] },
    Cas: { abbr: 'Cas', nom: 'Cassiopeia', gen: 'Cassiopeiae',
           spritePos: [ { latitude: 66, longitude: 5 } ],
           neighbors: [ 'Cep', 'Lac', 'Per', 'UMi' ],
           explan: '&AElig;thiopian Queen<br>Andromeda\'s Mother' },
    Cen: { abbr: 'Cen', nom: 'Centaurus', gen: 'Centauri',
           spritePos: [ { latitude: -55, longitude: -175 } ],
           neighbors: [ 'Cir', 'Cru', 'Hya', 'Lup', 'Mus', 'Vel', ] },
    Cep: { abbr: 'Cep', nom: 'Cepheus', gen: 'Cephei',
           spritePos: [ { latitude: 68, longitude: -48 } ],
           neighbors: [ 'Cyg', 'Dra', 'Lac', 'UMi', ],
           explan: '&AElig;thiopian King<br>Andromeda\'s Father' },
    Cet: { abbr: 'Cet', nom: 'Cetus', gen: 'Ceti',
           spritePos: [ { latitude: -15, longitude: 16 } ],
           explan: 'Sea Monster<br>Coming to Eat Andromeda',
           neighbors: [ 'Eri', 'For', 'Psc', 'Scl', 'Tau', ] },
    Cha: { abbr: 'Cha', nom: 'Chamaeleon', gen: 'Chamaeleontis',
           spritePos: [ { latitude: -75, longitude: 160 } ],
           neighbors: [ 'Men', 'Mus', 'Oct', 'Vol', ] },
    Cir: { abbr: 'Cir', nom: 'Circinus', gen: 'Circini',
           spritePos: [ { latitude: -57, longitude: -124 } ],
           explan: 'Compasses',
           neighbors: [ 'Cru', 'Lup', 'Mus', 'Nor', 'TrA', ] },
    Col: { abbr: 'Col', nom: 'Columba', gen: 'Columbae',
           spritePos: [ { latitude: -30, longitude: 90 } ],
           explan: 'Dove',
           neighbors: [ 'Dor', 'Lep', 'Pic', 'Pup' ] },
    Com: { abbr: 'Com', nom: 'Coma Berenices', gen: 'Comae Berenices',
           spritePos: [ { latitude: 22, longitude: 195 } ],
           explan: 'Berenice\'s Hair',
           neighbors: [ 'Leo', 'UMa', 'Vir', ] },
    CrA: { abbr: 'CrA', nom: 'Corona Australis', gen: 'Coronae Australis',
           spritePos: [ { latitude: -38, longitude: 282 } ],
           explan: 'Southern Crown',
           neighbors: [ 'Ind', 'Oph', 'Sgr', 'Tel' ] },
    CrB: { abbr: 'CrB', nom: 'Corona Borealis', gen: 'Coronae Borealis',
           spritePos: [ { latitude: 32, longitude: -122 } ],
           explan: 'Northern Crown',
           neighbors: [ 'Her', 'Ser' ] },
    Crv: { abbr: 'Crv', nom: 'Corvus', gen: 'Corvi',
           spritePos: [ { latitude: -19.5, longitude: 187 } ],
           explan: 'Crow or Raven',
           neighbors: [ 'Crt', 'Hya', 'Vir', ]},
    Crt: { abbr: 'Crt', nom: 'Crater', gen: 'Crateris',
           spritePos: [ { latitude: -13.5, longitude: 175 } ],
           explan: 'Cup',
           neighbors: [ 'Hya', 'Sex', 'Vir', ] },
    Cru: { abbr: 'Cru', nom: 'Crux', gen: 'Crucis',
           spritePos: [ { latitude: -62, longitude: 197 } ],
           explan: 'Cross',
           neighbors: [ 'Mus', 'Vel' ] },
    Cyg: { abbr: 'Cyg', nom: 'Cygnus', gen: 'Cygni',
           spritePos: [ { latitude: 31, longitude: -58 } ],
           explan: 'Swan',
           neighbors: [ 'Del', 'Dra', 'Lac', 'Lyr', 'Sge', 'Vul', ] },
    Del: { abbr: 'Del', nom: 'Delphinus', gen: 'Delphini',
           spritePos: [ { latitude: 11, longitude: 313 } ],
           explan: 'Dolphin',
           neighbors: [ 'Equ', 'Peg', 'Sge', 'Vul' ] },
    Dor: { abbr: 'Dor', nom: 'Dorado', gen: 'Doradus',
           spritePos: [ { latitude: -65, longitude: 92 } ],
           neighbors: [ 'Hor', 'Men', 'Pic', 'Ret', 'Vol' ] },
    Dra: { abbr: 'Dra', nom: 'Draco', gen: 'Draconis',
           spritePos: [ { latitude: 67, longitude: -90 } ],
           explan: 'Dragon',
           neighbors: [ 'Her', 'Lyr', 'UMa', 'UMi', ] },
    Equ: { abbr: 'Equ', nom: 'Equuleus', gen: 'Equulei',
           spritePos: [ { latitude: 7, longitude: 322 } ],
           explan: 'Foal',
           neighbors: [ 'Peg', ] },
    Eri: { abbr: 'Eri', nom: 'Eridanus', gen: 'Eridani',
           spritePos: [ { latitude: -17, longitude: 63 } ],
           neighbors: [ 'For', 'Hor', 'Hyi', 'Lep', 'Ori', 'Phe', 'Tau' ],
           explan: 'Mythical River' },
    For: { abbr: 'For', nom: 'Fornax', gen: 'Fornacis',
           spritePos: [ { latitude: -35, longitude: 52 } ],
           explan: 'Furnace',
           neighbors: [ 'Phe', 'Scl' ]},
    Gem: { abbr: 'Gem', nom: 'Gemini', gen: 'Geminorum',
           spritePos: [ { latitude: 29, longitude: 103 } ],
           neighbors: [ 'Lyn', 'Mon', 'Ori', 'Tau', ] },
    Gru: { abbr: 'Gru', nom: 'Grus', gen: 'Gruis',
           spritePos: [ { latitude: -47.5, longitude: -15 } ],
           explan: 'Crane',
           neighbors: [ 'Ind', 'Mic', 'Phe', 'PsA', 'Tuc', 'Scl' ] },
    Her: { abbr: 'Her', nom: 'Hercules', gen: 'Herculis',
           spritePos: [ { latitude: 42, longitude: 264 } ],
           neighbors: [ 'Lyr', 'Oph', 'Ser', 'Sge', ] },
    Hor: { abbr: 'Hor', nom: 'Horologium', gen: 'Horologii',
           spritePos: [ { latitude: -55, longitude: 115 } ],
           explan: 'Clock',
           neighbors: [ 'Hyi', 'Phe', 'Ret' ] },
    Hya: { abbr: 'Hya', nom: 'Hydra', gen: 'Hydrae',
           spritePos: [ { latitude: -3, longitude: 135 } ],
           neighbors: [ 'Leo', 'Lib', 'Mon', 'Sex', 'Vir' ],
           explan: 'Many-Headed<br>Swamp Serpent' },
    Hyi: { abbr: 'Hyi', nom: 'Hydrus', gen: 'Hydri',
           spritePos: [ { latitude: -75, longitude: 45 } ],
           explan: 'Water Snake',
           neighbors: [ 'Men', 'Oct', 'Phe', 'Ret', 'Tuc', ] },
    Ind: { abbr: 'Ind', nom: 'Indus', gen: 'Indi',
           spritePos: [ { latitude: -57, longitude: 320 } ],
           neighbors: [ 'Mic', 'Pav', 'Sgr', 'Tel', ] },
    Lac: { abbr: 'Lac', nom: 'Lacerta', gen: 'Lacertae',
           spritePos: [ { latitude: 50, longitude: 334 } ],
           explan: 'Lizard',
           neighbors: [ 'Peg', ] },
    Leo: { abbr: 'Leo', nom: 'Leo', gen: 'Leonis',
           spritePos: [ { latitude: 17, longitude: 160 } ],
           neighbors: [ 'LMi', 'Lyn', 'Sex', 'UMa', 'Vir', ] },
    LMi: { abbr: 'LMi', nom: 'Leo Minor', gen: 'Leonis Minoris',
           spritePos: [ { latitude: 36, longitude: 150 } ],
           explan: 'Lesser Lion',
           neighbors: [ 'Lyn', 'UMa' ] },
    Lep: { abbr: 'Lep', nom: 'Lepus', gen: 'Leporis',
           spritePos: [ { latitude: -17, longitude: 75 } ],
           explan: 'Hare',
           neighbors: [ 'Mon', 'Ori' ] },
    Lib: { abbr: 'Lib', nom: 'Libra', gen: 'Librae',
           spritePos: [ { latitude: -22, longitude: 228 } ],
           neighbors: [ 'Lup', 'Oph', 'Sco', 'Ser', 'Vir', ] },
    Lup: { abbr: 'Lup', nom: 'Lupus', gen: 'Lupi',
           spritePos: [ { latitude: -37, longitude: -125 } ],
           explan: 'Wolf',
           neighbors: [ 'Nor', 'Sco', ] },
    Lyn: { abbr: 'Lyn', nom: 'Lynx', gen: 'Lyncis',
           spritePos: [ { latitude: 35, longitude: 137 } ],
           neighbors: [ 'UMa', ] },
    Lyr: { abbr: 'Lyr', nom: 'Lyra', gen: 'Lyrae',
           spritePos: [ { latitude: 33, longitude: 280 } ],
           neighbors: [ 'Vul', ] },
    Men: { abbr: 'Men', nom: 'Mensa', gen: 'Mensae',
           spritePos: [ { latitude: -73, longitude: 82 } ],
           explan: 'Table',
           neighbors: [ 'Oct', 'Ret', 'Vol', ] },
    Mic: { abbr: 'Mic', nom: 'Microscopium', gen: 'Microscopii',
           spritePos: [ { latitude: -43, longitude: -43 } ],
           neighbors: [ 'PsA', 'Sgr', ] },
    Mon: { abbr: 'Mon', nom: 'Monoceros', gen: 'Monocerotis',
           spritePos: [ { latitude: -5, longitude: 115 } ],
           explan: 'One-Horned Rhino',
           neighbors: [ 'Ori', 'Pup' ] },
    Mus: { abbr: 'Mus', nom: 'Musca', gen: 'Muscae',
           spritePos: [ { latitude: -72, longitude: -177 } ],
           explan: 'Fly',
           neighbors: [ 'TrA', 'Vel' ] },
    Nor: { abbr: 'Nor', nom: 'Norma', gen: 'Normae',
           spritePos: [ { latitude: -48, longitude: -118 } ],
           explan: 'Set Square',
           neighbors: [ 'Sco' ] },
    Oct: { abbr: 'Oct', nom: 'Octans', gen: 'Octantis',
           spritePos: [ { latitude: -85, longitude: -10 } ],
           neighbors: [ 'Pav', 'Tuc', ] },
    Oph: { abbr: 'Oph', nom: 'Ophiuchus', gen: 'Ophiuchi',
           spritePos: [ { latitude: -5, longitude: -95 } ],
           explan: 'Snake Handler',
           neighbors: [ 'Sco', 'Sct', 'Ser', 'Sgr' ] },
    Ori: { abbr: 'Ori', nom: 'Orion', gen: 'Orionis',
           spritePos: [ { latitude: 0, longitude: 92 } ],
           explan: 'Hunter', neighbors: [ 'Tau', ], },
    Pav: { abbr: 'Pav', nom: 'Pavo', gen: 'Pavonis',
           spritePos: [ { latitude: -68, longitude: -62 } ],
           explan: 'Peacock',
           neighbors: [ 'Tel', 'TrA', 'Tuc' ], },
    Peg: { abbr: 'Peg', nom: 'Pegasus', gen: 'Pegasi',
           spritePos: [ { latitude: 20, longitude: -5 } ],
           explan: 'Flying Horse in Another Myth', neighbors: [ 'Psc' ], },
    Per: { abbr: 'Per', nom: 'Perseus', gen: 'Persei',
           spritePos: [ { latitude: 55, longitude: 54 } ],
           neighbors: [ 'Tau', 'Tri' ],
           explan: 'Andromeda\'s Rescuer' },
    Phe: { abbr: 'Phe', nom: 'Phoenix', gen: 'Phoenicis',
           spritePos: [ { latitude: -52, longitude: 13 } ],
           neighbors: [ 'Scl', 'Tuc', ] },
    Pic: { abbr: 'Pic', nom: 'Pictor', gen: 'Pictoris',
           spritePos: [ { latitude: -60, longitude: 90 } ],
           explan: 'Painter',
           neighbors: [ 'Pup', 'Vol' ], },
    Psc: { abbr: 'Psc', nom: 'Pisces', gen: 'Piscium',
           spritePos: [ { latitude: 12, longitude: 15 } ],
           explan: 'Fishes', neighbors: [], },
    PsA: { abbr: 'PsA', nom: 'Piscis Austrinus', gen: 'Piscis Austrini',
           spritePos: [ { latitude: -24, longitude: 343 } ],
           explan: 'Southern Fish',
           neighbors: [ 'Scl' ] },
    Pup: { abbr: 'Pup', nom: 'Puppis', gen: 'Puppis',
           spritePos: [ { latitude: -32, longitude: 122 } ],
           explan: 'Poopdeck', neighbors: [ 'Pyx', 'Vel', 'Vol' ] },
    Pyx: { abbr: 'Pyx', nom: 'Pyxis', gen: 'Pyxidis',
           spritePos: [ { latitude: -38, longitude: 138 } ],
           explan: 'Compass', neighbors: [ 'Vel' ], },
    Ret: { abbr: 'Ret', nom: 'Reticulum', gen: 'Reticuli',
           spritePos: [ { latitude: -66, longitude: 65 } ],
           explan: 'Crosshairs', neighbors: [], },
    Sge: { abbr: 'Sge', nom: 'Sagitta', gen: 'Sagittae',
           spritePos: [ { latitude: 15, longitude: 299 } ],
           explan: 'Arrow', neighbors: [ 'Vul' ], },
    Sgr: { abbr: 'Sgr', nom: 'Sagittarius', gen: 'Sagittarii',
           spritePos: [ { latitude: -22, longitude: -70 } ],
           explan: 'Archer', neighbors: [ 'Sct', 'Ser', 'Sco', 'Tel' ], },
    Sco: { abbr: 'Sco', nom: 'Scorpius', gen: 'Scorpii',
           spritePos: [ { latitude: -27, longitude: 254 } ],
           neighbors: [ 'Ser', 'Tel' ], },
    Scl: { abbr: 'Scl', nom: 'Sculptor', gen: 'Sculptoris',
           spritePos: [ { latitude: -32, longitude: 0 } ],
           neighbors: [], },
    Sct: { abbr: 'Sct', nom: 'Scutum', gen: 'Scuti',
           spritePos: [ { latitude: -11, longitude: 278 } ],
           explan: 'Shield', neighbors: [ 'Ser' ], },
    Ser: { abbr: 'Ser', nom: 'Serpens', gen: 'Serpentis',
           spritePos: [ { latitude: 10, longitude: 240 },
                        { latitude: 2, longitude: 280 } ],
           explan: 'Serpent\'s Head', neighbors: [ 'Vir', 'Vul' ], },
    Sex: { abbr: 'Sex', nom: 'Sextans', gen: 'Sextantis',
           spritePos: [ { latitude: -5, longitude: 160 } ],
           neighbors: [ 'Vir', ], },
    Tau: { abbr: 'Tau', nom: 'Taurus', gen: 'Tauri', neighbors: [],
           spritePos: [ { latitude: 20, longitude: 80 } ],
           explan: 'Bull, Protecting<br>Pleiades from Orion' },
    Tel: { abbr: 'Tel', nom: 'Telescopium', gen: 'Telescopii',
           spritePos: [ { latitude: -55, longitude: 288 } ],
           neighbors: [], },
    Tri: { abbr: 'Tri', nom: 'Triangulum', gen: 'Trianguli',
           spritePos: [ { latitude: 35, longitude: 28 } ],
           neighbors: []},
    TrA: { abbr: 'TrA', nom: 'Triangulum Australe', gen: 'Trianguli Austalis',
           spritePos: [ { latitude: -70, longitude: -120 } ],
           explan: 'Southern Triangle', neighbors: [], },
    Tuc: { abbr: 'Tuc', nom: 'Tucana', gen: 'Tucanae',
           spritePos: [ { latitude: -65, longitude: 12 } ],
           neighbors: [], },
    UMa: { abbr: 'UMa', nom: 'Ursa Major', gen: 'Ursae Majoris',
           spritePos: [ { latitude: 50, longitude: 155 } ],
           explan: 'Greater Bear',
           neighbors: [ 'UMi' ], },
    UMi: { abbr: 'UMi', nom: 'Ursa Minor', gen: 'Ursae Minoris',
           spritePos: [ { latitude: 85, longitude: 210 } ],
           explan: 'Lesser Bear, Little Dipper', neighbors: [], },
    Vel: { abbr: 'Vel', nom: 'Vela', gen: 'Velorum',
           spritePos: [ { latitude: -55, longitude: 125 } ],
           explan: 'Sails', neighbors: [],  },
    Vir: { abbr: 'Vir', nom: 'Virgo', gen: 'Virginis',
           spritePos: [ { latitude: -5, longitude: -157 } ],
           neighbors: [], },
    Vol: { abbr: 'Vol', nom: 'Volans', gen: 'Volantis',
           spritePos: [ { latitude: -73, longitude: 107 } ],
           explan: 'Flying Fish', neighbors: [], },
    Vul: { abbr: 'Vul', nom: 'Vulpecula', gen: 'Vulpeculae',
           spritePos: [ { latitude: 23, longitude: 288 } ],
           explan: 'Fox Cub', neighbors: [], },
};


var colorCandidates = [ 0, 1, 2, 3, 4, 5, ];

var noConstellation = { abbr: '', nom: '', gen: '',
                        color: colorCandidates.length };


function compare( const1, const2 ) {

    if ( const1.nom < const2.nom ) {

        return -1;
        
    } else if ( const1.nom === const2.nom ) {

        return 0;

    } else {

        return 1;

    }
        
}


function colorConstellations() {

    var constellationList = [];
    var cstl;
    
    for ( cstl in constellations ) {

        constellations[ cstl ].colors = colorCandidates.slice( 0 );
        constellationList.push( constellations[ cstl ] );

    }

    constellationList.sort( compare );

    var idx, jdx, kdx, colorNo;
    var constellation, neighbors, neighbor;
    
    for ( idx = 0; idx < constellationList.length; idx++ ) {

        constellation = constellationList[ idx ];

        colorNo = constellation.colors[ randomInt( constellation.colors.length ) ];
        constellation.color = colorNo;
        delete constellation.colors;
        
        neighbors = constellation.neighbors;
        for ( var jdx = 0; jdx < neighbors.length; jdx++ ) {

            neighbor = constellations[ neighbors[ jdx ] ];
            kdx = neighbor.colors.indexOf( colorNo );
            if (kdx >= 0 ) {
                
                neighbor.colors.splice( kdx, 1 );
                if ( neighbor.colors.length === 0 ) {

                    return false;

                }
            }
        }
    }
    
    return true;
}

var found = false;
for ( idx = 0; idx < 100 && !found; idx++ ) {

    found = colorConstellations();
    if ( !found ) {

        console.log( 'failed' );

    }
}

if ( found ) {

    for ( abbr in constellations ) {

        delete constellations[ abbr ].neighbors;

    }

    constellations[ '' ] = noConstellation;

    // set constellation stars and bounding box
    var point = new THREE.Vector3();
    var spherical = new THREE.Spherical();
    var constell;
    var box;

    for ( cnstl in constellations ) {
        if ( constellations.hasOwnProperty( cnstl ) ) {

            box = new THREE.Box3();
            var constell = constellations[ cnstl ];
            var stardata = starsByConstellation[ cnstl ];
            constell.stars = stardata;

            for (var idx = 0; idx < stardata.length; idx++) {
                var star = stardata[idx];

                spherical.set( shellRadius,
                               (90 - star.latitude) * Math.PI/180,
                               (star.longitude - 270) * Math.PI/180 );
                point.setFromSpherical( spherical );
                    
                box.expandByPoint( point );

            }

            constell.box = { min: { x: box.min.x, y: box.min.y },
                             max: { x: box.max.x, y: box.max.y }, };
        }
    }

    var fs = require( 'fs' );

    var writer = fs.createWriteStream( process.argv[ 2 ] );

    writer.write( 'var colors = [\n\n' );
    writer.write( "     'hsl(0,70%,80%)',\n" );
    writer.write( "     'hsl(60,60%,70%)',\n" );
    writer.write( "     'hsl(120,50%,65%)',\n" );
    writer.write( "     'hsl(180,80%,65%)',\n" );
    writer.write( "     'hsl(240,100%,80%)',\n" );
    writer.write( "     'hsl(300,90%,75%)',\n" );
    writer.write( "     'grey',\n\n" );
    writer.write( '];\n\n' );

    writer.write( 'var constellations =\n' );
    writer.write( JSON.stringify( constellations, undefined, 4 ) );

    writer.end( '' );

    writer.on( 'finish', () => { console.log( 'finished ' ); } );
}
