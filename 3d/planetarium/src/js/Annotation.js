import { ssettings } from './SSettings.js';

// Could have different annotation objects writing to different elements.

let _element = undefined;
let _timeoutId = undefined;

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

	static error( str ) {

		let element = Annotation.element;
		if ( element === null ) return;

		element.classList.remove( 'fade' );
		element.innerHTML = str;
		element.style.display = '';
		element.style.opacity = 1;
		_timeoutId = window.setTimeout( function () {

			_timeoutId = undefined;
			element.classList.add( 'fade' );
			element.style.opacity = 0;

		}, 1 );

	}

	static annotate( str ) {

		if ( ssettings.get( 'decoration', 'annotate' ) ) {

			Annotation.error( str );

		}

	}

}

export default Annotation;
