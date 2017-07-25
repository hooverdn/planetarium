
var LineByLineReader = require('line-by-line');
var lr = new LineByLineReader(process.argv[2]); // 'brightstar_2017.txt'

// list of stars
var stars = [];
var stardata = []

var starsByConstellation = {}

var parseLetter = function(letter) {
    var start = (letter.startsWith('$\\') && 2) || (letter.startsWith('$') && 1) || 0;
    var end = letter.charAt(letter.length - 1) == '$' ? letter.length - 1 : letter.length;
    letter = letter.slice(start, end);
    var idx = letter.indexOf('^');
    if (idx != -1) {
        letter = letter.slice(0, idx);
    }
    if (letter == 'o') letter = 'omicron';
    return letter;
};

var parseBsNo = function(text) {
    idx = text.indexOf('\\hspace');
    if (idx != -1) {
        text = text.substr(0, idx);
    }
    return text;
};


var parseLine = function(line) {
    // leave off line end marker
    if (line.endsWith('\\\\')) {
        line = line.substr(0, line.length - 2);
    }
    var star = {};
    var parts = line.split('&');
    star.desigNo = parts[0].trim();
    star.letter = parseLetter(parts[1].trim());
    star.constell = parts[2].trim();
    star.bsNo = parseBsNo(parts[3].trim());
    star.rtAscen = parts[4].trim();
    star.decl = parts[5].trim();
    star.notes = parts[6].trim();
    star.v = parts[7].trim();
    star.b_v = parts[8].trim();
    star.v_i = parts[9].trim();
    star.unk = parts[10].trim();
    star.spectralType = parts[11].trim();

    return star;
};

// rtAscen of form "hours min sec", hours and min integers, sec a
// float, separated by single space, end spaces already trimmed.
// Do we need to return (360 - degrees)?
var parseRtAscen = function(rtAscen) {
    var parts = rtAscen.split(' ');
    var hours = parseInt(parts[0]);
    var min = parseInt(parts[1]);
    var sec = parseFloat(parts[2]);

    var degrees = hours * 15 + min/4 + sec/240;
    return degrees;
};

// decl of form 'sdd mm ss' or 's d mm ss' where s is sign, '+' or '-',
// degrees, min, and sec all integers.  Parse sec as float just in case.
// Return float value in degrees.
var parseDecl = function(decl) {
    var s = decl.charAt(0);
    var sgn = s == '-' ? -1 : 1;
    decl = decl.substr(1).trim();
    parts = decl.split(' ');
    degrees = parseInt(parts[0]);
    min = parseInt(parts[1]);
    sec = parseFloat(parts[2]);
    var lat = sgn * (degrees + min/60 + sec/3600);
    
    return lat;
};


// Sirius, magnitude -1.44, as brightness 1.
// For brighter objects, increase size of disk.
// mag of the form either unsigned float or '$-$ufloat'.
var parseMagnitude = function(mag) {
    var sgn = 1;
    if (mag.startsWith('$-$')) {
        sgn = -1;
        mag = mag.substring(3);
    }
    mag = sgn * parseFloat(mag);
    return mag
};

var parseB_V = function(b_v) {
    var sgn = b_v.startsWith('$-$') ? -1 : +1;

    return sgn * parseFloat(b_v.substring(3));
};

var processStarData = function(star) {
    var stardatum = {};
    stardatum.longitude = parseRtAscen(star.rtAscen);
    stardatum.latitude = parseDecl(star.decl);
    stardatum.magnitude = parseMagnitude(star.v);
    stardatum.b_v = parseB_V(star.b_v);
    if (star.letter) stardatum.letter = star.letter;
    stardatum.constell = star.constell;
    stardatum.desigNo = star.desigNo;
    stardatum.bsNo = star.bsNo;

    if ( stardatum.constell === 'Ser' && stardatum.longitude > 255 ) {
        
        stardatum.constell = 'SrC';

    }
    
    return stardatum;
};

lr.on('error', function (err) {
	// 'err' contains error object
});

lr.on('line', function (line) {

    if ( line.startsWith( '//' ) ) return; // commented out
    
    var star = parseLine(line);
    var stardatum = processStarData(star);
    
    stars.push(star);

    if ( !starsByConstellation.hasOwnProperty( stardatum.constell ) ) {

        starsByConstellation[ stardatum.constell ] = [];

    }

    insert( stardatum, starsByConstellation[ stardatum.constell ] );
    
});

lr.on('end', function () {

	// All lines are read, file is closed now.
    
    var fs = require('fs');

    // starsByConstellation.js
    fs.open( process.argv[ 3 ], 'w', function ( err, fd ) {

        if (err) { console.log(err); return; }

        fs.write( fd, 'var starsByConstellation = ', function ( err ) {

            if (err) { console.log(err); return; }
                
            fs.write( fd, JSON.stringify( starsByConstellation, undefined, 4 ), function (err) {
                if (err) console.log(err);

                fs.write( fd, ';\n\nmodule.exports = starsByConstellation;', function (err) {

                    if (err) console.log(err);

                    fs.close( fd, function ( err ) {

                        if (err) console.log(err);
                        console.log('Done writing ' + process.argv[ 3 ] + '.');

                    });
                });
            });
        });
    });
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

    var oldBrightness = Math.pow(10, -(oldDatum.magnitude + 1.44)/2.5);
    var newBrightness = Math.pow(10, -(newDatum.magnitude + 1.44)/2.5);
    var combinedBrightness = oldBrightness + newBrightness;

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
    
    var merged = false;
    var idx;
    var stardatum1;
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
