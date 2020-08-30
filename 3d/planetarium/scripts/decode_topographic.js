/*
 * (MIT License)
 * Copyright © 2020  Douglas N. Hoover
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

/**
 *  Arguments r, g, b are numbers between 0 and 1.
 */
function rgbToHue( r, g, b ) {

	//console.log( 'rgbToHue(' + r + ', ' + g + ', ' + b + ')' );
	// Luminance
	let min = Math.min( r, g, b );
	let max = Math.max( r, g, b );
	//console.log( 'min', min, 'max', max );
	// if no saturation, hue doesn't matter.
	if ( min === max ) return 0;

	let luminance = ( min + max ) / 2;

	// Saturation

	let diff = max - min;
	let denom = min + max;
	if ( denom > 1 ) denom = 2 - denom;
	//console.log( 'min + max', min + max, 'denom', denom )
	let saturation = diff / denom;

	// Hue

	let hue;
	if ( r === max ) hue = ( g - b) / diff;
	else if ( g === max ) hue = 2 + ( b - r ) / diff;
	else hue = 4 + ( r - g ) / diff;

	hue *= 60;
	if ( hue < 0 ) hue += 360;
	if ( hue > 360 ) {

		//console.log( 'hue > 360', r, g, b, hue, saturation, luminance );
		hue -= 360;

	}
	//console.log( hue, saturation, luminance );

	return hue;

}

function rgbHexToHue() {

	let r, g, b;
	if ( arguments.length === 1 ) {

		let rgb = arguments[ 0 ];
		//console.log( rgb );
		if ( typeof rgb === 'string' ) rgb = parseInt( rgb, 16 );
		b = rgb % 256;
		rgb -= b;
		rgb /= 256;
		g = rgb  % 256;
		rgb -= g;
		rgb /= 256;
		r = rgb;

		//console.log( 'rgb', arguments[ 0 ], 'r', r, 'g', g, 'b', b );
	} else {

		r = arguments[ 0 ];
		g = arguments[ 1 ];
		b = arguments[ 2 ];

	}

	return rgbToHue( r / 255, g / 255, b / 255 );

}


let hexString1 =
	'b933b8d314d3f10ff5ee00fdeb00ffde' +
	'07ffcf02fdce00ffcc00ffc700ffbf00' +
	'ffb700ffaf00ffaa00ffa501ff9e00ff' +
	'9700ff9200ff8a00ff8200ff7b00ff75' +
	'01ff7102fe6c00f66800f36301f45b02' +
	'f45201f34b02f24602f54003f73800f7' +
	'3301f82e01fa2601fc1e01fb1601fa11' +
	'03f90d02fc0800fd0700fe0803ff0808' +
	'ff080eff0917ff081dff0624fe052bfc' +
	'0432fa053cfb0441fb0447fa044cf907' +
	'53ff075afe025ff80266f8056efd0573' +
	'fc0678fd047efb0687fe058ffc0496fb' +
	'039efa04a6f902acf902b0f702b5f704' +
	'bcfa05c2fa03c9f804cff805d5fb05da' +
	'fa04e0fa04e5f904ecfa04f3f807faf8' +
	'06fbf305fded04fde704fee503fde103' +
	'fedf05fdda07fcd10afcca09fcc408fc' +
	'be07fcb607fcae06fca706fea007fd9c' +
	'07fe9606fe8e06fd8805fe8004fe7803' +
	'fe7005fe6c05fd6905fe6604fd6103fe' +
	'5903fd5102fe4903fd4303fe3c02fe37' +
	'02ff3002ff2a01ff2202ff1901ff1100' +
	'ff0d00ff0700ff0000ff0005ff000cff' +
	'0014ff001aff0022ff0127ff002fff00' +
	'34ff003bff0042ff004bff0051ff0057' +
	'fe005cfd0165ff0769ff086efe0876fe' +
	'087efe0986fe098bfd0890fc0899fe0a' +
	'9efe07a3fd07abfd05b5fd06bbfd07c0' +
	'fc08c5fb07cffc09d3fc08d6fc07dbfd' +
	'08e2ff07e9ff07effd08f4fc09fdfc0c' +
	'fff70afff10bffea0affe209ffdd07ff' +
	'd807ffd407ffce05fec803fbc000fbbc' +
	'00fbb600fcb100fca700fca001ff9c06' +
	'ff9506ff8d06ff8605ff8109ff7c06fe' +
	'7405fd6f03fd6802fc6200fa5b00f955' +
	'00f95000fa4a00fa4100fa3900fc3401' +
	'fd2c01fd2401fe1e04ff1905fe1504fc' +
	'0e01db170b9f3025';


let hexString2 = 'ba32b8d314d3f10f' +
	'f5ec00fdea00ffdf05ffd300ffd300fb' +
	'd000faca00fbc300f9bb00f8b300f8ae' +
	'00faa701fba100fa9b00fb9600fe8f00' +
	'fe8600fc7e00fc7900fb7401fc6d00f8' +
	'6800f76300f85b01f75200f84b01f846' +
	'01fa4002fd3800fc3300fd2e00ff2601' +
	'ff1e00ff1600ff1101ff0c02ff0500fd' +
	'0302fe0405ff040afe0510fe0618ff06' +
	'1fff0425fe032bfc0233fa033cfb0242' +
	'fb0247fa024cf90753ff055bff0061fd' +
	'0067fe026eff0374ff0378ff027fff03' +
	'87ff028fff0296ff009eff01a6ff01ac' +
	'fe00b0fc00b4fe03bbff02c2ff00cafa' +
	'00d1f802d6fb02dbfc01e1fb01e6f901' +
	'edfa02f4f805fbfa03fcf402feef00ff' +
	'e900ffe700ffe200ffe100ffdb02ffd3' +
	'03ffce02ffc801ffbf00ffb700ffaf00' +
	'ffa900ffa400ff9d00ff9800ff9200ff' +
	'8a00ff8200ff7900ff7300ff6e01ff6b' +
	'04fe6603fe6102fe5902fe4f01ff4900' +
	'ff4300ff3c00ff3700ff3001ff2a00ff' +
	'2200ff1900ff1100ff0d00ff0700ff00' +
	'00ff0005ff000bff0013ff001aff0022' +
	'ff0027ff002fff0033ff003bff0041ff' +
	'004aff0051ff0058ff005bff0064ff04' +
	'69ff056eff0474ff047eff0586fe068b' +
	'fe0590fd0299ff059eff02a3fe01abfe' +
	'02b3fe03bbfe03c0fc04c5fc01cffd04' +
	'd3fe01d6fe00daff01e1ff04e7ff04ee' +
	'fe05f4fd04fdfd07fff907fff207ffec' +
	'05ffe404ffde01ffd900ffd502ffcd01' +
	'ffc701ffbf00ffba00ffb500ffaf00fe' +
	'a600ff9f00ff9b01ff9303ff8b03ff84' +
	'03ff8004ff7a02ff7300ff6d00ff6600' +
	'ff6000fd5900fd5400fd4f00fc4900fc' +
	'4000fc3800fe3200ff2b00ff2400fe1d' +
	'00ff1900ff1400fe0d00db15089f3027';

let hexString3 =
	'ba32b6d016cfed13f0ea02f8e800ffdf' +
	'06ffd300fdd100f9cf00f8c800f9c200' +
	'f7b900f6b200f6ad00f8a701f9a100f9' +
	'9b00f99600fc8f00fc8600fb8000f97a' +
	'00f97401fa6c00f86501f96001fb5a01' +
	'fb5101fa4901f94401fc3f02ff3800fe' +
	'3300ff2e00ff2600ff1e00ff1700ff11' +
	'01ff0c02ff0201fd0003fe0007ff010c' +
	'fe0212fe0419ff0420ff0326fe002dfc' +
	'0033fc033cfd0242fc0247fc024cfd07' +
	'53ff055aff0061fd0069fe0070ff0075' +
	'ff007aff007fff0288ff028fff0097ff' +
	'009eff01a6ff01abff00affe02b3ff04' +
	'baff04c1ff00cafa00d1f801d7fb01dc' +
	'fc01e1fb01e6fb01edfa02f3fa05fbfa' +
	'03fcf602fef100feec00ffe900ffe400' +
	'ffe200ffdf00ffd500ffd001ffc900ff' +
	'c100ffb900ffb300ffad00ffa700ffa1' +
	'00ff9c00ff9500ff8d00ff8500ff7f00' +
	'ff7800ff7301fe6d04fe6803fe6102fe' +
	'5902fe5101fe4b00fe4400ff3f00ff39' +
	'00ff3301ff2d00ff2500ff1d00ff1700' +
	'ff1000ff0b00ff0201ff0008ff010eff' +
	'0215fe021dfe0223ff0128fe0030ff03' +
	'35ff003bff0042ff004bff0052ff0158' +
	'ff015dfe0065ff046aff036fff0276ff' +
	'0280fe0486ff048bfe0390fd0199ff03' +
	'9eff02a3fe00abfe00b3fe01b9ff01bf' +
	'fd02c4fd00cdff00d3fe00d5ff00daff' +
	'00e1ff02e7ff02ecff03f3fe04fafe07' +
	'fefa05fff306ffed03fee600fde000fd' +
	'db00ffd600ffcc03ffc603ffbf00ffb9' +
	'00ffb400ffae00fea600ff9e00ff9a03' +
	'ff9403ff8c03ff8503ff8003ff7b02fc' +
	'7400fd6d00ff6500ff5e00ff5700fd52' +
	'00fe4e00fd4700fc3f00fc3800fe3200' +
	'fe2b00fd2300fe1d00ff1900ff1400fb' +
	'0e00d817089c312b';


function test() {

	//console.log( 'hexString1 pixels', hexString1.length / 6 );
	//console.log( 'hexString2 pixels', hexString2.length / 6 );
	//console.log( 'hexString3 pixels', hexString3.length / 6 );

	console.log( 'hexString3' );
	let hexString = hexString3;
	let pixels = hexString.length / 6;

	for ( let idx = 0; idx < pixels; idx ++ ) {

		let hex = hexString.substring( idx * 6, idx * 6 + 6 );
		let hue = rgbHexToHue( hex );
		console.log( hex, hue );

	}

	let testHex = '0808ff'
	console.log( '\n', testHex, rgbHexToHue( test ) );

}

class Decoder {

	constructor() {

		this.idx = 0;
		this.rgb = [];

	}

	add( bt ) {

		//console.log( 'decoder.add ' + bt );
		this.idx ++;
		this.rgb.push( bt );

		if ( this.idx === 3 ) {
			let hue =
				rgbHexToHue( this.rgb[ 0 ], this.rgb[ 1 ], this.rgb[ 2 ] );
			//console.log('rgb(' + this.rgb + ') ' + hue);
			this.rgb.length = 0;
			this.idx = 0;
			return hue;

		}

		return undefined;

	}

}

function decodeFile(transform) {

	let fs = require( 'fs' );

	let stride = parseInt(process.argv[2]);
	let reader = fs.createReadStream(process.argv[ 3 ], { endoding: null });
	let writer = fs.createWriteStream( process.argv[ 4 ]);

	let decoder = new Decoder();

	let ct = 0;
	writer.write( '[\n' );
	writer.write('\t[');
	reader.on('data', (chunk) => {
		//console.log('chunk read');
		let offset = 0;
		while ( offset < chunk.length ) {
			let hue = decoder.add( chunk.readUInt8(offset++) );
			if ( hue !== undefined ) {

				ct ++;
				writer.write( transform(hue) + ', ' );
				if (ct === stride) {
					writer.write('],\n[');
					ct = 0;
				}
			}
		}
	});
	reader.on('end', () => {
		writer.end(']\n');
	});
}


function transform(hueLower, hueUpper, valLower, valUpper) {

	let hueDiff = hueUpper - hueLower;
	let valDiff = valUpper - valLower;

	return function (hue) {

		if ( hue > hueUpper + 20 ) hue -= 360;
		let normalized = (hue - hueLower) / hueDiff;

		let val = normalized * valDiff + valLower
		//console.log( hue, Math.round(val * 1000) / 1000 );
		return Math.round(val * 1000) / 1000;
	};
}

// Phobos
//decodeFile(transform(3, 300, 14, 8.1));
//Deimos
//decodeFile(transform(3, 300, 8.4, 3.6 ));
// Proteus
//decodeFile(transform(3, 300, 232.5, 159.5));
// Amalthea
decodeFile(transform(3, 300, 148.3, 51.8));
// For testing
//decodeFile( hue => Math.round( hue * 100 ) / 100 );
