/*
 * (MIT License)
 * Copyright © 2017-2022  Douglas N. Hoover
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

import API from './API.js';
import HtmlController from './HtmlController.js';
import HtmlView from './HtmlView.js';
import { init } from './planetarium.js';
import { WEBGL } from './WebGL';
if ( ! WEBGL.isWebGLAvailable() ) {

	let warning = WEBGL.getWebGLErrorMessage();
	document.getElementById( 'WebGL-output' ).appendChild( warning );

} else {

	let HC = HtmlController;

	let isMobile = !! navigator.userAgent && navigator.userAgent.indexOf( 'Mobile' ) >= 0;
	let isAndroid = !! navigator.userAgent && navigator.userAgent.indexOf( 'Android' ) >= 0;
	let isApple = !! navigator.userAgent && navigator.userAgent.indexOf( 'Mac OS X' ) >= 0;

	let input = isAndroid || isMobile ? 'change' : 'input';
	// Disable mouse events because touch events generate them,
	// and we don't want duplicates.  This is a very rough test.
	//disableMouseEvents = isMobile || isAndroid;
	//disablePPointerEvents = false;

	if ( isAndroid || isMobile ) {

		let mobileOnly = document.getElementsByClassName( 'mobile' );
		for ( let idx = 0; idx < mobileOnly.length; idx ++ ) {

			mobileOnly[ idx ].style.display = '';

		}

	}

	function addListenerById( id, eventType, handler ) {

		let element = document.getElementById( id );
		if ( element !== null ) {

			element.addEventListener( eventType, handler, { passive: false } );

		} else {

			console.error( 'No element with id', id );

		}

	}

	// Enable a button to act on click and touchstart.
	//
	// We don't use click events because if one touches a button too
	// long, a contextmenu event is generated and there is no click
	// event.
	function enableButton( id, handler ) {

		let element = document.getElementById( id );
		if ( element !== null ) {

			function touchstartListener( ev ) {

				ev.preventDefault();
				element.addEventListener(
					'touchend',
					touchendListener,
					false );
				element.addEventListener(
					'touchmove',
					touchmoveListener, false );

			}

			function touchendListener( ev ) {

				ev.preventDefault();
				element.removeEventListener( 'touchend', touchendListener, false );
				element.removeEventListener( 'touchmove', touchmoveListener, false );
				handler( ev );

			}

			// Essentially a touchout listener, except that there is
			// no touchout event.
			function touchmoveListener( ev ) {

				ev.preventDefault();
				let touch = ev.touches[ 0 ];
				if ( element !== document.elementFromPoint( touch.pageX, touch.pageY ) ) {

					element.removeEventListener( 'touchend', touchendListener, false );
					element.removeEventListener( 'touchmove', touchmoveListener, false );

				}

			}

			function touchcancelListener( ev ) {

				ev.preventDefault();
				element.removeEventListener( 'touchend', touchendListener, false );
				element.removeEventListener( 'touchmove', touchmoveListener, false );

			}

			element.addEventListener(
				'touchstart',
				touchstartListener, false );
			element.addEventListener(
				'touchcancel',
				touchcancelListener, false );


			function mousedownListener( ev ) {

				ev.preventDefault();
				element.addEventListener(
					'mouseup',
					mouseupListener,
					false );

			}

			function mouseupListener( ev ) {

				ev.preventDefault();
				element.removeEventListener( 'mouseup', mouseupListener, false );
				handler( ev );

			}

			function mouseoutListener( ev ) {

				ev.preventDefault();
				element.removeEventListener( 'mouseup', mouseupListener, false );

			}

			element.addEventListener(
				'mousedown',
				mousedownListener, false );
			element.addEventListener(
				'mouseout',
				mouseoutListener, false );

		}

	}

	function preventMouseWheelDefault( ev ) {

		if ( ev.button === 1 ) ev.preventDefault();

	}

	function dropEvent( ev ) {

		// is there a reason not to stop propagation here?
		ev.preventDefault();
		ev.stopPropagation();

	}

	// // Prevent drag on onscreen controls from changing view direction.
	// function preventDragAllowSelect( ev ) {

	// 	if ( ev.buttons && ( ev.buttons & 1 ) ) {

	// 		// Default is to select text, so allow that.
	// 		//ev.preventDefault();
	// 		ev.stopPropagation();

	// 	}

	// }

	// function preventDrag( ev ) {

	// 	if ( ev.buttons && ( ev.buttons & 1 ) ) {

	// 		ev.preventDefault();
	// 		ev.stopPropagation();

	// 	}

	// }

	function blurTarget( ev ) {

		ev.target.blur();

	}

	function setupControlPanelDrag() {

		let top = undefined;
		let y = undefined;
		const controls = document.getElementById( 'controls' );
		controls.addEventListener( 'mousedown', function ( ev ) {

			controls.style.cursor = 'grabbing';
			controls.style.userSelect = 'none';

			top = controls.scrollTop;
			y = ev.clientY;
			controls.addEventListener( 'mousemove', mouseMoveHandler, true );
			controls.addEventListener( 'mouseup', mouseUpHandler, true );
			controls.addEventListener( 'mouseleave', mouseUpHandler, false );

		}, true );

		function mouseMoveHandler( ev ) {

			const dy = ev.clientY - y;
			controls.scrollTop = top - dy;
			API.annotate( 'Left mouse drag', 'quickfade' );

		}

		function mouseUpHandler() {

			controls.style.cursor = 'grab';
			controls.removeEventListener( 'mousemove', mouseMoveHandler, true );
			controls.removeEventListener( 'mouseup', mouseUpHandler, true );
			controls.removeEventListener( 'mouseleave', mouseUpHandler, false );

		}

		controls.addEventListener( 'touchstart', function ( ev ) {

			controls.style.userSelect = 'none';

			top = controls.scrollTop;
			y = ev.touches[ 0 ].clientY;
			controls.addEventListener( 'touchmove', touchmoveHandler, true );
			controls.addEventListener( 'touchend', touchendHandler, true );
			controls.addEventListener( 'touchcancel', touchendHandler, true );

		}, true );

		function touchmoveHandler( ev ) {

			const dy = ev.touches[ 0 ].clientY - y;
			controls.scrollTop = top - dy;
			API.annotate( 'Touch-drag', 'quickfade' );

		}

		function touchendHandler() {

			controls.removeEventListener( 'touchmove', touchmoveHandler, true );
			controls.removeEventListener( 'touchend', touchendHandler, true );
			controls.removeEventListener( 'touchcancel', touchendHandler, true );

		}

	}


	window.onload = function () {

		let sorry = document.getElementById( 'sorry' );
		enableButton( 'back', function () {

			history.back();

		} );

		// Reasonably current iOS seems ok.
		// if ( navigator.userAgent.indexOf( 'iPhone' ) >= 0
		// 	|| navigator.userAgent.indexOf( 'iPad' ) >= 0 ) {

		// 	sorry.style.display = 'block';
		// 	return;

		// }

		if ( navigator.userAgent.indexOf( 'MSIE' ) >= 0
			 || navigator.userAgent.indexOf( 'Trident/' ) >= 0 ) {

			let sorrySpan = document.getElementById( 'sorry-span' );
			sorrySpan.innerHTML = 'Sorry, the Planetarium does ' +
				'not support Microsoft Internet Exporer (MSIE).';
			sorry.style.display = 'block';
			return;

		}

		if ( navigator.userAgent.indexOf( 'OPR' ) >= 0 ) {

			let sorrySpan = document.getElementById( 'sorry-span' );
			sorrySpan.innerHTML = 'Sorry, the Planetarium does ' +
				'not support the Opera web browser.';
			sorry.style.display = 'block';
			return;

		}

		if ( localStorage.getItem( 'masterMode' ) === 'true' ) {

			document.body.style.overflow = 'hidden';
			doOnload();
			return;

		}

		let warning = document.getElementById( 'warning' );
		warning.style.display = 'block';

		let warningAccepted = localStorage.getItem( 'warningAccepted' ) === 'true';
		enableButton( 'continue', function () {

			warning.style.display = 'none';
			document.body.style.overflow = 'hidden';
			doOnload();

		} );

		let resetDefaultsBtn = document.getElementById( 'resetDefaults' );
		let continueBtn = document.getElementById( 'continue' );

		resetDefaultsBtn.disabled = ! warningAccepted;
		continueBtn.disabled = ! warningAccepted;
		resetDefaultsBtn.style.opacity = warningAccepted ? 1 : 0.4;
		continueBtn.style.opacity = warningAccepted ? 1 : 0.4;

		enableButton( 'back2', function () {

			history.back();

		} );
		enableButton( 'resetDefaults', HC.restoreAllDefaults );

		let warningChecked = document.getElementById( 'warningAccepted' );
		warningChecked.value = warningAccepted ? '\u2713' : '\u25A0';
		warningChecked.addEventListener( 'click', function () {

			let warningAccepted = warningChecked.value === '\u25A0';
			localStorage.setItem( 'warningAccepted', warningAccepted ? 'true' : 'false' );
			warningChecked.value = warningAccepted ? '\u2713' : '\u25A0';

			resetDefaultsBtn.disabled = ! warningAccepted;
			continueBtn.disabled = ! warningAccepted;
			resetDefaultsBtn.style.opacity = warningAccepted ? 1 : 0.4;
			continueBtn.style.opacity = warningAccepted ? 1 : 0.4;

		}, true );

	};

	function drawCrosshairs() {

		let canvas = document.getElementById( 'crosshairs-canvas' );
		let ctx = canvas.getContext( '2d' );
		ctx.strokeStyle = '#888';
		ctx.lineWidth = 2.0;

		ctx.translate( canvas.width / 2, canvas.height / 2 );

		ctx.moveTo( - 10, 0 );
		ctx.lineTo( 10, 0 );
		ctx.stroke();

		ctx.beginPath();
		ctx.moveTo( 0, - 10 );
		ctx.lineTo( 0, 10 );
		ctx.stroke();

	}

	function enableExpandButton( buttonId, rootId ) {

		enableButton( buttonId, function () {

			let button = document.getElementById( buttonId );
			button.value = button.value === '+' ? '-' : '+';
			let root = document.getElementById( rootId );
			let advanced = root.getElementsByClassName( 'advanced' );
			let display = button.value === '+' ? 'none' : 'table-row';
			for ( let idx = 0; idx < advanced.length; idx ++ ) {

				advanced[ idx ].style.display = display;

			}

		} );

	}

	function doOnload() {

		let idx = location.href.indexOf( '?' );
		if ( idx >= 0 && location.href.substring( idx + 1 ) === 'reset' ) {

			HC.restoreAllDefaults();

		}

		setupControlPanelDrag();
		drawCrosshairs();

		if ( localStorage.getItem( 'masterMode' ) === 'true' ) {

			document.getElementById( 'reload' ).style.display = '';
			enableButton( 'reload', function () {

				location.reload();

			} );

		}

		HtmlView.init();

		enableExpandButton( 'location-button', 'location' );
		enableExpandButton( 'view-button', 'view' );
		enableExpandButton( 'datetime-button', 'time' );
		enableExpandButton( 'planets-button', 'planets' );
		enableExpandButton( 'stars-button', 'stars' );
		enableExpandButton( 'information-button', 'information' );
		enableExpandButton( 'audio-button', 'audio' );
		enableExpandButton( 'options-button', 'options' );

		addListenerById(
			'planet', 'change', () => HC.updateValue( 'location', 'planet' ) );
		addListenerById(
			'oscplanet', 'change', ( ev ) => HC.updateValue( 'location', 'planet', ev ) );

		//addListenerById(
		//	'floating', 'change', () => HC.updateValue( 'location', 'floating' ) );
		addListenerById(
			'location-decimals', 'change',
			() => HC.updateValue( 'location', 'location-decimals' ) );

		addListenerById(
			'latitude-range', input,
			() => HC.updateNumber(
				'location', 'latitude', 'range', 'number' ) );

		addListenerById(
			'latitude-number', input,
			() => HC.updateNumber(
				'location', 'latitude', 'number', 'range' ) );
		addListenerById( 'latitude-number', 'blur', HtmlView.blurNumber );
		addListenerById(
			'latitude-number', 'mouseup', preventMouseWheelDefault );

		addListenerById(
			'longitude-range', input,
			() => HC.updateNumber(
				'location', 'longitude', 'range', 'number' ) );

		addListenerById(
			'longitude-number', input,
			() => HC.updateNumber(
				'location', 'longitude', 'number', 'range', - 180, 180 ) );
		addListenerById( 'longitude-number', 'blur', HtmlView.blurNumber );
		addListenerById(
			'longitude-number', 'mouseup', preventMouseWheelDefault );

		addListenerById(
			'altitude-range', input,
			() => HC.updateNumberExponential(
				'location', 'altitude', 'range', 'number' ) );
		addListenerById(
			'altitude-number', input,
			() => HC.updateNumberLogarithmic(
				'location', 'altitude', 'number', 'range' ) );
		addListenerById( 'altitude-number', 'blur', HtmlView.blurNumber );
		// addListenerById(
		// 	'altitude-number', 'change',
		// 	() => HC.updateNumberLogarithmic(
		// 		'location', 'altitude', 'number', 'range' ) );
		addListenerById(
			'altitude-number', 'mouseup', preventMouseWheelDefault );

		addListenerById(
			'jauntSpeed', input,
			() => HC.updateValue( 'location', 'jauntSpeed' ) );

		addListenerById(
			'jauntAltFactor-number', input,
			() => HC.updateNumber(
				'location', 'jauntAltFactor', 'number', 'range' ) );
		addListenerById( 'jauntAltFactor-number', 'blur', HtmlView.blurNumber );
		addListenerById(
			'jauntAltFactor-number', 'mouseup', preventMouseWheelDefault );

		enableButton( 'geolocate', HC.geolocate );

		enableButton(
			'restoreLocationDefaults',
			HC.restoreLocationDefaults
		);

		addListenerById(
			'view-decimals', 'change',
			() => HC.updateValue( 'view', 'view-decimals' ) );

		addListenerById(
			'baseTimeUpdateInterval-number', input,
			() => HC.updateNumber(
				'view', 'baseTimeUpdateInterval', 'number', 'range' ) );

		// addListenerById( 'viewMode', 'click', HC.cycleViewMode );
		// addListenerById( 'equMode', 'click', HC.toggleEquMode );

		// addListenerById(
		// 	'elevation-range', input,
		// 	() => HC.updateNumber( 'view', 'elevation', 'range', 'number' ) );
		// addListenerById(
		// 	'elevation-number', input,
		// 	() => HC.updateNumber( 'view', 'elevation', 'number', 'range' ) );
		// addListenerById(
		// 	'elevation-number', 'mouseup', preventMouseWheelDefault );
		// addListenerById( 'elevation-number', 'blur', HtmlView.blurNumber );

		// addListenerById(
		// 	'rotation-range', input,
		// 	() => HC.updateNumber( 'view', 'rotation', 'range', 'number' ) );
		// addListenerById(
		// 	'rotation-number', input,
		// 	() => HC.updateNumber(
		// 		'view', 'rotation', 'number', 'range', - 180, 180 ) );
		// addListenerById(
		// 	'rotation-number', 'mouseup', preventMouseWheelDefault );
		// addListenerById( 'rotation-number', 'blur', HtmlView.blurNumber );

		// addListenerById(
		// 	'roll-range', input,
		// 	() => HC.updateNumber( 'view', 'roll', 'range', 'number' ) );
		// addListenerById(
		// 	'roll-number', input,
		// 	() => HC.updateNumber(
		// 		'view', 'roll', 'number', 'range', - 180, 180 ) );
		// addListenerById( 'roll-number', 'mouseup', preventMouseWheelDefault );
		// addListenerById( 'roll-number', 'blur', HtmlView.blurNumber );

		enableButton( 'rollable', HC.toggleRoll );
		//addListenerById( 'rollable', 'click', HC.toggleRoll );

		addListenerById(
			'declination-range', input,
			() => HC.updateNumber( 'view', 'declination', 'range', 'number' ) );
		addListenerById(
			'declination-number', input,
			() => HC.updateNumber( 'view', 'declination', 'number', 'range' ) );
		addListenerById( 'declination-number', 'blur', HtmlView.blurNumber );
		addListenerById(
			'declination-number', 'mouseup', preventMouseWheelDefault );

		addListenerById(
			'rt_ascension-range', input,
			() => HC.updateNumber( 'view', 'rt_ascension', 'range', 'number' ) );
		addListenerById(
			'rt_ascension-range', 'change',
			() => HC.updateNumber( 'view', 'rt_ascension', 'range', 'number' ) );
		addListenerById(
			'rt_ascension-number', input,
			() => HC.updateNumber(
				'view', 'rt_ascension', 'number', 'range', - 180, 180 ) );
		// addListenerById(
		// 	'rt_ascension-number', 'change',
		// 	() => HC.updateNumber(
		// 		'view', 'rt_ascension', 'number', 'range', - 180, 180 ) );
		addListenerById( 'rt_ascension-number', 'blur', HtmlView.blurNumber );
		addListenerById(
			'rt_ascension-number', 'mouseup', preventMouseWheelDefault );

		addListenerById(
			'bearing-range', input,
			() => HC.updateNumber( 'view', 'bearing', 'range', 'number' ) );
		addListenerById(
			'bearing-range', 'change',
			() => HC.updateNumber( 'view', 'bearing', 'range', 'number' ) );
		addListenerById(
			'bearing-number', input,
			() => HC.updateNumber(
				'view', 'bearing', 'number', 'range', - 180, 180 ) );
		// addListenerById(
		// 	'bearing-number', 'change',
		// 	() => HC.updateNumber(
		// 		'view', 'bearing', 'number', 'range', - 180, 180 ) );
		addListenerById( 'bearing-number', 'blur', HtmlView.blurNumber );
		addListenerById( 'bearing-number', 'mouseup', preventMouseWheelDefault );

		addListenerById(
			'zoom-range', input,
			() => HC.updateNumberExponential(
				'view', 'zoom', 'range', 'number' )
		);

		addListenerById(
			'zoom-number', input,
			() => HC.updateNumberLogarithmic(
				'view', 'zoom', 'number', 'range' )
		);
		// addListenerById(
		// 	'zoom-number', 'change',
		// 	() => HC.updateNumberLogarithmic(
		// 		'view', 'zoom', 'number', 'range' )
		// );
		addListenerById( 'zoom-number', 'blur', HtmlView.blurNumber );
		addListenerById( 'zoom-number', 'mouseup', preventMouseWheelDefault );

		addListenerById( 'view-planet', 'change',
						 () => HC.viewPlanet( 'view', 'view-planet' ) );
		addListenerById( 'view-planet', 'click',
						 () => HC.viewPlanet( 'view', 'view-planet' ) );

		addListenerById( 'tracking', 'change',
						 () => HC.updateValue( 'view', 'tracking' ) );
		enableButton(
			'restoreViewDefaults',
			HC.restoreViewDefaults
		);
		// addListenerById(
		// 	'restoreViewDefaults', 'touchend', HC.restoreViewDefaults );

		addListenerById( 'gmt_offset', input,
						 () =>
						 HC.updateValue( 'time', 'gmt_offset' ) );
		addListenerById( 'gmt_offset', 'mouseup', preventMouseWheelDefault );
		addListenerById( 'gmt_offset', 'wheel', HC.scrollNumber );

		addListenerById( 'datetime-year', input, HC.changeTimeNumber );
		addListenerById( 'datetime-month', input, HC.changeTimeNumber );
		addListenerById( 'datetime-month-down',
						 'mousedown',
						 HC.startDecrementDateTime );
		addListenerById( 'datetime-month-down',
						 'mouseup',
						 HC.stopDecrementDateTime );
		addListenerById( 'datetime-month-down',
						 'mouseout',
						 HC.stopDecrementDateTime );
		addListenerById( 'datetime-month-up',
						 'mousedown',
						 HC.startIncrementDateTime );
		addListenerById( 'datetime-month-up',
						 'mouseup',
						 HC.stopIncrementDateTime );
		addListenerById( 'datetime-month-up',
						 'mouseout',
						 HC.stopIncrementDateTime );
		addListenerById( 'datetime-date', input, HC.changeTimeNumber );
		addListenerById( 'datetime-hours', input, HC.changeTimeNumber );
		addListenerById( 'datetime-minutes', input, HC.changeTimeNumber );
		addListenerById( 'datetime-seconds', input, HC.changeTimeNumber );
		// addListenerById( 'datetime-year', 'change', HC.changeTimeNumber );
		// addListenerById( 'datetime-month', 'change', HC.changeTimeNumber );
		// addListenerById( 'datetime-date', 'change', HC.changeTimeNumber );
		// addListenerById( 'datetime-hours', 'change', HC.changeTimeNumber );
		// addListenerById( 'datetime-minutes', 'change', HC.changeTimeNumber );
		// addListenerById( 'datetime-seconds', 'change', HC.changeTimeNumber );

		//addListenerById( 'real-time', 'click', HC.realTime );
		addListenerById( 'real-time', 'click', HC.realTime );
		enableButton( 'localtime', HC.toggleUTC );

		addListenerById( 'time-rate', input,
						 () => HC.updateTimeRate( 'time', 'time-rate' ) );

		addListenerById( 'time-rate', 'mouseup', preventMouseWheelDefault );
		//addListenerById( 'time-rate', 'wheel', HC.scrollTimeRate );

		enableButton( 'time-rate-one', () => HC.updateTimeRate( 'time', 1 ) );
		enableButton( 'toggle-clock', HC.toggleTimeStopped );

		addListenerById(
			'starbrightness-range', input,
			() => HC.updateNumber(
				'stars', 'starbrightness', 'range', 'number' ) );
		addListenerById(
			'starbrightness-number', input,
			() => HC.updateNumber(
				'stars', 'starbrightness', 'number', 'range' ) );
		// addListenerById(
		// 	'starbrightness-number', 'change',
		// 	() => HC.updateNumber(
		// 		'stars', 'starbrightness', 'number', 'range' ) );
		addListenerById( 'starbrightness-number', 'blur', HtmlView.blurNumber );
		addListenerById(
			'starbrightness-number', 'mouseup', preventMouseWheelDefault );

		addListenerById(
			'colorlevel-range', input,
			() => HC.updateNumber( 'stars', 'colorlevel', 'range', 'number' ) );
		addListenerById(
			'colorlevel-number', input,
			() => HC.updateNumber( 'stars', 'colorlevel', 'number', 'range' ) );
		// addListenerById(
		// 	'colorlevel-number', 'change',
		// 	() => HC.updateNumber( 'stars', 'colorlevel', 'number', 'range' ) );
		addListenerById( 'colorlevel-number', 'blur', HtmlView.blurNumber );
		addListenerById(
			'colorlevel-number', 'mouseup', preventMouseWheelDefault );

		enableButton( 'restoreStarDefaults', HC.restoreStarDefaults );

		addListenerById(
			'planetmag-range', input,
			() => HC.updateNumber( 'planets', 'planetmag', 'range', 'number' )
		);
		addListenerById(
			'planetmag-number', input,
			() => HC.updateNumber( 'planets', 'planetmag', 'number', 'range' )
		);
		// addListenerById(
		// 	'planetmag-number', 'change',
		// 	() => HC.updateNumber( 'planets', 'planetmag', 'number', 'range' )
		// );
		addListenerById( 'planetmag-number', 'blur', HtmlView.blurNumber );
		addListenerById(
			'planetmag-number', 'mouseup',
			preventMouseWheelDefault
		);

		addListenerById(
			'localsystemmag-range', input,
			() => HC.updateNumber( 'planets', 'localsystemmag', 'range', 'number' )
		);
		addListenerById(
			'localsystemmag-number', input,
			() => HC.updateNumber( 'planets', 'localsystemmag', 'number', 'range' )
		);
		// addListenerById(
		// 	'localsystemmag-number', 'change',
		// 	() => HC.updateNumber( 'planets', 'localsystemmag', 'number', 'range' )
		// );
		addListenerById( 'localsystemmag-number', 'blur', HtmlView.blurNumber );
		addListenerById(
			'localsystemmag-number', 'mouseup',
			preventMouseWheelDefault
		);

		addListenerById(
			'sunmoonmag-range', input,
			() => HC.updateNumber( 'planets', 'sunmoonmag', 'range', 'number' )
		);
		addListenerById(
			'sunmoonmag-number', input,
			() => HC.updateNumber( 'planets', 'sunmoonmag', 'number', 'range' )
		);
		// addListenerById(
		// 	'sunmoonmag-number', 'change',
		// 	() => HC.updateNumber( 'planets', 'sunmoonmag', 'number', 'range' )
		// );
		addListenerById( 'sunmoonmag-number', 'blur', HtmlView.blurNumber );
		addListenerById(
			'sunmoonmag-number', 'mouseup',
			preventMouseWheelDefault
		);

		addListenerById(
			'sunbrightness-range', input,
			() => HC.updateNumber(
				'planets', 'sunbrightness', 'range', 'number' )
		);
		addListenerById(
			'sunbrightness-number', input,
			() => HC.updateNumber(
				'planets', 'sunbrightness', 'number', 'range' )
		);
		// addListenerById(
		// 	'sunbrightness-number', 'change',
		// 	() => HC.updateNumber(
		// 		'planets', 'sunbrightness', 'number', 'range' )
		// );
		addListenerById( 'sunbrightness-number', 'blur', HtmlView.blurNumber );
		addListenerById(
			'sunbrightness-number', 'mouseup',
			preventMouseWheelDefault
		);
		addListenerById( 'magstyle', 'click', HC.updateMagStyle );

		addListenerById(
			'restorePlanetDefaults', 'click',
			HC.restorePlanetDefaults
		);

		//addListenerById( 'lines', 'change',
		//				 () => HC.updateLines( 'information', 'lines' ) );
		//document.getElementById( 'os-lines' )
		//	.addEventListener( 'click', HC.toggleLines, { passive: false } );
		addListenerById( 'os-lines', 'click', HC.toggleLines );
		addListenerById( 'annotate', 'click', HC.cycleAnnotate );

		addListenerById( 'labels', 'click', HC.nextLabelState );
		addListenerById(
			'labelpalette', 'click',
			() => HC.updateLabelpalette( 'information', 'labelpalette' )
		);
		addListenerById(
			'os_controls_on', 'click',
			() => HC.updateOsControls()
		);
		addListenerById(
			'free_mode_enabled', 'click',
			() => HC.updateFreeModeEnabled()
		);

		addListenerById(
			'show_audio', 'click',
			() => HC.updateShowAudio()
		);
		addListenerById(
			'audio_enabled', 'click',
			() => HC.updateAudioEnabled()
		);

		// addListenerById(
		// 	'noiseHz-range', input,
		// 	() => HC.updateNumber( 'audio', 'noiseHz', 'range', 'number' ) );
		// addListenerById(
		// 	'noiseHz-number', input,
		// 	() => HC.updateNumber( 'audio', 'noiseHz', 'number', 'range' ) );
		// // addListenerById(
		// // 	'noiseHz-number', 'change',
		// // 	() => HC.updateNumber( 'audio', 'noiseHz', 'number', 'range' ) );
		// addListenerById( 'noiseHz-number', 'blur', HtmlView.blurNumber );
		// addListenerById(
		// 	'noiseHz-number', 'mouseup', preventMouseWheelDefault );

		// addListenerById(
		// 	'planetHalo-range', input,
		// 	() => HC.updateNumber( 'audio', 'planetHalo', 'range', 'number' ) );
		// addListenerById(
		// 	'planetHalo-number', input,
		// 	() => HC.updateNumber( 'audio', 'planetHalo', 'number', 'range' ) );
		// // addListenerById(
		// // 	'planetHalo-number', 'change',
		// // 	() => HC.updateNumber( 'audio', 'planetHalo', 'number', 'range' ) );
		// addListenerById( 'planetHalo-number', 'blur', HtmlView.blurNumber );
		// addListenerById(
		// 	'planetHalo-number', 'mouseup', preventMouseWheelDefault );

		addListenerById(
			'planetVolume-range', input,
			() => HC.updateNumber( 'audio', 'planetVolume', 'range', 'number' ) );
		addListenerById(
			'planetVolume-number', input,
			() => HC.updateNumber( 'audio', 'planetVolume', 'number', 'range' ) );
		addListenerById( 'planetVolume-number', 'blur', HtmlView.blurNumber );
		addListenerById(
			'planetVolume-number', 'mouseup', preventMouseWheelDefault );

		addListenerById(
			'starVolume-range', input,
			() => HC.updateNumber( 'audio', 'starVolume', 'range', 'number' ) );
		addListenerById(
			'starVolume-number', input,
			() => HC.updateNumber( 'audio', 'starVolume', 'number', 'range' ) );
		addListenerById( 'starVolume-number', 'blur', HtmlView.blurNumber );
		addListenerById(
			'starVolume-number', 'mouseup', preventMouseWheelDefault );


		addListenerById(
			'starHalo-range', input,
			() => HC.updateNumber( 'audio', 'starHalo', 'range', 'number' ) );
		addListenerById(
			'starHalo-number', input,
			() => HC.updateNumber( 'audio', 'starHalo', 'number', 'range' ) );
		// addListenerById(
		// 	'starHalo-number', 'change',
		// 	() => HC.updateNumber( 'audio', 'starHalo', 'number', 'range' ) );

		addListenerById( 'starHalo-number', 'blur', HtmlView.blurNumber );
		addListenerById(
			'starHalo-number', 'mouseup', preventMouseWheelDefault );

		addListenerById( 'starWaveType', 'input',
						 () => HC.updateValue( 'audio', 'starWaveType' ) );
		// addListenerById( 'starOscCt', 'input',
		// 				 () => HC.updateValue( 'audio', 'starOscCt' ) );
		// addListenerById( 'starCents', 'input',
		// 				 () => HC.updateValue( 'audio', 'starCents' ) );
		addListenerById( 'starTones', 'input',
						 () => HC.updateValue( 'audio', 'starTones' ) );

		// addListenerById( 'planetWaveType', 'input',
		// 				 () => HC.updateValue( 'audio', 'planetWaveType' ) );
		// addListenerById( 'planetOscCt', 'input',
		// 				 () => HC.updateValue( 'audio', 'planetOscCt' ) );
		// addListenerById( 'planetCents', 'input',
		// 				 () => HC.updateValue( 'audio', 'planetCents' ) );
		// addListenerById( 'planetTones', 'input',
		// 				 () => HC.updateValue( 'audio', 'planetTones' ) );

		addListenerById( 'trackball', 'click', HC.toggleTrackball );
		addListenerById(
			'directions', 'click',
			() => HC.updateDirectionMarkers( 'information', 'directions' )
		);
		addListenerById( 'infobars', 'click', HC.cycleInfoBars );
		addListenerById( 'crosshairs-button', 'click', HC.toggleCrosshairs );
		addListenerById( 'controlstab', 'click', HC.toggleControlsTab );


		addListenerById(
			'restoreAudioDefaults', 'click', HC.restoreAudioDefaults );

		addListenerById( 'restoreInformationDefaults', 'click',
						 HC.restoreInformationDefaults );

		enableButton( 'restoreOptionDefaults', HC.restoreOptionDefaults );

		enableButton( 'dismiss', HC.dismissContextMenu );

		enableButton( 'restoreDefaults', HC.restoreAllDefaults );

		addListenerById( 'os-alt-down', 'mousedown', HC.startDecrementAltitude );
		addListenerById( 'os-alt-down', 'touchstart', HC.startDecrementAltitude );
		addListenerById( 'os-alt-down',
						 'keydown', ev => {

							 if ( ev.code === 'Enter' && ! ev.repeat ) {

								 HC.startDecrementAltitude( ev );

							 }

						 } );

		addListenerById( 'os-alt-down', 'mouseup',
						 ev => {

							 HC.stopDecrementAltitude( ev ); blurTarget( ev );

						 } );
		addListenerById( 'os-alt-down', 'mouseout',
						 						 ev => {

							 HC.stopDecrementAltitude( ev ); blurTarget( ev );

						 } );
		addListenerById( 'os-alt-down', 'touchend',
						 ev => {

							 HC.stopDecrementAltitude( ev ); blurTarget( ev );

						 } );
		addListenerById( 'os-alt-down', 'touchcancel',
						 ev => {

							 HC.stopDecrementAltitude( ev ); blurTarget( ev );

						 } );
		addListenerById( 'os-alt-down', 'keyup',
						 ev => {

							 if ( ev.code === 'Enter' )
								 HC.stopDecrementAltitude( ev );

						 } );

		addListenerById( 'os-alt-up', 'mousedown', HC.startIncrementAltitude );
		addListenerById( 'os-alt-up', 'touchstart', HC.startIncrementAltitude );
		addListenerById( 'os-alt-up',
						 'keydown', ev => {

							 if ( ev.code === 'Enter' && ! ev.repeat ) {

								 HC.startIncrementAltitude( ev );

							 }

						 } );

		addListenerById( 'os-alt-up', 'mouseup',
						 ev => {

							 HC.stopIncrementAltitude( ev ); blurTarget( ev );

						 } );
		addListenerById( 'os-alt-up', 'mouseout',
						 ev => {

							 HC.stopIncrementAltitude( ev ); blurTarget( ev );

						 } );
		addListenerById( 'os-alt-up', 'touchend',
						 ev => {

							 HC.stopIncrementAltitude( ev ); blurTarget( ev );

						 } );
		addListenerById( 'os-alt-up', 'touchcancel',
						 ev => {

							 HC.stopIncrementAltitude( ev ); blurTarget( ev );

						 } );
		addListenerById( 'os-alt-up', 'keyup',
						 ev => {

							 if ( ev.code === 'Enter' )
								 HC.stopIncrementAltitude( ev );

						 } );

		addListenerById( 'floating', 'click', HC.cycleFloat );
		addListenerById( 'os-floating', 'click', HC.cycleFloat );
		addListenerById( 'os-floating', 'mouseout', blurTarget );

		// document.getElementById( 'os-lines' )
		// 	.addEventListener( 'click', HC.toggleLines, { passive: false } );

		document.getElementById( 'os-real-time' )
			.addEventListener( 'click', HC.realTime, { passive: false } );
		// document.getElementById( 'os-look-down' )
		// 	.addEventListener( 'click', HC.lookDown, { passive: false } );

		function addTimeTouchListener( unit ) {

			addListenerById( 'os-' + unit + '-down',
							 'touchstart',
							 HC.startDecrementDateTime );
			addListenerById( 'os-' + unit + '-down',
							 'mousedown',
							 HC.startDecrementDateTime );
			addListenerById( 'os-' + unit + '-down',
							 'keydown', function ( ev ) {

								 if ( ev.code === 'Enter' && ! ev.repeat ) {

									 HC.startDecrementDateTime( ev );

								 }

							 } );
			addListenerById( 'os-' + unit + '-down',
							 'touchend',
							 ev => {

								 HC.stopDecrementDateTime( ev ); blurTarget( ev );

							 } );
			addListenerById( 'os-' + unit + '-down',
							 'touchcancel',
							 ev => {

								 HC.stopDecrementDateTime( ev ); blurTarget( ev );

							 } );
			addListenerById( 'os-' + unit + '-down',
							 'mouseup',
							 HC.stopDecrementDateTime );
			addListenerById( 'os-' + unit + '-down',
							 'mouseout',
							 ev => {

								 HC.stopDecrementDateTime( ev ); blurTarget( ev );

							 } );
			addListenerById( 'os-' + unit + '-down',
							 'keyup', function ( ev ) {

								 if ( ev.code === 'Enter' )
									 HC.stopIncrementDateTime( ev );

							 } );
			addListenerById( 'os-' + unit + '-up',
							 'touchstart',
							 HC.startIncrementDateTime );
			addListenerById( 'os-' + unit + '-up',
							 'mousedown',
							 HC.startIncrementDateTime );
			addListenerById( 'os-' + unit + '-up',
							 'keydown', function ( ev ) {

								 if ( ev.code === 'Enter' && ! ev.repeat ) {

									 HC.startIncrementDateTime( ev );

								 }

							 } );
			addListenerById( 'os-' + unit + '-up',
							 'touchend',
							 ev => {

								 HC.stopIncrementDateTime( ev ); blurTarget( ev );

							 } );
			addListenerById( 'os-' + unit + '-up',
							 'touchcancel',
							 ev => {

								 HC.stopIncrementDateTime( ev ); blurTarget( ev );

							 } );
			addListenerById( 'os-' + unit + '-up',
							 'mouseup',
							 HC.stopIncrementDateTime );
			addListenerById( 'os-' + unit + '-up',
							 'mouseout',
							 ev => {

								 HC.stopIncrementDateTime( ev ); blurTarget( ev );

							 } );
			addListenerById( 'os-' + unit + '-up',
							 'keyup', function ( ev ) {

								 if ( ev.code === 'Enter' )
									 HC.stopIncrementDateTime( ev );

							 } );

		}

		addTimeTouchListener( 'year' );
		addTimeTouchListener( 'month' );
		addTimeTouchListener( 'date' );
		addTimeTouchListener( 'hours' );
		addTimeTouchListener( 'minutes' );
		addTimeTouchListener( 'seconds' );

		// So arrows don't stay highlighed after we click them.
		// But if we do this, we have to keep the arrow on the
		// number field in order to edit it.  So we will just tell
		// people to click somewhere else.
		//addListenerById( 'os-year', 'mouseout', blurTarget );
		//addListenerById( 'os-month', 'mouseout', blurTarget );
		//addListenerById( 'os-date', 'mouseout', blurTarget );
		//addListenerById( 'os-hours', 'mouseout', blurTarget );
		//addListenerById( 'os-minutes', 'mouseout', blurTarget );

		// addListenerById( 'os-planet', 'change',
		// 				 ( ev ) => HC.updateValue( 'location', 'planet', ev ) );

		// addListenerById( 'os-view-planet', 'click',
		// 				 ( ev ) => HC.viewPlanet( 'view', 'view-planet', ev ) );

		// addListenerById( 'os-tracking', 'change',
		// 				 ( ev ) => HC.updateValue( 'view', 'tracking', ev ) );

		// addListenerById( 'exportImport', 'click', function () {

		// 	let exIm = document.getElementById( 'exIm' );
		// 	exIm.style.opacity = 1.0;
		// 	exIm.style.display = '';
		// 	exIm.style[ 'pointer-events' ] = 'auto';

		// } );

		// Keep double-click on ExIm from changing labels.
		addListenerById( 'exIm', 'mouseup', dropEvent );

		addListenerById( 'exportButton', 'click', function () {

			const settingsText = HC.exportSettings();
			document.getElementById( 'settingsText' ).value = settingsText;

		} );

		addListenerById( 'importButton', 'click', function () {

			const settingsElem = document.getElementById( 'settingsText' );
			const settingsText = settingsElem.value;
			const errorText = HC.importSettings( settingsText );
			if ( errorText.length > 0 ) {

				// make a separate error element? a div and set the error as text?
				settingsElem.value = errorText;

			}

		} );

		addListenerById( 'clearExIm', 'click', function () {

			document.getElementById( 'settingsText' ).value = '';

		} );


		addListenerById( 'dismissExIm', 'click', function () {

			let exIm = document.getElementById( 'exIm' );
			exIm.style.opacity = 0.0;
			exIm.style.display = 'none';
			exIm.style[ 'pointer-events' ] = 'none';

		} );

		init( window, isMobile, isAndroid, isApple );

		HtmlView.initValuesCallback = function () {

			const mainTable = document.getElementById( 'main-table' );
			mainTable.style.display = '';
			HtmlView.initValuesCallback = undefined;

		};

	}

}
