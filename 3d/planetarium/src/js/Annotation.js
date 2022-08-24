/*
 * (MIT License)
 * Copyright © 2021-2022 Douglas N. Hoover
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

// Could have different annotation objects writing to different elements.

let _element = undefined;
let _timeoutId = undefined;
let _fadeClass = undefined;

class Annotation {

	static get element() {

		if ( _element === undefined ) {

			_element = document.getElementById( 'annotation' );
			if ( _element ) {

				_element.addEventListener(
					'transitionend',
					() => _element.style.display = 'none',
					true
				);

			}

		}

		return _element;

	}

	static error( str, fadeClass ) {

		if ( ssettings.get( 'information', 'annotate' ) === Annotation.NONE )
			return;

		let element = Annotation.element;
		if ( element === null ) return;

		if ( _timeoutId ) {

			window.clearTimeout( _timeoutId );
			_timeoutId = undefined;

		}

		if ( _fadeClass ) {

			element.classList.remove( _fadeClass );
			_fadeClass = undefined;

		}

		element.innerHTML = str;
		element.style.display = '';
		element.style.opacity = 1;

		if ( fadeClass !== 'nofade' ) {

			_timeoutId = window.setTimeout( function () {

				if ( _timeoutId !== undefined ) {

					_timeoutId = undefined;
					_fadeClass = fadeClass || 'fade';
					element.classList.add( _fadeClass );
					element.style.opacity = 0;

				}

			}, 1 );

		}

	}

	static init() {

		if ( _timeoutId ) {

			window.clearTimeout( _timeoutId );
			_timeoutId = undefined;

		}

		element.classList.remove( 'fade' );
		let element = Annotation.element;
		if ( element === null ) return;

		element.classList.remove( 'fade' );
		element.style.display = '';
		element.style.opacity = 1;

	}

	static append( str ) {

		if ( ssettings.get( 'information', 'annotate' ) === Annotation.ALL ) {

			let element = Annotation.element;
			if ( element === null ) return;

			element.innerHTML += str;

		}

	}

	static fade() {

		_timeoutId = window.setTimeout( function () {

			_timeoutId = undefined;
			let element = Annotation.element;
			element.classList.add( 'fade' );
			element.style.opacity = 0;

		}, 1 );

	}

	static annotate( str, fadeClass ) {

		if ( ssettings.get( 'information', 'annotate' ) === Annotation.ALL ) {

			Annotation.error( str, fadeClass );

		}

	}

	static get ERRORS() {

		return 0;

	}

	static get ALL() {

		return 1;

	}

	static get NONE() {

		return 2;

	}

}

export default Annotation;
