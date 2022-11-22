/*
 * (MIT License)
 * Copyright © 2022  Douglas N. Hoover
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

import { ssettings } from './SSettings.js';
import Annotation from './Annotation.js';


class TouchCircles {

	constructor( parent, circleId, circleCt ) {

		const circles = [];

		for ( let idx = 0; idx < circleCt; idx ++ ) {

			circles.push( document.getElementById( circleId + ( idx + 1 ) ) );

		}

		const updateTouches = ( ev ) => {

			const rect = parent.getBoundingClientRect();
			const touches = ev.touches;
			for ( let idx = 0; idx < circleCt; idx ++ ) {

				const circle = circles[ idx ];

				if ( idx < touches.length ) {

					const touch = touches[ idx ];

					// We don't seem to get real dimensions until circle is visible
					circle.style.display = 'block';

					const rect2 = circle.getBoundingClientRect();
					console.log( idx, touch.pageX, touch.pageY, rect2 );

					circle.style.left = ( touch.pageX - rect.left - rect2.width / 2 ) + 'px';
					circle.style.top = ( touch.pageY - rect.top - rect2.height / 2 ) + 'px';

				} else {

					setTimeout( () => circle.style.display = 'none', 10 );

				}

			}

		};

		function cancelTouches() {

			circles.forEach( circle => circle.style.display = 'none' );

		}

		let listening = false;
		function updateCircleListeners() {

			if ( ssettings.get( 'information', 'annotate' ) === Annotation.ALL ) {

				if ( ! listening ) {

					parent.addEventListener( 'touchstart', updateTouches, true );
					parent.addEventListener( 'touchmove', updateTouches, true );
					parent.addEventListener( 'touchend', updateTouches, true );
					parent.addEventListener( 'touchcancel', updateTouches, true );

					listening = true;

				}

			} else if ( listening ) {

				parent.removeEventListener( 'touchstart', updateTouches, true );
				parent.removeEventListener( 'touchmove', updateTouches, true );
				parent.removeEventListener( 'touchend', updateTouches, true );
				parent.removeEventListener( 'touchcancel', updateTouches, true );

				cancelTouches();

				listening = false;

			}

		}

		ssettings.addListener( 'information', 'annotate', updateCircleListeners );
		// restore listener should never have any effect because 'annotate' is an option.
		ssettings.addListener( 'information', 'restore', updateCircleListeners );


		updateCircleListeners();

	}

}

export default TouchCircles;
