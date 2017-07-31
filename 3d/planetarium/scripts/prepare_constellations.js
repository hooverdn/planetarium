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
           neighbors: [ 'Cas', 'Lac', 'Peg', 'Per', 'Psc', 'Tri' ],
           explan: '&AElig;thiopian Princess<br>To be Eaten by Cetus' },
    Ant: { abbr: 'Ant', nom: 'Antlia', gen: 'Antliae',
           explan: 'Ship\'s Pump', neighbors: [ 'Crt', 'Hya', 'Pyx', 'Vel', ] },
    Aps: { abbr: 'Aps', nom: 'Apus', gen: 'Apodis',
           explan: 'Bird of Paradise',
           neighbors: [ 'Cen', 'Cha', 'Cir', 'Mus', 'Oct', 'Pav', 'Psc', 'TrA', ] },
    Aqr: { abbr: 'Aqr', nom: 'Aquarius', gen: 'Aquarii',
           explan: 'Water Bearer',
           neighbors: [ 'Aql', 'Cap', 'Cet', 'Equ', 'Peg', 'PsA', 'Scl', ] },
    Aql: { abbr: 'Aql', nom: 'Aquila', gen: 'Aquilae',
           explan: 'Eagle',
           neighbors: [ 'Cap', 'Del', 'Equ', 'Her', 'Sct', 'Ser', 'Sge', 'Vul', ] },
    Ara: { abbr: 'Ara', nom: 'Ara', gen: 'Arae',
           explan: 'Altar',
           neighbors: [ 'Cir', 'Nor', 'Pav', 'Sco', 'Tel', 'TrA',  ] },
    Ari: { abbr: 'Ari', nom: 'Aries', gen: 'Arietis',
           neighbors: [ 'Cet', 'Per', 'Psc', 'Tau', 'Tri', ]},
    Aur: { abbr: 'Aur', nom: 'Auriga', gen: 'Aurigae',
           explan: 'Charioteer',
           neighbors: [ 'Cam', 'Gem', 'Lyn', 'Per', 'Tau', ] },
    Boo: { abbr: 'Boo', nom: 'Bo&#xf6;tes', gen: 'Bo&#xf6;tis',
           explan: 'Ploughman',
           neighbors: [ 'Com', 'CrB', 'CVn', 'Dra', 'Her', 'Ser', 'UMa', 'Vir', ] },
    Cae: { abbr: 'Cae', nom: 'Caelum', gen: 'Caeli',
           explan: 'Sky',
           neighbors: [ 'Col', 'Dor', 'Eri', 'For', 'Hor', 'Lep', 'Pic' ] },
    Cam: { abbr: 'Cam', nom: 'Camelopardalis', gen: 'Camelopardalis',
           explan: 'Giraffe',
           neighbors: [ 'Cas', 'Cep', 'Lyn', 'Per', 'UMi', 'UMa' ] },
    Cnc: { abbr: 'Cnc', nom: 'Cancer', gen: 'Cancri',
           neighbors: [ 'CMi', 'Gem', 'Hya', 'Leo', 'Lyn', ] },
    CVn: { abbr: 'CVn', nom: 'Canes Venatici', gen: 'Canum Venaticorum',
           explan: 'Hunting Dogs',
           neighbors: [ 'Com', 'UMa', ] },
    CMa: { abbr: 'CMa', nom: 'Canis Major', gen: 'Canis Majoris',
           explan: 'Orion\'s Larger Hunting Dog',
           neighbors: [ 'Col', 'Mon', 'Lep', 'Ori', 'Pup', ] },
    CMi: { abbr: 'CMi', nom: 'Canis Minor', gen: 'Canis Minoris',
           explan: 'Orion\'s Smaller Hunting Dog',
           neighbors: [ 'Gem', 'Hya', 'Mon', ] },
    Cap: { abbr: 'Cap', nom: 'Capricornus', gen: 'Capricorni',
           neighbors: [ 'Mic', 'PsA', 'Sgr', ] },
    Car: { abbr: 'Car', nom: 'Carina', gen: 'Carinae',
           explan: 'Keel',
           neighbors: [ 'Cha', 'Mus', 'Pic', 'Pup', 'Vel', 'Vol' ] },
    Cas: { abbr: 'Cas', nom: 'Cassiopeia', gen: 'Cassiopeiae',
           neighbors: [ 'Cep', 'Lac', 'Per', 'UMi' ],
           explan: '&AElig;thiopian Queen<br>Andromeda\'s Mother' },
    Cen: { abbr: 'Cen', nom: 'Centaurus', gen: 'Centauri',
           neighbors: [ 'Cir', 'Cru', 'Hya', 'Lup', 'Mus', 'Vel', ] },
    Cep: { abbr: 'Cep', nom: 'Cepheus', gen: 'Cephei',
           neighbors: [ 'Cyg', 'Lac', 'UMi', ],
           explan: '&AElig;thiopian King<br>Andromeda\'s Father' },
    Cet: { abbr: 'Cet', nom: 'Cetus', gen: 'Ceti',
           explan: 'Sea Monster<br>Coming to Eat Andromeda',
           neighbors: [ 'Eri', 'For', 'Psc', 'Scl', 'Tau', ] },
    Cha: { abbr: 'Cha', nom: 'Chamaeleon', gen: 'Chamaeleontis',
           neighbors: [ 'Men', 'Mus', 'Oct', 'Vol', ] },
    Cir: { abbr: 'Cir', nom: 'Circinus', gen: 'Circini',
           explan: 'Compasses',
           neighbors: [ 'Cru', 'Lup', 'Mus', 'Nor', 'TrA', ] },
    Col: { abbr: 'Col', nom: 'Columba', gen: 'Columbae',
           explan: 'Dove',
           neighbors: [ 'Dor', 'Lep', 'Pic', 'Pup' ] },
    Com: { abbr: 'Com', nom: 'Coma Berenices', gen: 'Comae Berenices',
           explan: 'Berenice\'s Hair',
           neighbors: [ 'Leo', 'UMa', 'Vir', ] },
    CrA: { abbr: 'CrA', nom: 'Corona Australis', gen: 'Coronae Australis',
           explan: 'Southern Crown',
           neighbors: [ 'Ind', 'Oph', 'Sgr', 'Tel' ] },
    CrB: { abbr: 'CrB', nom: 'Corona Borealis', gen: 'Coronae Borealis',
           explan: 'Northern Crown',
           neighbors: [ 'Her', 'Ser' ] },
    Crv: { abbr: 'Crv', nom: 'Corvus', gen: 'Corvi',
           explan: 'Crow or Raven',
           neighbors: [ 'Crt', 'Hya', 'Vir', ]},
    Crt: { abbr: 'Crt', nom: 'Crater', gen: 'Crateris',
           explan: 'Cup',
           neighbors: [ 'Hya', 'Sex', 'Vir', ] },
    Cru: { abbr: 'Cru', nom: 'Crux', gen: 'Crucis',
           explan: 'Cross',
           neighbors: [ 'Mus', 'Vel' ] },
    Cyg: { abbr: 'Cyg', nom: 'Cygnus', gen: 'Cygni',
           explan: 'Swan',
           neighbors: [ 'Del', 'Dra', 'Lac', 'Lyr', 'Sge', 'Vul', ] },
    Del: { abbr: 'Del', nom: 'Delphinus', gen: 'Delphini',
           explan: 'Dolphin',
           neighbors: [ 'Equ', 'Peg', 'Sge', 'Vul' ] },
    Dor: { abbr: 'Dor', nom: 'Dorado', gen: 'Doradus',
           neighbors: [ 'Hor', 'Men', 'Pic', 'Ret', 'Vol' ] },
    Dra: { abbr: 'Dra', nom: 'Draco', gen: 'Draconis',
           explan: 'Dragon',
           neighbors: [ 'Her', 'Lyr', 'UMa', 'UMi', ] },
    Equ: { abbr: 'Equ', nom: 'Equuleus', gen: 'Equulei',
           explan: 'Foal',
           neighbors: [ 'Peg', ] },
    Eri: { abbr: 'Eri', nom: 'Eridanus', gen: 'Eridani',
           neighbors: [ 'For', 'Hor', 'Hyi', 'Lep', 'Ori', 'Phe', 'Tau' ],
           explan: 'Mythical River' },
    For: { abbr: 'For', nom: 'Fornax', gen: 'Fornacis',
           explan: 'Furnace',
           neighbors: [ 'Phe', 'Scl' ]},
    Gem: { abbr: 'Gem', nom: 'Gemini', gen: 'Geminorum',
           neighbors: [ 'Lyn', 'Mon', 'Ori', 'Tau', ] },
    Gru: { abbr: 'Gru', nom: 'Grus', gen: 'Gruis',
           explan: 'Crane',
           neighbors: [ 'Ind', 'Mic', 'Phe', 'PsA', 'Tuc', 'Scl' ] },
    Her: { abbr: 'Her', nom: 'Hercules', gen: 'Herculis',
           neighbors: [ 'Lyr', 'Oph', 'Ser', 'Sge', ] },
    Hor: { abbr: 'Hor', nom: 'Horologium', gen: 'Horologii',
           explan: 'Clock',
           neighbors: [ 'Hyi', 'Phe', 'Ret' ] },
    Hya: { abbr: 'Hya', nom: 'Hydra', gen: 'Hydrae',
           neighbors: [ 'Leo', 'Lib', 'Mon', 'Sex', 'Vir' ],
           explan: 'Many-Headed<br>Swamp Serpent' },
    Hyi: { abbr: 'Hyi', nom: 'Hydrus', gen: 'Hydri',
           explan: 'Water Snake',
           neighbors: [ 'Men', 'Oct', 'Phe', 'Ret', 'Tuc', ] },
    Ind: { abbr: 'Ind', nom: 'Indus', gen: 'Indi',
           neighbors: [ 'Mic', 'Pav', 'Sgr', 'Tel', ] },
    Lac: { abbr: 'Lac', nom: 'Lacerta', gen: 'Lacertae',
           explan: 'Lizard',
           neighbors: [ 'Peg', ] },
    Leo: { abbr: 'Leo', nom: 'Leo', gen: 'Leonis',
           neighbors: [ 'LMi', 'Lyn', 'Sex', 'UMa', 'Vir', ] },
    LMi: { abbr: 'LMi', nom: 'Leo Minor', gen: 'Leonis Minoris',
           explan: 'Lesser Lion',
           neighbors: [ 'Lyn', 'UMa' ] },
    Lep: { abbr: 'Lep', nom: 'Lepus', gen: 'Leporis',
           explan: 'Hare',
           neighbors: [ 'Mon', 'Ori' ] },
    Lib: { abbr: 'Lib', nom: 'Libra', gen: 'Librae',
           neighbors: [ 'Lup', 'Oph', 'Sco', 'Ser', 'Vir', ] },
    Lup: { abbr: 'Lup', nom: 'Lupus', gen: 'Lupi',
           explan: 'Wolf',
           neighbors: [ 'Nor', 'Sco', ] },
    Lyn: { abbr: 'Lyn', nom: 'Lynx', gen: 'Lyncis',
           neighbors: [ 'UMa', ] },
    Lyr: { abbr: 'Lyr', nom: 'Lyra', gen: 'Lyrae',
           neighbors: [ 'Vul', ] },
    Men: { abbr: 'Men', nom: 'Mensa', gen: 'Mensae',
           explan: 'Table',
           neighbors: [ 'Oct', 'Ret', 'Vol', ] },
    Mic: { abbr: 'Mic', nom: 'Microscopium', gen: 'Microscopii',
           neighbors: [ 'PsA', 'Sgr', ] },
    Mon: { abbr: 'Mon', nom: 'Monoceros', gen: 'Monocerotis',
           explan: 'One-Horned Rhino',
           neighbors: [ 'Ori', 'Pup' ] },
    Mus: { abbr: 'Mus', nom: 'Musca', gen: 'Muscae',
           explan: 'Fly',
           neighbors: [ 'TrA', 'Vel' ] },
    Nor: { abbr: 'Nor', nom: 'Norma', gen: 'Normae',
           explan: 'Set Square',
           neighbors: [ 'Sco' ] },
    Oct: { abbr: 'Oct', nom: 'Octans', gen: 'Octantis',
           neighbors: [ 'Pav', 'Tuc', ] },
    Oph: { abbr: 'Oph', nom: 'Ophiuchus', gen: 'Ophiuchi',
           explan: 'Snake Handler',
           neighbors: [ 'Sco', 'Sct', 'Ser', 'Sgr' ] },
    Ori: { abbr: 'Ori', nom: 'Orion', gen: 'Orionis',
           explan: 'Hunter', neighbors: [ 'Tau', ], },
    Pav: { abbr: 'Pav', nom: 'Pavo', gen: 'Pavonis',
           explan: 'Peacock',
           neighbors: [ 'Tel', 'TrA', 'Tuc' ], },
    Peg: { abbr: 'Peg', nom: 'Pegasus', gen: 'Pegasi',
           explan: 'Flying Horse in Another Myth', neighbors: [ 'Psc' ], },
    Per: { abbr: 'Per', nom: 'Perseus', gen: 'Persei',
           neighbors: [ 'Tau', 'Tri' ],
           explan: 'Andromeda\'s Rescuer' },
    Phe: { abbr: 'Phe', nom: 'Phoenix', gen: 'Phoenicis',
           neighbors: [ 'Scl', 'Tuc', ] },
    Pic: { abbr: 'Pic', nom: 'Pictor', gen: 'Pictoris',
           explan: 'Painter',
           neighbors: [ 'Pup', 'Vol' ], },
    Psc: { abbr: 'Psc', nom: 'Pisces', gen: 'Piscium',
           explan: 'Fishes', neighbors: [], },
    PsA: { abbr: 'PsA', nom: 'Piscis Austrinus', gen: 'Piscis Austrini',
           explan: 'Southern Fish',
           neighbors: [ 'Scl' ] },
    Pup: { abbr: 'Pup', nom: 'Puppis', gen: 'Puppis',
           explan: 'Poopdeck', neighbors: [ 'Pyx', 'Vel', 'Vol' ] },
    Pyx: { abbr: 'Pyx', nom: 'Pyxis', gen: 'Pyxidis',
           explan: 'Compass', neighbors: [ 'Vel' ], },
    Ret: { abbr: 'Ret', nom: 'Reticulum', gen: 'Reticuli',
           explan: 'Crosshairs', neighbors: [], },
    Sge: { abbr: 'Sge', nom: 'Sagitta', gen: 'Sagittae',
           explan: 'Arrow', neighbors: [ 'Vul' ], },
    Sgr: { abbr: 'Sgr', nom: 'Sagittarius', gen: 'Sagittarii',
           explan: 'Archer', neighbors: [ 'Sct', 'Ser', 'Sco', 'Tel' ], },
    Sco: { abbr: 'Sco', nom: 'Scorpius', gen: 'Scorpii',
           neighbors: [ 'Ser', 'Tel' ], },
    Scl: { abbr: 'Scl', nom: 'Sculptor', gen: 'Sculptoris',
           neighbors: [], },
    Sct: { abbr: 'Sct', nom: 'Scutum', gen: 'Scuti',
           explan: 'Shield', neighbors: [ 'Ser' ], },
    Ser: { abbr: 'Ser', nom: 'Serpens Caput', gen: 'Serpentis',
           explan: 'Serpent\'s Head', neighbors: [ 'Vir', 'Vul' ], },
    SrC: { abbr: 'SrC', nom: 'Serpens Cauda', gen: 'Serpentis',
           explan: 'Serpent\'s Tail' },
    Sex: { abbr: 'Sex', nom: 'Sextans', gen: 'Sextantis',
           neighbors: [ 'Vir', ], },
    Tau: { abbr: 'Tau', nom: 'Taurus', gen: 'Tauri', neighbors: [],
           explan: 'Bull, Protecting<br>Pleiades from Orion' },
    Tel: { abbr: 'Tel', nom: 'Telescopium', gen: 'Telescopii',
           neighbors: [], },
    Tri: { abbr: 'Tri', nom: 'Triangulum', gen: 'Trianguli',
           neighbors: []},
    TrA: { abbr: 'TrA', nom: 'Triangulum Australe', gen: 'Trianguli Austalis',
           explan: 'Southern Triangle', neighbors: [], },
    Tuc: { abbr: 'Tuc', nom: 'Tucana', gen: 'Tucanae', neighbors: [], },
    UMa: { abbr: 'UMa', nom: 'Ursa Major', gen: 'Ursae Majoris',
           explan: 'Greater Bear',
           neighbors: [ 'UMi' ], },
    UMi: { abbr: 'UMi', nom: 'Ursa Minor', gen: 'Ursae Minoris',
           explan: 'Lesser Bear, Little Dipper', neighbors: [], },
    Vel: { abbr: 'Vel', nom: 'Vela', gen: 'Velorum',
           explan: 'Sails', neighbors: [],  },
    Vir: { abbr: 'Vir', nom: 'Virgo', gen: 'Virginis', neighbors: [], },
    Vol: { abbr: 'Vol', nom: 'Volans', gen: 'Volantis',
           explan: 'Flying Fish', neighbors: [], },
    Vul: { abbr: 'Vul', nom: 'Vulpecula', gen: 'Vulpeculae',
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

        if ( cstl !== 'SrC' ) {
            // serpens cauda will get the same color as serpens (caput)
            // - neighbors of Ser are neighbors of either
            constellations[ cstl ].colors = colorCandidates.slice( 0 );
            constellationList.push( constellations[ cstl ] );

        }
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

    constellations.SrC.color = constellations.Ser.color;
    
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
