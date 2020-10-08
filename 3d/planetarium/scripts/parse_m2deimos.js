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
let lr = new LineByLineReader(process.argv[2]); // 'm2deimos.tab'

let output = '[';

let row = 0;
let col = 0;

let parseLine = function(line) {

}

lr.on('error', function (err) {
	// 'err' contains error object
    console.error( JSON.stringify( err ) );
});

lr.on('line', function (line) {

	const pieces = line.split( /\s+/ );
	//console.log( line, pieces );
	if ( row === 0 ) output += '\n\t[ ';
	output += pieces[ 3 ];
	output += ', ';
	row ++;

	if ( row === 72 ) {

		col ++;
		row = 0;
		output += '],';

	}

});

lr.on('end', function () {

	output += ']\n];\n';

	// All lines are read, file is closed now.
	console.log( output );

});

