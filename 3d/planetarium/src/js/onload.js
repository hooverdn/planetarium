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

		if ( ev.button === 1 ) ev.preventDefault();

	}

	function dropEvent( ev ) {

		// is there a reason not to stop propagation here?
		ev.preventDefault();
		ev.stopPropagation();

	}

	function blurTarget( ev ) {

		ev.target.blur();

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
		addListenerById( 'restoreViewDefaults', 'click', SC.restoreViewDefaults );
		//addListenerById( 'restoreViewDefaults', 'touchend', SC.restoreViewDefaults );

		addListenerById( 'gmt_offset', 'input',
						 () =>
						 SC.updateValue( 'time', 'gmt_offset' ) );
		addListenerById( 'gmt_offset', 'change',
						 () => SC.updateValue( 'time', 'gmt_offset' ) );
		addListenerById( 'gmt_offset', 'mouseup', preventMouseWheelDefault );
		addListenerById( 'gmt_offset', 'wheel', SC.scrollNumber );

		addListenerById( 'datetime-year', 'input', SC.changeTimeNumber );
		addListenerById( 'datetime-month', 'input', SC.changeTimeNumber );
		addListenerById( 'datetime-date', 'input', SC.changeTimeNumber );
		addListenerById( 'datetime-hours', 'input', SC.changeTimeNumber );
		addListenerById( 'datetime-minutes', 'input', SC.changeTimeNumber );
		addListenerById( 'datetime-seconds', 'input', SC.changeTimeNumber );
		addListenerById( 'datetime-year', 'change', SC.changeTimeNumber );
		addListenerById( 'datetime-month', 'change', SC.changeTimeNumber );
		addListenerById( 'datetime-date', 'change', SC.changeTimeNumber );
		addListenerById( 'datetime-hours', 'change', SC.changeTimeNumber );
		addListenerById( 'datetime-minutes', 'change', SC.changeTimeNumber );
		addListenerById( 'datetime-seconds', 'change', SC.changeTimeNumber );
		// addListenerById( 'datetime-millis', 'change', SC.changeTime );

		addListenerById( 'datetime-year', 'wheel', SC.cycleTimeNumber );
		addListenerById( 'datetime-month', 'wheel', SC.cycleTimeNumber );
		addListenerById( 'datetime-date', 'wheel', SC.cycleTimeNumber );
		addListenerById( 'datetime-hours', 'wheel', SC.cycleTimeNumber );
		addListenerById( 'datetime-minutes', 'wheel', SC.cycleTimeNumber );
		addListenerById( 'datetime-seconds', 'wheel', SC.cycleTimeNumber );

		// addListenerById( 'datetime-year', 'touchstart', SC.setInterval( SC.changeTime, { years: 1 }, 250 ) );
		// addListenerById( 'datetime-month', 'touchstart', SC.setInterval( SC.changeTime, { months: 1 }, 250 ) );
		// addListenerById( 'datetime-date', 'touchstart', SC.setInterval( SC.changeTime, { days: 1 }, 250 ) );
		// addListenerById( 'datetime-hours', 'touchstart', SC.setInterval( SC.changeTime, { hours: 1 }, 250 ) );
		// addListenerById( 'datetime-minutes', 'touchstart', SC.setInterval( SC.changeTime, { minutes: 1 }, 250 ) );
		// addListenerById( 'datetime-seconds', 'touchstart', SC.setInterval( SC.changeTime, { seconds: 1 }, 250 ) );
		// addListenerById( 'datetime-millis', 'touchstart', SC.setInterval( SC.changeTime, { millis: 1 }, 250 ) );


		addListenerById( 'real-time', 'click', SC.realTime );
		addListenerById( 'localtime', 'click', SC.setLocalTime );

		addListenerById( 'time-rate', 'input',
						 () => SC.updateTimeRate( 'time', 'time-rate' ) );
		addListenerById( 'time-rate', 'change',
						 () => SC.updateTimeRate( 'time', 'time-rate' ) );
		addListenerById( 'time-rate', 'mouseup', preventMouseWheelDefault );
		addListenerById( 'time-rate', 'wheel', SC.scrollTimeRate );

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

		let floatFixed = document.getElementById( 'os-float' );
		floatFixed.style.width = '4em';
		floatFixed.addEventListener( 'click', SC.toggleFloat, { passive: false } );
		document.getElementById( 'os-lines' )
			.addEventListener( 'click', SC.toggleLines, { passive: false } );
		// document.getElementById( 'os-colorblind' )
		// 	.addEventListener( 'click', SC.toggleColors, { passive: false } );
		document.getElementById( 'os-set-real-time' )
			.addEventListener( 'click', SC.realTime, { passive: false } );
		document.getElementById( 'os-look-down' )
			.addEventListener( 'click', SC.lookDown, { passive: false } );

		// So repeated clicks don't turn labels on and off.
		addListenerById( 'os-year', 'click', dropEvent );
		addListenerById( 'os-month', 'click', dropEvent );
		addListenerById( 'os-date', 'click', dropEvent );
		addListenerById( 'os-hours', 'click', dropEvent );
		addListenerById( 'os-minutes', 'click', dropEvent );
		addListenerById( 'os-seconds', 'click', dropEvent );

		addListenerById( 'os-year', 'change', SC.changeTimeNumber );
		addListenerById( 'os-month', 'change', SC.changeTimeNumber );
		addListenerById( 'os-date', 'change', SC.changeTimeNumber );
		addListenerById( 'os-hours', 'change', SC.changeTimeNumber );
		addListenerById( 'os-minutes', 'change', SC.changeTimeNumber );
		addListenerById( 'os-year', 'input', SC.changeTimeNumber );
		addListenerById( 'os-month', 'input', SC.changeTimeNumber );
		addListenerById( 'os-date', 'input', SC.changeTimeNumber );
		addListenerById( 'os-hours', 'input', SC.changeTimeNumber );
		addListenerById( 'os-minutes', 'input', SC.changeTimeNumber );

		addListenerById( 'os-year', 'wheel', SC.cycleTimeNumber );
		addListenerById( 'os-month', 'wheel', SC.cycleTimeNumber );
		addListenerById( 'os-date', 'wheel', SC.cycleTimeNumber );
		addListenerById( 'os-hours', 'wheel', SC.cycleTimeNumber );
		addListenerById( 'os-minutes', 'wheel', SC.cycleTimeNumber );

		// So arrows don't stay highlighed after we click them.
		// But if we do this, we have to keep the arrow on the
		// number field in order to edit it.  So we will just tell
		// people to click somewhere else.
		//addListenerById( 'os-year', 'mouseout', blurTarget );
		//addListenerById( 'os-month', 'mouseout', blurTarget );
		//addListenerById( 'os-date', 'mouseout', blurTarget );
		//addListenerById( 'os-hours', 'mouseout', blurTarget );
		//addListenerById( 'os-minutes', 'mouseout', blurTarget );

		addListenerById( 'os-planet', 'change',
						 ( ev ) => SC.updateValue( 'location', 'planet', ev ) );
		addListenerById( 'os-planet', 'wheel', SC.osHomePlanet );

		addListenerById( 'os-view-planet', 'click',
						 ( ev ) => SC.viewPlanet( 'view', 'view-planet', ev ) );
		addListenerById( 'os-view-planet', 'change',
						 ( ev ) => SC.viewPlanet( 'view', 'view-planet', ev ) );
		addListenerById( 'os-view-planet', 'wheel', SC.osViewPlanet );

		addListenerById( 'os-tracking', 'change',
						 ( ev ) => SC.updateValue( 'view', 'tracking', ev ) );
		addListenerById( 'os-tracking', 'wheel', SC.osTracking );

		init( window, isMobile, isAndroid, isApple );

	};

}
