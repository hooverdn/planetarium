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

const THREE = require( 'three' );

const planetLib = require( '../js/planetlib.umd.js' );
const Utils = planetLib.Utils;
const Star = planetLib.Star;
const unit = planetLib.unit;
const distance = planetLib.distance;
const shellRadius = distance + unit;

const starsByConstellation = require( './starsByConstellation.js' );
//const starsByConstellation = require( './pleiades.js' );

function randomInt( n ) {

    return n === 1 ? 0 : Math.floor( n * Math.random() );

}

// Neighbor lists from pages linked from
// https://in-the-sky.org/data/constellations_list.php
// With some extras in case intervening constellations have few bright stars

// Test setup with Taurus as only constellation
// const constellations = {
//     // [ nominative, genitive ]
//     Tau: { abbr: 'Tau', nom: 'Taurus', gen: 'Tauri', neighbors: [],
//            labelPos: [ { latitude: 28, longitude: 75 } ],
//            explan: 'Bull, Protecting<br>Pleiades from Orion',
// 		   neighbors: [],
// 		 },
// };

const constellations = {
    // [ nominative, genitive ]
    And: { abbr: 'And', nom: 'Andromeda', gen: 'Andromedae',
           labelPos: [ { latitude: 36.5, longitude: -2 } ],
		   color: 4,
           neighbors: [ 'Cas', 'Lac', 'Peg', 'Per', 'Psc', 'Tri' ],
           explan: '&AElig;thiopian Princess<br>To be Eaten by Cetus' },
    Ant: { abbr: 'Ant', nom: 'Antlia', gen: 'Antliae',
		   color: 1,
           labelPos: [ { latitude: -31.5, longitude: 147 } ],
           explan: 'Ship\'s Pump', neighbors: [ 'Crt', 'Hya', 'Pyx', 'Vel', ] },
    Aps: { abbr: 'Aps', nom: 'Apus', gen: 'Apodis',
		   color: 2,
           labelPos: [ { latitude: -80, longitude: -90 } ],
           explan: 'Bird of Paradise',
           neighbors: [ 'Ara', 'Cha', 'Cir', 'Mus', 'Oct', 'Pav', 'Psc', 'TrA', ] },
    Aqr: { abbr: 'Aqr', nom: 'Aquarius', gen: 'Aquarii',
		   color: 5,
           labelPos: [ { latitude: -15, longitude: 351 } ],
           explan: 'Water Bearer',
           neighbors: [ 'Aql', 'Cap', 'Cet', 'Del', 'Equ', 'Peg', 'Psc', 'PsA', 'Scl', ] },
    Aql: { abbr: 'Aql', nom: 'Aquila', gen: 'Aquilae',
		   color: 4,
           labelPos: [ { latitude: 5, longitude: 303 } ],
           explan: 'Eagle',
           neighbors: [ 'Aqr', 'Cap', 'Del', 'Equ', 'Her', 'Oph',
                        'Sct', 'Ser', 'Sge', 'Sgr', ] },
    Ara: { abbr: 'Ara', nom: 'Ara', gen: 'Arae',
		   color: 3,
           labelPos: [ { latitude: -58, longitude: 266 } ],
           explan: 'Altar',
           neighbors: [ 'Aps', 'CrA', 'Nor', 'Pav', 'Sco', 'Tel', 'TrA', ] },
    Ari: { abbr: 'Ari', nom: 'Aries', gen: 'Arietis',
		   color: 1,
           labelPos: [ { latitude: 22, longitude: 39 } ],
           neighbors: [ 'Cet', 'Per', 'Psc', 'Tau', 'Tri', ]},
    Aur: { abbr: 'Aur', nom: 'Auriga', gen: 'Aurigae',
		   color: 5,
           labelPos: [ { latitude: 46, longitude: 97 } ],
           explan: 'Charioteer',
           neighbors: [ 'Cam', 'Gem', 'Lyn', 'Per', 'Tau', ] },
    Boo: { abbr: 'Boo', nom: 'Bo\xf6tes', gen: 'Bo\xf6tis',
		   color: 4,
           labelPos: [ { latitude: 32, longitude: 212 } ],
           explan: 'Ploughman',
           neighbors: [ 'Com', 'CrB', 'CVn', 'Dra', 'Her', 'Ser', 'UMa', 'Vir', ] },
    Cae: { abbr: 'Cae', nom: 'Caelum', gen: 'Caeli',
		   color: 1,
           labelPos: [ { latitude: -42.4, longitude: 76 } ],
           explan: 'Sky',
           neighbors: [ 'Col', 'Dor', 'Eri', 'For', 'Hor', 'Lep', 'Pic' ] },
    Cam: { abbr: 'Cam', nom: 'Camelopardalis', gen: 'Camelopardalis',
		   color: 1,
           labelPos: [ { latitude: 75, longitude: 85 } ],
           explan: 'Giraffe',
           neighbors: [ 'Aur', 'Cas', 'Cep', 'Dra', 'Lyn', 'Per', 'UMa', 'UMi' ] },
    Cnc: { abbr: 'Cnc', nom: 'Cancer', gen: 'Cancri',
		   color: 0,
           labelPos: [ { latitude: 14, longitude: 127 } ],
           neighbors: [ 'CMi', 'Gem', 'Hya', 'Leo', 'LMi', 'Lyn', ] },
    CVn: { abbr: 'CVn', nom: 'Canes Venatici', gen: 'Canum Venaticorum',
		   color: 2,
           labelPos: [ { latitude: 45, longitude: 198 } ],
           explan: 'Hunting Dogs',
           neighbors: [ 'Boo', 'Com', 'UMa', ] },
    CMa: { abbr: 'CMa', nom: 'Canis Major', gen: 'Canis Majoris',
		   color: 2,
           labelPos: [ { latitude: -19, longitude: 110 } ],
           explan: 'Orion\'s Larger Hunting Dog',
           neighbors: [ 'Col', 'Lep', 'Mon', 'Ori', 'Pup', ] },
    CMi: { abbr: 'CMi', nom: 'Canis Minor', gen: 'Canis Minoris',
  		   color: 5,
           labelPos: [ { latitude: 7, longitude: 107 } ],
           explan: 'Orion\'s Smaller Hunting Dog',
           neighbors: [ 'Cnc', 'Gem', 'Hya', 'Mon', 'Ori' ] },
    Cap: { abbr: 'Cap', nom: 'Capri- cornus', gen: 'Capricorni',
		   color: 2,
           labelPos: [ { latitude: -21, longitude: -32 } ],
           neighbors: [ 'Aqr', 'Aql', 'Mic', 'PsA', 'Sgr', ] },
    Car: { abbr: 'Car', nom: 'Carina', gen: 'Carinae',
		   color: 0,
           labelPos: [ { latitude: -57, longitude: 115 } ],
           explan: 'Keel',
           neighbors: [ 'Cen', 'Cha', 'Mus', 'Pic', 'Pup', 'Vel', 'Vol' ] },
    Cas: { abbr: 'Cas', nom: 'Cassiopeia', gen: 'Cassiopeiae',
		   color: 5,
           labelPos: [ { latitude: 67.5, longitude: 7 } ],
           neighbors: [ 'And', 'Cam', 'Cep', 'Lac', 'Per' ],
           explan: '&AElig;thiopian Queen<br>Andromeda\'s Mother',
		   main: [ 'alpha', 'beta', 'gamma', 'delta', 'epsilon', ] },
    Cen: { abbr: 'Cen', nom: 'Cen- taurus', gen: 'Centauri',
		   color: 4,
           labelPos: [ { latitude: -55.5, longitude: 215 },
                       { latitude: -44, longitude: 196 } ],
           neighbors: [ 'Ant', 'Car', 'Cir', 'Cru', 'Crv', 'Hya', 'Lib', 'Lup', 'Mus', 'Vel', ] },
    Cep: { abbr: 'Cep', nom: 'Cepheus', gen: 'Cephei',
		   color: 3,
           labelPos: [ { latitude: 67, longitude: -48 } ],
           neighbors: [ 'Cam', 'Cas', 'Cyg', 'Dra', 'Lac', 'UMi', ],
		   main: [ 'alpha', 'beta', 'gamma', 'delta', 'epsilon', 'zeta', 'iota' ],
           explan: '&AElig;thiopian King<br>Andromeda\'s Father' },
    Cet: { abbr: 'Cet', nom: 'Cetus', gen: 'Ceti',
		   color: 4,
           labelPos: [ { latitude: -15, longitude: 16 } ],
           explan: 'Sea Monster<br>Coming to Eat Andromeda',
           neighbors: [ 'Aqr', 'Ari', 'Eri', 'For', 'Psc', 'Scl', 'Tau', ] },
    Cha: { abbr: 'Cha', nom: 'Chamae- leon', gen: 'Chamaeleontis',
		   color: 1,
           labelPos: [ { latitude: -75, longitude: 140 } ],
           neighbors: [ 'Aps', 'Car', 'Men', 'Mus', 'Oct', 'Vol', ] },
    Cir: { abbr: 'Cir', nom: 'Circinus', gen: 'Circini',
		   color: 0,
           labelPos: [ { latitude: -56, longitude: 234 } ],
           explan: 'Compasses',
           neighbors: [ 'Aps', 'Cen', 'Lup', 'Mus', 'Nor', 'TrA', ] },
    Col: { abbr: 'Col', nom: 'Columba', gen: 'Columbae',
		   color: 4,
           labelPos: [ { latitude: -30, longitude: 89 } ],
           explan: 'Dove',
           neighbors: [ 'Cae', 'CMa', 'Lep', 'Pic', 'Pup' ] },
    Com: { abbr: 'Com', nom: 'Coma Berenices', gen: 'Comae Berenices',
		   color: 1,
           labelPos: [ { latitude: 23, longitude: 195 } ],
           explan: 'Berenice\'s Hair',
           neighbors: [ 'Boo', 'CVn', 'Leo', 'UMa', 'Vir', ] },
    CrA: { abbr: 'CrA', nom: 'Corona Australis', gen: 'Coronae Australis',
		   color: 4,
           labelPos: [ { latitude: -38, longitude: 281 } ],
           explan: 'Southern Crown',
		   main: [ 'alpha', 'beta', 'eta^1', 'theta' ],
           neighbors: [ 'Ara', 'Sco', 'Sgr', 'Tel' ] },
    CrB: { abbr: 'CrB', nom: 'Corona Borealis', gen: 'Coronae Borealis',
		   color: 1,
           labelPos: [ { latitude: 31, longitude: 242 } ],
           explan: 'Northern Crown',
		   main: [ 'alpha', 'beta', 'gamma', 'delta', 'epsilon', 'theta' ],
           neighbors: [ 'Boo', 'Her', 'Ser' ] },
    Crv: { abbr: 'Crv', nom: 'Corvus', gen: 'Corvi',
		   color: 0,
           labelPos: [ { latitude: -28, longitude: 187 } ],
           explan: 'Crow or Raven',
           neighbors: [ 'Cen', 'Crt', 'Hya', 'Vir', ]},
    Crt: { abbr: 'Crt', nom: 'Crater', gen: 'Crateris',
		   color: 5,
           labelPos: [ { latitude: -13.5, longitude: 175 } ],
           explan: 'Cup',
           neighbors: [ 'Crv', 'Hya', 'Leo', 'Sex', 'Vir', ] },
    Cru: { abbr: 'Cru', nom: 'Crux', gen: 'Crucis',
		   color: 1,
           labelPos: [ { latitude: -62.5, longitude: 197 } ],
           explan: 'Cross',
           neighbors: [ 'Cen', 'Mus', 'Vel' ] },
    Cyg: { abbr: 'Cyg', nom: 'Cygnus', gen: 'Cygni',
		   color: 1,
           labelPos: [ { latitude: 52, longitude: 315 } ],
           explan: 'Swan',
		   main: [ 'alpha', 'beta', 'gamma', 'delta', 'epsilon', 'eta' ],
           neighbors: [ 'Cep', 'Dra', 'Lac', 'Lyr', 'Peg', 'Sge', 'Vul', ] },
    Del: { abbr: 'Del', nom: 'Delphinus', gen: 'Delphini',
		   color: 2,
           labelPos: [ { latitude: 15, longitude: 316.5 } ],
           explan: 'Dolphin',
		   main: [ 'alpha', 'beta', 'gamma^2', 'delta' ],
           neighbors: [ 'Aqr', 'Aql', 'Equ', 'Peg', 'Sge', 'Vul' ] },
    Dor: { abbr: 'Dor', nom: 'Dorado', gen: 'Doradus',
		   color: 2,
           labelPos: [ { latitude: -59, longitude: 91 } ],
           neighbors: [ 'Cae', 'Hor', 'Hyi', 'Men', 'Pic', 'Ret', 'Vol' ] },
    Dra: { abbr: 'Dra', nom: 'Draco', gen: 'Draconis',
		   color: 2,
           labelPos: [ { latitude: 63, longitude: -82.5 },
                       { latitude: 69, longitude: 210 } ],
           explan: 'Dragon',
		   main: [ 'alpha', 'beta', 'gamma', 'delta', 'epsilon', 'zeta', 'xi', 'theta',
				   'eta', 'iota', 'kappa', 'lambda', 'omicron', 'chi', 'tau',
				   'nu^1', 'omega' ],
           neighbors: [ 'Boo', 'Cam', 'Cep', 'Cyg', 'Her', 'Lyr', 'UMa', 'UMi', ] },
    Equ: { abbr: 'Equ', nom: 'Equuleus', gen: 'Equulei',
		   color: 1,
           labelPos: [ { latitude: 6, longitude: 315 } ],
           explan: 'Foal',
           neighbors: [ 'Aql', 'Del', 'Peg', ] },
    Eri: { abbr: 'Eri', nom: 'Eridanus', gen: 'Eridani',
		   color: 3,
           labelPos: [ { latitude: -17, longitude: 65 },
                       { latitude: -46, longitude: 44 } ],
           neighbors: [ 'Cae', 'Cet', 'For', 'Hor', 'Hyi',
						'Lep', 'Ori', 'Phe', 'Ret', 'Scl', 'Tau', 'Tuc', ],
           explan: 'Mythical River' },
    For: { abbr: 'For', nom: 'Fornax', gen: 'Fornacis',
		   color: 0,
           labelPos: [ { latitude: -35, longitude: 52 } ],
           explan: 'Furnace',
           neighbors: [ 'Cae', 'Cet', 'Eri', 'Hor', 'Phe', 'Scl' ]},
    Gem: { abbr: 'Gem', nom: 'Gemini', gen: 'Geminorum',
		   color: 4,
           labelPos: [ { latitude: 29, longitude: 103 } ],
           neighbors: [ 'Aur', 'Cnc', 'CMi', 'Lyn', 'Mon', 'Ori', 'Tau', ] },
    Gru: { abbr: 'Gru', nom: 'Grus', gen: 'Gruis',
		   color: 2,
           labelPos: [ { latitude: -49, longitude: -14 } ],
           explan: 'Crane',
           neighbors: [ 'Ind', 'Mic', 'Phe', 'PsA', 'Scl', 'Tuc', ] },
    Her: { abbr: 'Her', nom: 'Hercules', gen: 'Herculis',
		   color: 3,
           labelPos: [ { latitude: 43, longitude: 258 } ],
           neighbors: [ 'Aql', 'Boo', 'CrB', 'Dra', 'Lyr', 'Oph', 'Ser', 'Sge', 'Vul' ] },
    Hor: { abbr: 'Hor', nom: 'Horo- logium', gen: 'Horologii',
		   color: 4,
           labelPos: [ { latitude: -50, longitude: 53 } ],
           explan: 'Clock',
           neighbors: [ 'Cae', 'Dor', 'Eri', 'For', 'Hyi', 'Ret' ] },
    Hya: { abbr: 'Hya', nom: 'Hydra', gen: 'Hydrae',
		   color: 2,
           labelPos: [ { latitude: -2.5, longitude: 140 },
                       { latitude: -25.5, longitude: 163 } ],
           neighbors: [ 'Ant', 'Cnc',  'CMi', 'Cen', 'Crv', 'Crt',
						'Leo', 'Lib', 'Lup', 'Mon', 'Pup', 'Sex', 'Vir' ],
           explan: 'Many-Headed<br>Swamp Serpent' },
    Hyi: { abbr: 'Hyi', nom: 'Hydrus', gen: 'Hydri',
		   color: 1,
           labelPos: [ { latitude: -78, longitude: 28 } ],
           explan: 'Water Snake',
           neighbors: [ 'Dor', 'Eri', 'Hor', 'Men', 'Oct', 'Phe', 'Ret', 'Tuc', ] },
    Ind: { abbr: 'Ind', nom: 'Indus', gen: 'Indi',
		   color: 0,
           labelPos: [ { latitude: -57, longitude: 322 } ],
           neighbors: [ 'Gru', 'Mic', 'Oct', 'Pav', 'Sgr', 'Tel', 'Tuc', ] },
    Lac: { abbr: 'Lac', nom: 'Lacerta', gen: 'Lacertae',
		   color: 0,
           labelPos: [ { latitude: 45, longitude: 331 } ],
           explan: 'Lizard',
           neighbors: [ 'And', 'Cas', 'Cep', 'Cyg', 'Peg', ] },
    Leo: { abbr: 'Leo', nom: 'Leo', gen: 'Leonis',
		   color: 4,
           labelPos: [ { latitude: 14.5, longitude: 162 } ],
           neighbors: [ 'Cnc', 'Com', 'Crt', 'Hya', 'LMi',
						'Lyn', 'Sex', 'UMa', 'Vir', ],
		   main: [ 'alpha', 'beta', 'delta', 'eta', 'zeta', 'gamma^1', 'epsilon',
				   'theta', 'mu' ] },
    LMi: { abbr: 'LMi', nom: 'Leo Minor', gen: 'Leonis Minoris',
		   color: 1,
           labelPos: [ { latitude: 29, longitude: 156 } ],
           explan: 'Lesser Lion',
           neighbors: [ 'Cnc', 'Leo', 'Lyn', 'UMa' ] },
    Lep: { abbr: 'Lep', nom: 'Lepus', gen: 'Leporis',
		   color: 5,
           labelPos: [ { latitude: -16, longitude: 75 } ],
           explan: 'Hare',
           neighbors: [ 'Cae', 'CMa', 'Col', 'Eri', 'Mon', 'Ori' ] },
    Lib: { abbr: 'Lib', nom: 'Libra', gen: 'Librae',
		   color: 5,
           labelPos: [ { latitude: -15.5, longitude: 228 } ],
           neighbors: [ 'Cen', 'Hya', 'Lup', 'Oph', 'Sco', 'Ser', 'Vir', ] },
    Lup: { abbr: 'Lup', nom: 'Lupus', gen: 'Lupi',
		   color: 3,
           labelPos: [ { latitude: -36, longitude: 236 } ],
           explan: 'Wolf',
           neighbors: [ 'Cen', 'Cir', 'Hya', 'Lib', 'Nor', 'Sco', ] },
    Lyn: { abbr: 'Lyn', nom: 'Lynx', gen: 'Lyncis',
		   color: 2,
           labelPos: [ { latitude: 40, longitude: 133 } ],
           neighbors: [ 'Aur', 'Cam', 'Cnc', 'Gem', 'Leo', 'LMi', 'UMa', ] },
    Lyr: { abbr: 'Lyr', nom: 'Lyra', gen: 'Lyrae',
		   color: 0,
           labelPos: [ { latitude: 35, longitude: 278 } ],
           neighbors: [ 'Cyg', 'Dra', 'Her', 'Vul', ],
		   main: [ 'alpha', 'beta', 'gamma', 'delta^2', 'zeta^1' ] },
    Men: { abbr: 'Men', nom: 'Mensa', gen: 'Mensae',
		   color: 5,
           labelPos: [ { latitude: -73, longitude: 83 } ],
           explan: 'Table',
           neighbors: [ 'Cha', 'Dor', 'Hyi', 'Oct', 'Ret', 'Vol', ] },
    Mic: { abbr: 'Mic', nom: 'Micro- scopium', gen: 'Microscopii',
		   color: 3,
           labelPos: [ { latitude: -42, longitude: 309 } ],
           neighbors: [ 'Cap', 'Gru', 'Ind', 'PsA', 'Sgr', 'Tel', ] },
    Mon: { abbr: 'Mon', nom: 'Mono- ceros', gen: 'Monocerotis',
 		   color: 3,
           labelPos: [ { latitude: -8.5, longitude: 112 } ],
           explan: 'One-Horned Rhino',
           neighbors: [ 'CMa', 'CMi', 'Gem', 'Hya', 'Lep', 'Ori', 'Pup' ] },
    Mus: { abbr: 'Mus', nom: 'Musca', gen: 'Muscae',
		   color: 3,
           labelPos: [ { latitude: -71, longitude: 176 } ],
           explan: 'Fly',
           neighbors: [ 'Aps', 'Car', 'Cen', 'Cha', 'Cir', 'Cru', 'TrA' ] },
    Nor: { abbr: 'Nor', nom: 'Norma', gen: 'Normae',
		   color: 5,
           labelPos: [ { latitude: -50, longitude: 238 } ],
           explan: 'Set Square',
           neighbors: [ 'Ara', 'Cir', 'Lup', 'Sco', 'TrA', ] },
    Oct: { abbr: 'Oct', nom: 'Octans', gen: 'Octantis',
		   color: 4,
           labelPos: [ { latitude: -83, longitude: -50 } ],
           neighbors: [ 'Aps', 'Cha', 'Hyi', 'Ind', 'Men', 'Pav', 'Tuc', ] },
    Oph: { abbr: 'Oph', nom: 'Ophiuchus', gen: 'Ophiuchi',
		   color: 1,
           labelPos: [ { latitude: -5, longitude: -95 } ],
           explan: 'Snake Handler',
           neighbors: [ 'Aql', 'Her', 'Lib', 'Sco', 'Ser', 'Sgr' ] },
    Ori: { abbr: 'Ori', nom: 'Orion', gen: 'Orionis',
		   color: 1,
           labelPos: [ { latitude: -3, longitude: 90 } ],
           explan: 'Hunter', neighbors: [ 'Eri', 'Gem', 'Lep', 'Mon', 'Tau', ],
		   main: [ 'alpha', 'beta', 'gamma', 'delta', 'epsilon', 'zeta',
				   'iota', 'kappa', 'lambda',
				   'omicron^2', 'pi^2', 'pi^3', 'pi^4', 'pi^5', 'pi^6', ], },
    Pav: { abbr: 'Pav', nom: 'Pavo', gen: 'Pavonis',
		   color: 1,
           labelPos: [ { latitude: -69, longitude: -62 } ],
           explan: 'Peacock',
           neighbors: [ 'Aps', 'Ara', 'Ind', 'Tel', 'TrA', 'Tuc' ], },
    Peg: { abbr: 'Peg', nom: 'Pegasus', gen: 'Pegasi',
		   color: 3,
           labelPos: [ { latitude: 20, longitude: -5 } ],
           explan: 'Flying Horse in Another Myth',
		   neighbors: [ 'And', 'Aqr', 'Cyg', 'Del', 'Equ', 'Lac', 'Psc', 'Vul' ], },
    Per: { abbr: 'Per', nom: 'Perseus', gen: 'Persei',
		   color: 0,
           labelPos: [ { latitude: 56, longitude: 55 } ],
           neighbors: [ 'And', 'Ari', 'Aur', 'Cam', 'Cas', 'Tau', 'Tri' ],
           explan: 'Andromeda\'s Rescuer' },
    Phe: { abbr: 'Phe', nom: 'Phoenix', gen: 'Phoenicis',
		   color: 4,
           labelPos: [ { latitude: -54.5, longitude: 7 } ],
           neighbors: [ 'Eri', 'For', 'Gru', 'Hyi', 'Scl', 'Tuc', ] },
    Pic: { abbr: 'Pic', nom: 'Pictor', gen: 'Pictoris',
		   color: 5,
           labelPos: [ { latitude: -53.5, longitude: 87 } ],
           explan: 'Painter',
           neighbors: [ 'Cae', 'Car', 'Col', 'Dor', 'Pup', 'Vol' ], },
    Psc: { abbr: 'Psc', nom: 'Pisces', gen: 'Piscium',
		   color: 0,
           labelPos: [ { latitude: 0.5, longitude: 25 } ],
           explan: 'Fishes',
		   neighbors: [ 'And', 'Aql', 'Ari', 'Cet', 'Peg', 'Tri', ], },
    PsA: { abbr: 'PsA', nom: 'Piscis Austrinus', gen: 'Piscis Austrini',
		   color: 4,
           labelPos: [ { latitude: -37, longitude: 338 } ],
           explan: 'Southern Fish',
           neighbors: [ 'Aqr', 'Cap', 'Gru', 'Mic', 'Scl' ] },
    Pup: { abbr: 'Pup', nom: 'Puppis', gen: 'Puppis',
		   color: 1,
           labelPos: [ { latitude: -32, longitude: 122 } ],
           explan: 'Poopdeck',
		   neighbors: [ 'CMa', 'Car', 'Col', 'Hya', 'Mon', 'Pic', 'Pyx', 'Vel', ] },
    Pyx: { abbr: 'Pyx', nom: 'Pyxis', gen: 'Pyxidis',
		   color: 5,
           labelPos: [ { latitude: -38, longitude: 138 } ],
           explan: 'Compass',
		   neighbors: [ 'Ant', 'Hya', 'Pup', 'Vel' ], },
    Ret: { abbr: 'Ret', nom: 'Reti- culum', gen: 'Reticuli',
		   color: 0,
           labelPos: [ { latitude: -69, longitude: 62 } ],
           explan: 'Crosshairs',
		   neighbors: [ 'Dor', 'Eri', 'Hor', 'Hyi', 'Men', ], },
    Sge: { abbr: 'Sge', nom: 'Sagitta', gen: 'Sagittae',
		   color: 5,
           labelPos: [ { latitude: 16, longitude: 300.5 } ],
           explan: 'Arrow',
		   main: [ 'alpha', 'beta', 'gamma', 'delta' ],
		   neighbors: [ 'Aql', 'Cyg', 'Del', 'Her', 'Vul' ], },
    Sgr: { abbr: 'Sgr', nom: 'Sagit- tarius', gen: 'Sagittarii',
		   color: 5,
           labelPos: [ { latitude: -25, longitude: 293 } ],
           explan: 'Archer',
		   main: ['gamma', 'delta', 'epsilon', 'lambda', 'zeta', 'sigma', 'tau', 'phi' ],
		   neighbors: [ 'Aql', 'Cap', 'CrA', 'Ind', 'Mic', 'Oph',
						'Sco', 'Sct', 'Ser', 'Sco', 'Tel' ], },
    Sco: { abbr: 'Sco', nom: 'Scorpius', gen: 'Scorpii',
		   color: 0,
           labelPos: [ { latitude: -30, longitude: 255 } ],
           neighbors: [ 'Ara', 'CrA', 'Lib', 'Lup', 'Nor', 'Oph', 'Sgr', 'Tel', ], },
    Scl: { abbr: 'Scl', nom: 'Sculptor', gen: 'Sculptoris',
		   color: 1,
           labelPos: [ { latitude: -31, longitude: 2 } ],
           neighbors: [ 'Aqr', 'Cet', 'Eri', 'For', 'Gru', 'Phe', 'PsA', ], },
    Sct: { abbr: 'Sct', nom: 'Scutum', gen: 'Scuti',
		   color: 2,
           labelPos: [ { latitude: -14, longitude: 283 } ],
           explan: 'Shield',
		   neighbors: [ 'Aql', 'Sgr', 'Ser' ], },
    Ser: { abbr: 'Ser', nom: 'Serpens', gen: 'Serpentis',
		   color: 0,
           labelPos: [ { latitude: 9, longitude: 243 },
                        { latitude: 2, longitude: 280 },
                        { latitude: -15, longitude: 269 } ],
           explan: 'Serpent',
		   neighbors: [ 'Aql', 'Boo', 'CrB', 'Her', 'Lib',
						'Oph', 'Sgr', 'Sct', 'Vir', 'Vul' ], },
    Sex: { abbr: 'Sex', nom: 'Sextans', gen: 'Sextantis',
		   color: 0,
           labelPos: [ { latitude: -6.5, longitude: 160 } ],
           neighbors: [ 'Crt', 'Hya', 'Leo', ], },
    Tau: { abbr: 'Tau', nom: 'Taurus', gen: 'Tauri', neighbors: [],
		   color: 2,
           labelPos: [ { latitude: 28, longitude: 75 } ],
           explan: 'Bull, Protecting<br>Pleiades from Orion',
		   neighbors: [ 'Ari', 'Aur', 'Cet', 'Eri', 'Gem', 'Ori', 'Per', ],
		 },
    Tel: { abbr: 'Tel', nom: 'Tele- scopium', gen: 'Telescopii',
		   color: 2,
           labelPos: [ { latitude: -57.7, longitude: 287 } ],
           neighbors: [ 'Ara', 'CrA', 'Ind', 'Mic', 'Pav', 'Sco', 'Sgr', ], },
    Tri: { abbr: 'Tri', nom: 'Triangulum', gen: 'Trianguli',
		   color: 5,
           labelPos: [ { latitude: 37, longitude: 26 } ],
		   main: [ 'alpha', 'beta', 'gamma' ],
           neighbors: [ 'And', 'Ari', 'Per', 'Psc', ] },
    TrA: { abbr: 'TrA', nom: 'Triangulum Australe', gen: 'Trianguli Austalis',
		   color: 4,
           labelPos: [ { latitude: -73, longitude: 240 } ],
		   labelAngles: [ 135 ],
           explan: 'Southern Triangle',
		   neighbors: [ 'Aps', 'Ara', 'Cir', 'Nor', ], },
    Tuc: { abbr: 'Tuc', nom: 'Tucana', gen: 'Tucanae',
		   color: 5,
           labelPos: [ { latitude: -65, longitude: 347 } ],
           neighbors: [ 'Eri', 'Gru', 'Hyi', 'Ind', 'Oct', 'Phe', ], },
    UMa: { abbr: 'UMa', nom: 'Ursa Major', gen: 'Ursae Majoris',
		   color: 5,
           labelPos: [ { latitude: 50, longitude: 155 } ],
           explan: 'Greater Bear',
           neighbors: [ 'Boo', 'Cam', 'CVn', 'Com', 'Dra', 'Leo', 'LMi', 'Lyn', ], },
    UMi: { abbr: 'UMi', nom: 'Ursa Minor', gen: 'Ursae Minoris',
		   color: 5,
           labelPos: [ { latitude: 83, longitude: 210 } ],
           explan: 'Lesser Bear, Little Dipper', neighbors: [],
		   main: [ 'alpha', 'beta', 'gamma', 'delta', 'epsilon',
				   'zeta', 'eta' ],
		   neighbors: [ 'Cam', 'Cep', 'Dra' ],
		 },
    Vel: { abbr: 'Vel', nom: 'Vela', gen: 'Velorum',
		   color: 2,
           labelPos: [ { latitude: -51, longitude: 140 } ],
           explan: 'Sails',
		   neighbors: [ 'Ant', 'Car', 'Cen', 'Pup', 'Pyx', ],  },
    Vir: { abbr: 'Vir', nom: 'Virgo', gen: 'Virginis',
		   color: 3,
           labelPos: [ { latitude: -5.5, longitude: 203.5 } ],
           neighbors: [ 'Boo', 'Com', 'Crv', 'Crt', 'Hya', 'Leo', 'Lib', 'Ser', ], },
    Vol: { abbr: 'Vol', nom: 'Volans', gen: 'Volantis',
		   color: 4,
           labelPos: [ { latitude: -76, longitude: 107 } ],
           explan: 'Flying Fish',
		   neighbors: [ 'Car', 'Cha', 'Dor', 'Men', 'Pic', ], },
    Vul: { abbr: 'Vul', nom: 'Vulpecula', gen: 'Vulpeculae',
		   color: 4,
           labelPos: [ { latitude: 24, longitude: 307 } ],
           explan: 'Fox Cub',
		   neighbors: [ 'Cyg', 'Del', 'Her', 'Lyr', 'Peg', 'Sge' ], },
};


const colorCandidates = [ 0, 1, 2, 3, 4, 5, ];

const noConstellation = { abbr: '', nom: '', gen: '',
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


function checkConstellationColors( constellationList ) {

    let idx, jdx, kdx, colorNo;
    let constellation, neighbors, neighbor;

	// First, go through the constellations backwards and
	// check that no neighbor has the same color.  If on has, set its colors to
	// [ 0 -5].

	for ( idx = constellationList.length - 1; idx >= 0; idx -- ) {

        constellation = constellationList[ idx ];
		neighbors = constellation.neighbors;
		for ( jdx = 0; jdx < neighbors.length; jdx ++ ) {

			neighbor = constellations[ neighbors[ jdx ] ];
			if ( neighbor.colors.length === 1 &&
				 neighbor.colors[ 0 ] === constellation.colors[ 0 ] ) {

				console.log( 'neighbors have same color ${constellation.abbr} '
							 + ', ${neighbor.abbr}' );

				// start over for this constellation with copy of colorCandidates
				constellation.colors = colorCandidates.slice( 0 );
				break;

			}

		}

	}

	// Now go through all the constellations and if any have no
	// available color, given the colors of their fixed-color neighbors,
	// fail and star over.
    for ( idx = 0; idx < constellationList.length; idx++ ) {

        constellation = constellationList[ idx ];

		if ( constellation.colors.length === 1 ) {

			colorNo = constellation.colors[ 0 ];

			neighbors = constellation.neighbors;
			for ( jdx = 0; jdx < neighbors.length; jdx++ ) {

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

	}
	return true;

}

function colorConstellations( constellationList ) {

    let idx, jdx, kdx, colorNo;
    let constellation, neighbors, neighbor;

    for ( idx = 0; idx < constellationList.length; idx++ ) {

        constellation = constellationList[ idx ];

        colorNo = constellation.colors[ randomInt( constellation.colors.length ) ];
        constellation.color = colorNo;

        neighbors = constellation.neighbors;
        for ( jdx = 0; jdx < neighbors.length; jdx++ ) {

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

    for ( idx = 0; idx < constellationList.length; idx++ ) {

		constellation = constellationList[ idx ];
	    delete constellation.colors;

    }
    return true;
}

let constellationList = [];
let cstl;

for ( cstl in constellations ) {

    constellations[ cstl ].colors = colorCandidates.slice( 0 );
    constellationList.push( constellations[ cstl ] );

}

constellationList.sort( compare );

for ( idx = constellationList.length - 1; idx >= 0; idx -- ) {

	constellationList[ idx ].colors = [ constellationList[ idx ].color ];

}

let found = false;
if ( checkConstellationColors( constellationList ) ) {

	for ( idx = 0; idx < 100 && !found; idx++ ) {

		found = colorConstellations( constellationList );
		if ( ! found ) {

			console.log( 'failed' );

		}

	}

}

if ( ! found ) {

	console.log( 'start over' );
	for ( idx = 0; idx < constellationList.length; idx ++ ) {

		constellationList[ idx ].colors = colorCandidates.slics( 0 );

	}
	for ( idx = 0; idx < 100 && !found; idx++ ) {

		found = colorConstellations( constellationList );
		if ( ! found ) {

			console.log( 'failed' );

		}
	}

}


if ( found ) {

    constellations[ '' ] = noConstellation;

    // set constellation stars

	let allStars = [];
	//let mainStars = [];

	//setMain( constellations );
	makeStarList( constellations, allStars );

    let fs = require( 'fs' );

    let writer = fs.createWriteStream( process.argv[ 2 ] );

    writer.write( 'let constellations =\n' );
    writer.write( JSON.stringify( constellations, undefined, '\t' ) );
	writer.write( ';\n\n' );
	writer.write( 'let allStars =\n' );
    writer.write( JSON.stringify( allStars, undefined, '\t' ) );
	writer.write( ';\n\n' );
	// writer.write( 'let mainStars =\n' );
    // writer.write( JSON.stringify( mainStars, undefined, '\t' ) );
	// writer.write( ';\n\n' );
	
	writer.write( 'export { constellations, allStars };\n' );

    writer.end( '' );

    writer.on( 'finish', () => { console.log( 'finished ' ); } );
}


function makeStarList( constellations, list ) {

    let point = new THREE.Vector3();
    let spherical = new THREE.Spherical();

    for ( let cnstl in constellations ) {

        if ( constellations.hasOwnProperty( cnstl ) ) {

			let constell = constellations[ cnstl ];
			let stardata = starsByConstellation[ cnstl ];
			constell.stars = [];
			for ( let idx = 0; idx < stardata.length; idx ++ ) {

				let star = stardata[ idx ];
				star.constell = cnstl;
				star.main = constell.main
					? constell.main.indexOf( star.letter ) >= 0
					: isMain( star );

				list.push( star );

                spherical.set( shellRadius,
                               (90 - star.latitude) * Math.PI/180,
                               (star.longitude - 270) * Math.PI/180 );
                point.setFromSpherical( spherical );
                    
            }

		}

	}

	list.sort( function ( s1, s2 ) {

		return s1.magnitude - s2.magnitude;

	} );

	for ( let idx = 0; idx < list.length; idx ++ ) {

		let star = list[ idx ];
		star.serialNo = idx;
		constellations[ star.constell ].stars.push( idx );

		// if ( isMain( star ) ) {

		// 	mainStars.push( idx );

		// }

	}

}

function getWellKnownName( star ) {

	let letter = star.letter || star.desigNo;

	if ( star.constell ) {

		let constellStars = Star.wellKnownStarNames[ star.constell ];
		return constellStars && constellStars[ letter ];

	}
	return undefined;

}

function isMain( star ) {

	if (star.main === undefined ) {

		star.main =
			star.constell !== '' &&
			( star.magnitude <= 3.8 ); // || !! getWellKnownName( star ) );

	}

	return star.main;

}

