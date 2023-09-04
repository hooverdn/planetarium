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

import Utils from './Utils.js';

import { ssettings, } from './SSettings.js';
import API from './API.js';


function doAfter( timeout, fn ) {

	if ( typeof timeout === 'object' ) {

		fn = timeout.fn;
		timeout = timeout.timeout;

	}

	if ( timeout > 0 ) {

		return new Promise( ( resolve ) => {

			setTimeout(
				() => {

					if ( fn ) fn();
					resolve();

				},
				timeout );

		} );

	} else {

		return new Promise( ( resolve ) => {

			if ( fn ) fn();
			resolve();

		} );

	}

}


class Script {

}


Script.run = async function ( canvas, render, scene, simMillis, fps ) {

	ssettings.scriptRunning = true;

	let timeRate = API.getTimeRate();
	let startTime = API.getTime();
	let endTime;

	if ( typeof simMillis === 'object' ) {

		// Assume a Date after startTime.
		endTime = simMillis.getTime();
		simMillis = endTime - startTime;

	} else {

		// Assume millis in simulation.
		endTime = startTime + simMillis;

	}

	let frames = simMillis * fps / ( timeRate * 1000 );
	let frameCt = 0;

	let afterRender = scene.onAfterRender;
	let elem = document.createElement( 'a' );
	document.body.appendChild( elem );

	scene.onAfterRender = function () {

		let url = canvas.toDataURL( 'image/png' );
		elem.href = url;
		elem.download = 'script-video-' + fps + 'fps-' +
			Utils.intDigits( frameCt, 6 ) + '.png';
		elem.click();

	};

	for ( ; frameCt < frames; frameCt ++ ) {

		let currentTime = startTime + frameCt * timeRate * 1000 / fps;

		await doAfter( 250, function () {

			API.setTime( currentTime );

		} );

		await doAfter( 250, render );

	}

	scene.onAfterRender = afterRender;
	console.log( 'Script completed.' );

};


export default Script;
