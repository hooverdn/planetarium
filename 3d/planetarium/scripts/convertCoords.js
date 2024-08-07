/**
 *  Utility to translate RA and D from Horizons, given in h-m-s and d-m-s,
 *  into degrees with decimals.
 */

let output = '\n';
const readline = require('node:readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.on( 'line', processLine );

rl.on( 'close', () => {

	rl.close();
	console.log( output );
	process.exit();

} );

function decodeRaDecl( line ) {

	// RA is always positive.
	let hours = Number( line.substring( 0, 2 ) );
	let minutes = Number( line.substring( 3, 5 ) );
	let seconds = Number( line.substring( 6, 11 ) );

	hours = Math.abs( hours );
	let ra = 15 * ( hours + minutes / 60 + seconds / 3600 );

	// Math.sign returns 0 as sign of -0, so look for '-' in the string.
	let decDegreeStr = line.substring( 12, 15 );
	let sgn = ( decDegreeStr.charAt( 0 ) === '-' ) ? - 1: 1;
	let decDegrees = Number( line.substring( 12, 15 ) );
	let decMinutes = Number( line.substring( 16, 18 ) );
	let decSeconds = Number( line.substring( 19, 23 ) );

	decDegrees = Math.abs( decDegrees );
	let dec = decDegrees + decMinutes / 60 + decSeconds / 3600;
	dec *= sgn;

	return { ra: ra, dec: dec }

}

function processLine( line ) {

	const date = line.substring( 1, 18 );
	const raDeclTrad1 = line.substring( 23, 46 );
	const raDecl1 = decodeRaDecl( raDeclTrad1 );

	const raDeclTrad2 = line.substring( 48, 71 );
	const raDecl2 = decodeRaDecl( raDeclTrad2 );

	let thisLine = date + '  ' +
		raDecl1.ra.toFixed( 3 ) + '   ' + raDecl1.dec.toFixed( 3 ) +
		'    ' +
		raDecl2.ra.toFixed( 3 ) + '   ' + raDecl2.dec.toFixed( 3 ) +
		'\n';
	output += thisLine;

}
