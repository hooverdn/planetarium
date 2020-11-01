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

let LineByLineReader = require('line-by-line');
let lr = new LineByLineReader(process.argv[2]); // 'bsc5.data'

// list of stars
console.log( 'let stars = [' );

const greekAlphaMap = {
	Alp: 'alpha',
	Bet: 'beta',
	Gam: 'gamma',
	Del: 'delta',
	Eps: 'epsilon',
	Zet: 'zeta',
	Eta: 'eta',
	The: 'theta',
	Iot: 'iota',
	Kap: 'kappa',
	Lam: 'lambda',
	Mu: 'mu',
	Nu: 'nu',
	Xi: 'xi',
	Omi: 'omicron',
	Pi: 'pi',
	Rho: 'rho',
	Sig: 'sigma',
	Tau: 'tau',
	Ups: 'upsilon',
	Phi: 'phi',
	Chi: 'chi',
	Psi: 'psi',
	Ome: 'omega',
};

function isGreek( str ) {

	return greekAlphaMap.hasOwnProperty( str );

}

function isInt( str ) {

	return ! isNaN( parseInt( str ) );

}

// Should return an array and add the elements in parseLine.  That
// will make the numbering clearer.
function parseFlamsteedBayer(line) {

	let flam = line.substring(4, 7).trim();
	let bayer = line.substring(7, 10).trim();
	let superscript = line.substring( 10, 11).trim();

	if ( ( flam === '' || isInt( flam ) ) &&
		 ( bayer === '' ||
		   ( isGreek( bayer ) && ( superscript === '' || isInt( superscript ) ) ) ) ) {

		// Flamsteed number plus Bayer letter, possibly with subscript.
		if ( bayer === '' ) {

			return [ flam, '', '', '' ];

		} else {

			return [ flam, '\'' + bayer + '\'', superscript, '' ] ;
		}

	} else {

		// some other kind of name
		let other = line.substring( 4, 11 ).trim();
		return [ '', '', '', '\'' + other + '\'' ];

	}

}

function parseVariableStarId(line) {

	let vbleStarId = line.substring(51, 60).trim();
	if ( vbleStarId === '' ) return undefined;
	let components = vbleStarId.split( new RegExp( '\\s+' ) );

	return components.length === 2 ? components : undefined;

}

let parseLine = function(line) {

	// What about quotation marks?
	let starData = '\t[ ';
	starData += line.substring(0, 4).trim() + ', '; // HR/BSC Number
	let bf = parseFlamsteedBayer( line );
	// No variable star ID if there is a Bayer letter.
	let vble = bf[ 1 ] ? undefined : parseVariableStarId( line );

	starData += bf[ 0 ] + ', '; // Flamsteed
	starData += bf[ 1 ] + ', '; // Bayer
	starData += bf[ 2 ] + ', '; // Superscript
	starData += bf[ 3 ] + ', '; // Other name if neither Flamsteed nor Bayer was found.

	let constell = line.substring( 11, 14).trim();
	if ( constell === '' && vble ) constell = vble[ 1 ];
	if ( constell === '' )
		starData += ', '
	else
		starData += '\'' + constell + '\', ';


	// Variable star designation.
	if ( vble ) starData += '\'' + vble[ 0 ] + '\'';
	starData += ', ';

	let ra = parseRA( line );
	if ( isNaN( ra ) ) return undefined;
	starData += ra + ', ';
	starData += parseDec( line ) + ', ';
	starData += line.substring( 102, 107) + ', '; // magnitude
	starData += line.substring( 109, 114 ) + ' ],' // B - V.

    return starData;
};

// rtAscen of form "hours min sec", hours and min integers, sec a
// float, separated by single space, end spaces already trimmed.
// Do we need to return (360 - degrees)?
let parseRA = function( line ) {

    let hours = parseInt( line.substring( 75, 77 ) );
    let min = parseInt( line.substring( 77, 79 ) );
	let sec = parseFloat(  line.substring( 79, 83 ) );

    return roundTo5( hours * 15 + min/4 + sec/240 );

};

// decl of form 'sdd mm ss' or 's d mm ss' where s is sign, '+' or '-',
// degrees, min, and sec all integers.  Parse sec as float just in case.
// Return float value in degrees.
let parseDec = function( line ) {

    let s = line.charAt( 83 );
    let sgn = s == '-' ? -1 : 1;

    let degrees = parseInt( line.substring( 84, 86 ) );
	let min =  parseInt( line.substring( 86, 88 ) );
	let sec = parseFloat( line.substring( 88, 90 ) );
    let lat = sgn * (degrees + min/60 + sec/3600);

    return roundTo5( lat );

};

let roundTo5 = function( x ) {

	return Math.round( x * 100000 ) / 100000;

}
let roundTo4 = function( x ) {

	return Math.round( x * 10000 ) / 10000;

}

lr.on('error', function (err) {
	// 'err' contains error object
    console.error( JSON.stringify( err ) );
});

lr.on('line', function (line) {

    if ( line.startsWith( '//' ) ) return; // commented out

	// ParseLine should return undefined if it represents a
	// "nonnormal" star that we can't represent.
	let starDatum = parseLine(line);
	if ( starDatum )
		console.log( parseLine(line) );

});

lr.on('end', function () {

	// All lines are read, file is closed now.
	console.log( '];\n\nmodule.exports = stars;' );

});


/**
 *  Merge the new star datum into the old, summing brightness and
 *  making a weighted average of the B-V's.
 */
function mergeStarTo( newDatum, oldDatum ) {
    console.log('');
    console.log( oldDatum.constell + ' ' + oldDatum.letter );
    console.log( 'oldDatum mag ' + oldDatum.magnitude + ', b_v ' + oldDatum.b_v );
    console.log( 'newDatum mag ' + newDatum.magnitude + ', b_v ' + newDatum.b_v );

    let oldBrightness = Math.pow(10, -(oldDatum.magnitude + 1.44)/2.5);
    let newBrightness = Math.pow(10, -(newDatum.magnitude + 1.44)/2.5);
    let combinedBrightness = oldBrightness + newBrightness;

    oldDatum.magnitude = - Math.log10( combinedBrightness ) * 2.5 - 1.44;

    oldDatum.b_v =
        ( oldBrightness * oldDatum.b_v + newBrightness * newDatum.b_v ) /
        combinedBrightness;

    console.log( 'combined mag ' + oldDatum.magnitude + ', b_v ' + oldDatum.b_v );
}
    


function insert( stardatum, starList ) {

    // First, is there already a star in the list with the same letter
    // and so close that we won't be able to separate them visually?
    // If so, merge it with that - no need to insert.
    
    let idx;
    let stardatum1;
    for ( idx = 0; idx < starList.length; idx++ ) {

        stardatum1 = starList[ idx ];
        if ( stardatum.letter && stardatum.letter == stardatum1.letter &&
             stardatum.latitude - stardatum1.latitude < 0.01 &&
             stardatum.longitude - stardatum1.longitude < 0.01 ) {

            mergeStarTo( stardatum, stardatum1 );
            return;
        }
    }   
    
    for ( idx = 0; idx < starList.length; idx++ ){

        if ( stardatum.magnitude < starList[ idx ].magnitude ) {

            starList.splice( idx, 0, stardatum );
            return;

        }
        
    }

    starList.push( stardatum );

}
