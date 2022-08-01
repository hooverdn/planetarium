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

		if ( ssettings.get( 'information', 'annotate' ) ) {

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

	}

	static append( str ) {

		if ( ssettings.get( 'information', 'annotate' ) ) {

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

		if ( ssettings.get( 'information', 'annotate' ) ) {

			Annotation.error( str, fadeClass );

		}

	}

}

export default Annotation;
