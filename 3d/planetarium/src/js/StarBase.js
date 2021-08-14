/*
 * (MIT License)
 * Copyright © 2020-2021  Douglas N. Hoover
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

// unit stands for 1 AU.
// Making it 100 instead of 1.0 prevents some visual artifacts with
// Phobos and Deimos. They seem to result from confusion about what is
// in front and what is behind, apparently due to underflow.
const unit = 100;
const distance = 500000.0 * unit;

// Crudely derived from list of B - V and corresponding colors.
function bvToColor( b_v, level, alt, color ) {

	const factor = Math.min( Math.max( alt - 1, 0 ) * 100, 1 );
	b_v -= factor * 0.456;
	var min = 1.0 - level / 10;
	var comin = 1.0 - min;
	var r, g, b;
	if ( b_v < - 0.33 ) {

		r = g = min;
		b = 1.0;

	} else if ( b_v <= .20 ) {

		// blue (-0.33) to white (0.20)
		b = 1.0;
		r = g = 1.0 - comin * ( .20 - b_v ) / .53;

	} else if ( b_v <= .68 ) {

		// white (0.20) to yellow (0.68)
		r = g = 1.0;
		b = 1.0 + comin * ( 0.20 - b_v ) / 0.48;

	} else if ( b_v <= 1.64 ) {

		// yellow (0.68) to red
		b = min;
		g = 1.0 + comin * ( 0.68 - b_v ) / 0.94;
		r = 1.0;

	} else {

		b = min;
		g = min;
		r = 1.0;

	}

	return color.setRGB( r, g, b );

}


export { unit, distance, bvToColor };
