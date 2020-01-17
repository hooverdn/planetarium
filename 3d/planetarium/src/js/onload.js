import SettingsControl from './SettingsControl.js';
import { init } from './planetarium.js';
import { WEBGL } from './WebGL';

if ( ! WEBGL.isWebGLAvailable() ) {

	let warning = WEBGL.getWebGLErrorMessage();
	document.getElementById( 'WebGL-output' ).appendChild( warning );

} else {

	let SC = SettingsControl;

	function allowDrop( ev ) {

		ev.preventDefault();

	}

	function drag( ev ) {

		let left = ev.target.style.left;
		let top = ev.target.style.top;
		// units have to be px
		left = left ? left.substr( 0, left.length - 2 ) : 0;
		top = top ? top.substr( 0, top.length - 2 ) : 0;
		let dispX = ev.clientX - left;
		let dispY = ev.clientY - top;
		ev.dataTransfer.setData( 'text', ev.target.id + ',' + dispX + ',' + dispY );

	}

	function drop( ev ) {

		ev.preventDefault();
		let text = ev.dataTransfer.getData( 'text' );
		if ( text ) {

			// control panel being dropped
			let vals = text.split( ',' );
			// are "units" always 2 chars?
			//let data = ev.dataTransfer.getData("text");
			let dragged = document.getElementById( vals[ 0 ] );
			dragged.style.left = ( ev.clientX - vals[ 1 ] ) + 'px';
			dragged.style.top = ( ev.clientY - vals[ 2 ] ) + 'px';

		}

	}

	// If we are on this page, these should all be false.
	let isMobile = !! navigator.userAgent && navigator.userAgent.indexOf( 'Mobile' ) >= 0;
	let isAndroid = !! navigator.userAgent && navigator.userAgent.indexOf( 'Android' ) >= 0;
	let isApple = !! navigator.userAgent && navigator.userAgent.indexOf( 'Mac OS X' ) >= 0;

	// Disable mouse events because touch events generate them,
	// and we don't want duplicates.  This is a very rough test.
	//disableMouseEvents = isMobile || isAndroid;
	//disablePPointerEvents = false;



	function addListenerById( id, eventType, handler ) {

		let element = document.getElementById( id );
		if ( element !== null ) {

			element.addEventListener( eventType, handler, { passive: false } );

		}

	}

	function preventMouseWheelDefault( ev ) {

		if ( ev.button === 1 ) ev.preventDefault;

	}

	window.onload = function () {

		// places where drop is allowed
		addListenerById( 'WebGL-output', 'drop', drop );
		addListenerById( 'WebGL-output', 'dragover', allowDrop );
		addListenerById( 'controls', 'drop', drop );
		addListenerById( 'controls', 'dragover', allowDrop );

		// What can be dragged - the whole of controls, but not what is
		// inside it, as then we couldn't use the sliders.
		addListenerById( 'controls', 'dragstart', drag );
		addListenerById( 'controls-inner', 'dragstart', ev => ev.preventDefault() );

		addListenerById( 'mode', 'change', SC.updateMode );
		addListenerById( 'planet', 'click', () => SC.updateValue( 'location', 'planet' ) );
		addListenerById( 'planet', 'change', () => SC.updateValue( 'location', 'planet' ) );

		addListenerById( 'float', 'change', () => SC.updateBoolean( 'location', 'float' ) );

		addListenerById( 'latitude-range', 'input',
						 () => SC.updateNumber( 'location', 'latitude', 'range', 'number' ) );
		addListenerById( 'latitude-range', 'change',
						 () => SC.updateNumber( 'location', 'latitude', 'range', 'number' ) );

		addListenerById( 'latitude-number', 'input',
						 () => SC.updateNumber( 'location', 'latitude', 'number', 'range' ) );
		addListenerById( 'latitude-number', 'change',
						 () => SC.updateNumber( 'location', 'latitude', 'number', 'range' ) );
		addListenerById( 'latitude-number', 'mouseup', preventMouseWheelDefault );

		addListenerById( 'longitude-range', 'input',
						 () => SC.updateNumber( 'location', 'longitude', 'range', 'number' ) );
		addListenerById( 'longitude-range', 'change',
						 () => SC.updateNumber( 'location', 'longitude', 'range', 'number' ) );

		addListenerById( 'longitude-number', 'input',
						 () => SC.updateNumber( 'location', 'longitude', 'number', 'range' ) );
		addListenerById( 'longitude-number', 'change',
						 () => SC.updateNumber( 'location', 'longitude', 'number', 'range' ) );
		addListenerById( 'longitude-number', 'mouseup', preventMouseWheelDefault );

		addListenerById( 'altitude-range', 'input',
						 () => SC.updateNumberExponential( 'location', 'altitude', 'range', 'number' ) );
		addListenerById( 'altitude-range', 'change',
						 () => SC.updateNumberExponential( 'location', 'altitude', 'range', 'number' ) );
		addListenerById( 'altitude-number', 'input',
						 () => SC.updateNumberLogarithmic( 'location', 'altitude', 'number', 'range' ) );
		addListenerById( 'altitude-number', 'change',
						 () => SC.updateNumberLogarithmic( 'location', 'altitude', 'number', 'range' ) );
		addListenerById( 'altitude-number', 'mouseup', preventMouseWheelDefault );

		addListenerById( 'geolocate', 'click', SC.geolocate );

		addListenerById( 'elevation-range', 'input',
						 () => SC.updateNumber( 'view', 'elevation', 'range', 'number' ) );
		addListenerById( 'elevation-range', 'change',
						 () => SC.updateNumber( 'view', 'elevation', 'range', 'number' ) );
		addListenerById( 'elevation-number', 'input',
						 () => SC.updateNumber( 'view', 'elevation', 'number', 'range' ) );
		addListenerById( 'elevation-number', 'change',
						 () => SC.updateNumber( 'view', 'elevation', 'number', 'range' ) );
		addListenerById( 'elevation-number', 'mouseup', preventMouseWheelDefault );

		addListenerById( 'rotation-range', 'input',
						 () => SC.updateNumber( 'view', 'rotation', 'range', 'number' ) );
		addListenerById( 'rotation-range', 'change',
						 () => SC.updateNumber( 'view', 'rotation', 'range', 'number' ) );
		addListenerById( 'rotation-number', 'input',
						 () => SC.updateNumber( 'view', 'rotation', 'number', 'range' ) );
		addListenerById( 'rotation-number', 'change',
						 () => SC.updateNumber( 'view', 'rotation', 'number', 'range' ) );
		addListenerById( 'rotation-number', 'mouseup', preventMouseWheelDefault );

		addListenerById( 'roll-range', 'input',
						 () => SC.updateNumber( 'view', 'roll', 'range', 'number' ) );
		addListenerById( 'roll-range', 'change',
						 () => SC.updateNumber( 'view', 'roll', 'range', 'number' ) );
		addListenerById( 'roll-number', 'input',
						 () => SC.updateNumber( 'view', 'roll', 'number', 'range' ) );
		addListenerById( 'roll-number', 'change',
						 () => SC.updateNumber( 'view', 'roll', 'number', 'range' ) );
		addListenerById( 'roll-number', 'mouseup', preventMouseWheelDefault );

		addListenerById( 'zoom-range', 'input',
						 () => SC.updateNumberExponential( 'view', 'zoom', 'range', 'number' ) );
		addListenerById( 'zoom-range', 'change',
						 () => SC.updateNumberExponential( 'view', 'zoom', 'range', 'number' ) );
		addListenerById( 'zoom-number', 'input',
						 () => SC.updateNumberLogarithmic( 'view', 'zoom', 'number', 'range' ) );
		addListenerById( 'zoom-number', 'change',
						 () => SC.updateNumberLogarithmic( 'view', 'zoom', 'number', 'range' ) );
		addListenerById( 'zoom-number', 'mouseup', preventMouseWheelDefault );

		addListenerById( 'view-planet', 'change',
						 () => SC.viewPlanet( 'view', 'view-planet' ) );
		addListenerById( 'view-planet', 'click',
						 () => SC.viewPlanet( 'view', 'view-planet' ) );
		addListenerById( 'tracking', 'change',
						 () => SC.updateValue( 'view', 'tracking' ) );
		addListenerById( 'tracking', 'click',
						 () => SC.updateValue( 'view', 'tracking' ) );
		addListenerById( 'restoreViewDefaults', 'click', SC.restoreViewDefaults );
		//addListenerById( 'restoreViewDefaults', 'touchend', SC.restoreViewDefaults );

		addListenerById( 'gmt_offset', 'input',
						 () =>
						 SC.updateValue( 'time', 'gmt_offset', 'number', 'range' ) );
		addListenerById( 'gmt_offset', 'change',
						 () => SC.updateValue( 'time', 'gmt_offset', 'number', 'range' ) );
		addListenerById( 'gmt_offset', 'mouseup', preventMouseWheelDefault );

		addListenerById( 'yearUp', 'mousedown', SC.setInterval( SC.changeTime, { years: 1 }, 250 ) );
		addListenerById( 'yearUp', 'mouseup', SC.clearInterval );
		addListenerById( 'yearUp', 'mouseleave', SC.clearInterval );

		addListenerById( 'monthUp', 'mousedown', SC.setInterval( SC.changeTime, { months: 1 }, 250 ) );
		addListenerById( 'monthUp', 'mouseup', SC.clearInterval );
		addListenerById( 'monthUp', 'mouseleave', SC.clearInterval );

		addListenerById( 'dayUp', 'mousedown', SC.setInterval( SC.changeTime, { days: 1 }, 250 ) );
		addListenerById( 'dayUp', 'mouseup', SC.clearInterval );
		addListenerById( 'dayUp', 'mouseleave', SC.clearInterval );

		addListenerById( 'hourUp', 'mousedown', SC.setInterval( SC.changeTime, { hours: 1 }, 250 ) );
		addListenerById( 'hourUp', 'mouseup', SC.clearInterval );
		addListenerById( 'hourUp', 'mouseleave', SC.clearInterval );

		addListenerById( 'minuteUp', 'mousedown', SC.setInterval( SC.changeTime, { minutes: 1 }, 250 ) );
		addListenerById( 'minuteUp', 'mouseup', SC.clearInterval );
		addListenerById( 'minuteUp', 'mouseleave', SC.clearInterval );

		addListenerById( 'secondUp', 'mousedown', SC.setInterval( SC.changeTime, { seconds: 1 }, 250 ) );
		addListenerById( 'secondUp', 'mouseup', SC.clearInterval );
		addListenerById( 'secondUp', 'mouseleave', SC.clearInterval );

		addListenerById( 'milliUp', 'mousedown', SC.setInterval( SC.changeTime, { millis: 1 }, 250 ) );
		addListenerById( 'milliUp', 'mouseup', SC.clearInterval );
		addListenerById( 'milliUp', 'mouseleave', SC.clearInterval );

		addListenerById( 'yearDown', 'mousedown', SC.setInterval( SC.changeTime, { years: - 1 }, 250 ) );
		addListenerById( 'yearDown', 'mouseup', SC.clearInterval );
		addListenerById( 'yearDown', 'mouseleave', SC.clearInterval );

		addListenerById( 'monthDown', 'mousedown', SC.setInterval( SC.changeTime, { months: - 1 }, 250 ) );
		addListenerById( 'monthDown', 'mouseup', SC.clearInterval );
		addListenerById( 'monthDown', 'mouseleave', SC.clearInterval );

		addListenerById( 'dayDown', 'mousedown', SC.setInterval( SC.changeTime, { days: - 1 }, 250 ) );
		addListenerById( 'dayDown', 'mouseup', SC.clearInterval );
		addListenerById( 'dayDown', 'mouseleave', SC.clearInterval );

		addListenerById( 'hourDown', 'mousedown', SC.setInterval( SC.changeTime, { hours: - 1 }, 250 ) );
		addListenerById( 'hourDown', 'mouseup', SC.clearInterval );
		addListenerById( 'hourDown', 'mouseleave', SC.clearInterval );

		addListenerById( 'minuteDown', 'mousedown', SC.setInterval( SC.changeTime, { minutes: - 1 }, 250 ) );
		addListenerById( 'minuteDown', 'mouseup', SC.clearInterval );
		addListenerById( 'minuteDown', 'mouseleave', SC.clearInterval );

		addListenerById( 'secondDown', 'mousedown', SC.setInterval( SC.changeTime, { seconds: - 1 }, 250 ) );
		addListenerById( 'secondDown', 'mouseup', SC.clearInterval );
		addListenerById( 'secondDown', 'mouseleave', SC.clearInterval );

		addListenerById( 'milliDown', 'mousedown', SC.setInterval( SC.changeTime, { millis: - 1 }, 250 ) );
		addListenerById( 'milliDown', 'mouseup', SC.clearInterval );
		addListenerById( 'milliDown', 'mouseleave', SC.clearInterval );

		addListenerById( 'yearUp', 'touchstart', SC.setInterval( SC.changeTime, { years: 1 }, 250 ) );
		addListenerById( 'yearUp', 'touchend', SC.clearInterval );
		addListenerById( 'yearUp', 'touchcancel', SC.clearInterval );

		addListenerById( 'monthUp', 'touchstart', SC.setInterval( SC.changeTime, { months: 1 }, 250 ) );
		addListenerById( 'monthUp', 'touchend', SC.clearInterval );
		addListenerById( 'monthUp', 'touchcancel', SC.clearInterval );

		addListenerById( 'dayUp', 'touchstart', SC.setInterval( SC.changeTime, { days: 1 }, 250 ) );
		addListenerById( 'dayUp', 'touchend', SC.clearInterval );
		addListenerById( 'dayUp', 'touchcancel', SC.clearInterval );

		addListenerById( 'hourUp', 'touchstart', SC.setInterval( SC.changeTime, { hours: 1 }, 250 ) );
		addListenerById( 'hourUp', 'touchend', SC.clearInterval );
		addListenerById( 'hourUp', 'touchcancel', SC.clearInterval );

		addListenerById( 'minuteUp', 'touchstart', SC.setInterval( SC.changeTime, { minutes: 1 }, 250 ) );
		addListenerById( 'minuteUp', 'touchend', SC.clearInterval );
		addListenerById( 'minuteUp', 'touchcancel', SC.clearInterval );

		addListenerById( 'secondUp', 'touchstart', SC.setInterval( SC.changeTime, { seconds: 1 }, 250 ) );
		addListenerById( 'secondUp', 'touchend', SC.clearInterval );
		addListenerById( 'secondUp', 'touchcancel', SC.clearInterval );

		addListenerById( 'milliUp', 'touchstart', SC.setInterval( SC.changeTime, { millis: 1 }, 250 ) );
		addListenerById( 'milliUp', 'touchend', SC.clearInterval );
		addListenerById( 'milliUp', 'touchcancel', SC.clearInterval );

		addListenerById( 'yearDown', 'touchstart', SC.setInterval( SC.changeTime, { years: - 1 }, 250 ) );
		addListenerById( 'yearDown', 'touchend', SC.clearInterval );
		addListenerById( 'yearDown', 'touchcancel', SC.clearInterval );

		addListenerById( 'monthDown', 'touchstart', SC.setInterval( SC.changeTime, { months: - 1 }, 250 ) );
		addListenerById( 'monthDown', 'touchend', SC.clearInterval );
		addListenerById( 'monthDown', 'touchcancel', SC.clearInterval );

		addListenerById( 'dayDown', 'touchstart', SC.setInterval( SC.changeTime, { days: - 1 }, 250 ) );
		addListenerById( 'dayDown', 'touchend', SC.clearInterval );
		addListenerById( 'dayDown', 'touchcancel', SC.clearInterval );

		addListenerById( 'hourDown', 'touchstart', SC.setInterval( SC.changeTime, { hours: - 1 }, 250 ) );
		addListenerById( 'hourDown', 'touchend', SC.clearInterval );
		addListenerById( 'hourDown', 'touchcancel', SC.clearInterval );

		addListenerById( 'minuteDown', 'touchstart', SC.setInterval( SC.changeTime, { minutes: - 1 }, 250 ) );
		addListenerById( 'minuteDown', 'touchend', SC.clearInterval );
		addListenerById( 'minuteDown', 'touchcancel', SC.clearInterval );

		addListenerById( 'secondDown', 'touchstart', SC.setInterval( SC.changeTime, { seconds: - 1 }, 250 ) );
		addListenerById( 'secondDown', 'touchend', SC.clearInterval );
		addListenerById( 'secondDown', 'touchcancel', SC.clearInterval );

		addListenerById( 'milliDown', 'touchstart', SC.setInterval( SC.changeTime, { millis: - 1 }, 250 ) );
		addListenerById( 'milliDown', 'touchend', SC.clearInterval );
		addListenerById( 'milliDown', 'touchcancel', SC.clearInterval );



		addListenerById( 'real-time', 'click', SC.realTime );
		addListenerById( 'localtime', 'click', SC.setLocalTime );

		addListenerById( 'time-rate', 'input',
						 () => SC.updateTimeRate( 'time', 'time-rate' ) );
		addListenerById( 'time-rate', 'change',
						 () => SC.updateTimeRate( 'time', 'time-rate' ) );
		addListenerById( 'time-rate', 'mouseup', preventMouseWheelDefault );

		addListenerById( 'time-rate-one', 'click',
						 () => SC.updateTimeRate( 'time', 1 ) );
		addListenerById( 'toggle-clock', 'click', SC.toggleTimeStopped );

		// addListenerById( 'starradius-range', 'input',
		// 				 () => SC.updateNumber( 'stars', 'starradius', 'range', 'number' ) );
		// addListenerById( 'starradius-range', 'change',
		// 				 () => SC.updateNumber( 'stars', 'starradius', 'range', 'number' ) );
		// addListenerById( 'starradius-number', 'input',
		// 				 () => SC.updateNumber( 'stars', 'starradius', 'number', 'range' ) );
		// addListenerById( 'starradius-number', 'change',
		// 				 () => SC.updateNumber( 'stars', 'starradius', 'number', 'range' ) );
		// addListenerById( 'starradius-number', 'mouseup', preventMouseWheelDefault );

		addListenerById( 'starbrightness-range', 'input',
						 () => SC.updateNumber( 'stars', 'starbrightness', 'range', 'number' ) );
		addListenerById( 'starbrightness-range', 'change',
						 () => SC.updateNumber( 'stars', 'starbrightness', 'range', 'number' ) );
		addListenerById( 'starbrightness-number', 'input',
						 () => SC.updateNumber( 'stars', 'starbrightness', 'number', 'range' ) );
		addListenerById( 'starbrightness-number', 'change',
						 () => SC.updateNumber( 'stars', 'starbrightness', 'number', 'range' ) );
		addListenerById( 'starbrightness-number', 'mouseup', preventMouseWheelDefault );

		addListenerById( 'colorlevel-range', 'input',
						 () => SC.updateNumber( 'stars', 'colorlevel', 'range', 'number' ) );
		addListenerById( 'colorlevel-range', 'change',
						 () => SC.updateNumber( 'stars', 'colorlevel', 'range', 'number' ) );
		addListenerById( 'colorlevel-number', 'input',
						 () => SC.updateNumber( 'stars', 'colorlevel', 'number', 'range' ) );
		addListenerById( 'colorlevel-number', 'change',
						 () => SC.updateNumber( 'stars', 'colorlevel', 'number', 'range' ) );
		addListenerById( 'colorlevel-number', 'mouseup', preventMouseWheelDefault );

		addListenerById( 'restoreStarDefaults', 'click', SC.restoreStarDefaults );

		addListenerById( 'planetmag-range', 'input',
						 () => SC.updateNumber( 'planets', 'planetmag', 'range', 'number' ) );
		addListenerById( 'planetmag-range', 'change',
						 () => SC.updateNumber( 'planets', 'planetmag', 'range', 'number' ) );
		addListenerById( 'planetmag-number', 'input',
						 () => SC.updateNumber( 'planets', 'planetmag', 'number', 'range' ) );
		addListenerById( 'planetmag-number', 'change',
						 () => SC.updateNumber( 'planets', 'planetmag', 'number', 'range' ) );
		addListenerById( 'planetmag-number', 'mouseup', preventMouseWheelDefault );

		addListenerById( 'planetcolor', 'change',
						 () => SC.updateValue( 'planets', 'planetcolor' ) );

		addListenerById( 'sunmoonmag-range', 'input',
						 () => SC.updateNumber( 'planets', 'sunmoonmag', 'range', 'number' ) );
		addListenerById( 'sunmoonmag-range', 'change',
						 () => SC.updateNumber( 'planets', 'sunmoonmag', 'range', 'number' ) );
		addListenerById( 'sunmoonmag-number', 'input',
						 () => SC.updateNumber( 'planets', 'sunmoonmag', 'number', 'range' ) );
		addListenerById( 'sunmoonmag-number', 'change',
						 () => SC.updateNumber( 'planets', 'sunmoonmag', 'number', 'range' ) );
		addListenerById( 'sunmoonmag-number', 'mouseup', preventMouseWheelDefault );

		addListenerById( 'sunbrightness-range', 'input',
						 () => SC.updateNumber( 'planets', 'sunbrightness', 'range', 'number' ) );
		addListenerById( 'sunbrightness-range', 'change',
						 () => SC.updateNumber( 'planets', 'sunbrightness', 'range', 'number' ) );
		addListenerById( 'sunbrightness-number', 'input',
						 () => SC.updateNumber( 'planets', 'sunbrightness', 'number', 'range' ) );
		addListenerById( 'sunbrightness-number', 'change',
						 () => SC.updateNumber( 'planets', 'sunbrightness', 'number', 'range' ) );
		addListenerById( 'sunbrightness-number', 'mouseup', preventMouseWheelDefault );

		addListenerById( 'restorePlanetDefaults', 'click', SC.restorePlanetDefaults );

		addListenerById( 'lines', 'change',
						 () => SC.updateLines( 'decoration', 'lines' ) );
		addListenerById( 'labels', 'change',
						 () => SC.updateLabels( 'decoration', 'labels' ) );
		addListenerById( 'colorblind', 'change',
						 () => SC.updateColorblind( 'decoration', 'colorblind' ) );
		addListenerById( 'os-controls-on', 'change',
						 () => SC.updateOsControls( 'decoration', 'os-controls-on' ) );
		addListenerById( 'directions', 'change',
						 () => SC.updateDirectionMarkers( 'decoration', 'directions' ) );

		addListenerById( 'restoreDecorationDefaults', 'click',
						 SC.restoreDecorationDefaults );
		addListenerById( 'dismiss', 'click',
						 SC.dismissContextMenu );
		addListenerById( 'restoreDefaults', 'click', SC.restoreAllDefaults );

		addListenerById( 'screenshot', 'click',
						 SC.screenshot );

		let floatFixed = document.getElementById( 'os-float' );
		floatFixed.style.width = '4em';
		floatFixed.addEventListener( 'click', SC.toggleFloat, { passive: false } );
		document.getElementById( 'os-lines' )
			.addEventListener( 'click', SC.toggleLines, { passive: false } );
		document.getElementById( 'os-set-real-time' )
			.addEventListener( 'click', SC.realTime, { passive: false } );
		document.getElementById( 'os-look-down' )
			.addEventListener( 'click', SC.lookDown, { passive: false } );

		let year = document.getElementById( 'os-year' );
		year.addEventListener( 'mousedown', SC.scrollYear, { passive: false } );
		year.addEventListener( 'mouseup', SC.clearInterval, { passive: false } );
		year.addEventListener( 'mouseleave', SC.clearInterval, { passive: false } );
		year.addEventListener( 'touchstart', SC.scrollYear, { passive: false } );
		year.addEventListener( 'touchend', SC.clearInterval, { passive: false } );
		year.addEventListener( 'touchcancel', SC.clearInterval, { passive: false } );
		year.addEventListener( 'wheel', SC.wheelTime( 'years' ), { passive: false } );

		let month = document.getElementById( 'os-month' );
		month.addEventListener( 'mousedown', SC.scrollMonth, { passive: false } );
		month.addEventListener( 'mouseup', SC.clearInterval, { passive: false } );
		month.addEventListener( 'mouseleave', SC.clearInterval, { passive: false } );
		month.addEventListener( 'touchstart', SC.scrollMonth, { passive: false } );
		month.addEventListener( 'touchend', SC.clearInterval, { passive: false } );
		month.addEventListener( 'touchcancel', SC.clearInterval, { passive: false } );
		month.addEventListener( 'wheel', SC.wheelTime( 'months', { passive: false } ) );

		let day = document.getElementById( 'os-day' );
		day.addEventListener( 'mousedown', SC.scrollDay, { passive: false } );
		day.addEventListener( 'mouseup', SC.clearInterval, { passive: false } );
		day.addEventListener( 'mouseleave', SC.clearInterval, { passive: false } );
		day.addEventListener( 'touchstart', SC.scrollDay, { passive: false } );
		day.addEventListener( 'touchend', SC.clearInterval, { passive: false } );
		day.addEventListener( 'touchcancel', SC.clearInterval, { passive: false } );
		day.addEventListener( 'wheel', SC.wheelTime( 'days', { passive: false } ) );

		let hour = document.getElementById( 'os-hour' );
		hour.addEventListener( 'mousedown', SC.scrollHour, { passive: false } );
		hour.addEventListener( 'mouseup', SC.clearInterval, { passive: false } );
		hour.addEventListener( 'mouseleave', SC.clearInterval, { passive: false } );
		hour.addEventListener( 'touchstart', SC.scrollHour, { passive: false } );
		hour.addEventListener( 'touchend', SC.clearInterval, { passive: false } );
		hour.addEventListener( 'touchcancel', SC.clearInterval, { passive: false } );
		hour.addEventListener( 'wheel', SC.wheelTime( 'hours' ), { passive: false } );

		let minute = document.getElementById( 'os-minute' );
		minute.addEventListener( 'mousedown', SC.scrollMinute, { passive: false } );
		minute.addEventListener( 'mouseup', SC.clearInterval, { passive: false } );
		minute.addEventListener( 'mouseleave', SC.clearInterval, { passive: false } );
		minute.addEventListener( 'touchstart', SC.scrollMinute, { passive: false } );
		minute.addEventListener( 'touchend', SC.clearInterval, { passive: false } );
		minute.addEventListener( 'touchcancel', SC.clearInterval, { passive: false } );
		minute.addEventListener( 'wheel', SC.wheelTime( 'minutes' ), { passive: false } );

		let home = document.getElementById( 'os-home-planet' );
		home.style.width = '6em';
		home.addEventListener( 'mousedown', SC.osCycleHomePlanets, { passive: false } );
		home.addEventListener( 'mouseup', SC.osHomePlanet, { passive: false } );
		home.addEventListener( 'mouseleave', SC.clearInterval, { passive: false } );
		home.addEventListener( 'touchstart', SC.osCycleHomePlanets, { passive: false } );
		home.addEventListener( 'touchend', SC.osHomePlanet, { passive: false } );
		home.addEventListener( 'touchcancel', SC.clearInterval, { passive: false } );
		home.addEventListener( 'wheel', SC.wheelList( 'home', SC.updateHomePlanet ), { passive: false } );

		let view = document.getElementById( 'os-view-planet' );
		view.style.width = '6em';
		view.addEventListener( 'mousedown', SC.osCycleViewPlanets, { passive: false } );
		view.addEventListener( 'mouseup', SC.osViewPlanet, { passive: false } );
		view.addEventListener( 'mouseleave', SC.clearIntervalAndDiscardSavedView, { passive: false } );
		view.addEventListener( 'mouseenter', SC.osSaveCurrentView, { passive: false } );
		view.addEventListener( 'touchstart', SC.osCycleViewPlanets, { passive: false } );
		view.addEventListener( 'touchend', SC.osViewPlanet, { passive: false } );
		view.addEventListener( 'touchcancel', SC.clearInterval, { passive: false } );
		view.addEventListener( 'wheel', SC.wheelList( 'view', SC.updateViewPlanet ), { passive: false } );

		let tracking = document.getElementById( 'os-tracking' );
		tracking.style.width = '6em';
		tracking.addEventListener( 'mousedown', SC.osCycleTracking, { passive: false } );
		tracking.addEventListener( 'mouseup', SC.osTracking, { passive: false } );
		tracking.addEventListener( 'mouseleave', SC.clearInterval, { passive: false } );
		tracking.addEventListener( 'touchstart', SC.osCycleTracking, { passive: false } );
		tracking.addEventListener( 'touchend', SC.osTracking, { passive: false } );
		tracking.addEventListener( 'touchcancel', SC.clearInterval, { passive: false } );
		tracking.addEventListener( 'wheel', SC.wheelList( 'tracking', SC.updateTracking ), { passive: false } );

		init( window, isMobile, isAndroid, isApple );

	};

}
