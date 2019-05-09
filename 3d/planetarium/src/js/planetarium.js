/*
 * (MIT License)
 * Copyright 2017,2018  Douglas N. Hoover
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

import * as THREE from 'three';
import { webgl, getWebGLErrorMessage } from 'Detector';
import { ssettings, } from './SSettings.js';
import SettingsControl, { time, } from './SettingsControl.js';
import Bands from './Bands.js';
import Viewer from './Viewer.js';

import Utils from './Utils.js';
import DecoratedPlanet, {
	j2000obliquity,
	planetMeshes,
	sunBaseBrightness,
} from './DecoratedPlanet.js';

import { unit, distance } from './Star.js';
import StarLabel from './StarLabel.js';
import LabeledStar from './LabeledStar.js';
import ShadowStar from './ShadowStar.js';

import LabelManager from './LabelManager.js';
import { initContextMenu } from './ContextMenu.js';
import Controls from './controls/Controls.js';

const xaxis = Utils.xaxis;

let justFocused = false;
let disablePPointerEvents = false;
let disableMouseEvents = false;

let settingsElem = null;

const pos = new THREE.Vector3();

function isInElem( elem, pageX, pageY ) {

	if ( ! elem ) return false;

	let domRect = elem.getBoundingClientRect();
	return domRect.x <= pageX && pageX <= domRect.x + domRect.width &&
        domRect.y <= pageY && pageY <= domRect.y + domRect.height;

}

let controls = null;

// once everything is loaded, we run our Three.js stuff.
function init( window, isMobile ) {

	SettingsControl.initValues( window, isMobile );

	let raycaster = new THREE.Raycaster();
	let mouse = new THREE.Vector2();

	let scene = new THREE.Scene();
	scene.name = 'scene';
	scene.background = new THREE.Color( 0x000000 );

	// DecoratedPlanet currently requires viewer to treat home planet
	// differently, although the first time there is no home planet.
	// Is there a neat way to finesse that?
	let viewer = Viewer.createViewer(
		0.000000001 * unit,
		1.1 * Bands.radius,
		isMobile
	);

	// Create a render and set the size.
	// Use logarithmic depth buffer to fix problem of lines in
	// front of stars or sun.
	let renderer = new THREE.WebGLRenderer(
		{ antialias: true, logarithmicDepthBuffer: true }
	);
	renderer.setClearColor( new THREE.Color( 0x000000, 1.0 ), 0 );
	renderer.setSize( window.innerWidth, window.innerHeight );
	renderer.gammaInput = true;
	renderer.gammaOutput = true;
	//renderer.physicallyCorrectLights = true;
	//renderer.shadowMap.enabled = true;
	//renderer.shadowMap.type = THREE.BasicShadowMap;

	let group = new THREE.Group();
	group.name = 'group';
	scene.add( group );

	let solarSystem = new THREE.Group();
	solarSystem.name = 'solarSystem';
	group.add( solarSystem );
	//let planetInfoGroup = new THREE.Group();
	//planetInfoGroup.name = 'planetInfoGroup';
	//planetInfoGroup.visible = false;
	//solarSystem.add( planetInfoGroup );
	let pointLight = new THREE.PointLight(
		0xffffff,
		ssettings.get( 'planets', 'sunbrightness' ) * sunBaseBrightness,
		distance - unit,
		0
	);
	// pointLight.castShadow = true;
	// pointLight.shadow.mapSize.width = 512; // default 512
	// pointLight.shadow.mapSize.height = 512; // default 512
	// pointLight.shadow.camera.near = camera.near;
	// pointLight.shadow.camera.far = camera.far;//500 * unit;
	scene.add( pointLight );
	// let shadowHelper = new THREE.CameraHelper( pointLight.shadow.camera );
	// scene.add( shadowHelper );

	// The solarSystem is in Earth's ecliptic plane because
	// star positions are in Earth equatorial coordinates.
	solarSystem.rotateOnAxis( xaxis, Utils.radians( j2000obliquity ) );

	LabeledStar.initStars( group );
	DecoratedPlanet.init( solarSystem );
	// has to happen after initStars
	ShadowStar.init( viewer.camera );

	let unixtime = time.getTime();
	addPlanets( unixtime );

	SettingsControl.applyMode();
	let zoom = ssettings.get( 'view', 'zoom' );
	let bands = new Bands( group, isMobile );
	bands.setZoom( zoom );
	bands.setVisible( ssettings.get( 'view', 'lines' ) );
	StarLabel.setColorScheme( ssettings.get( 'view', 'colorblind' ) );

	viewer.setInitialHomePlanet( ssettings.get( 'location', 'planet' ) );
	bands.setPlanet( viewer.homePlanet );
	viewer.setViewedPlanet( ssettings.get( 'view', 'view-planet' ) );

	viewer.setLatLong(
		ssettings.get( 'location', 'latitude' ),
		ssettings.get( 'location', 'longitude' )
	);
	viewer.rotateDegrees(
		ssettings.get( 'view', 'elevation' ),
		ssettings.get( 'view', 'rotation' ),
		ssettings.get( 'view', 'roll' )
	);
	viewer.setZoom( zoom );

	controls = new Controls( viewer.camera, renderer );

	// add the output of the renderer to the html element
	let webglDiv = document.getElementById( 'WebGL-output' );
	// this helps with iOS
	webglDiv.style.width = '100%';
	webglDiv.style.height = '100%';

	webglDiv.appendChild( renderer.domElement );

	let labelManager = LabelManager.createLabelManager( viewer.camera, renderer );
	labelManager.addConstellationLabels();

	// start with short name labels on mobile
	// this has to be done *after* render.domElement has been added to the page
	if ( isMobile ) labelManager.nextDisplayMode();

	refresh();

	let options1 = { passive: false };
	//let options = { capture: true, passive: false };
	if ( ! disableMouseEvents ) {

		// "options1" is needed for IE.
		document.addEventListener( 'mousedown', onDocumentMouseDown, options1 );
		document.addEventListener( 'mousemove', onDocumentMouseMove, options1 );
		document.addEventListener( 'mouseout', onDocumentMouseOut, options1 );
		// Mac OS X m ay be more likely to get the click event, maybe.
		//document.addEventListener( 'mouseup', onDocumentMouseUp, options1 );
		document.addEventListener( 'click', onDocumentMouseUp, options1 );

	} else {

		document.addEventListener( 'click', function ( ev ) {

			if ( ! disablePPointerEvents ) {

				ev.stopPropagation();
				ev.preventDefault();

			}

		}, options1 );

	}

	document.addEventListener( 'touchstart', onDocumentTouchStart, options1 );
	document.addEventListener( 'touchmove', onDocumentTouchMove, options1 );
	document.addEventListener( 'touchend', onDocumentTouchEnd, options1 );

	window.addEventListener( 'resize', onWindowResize );

	// call the render function
	let refreshTurnedOn = true;
	refreshSeries();


	function addPlanets( unixtime ) {

		refreshPlanets( unixtime );

	}


	function refreshPlanets( unixtime ) {

		unixtime = unixtime || time.getTime();

		// planets
		DecoratedPlanet.updatePlanetPositionsAndRotations( unixtime );

		getPositionInSolarSystem( viewer.camera, pos );
		SettingsControl.setPlanetLocations( unixtime, pos, viewer.homePlanet );

	}

	function getPositionInSolarSystem( obj, local = new THREE.Vector3() ) {

		obj.parent.updateMatrixWorld();
		obj.getWorldPosition( local );
		solarSystem.updateMatrixWorld();
		solarSystem.worldToLocal( local );

		return local;

	}

	function render() {

		renderer.render( scene, viewer.camera );

	}

	function refresh( starLabels, planetLabels ) {

		starLabels = true;
		planetLabels = true;

		if ( ! ( isMobile && disablePPointerEvents ) ) {

			refreshPlanets();
			if ( starLabels ) LabeledStar.updateStars( group );
			labelManager.updateDisplay( starLabels, planetLabels );
			viewer.updatePositionAndView();

			render();

		}

	}

	function refreshSeries() {

		if ( document.hidden ) {

			refreshTurnedOn = false;

		}

		if ( refreshTurnedOn ) {

			// XXX Restore!!
			let timeNow = time.getTime();
			ssettings.set( 'time', 'timeset', timeNow );
			let timeRate = ssettings.get( 'time', 'rate' );
			// setting time will trigger a refresh
			// smaller interval with bigger zoom so no visible jerk
			setTimeout(
				refreshSeries,
				Math.max( 0.1, 5000 / ( timeRate * viewer.getZoom() ) )
			);

		}

	}

	document.addEventListener( 'visibilitychange', function ( /* ev */ ) {

		if ( ! document.hidden && ! refreshTurnedOn ) {

			refreshTurnedOn = true;
			refreshSeries();

		} else if ( document.hidden ) {

			refreshTurnedOn = false;

		}

	}, false );

	loadFont();
	// sprites on background don't appear
	// if we load the milky way texture as it stands
	loadMilkyWayTexture();

	let shellMesh;
	function loadMilkyWayTexture() {

	    // let loader = new THREE.TextureLoader();
	    // //let image = 'images/2000px-MessierStarChart.svg.png';
	    // let image = 'images/MilkyWayRev.png';
	    // let texture = loader.load( image, function (texture) {
	    //     if (texture) {
	    //         render();
	    //     }
	    // } );

	    let shellGeom =
	        new THREE.SphereBufferGeometry( 510000.0, 180, 180 );
	    let shellMaterial = new THREE.MeshBasicMaterial(
			{

				//map: texture,
				color: 0x000000,
				transparent: true,
				opacity: 0.0,
				side: THREE.BackSide,

			}
		);
	    shellMesh = new THREE.Mesh( shellGeom, shellMaterial );
	    scene.add( shellMesh );
	    controls.setShellMesh = shellMesh;

	}


	function loadFont() {

		let loader = new THREE.FontLoader();
		loader.load(
			'js/three.js/fonts/helvetiker_regular.typeface.json',
			function ( font ) {

				if ( font ) {

					viewer.displayDirectionText( font );
					render();

				}

			}
		);

	}


	function onWindowResize() {

		viewer.onWindowResize();
		renderer.setSize( window.innerWidth, window.innerHeight );

		render();

	}

	let downX = 0;
	let downY = 0;
	function onDocumentMouseDown( event ) {

		if ( justFocused ) {

			justFocused = false;
			return;

		}
		if ( disablePPointerEvents || event.button !== 0 ) return;

		if ( event.button == 0 && event.buttons == 1 ) {

			// &&
			//( !contextMenu || !contextMenu.menuOn() ) ) {

			downX = event.clientX;
			downY = event.clientY;

		}

	}

	function onDocumentMouseMove( event ) {

		if ( disablePPointerEvents || event.buttons !== 0 ) return;

		showInfo( event.clientX, event.clientY );

	}

	let tolerance = Math.PI * distance / ( isMobile ? 150 : 360 );
	function showInfo( clientX, clientY ) {

		let msg = document.getElementById( 'msg' );
		if ( msg === null ) return; // nothing to do

		msg.innerHTML = '';

		let rect = renderer.domElement.getBoundingClientRect();
		mouse.x = ( ( clientX - rect.left ) / rect.width ) * 2 - 1;
		mouse.y = - ( ( clientY - rect.top ) / rect.height ) * 2 + 1;

		raycaster.setFromCamera( mouse, viewer.camera );
		let intersections = raycaster.intersectObjects( planetMeshes );

		let planetsNearRay =
			ShadowStar.getPlanetsNearRay(
				raycaster.ray,
				Math.pow( tolerance / viewer.getZoom(), 2 )
			);

		let unixtime;
		if ( intersections.length > 0 || planetsNearRay.length > 0 ) {

			unixtime = time.getTime();
			getPositionInSolarSystem( viewer.camera, pos );

		}

		if ( intersections.length > 0 && planetsNearRay.length > 0 ) {

			console.log( 'break' );

		}

		// should discard moon if we are on an outer planet.
		for ( let idx = 0; idx < intersections.length; idx ++ ) {

			if ( msg.innerHTML != '' ) {

				msg.innerHTML += '<br>';

			}
			let planet = intersections[ idx ].object.planet;
			msg.innerHTML += planet.getDataString( unixtime, pos );

			planetsNearRay = planetsNearRay.filter( item => item !== planet );

		}

		for ( let idx = 0; idx < planetsNearRay.length; idx ++ ) {

			if ( msg.innerHTML != '' ) {

				msg.innerHTML += '<br>';

			}
			msg.innerHTML += planetsNearRay[ idx ].getDataString( unixtime, pos );

		}

		let starsNearRay =
			LabeledStar.getStarsNearRay(
				raycaster.ray,
				Math.pow( tolerance / viewer.getZoom(), 2 )
			);

		for ( let idx = 0; idx < starsNearRay.length; idx ++ ) {

			if ( msg.innerHTML != '' ) {

				msg.innerHTML += '<br>';

			}
			msg.innerHTML += starsNearRay[ idx ].getDataString();
			// for debugging:  + ' ' +  intersections[idx].distance;
			//displayed[ intersections[ idx ] ] = true;

			// for debugging:
			// } else {
			//     if (msg.innerHTML != '') {
			//         msg.innerHTML += '<br>';
			//     }
			//     //msg.innerHTML += "other object " + intersections[idx].distance;

		}

		if ( msg.innerHTML !== '' ) {

			if ( msg.offsetWidth != 0 && msg.offsetHeight != 0 ) {

				let msgWidth = msg.offsetWidth + 4;
				let msgHeight = msg.offsetHeight + 4;

				if ( isMobile ) {

					if ( clientX + msgWidth / 2 > window.innerWidth ) {

						let left = Math.max( 0, window.innerWidth - msgWidth );
						msg.style.left = left + 'px';

					} else if ( clientX - msgWidth / 2 < 0 ) {

						msg.style.left = 0 + 'px';

					} else {

						msg.style.left = ( clientX - msgWidth / 2 ) + 'px';

					}
					if ( clientY < msgHeight + 16 ) {

						msg.style.top = ( clientY + 16 ) + 'px';

					} else {

						msg.style.top = ( clientY - 16 - msgHeight ) + 'px';

					}

					msg.style.opacity = 0.8;
					msg.style.display = '';

					if ( isMobile ) {

						timeoutId = setTimeout( function () {

							msg.style.opacity = 0;
							//msg.style.display = 'none';
							//msg.innerHTML = '';

						}, 3000 );

					}

				} else {

					if ( window.innerWidth - ( clientX + 0 ) < msgWidth ) {

						msg.style.left = ( window.innerWidth - msgWidth ) + 'px';

					} else {

						msg.style.left = ( clientX + 8 ) + 'px';

					}
					if ( clientY < msgHeight + 16 ) {

						msg.style.top = ( clientY + 16 ) + 'px';

					} else {

						msg.style.top = ( clientY - 16 - msgHeight ) + 'px';

					}

					msg.style.opacity = 0.8;
					msg.style.display = '';
					msg.style[ 'font-size' ] = '28px';

				}

			} else {

				msg.style.opacity = 0.0;
				msg.style.display = '';

			}

		} else {

		 	msg.style.opacity = 0;

		}

	}

	function onDocumentMouseOut() {

		let msg = document.getElementById( 'msg' );
		if ( msg === null ) return;
		msg.style.opacity = 0.0;
		//msg.style.display = 'none';

	}

	function onDocumentMouseUp( event ) {

		if ( disablePPointerEvents || event.button !== 0 ) return;
		mouseUp( event, event.clientX, event.clientY );

	}


	function onDocumentTouchStart( event ) {

		if ( disablePPointerEvents ) return;
		event.preventDefault();

		let touches = event.changedTouches || event.touches;

		switch ( touches.length ) {

		case 1:
			if ( isInElem( settingsElem, touches[ 0 ].pageX, touches[ 0 ].pageY ) )
				return;

			downX = touches[ 0 ].pageX;
			downY = touches[ 0 ].pageY;

			break;

		default:
			break;

		}

	}

	function onDocumentTouchMove( ev ) {

		if ( disablePPointerEvents ) return;

		let touches = ev.changedTouches || ev.touches;

		if ( touches.length === 1 &&
             isInElem( settingsElem, touches[ 0 ].pageX, touches[ 0 ].pageY ) ) {

			return;

		}

	}

	let lastTouch = 0;
	let timeoutId = undefined;
	function onDocumentTouchEnd( event ) {

		if ( disablePPointerEvents ) return;

		let touches = event.changedTouches || event.touches;

		switch ( touches.length ) {

		case 1:
			if ( isInElem( settingsElem, touches[ 0 ].pageX, touches[ 0 ].pageY ) )
				return;

			if ( Date.now() - lastTouch < 250 ) {

				lastTouch = 0;
				mouseUp( event, touches[ 0 ].pageX, touches[ 0 ].pageY );

			} else {

				if ( timeoutId !== undefined ) {

					window.clearTimeout( timeoutId );
					timeoutId = undefined;

				}
				lastTouch = Date.now();
				timeoutId = window.setTimeout( function () {

					timeoutId = undefined;
					showInfo( touches[ 0 ].pageX, touches[ 0 ].pageY );

				}, 400 );

			}
			break;

		default:
			break;

		}

	}

	function mouseUp( event, posX, posY ) {

		// if ( isApple && ! isMobile ) {

		// 	if ( ! event.ctrlKey ) {

		// 		labelManager.nextDisplayMode();
		// 		refresh();

		// 	}

		// } else {

		let dist = Math.sqrt(
			( downX - posX ) * ( downX - posX ) +
				( downY - posY ) * ( downY - posY )
		);

		if ( dist < 5 ) {

			labelManager.nextDisplayMode();
			refresh();

		} else {

			refresh();

		}

		// }

	}

	initContextMenu(
		function () {

			controls.disable();
			disablePPointerEvents = true;
			//console.log( 'opened context menu' );

		},
		function () {

			controls.enable();
			disablePPointerEvents = false;
			//console.log( 'closed context menu' );

		}
	);

	ssettings.addListener( 'general', 'mode', function ( mode ) {

		viewer.setDirectionTextVisible( mode === 'sg' );

	} );

	ssettings.addListener( 'location', 'planet', function () {

		viewer.setHomePlanet( ssettings.get( 'location', 'planet' ) );
		bands.setPlanet( viewer.homePlanet );
		labelManager.updateDisplay( true, true );
		//refresh();
		render();

	} );
	ssettings.addListener( 'location', 'latitude', function ( e ) {

		viewer.setLatLong( e, ssettings.get( 'location', 'longitude' ) );
		labelManager.updateDisplay( true, true );
		//refresh();
		render();

	} );
	ssettings.addListener( 'location', 'longitude', function ( e ) {

		viewer.setLatLong( ssettings.get( 'location', 'latitude' ), e );
		//refresh();
		render();

	} );
	ssettings.addListener( 'location', 'altitude', function ( val ) {

		SettingsControl.setNumberLogarithmic( 'location', 'altitude', val );
		viewer.setAltitude( val );
		labelManager.updateDisplay( true, true );
		//refresh();
		render();

	} );
	ssettings.addListener( 'location', 'restore', function ( /* e */ ) {

		viewer.setCameraPosition();
		labelManager.updateDisplay( true, true );
		//refresh();
		render();

	} );

	ssettings.addListener( 'location', 'float', function () {

		viewer.saveHomePlanetRotation();

	} );

	ssettings.addListener( 'view', 'view-planet', function () {

		viewer.setViewedPlanet( ssettings.get( 'view', 'view-planet' ) );
		//labelManager.updateDisplay( true, true );
		//refresh();
		render();

	} );
	ssettings.addListener( 'view', 'tracking', function ( tracking ) {

		switch ( tracking ) {

		case 'point':
			viewer.saveCameraWorldQuaternion();
			break;

		case 'planet':
			viewer.saveCameraWorldQuaternion();
			viewer.savePlanetCameraQuaternion();
			break;

		}

	} );

	ssettings.addListener( 'view', 'elevation', function ( elev ) {

		SettingsControl.setNumber( 'view', 'elevation', elev );
		viewer.rotateDegrees(
			elev,
			ssettings.get( 'view', 'rotation' ),
			ssettings.get( 'view', 'roll' )
		);
		labelManager.updateDisplay( true, true );
		//refresh();
		render();

	} );
	ssettings.addListener( 'view', 'rotation', function ( rot ) {

		SettingsControl.setNumber( 'view', 'rotation', rot );
		viewer.rotateDegrees(
			ssettings.get( 'view', 'elevation' ),
			rot,
			ssettings.get( 'view', 'roll' )
		);
		labelManager.updateDisplay( true, true );
		//refresh();
		render();

	} );
	ssettings.addListener( 'view', 'roll', function ( roll ) {

		SettingsControl.setNumber( 'view', 'roll', roll );
		viewer.rotateDegrees(
			ssettings.get( 'view', 'elevation' ),
			ssettings.get( 'view', 'rotation' ),
			roll
		);
		labelManager.updateDisplay( true, true );
		//refresh();
		render();

	} );
	ssettings.addListener( 'view', 'declination', function ( decl ) {

		SettingsControl.setNumber( 'view', 'declination', decl );
		viewer.rotateEquatorial(
			ssettings.get( 'view', 'rt_ascension' ),
			decl
		);
		labelManager.updateDisplay( true, true );
		//refresh();
		render();

	} );
	ssettings.addListener( 'view', 'rt_ascension', function ( ra ) {

		SettingsControl.setNumber( 'view', 'rt_ascension', ra );
		viewer.rotateEquatorial(
			ra,
			ssettings.get( 'view', 'declination' )
		);
		labelManager.updateDisplay( true, true );
		//refresh();
		render();

	} );

	ssettings.addListener( 'view', 'zoom', function ( val ) {

		SettingsControl.setNumberLogarithmic( 'view', 'zoom', val );
		viewer.setZoom( val );
		bands.setZoom( val );
		labelManager.updateDisplay( true, true );

		//redraw();
		//render();
		//refresh( true, true );
		render();

	} );
	ssettings.addListener( 'view', 'lines', function ( val ) {

		SettingsControl.setBoolean( 'view', 'lines', val );
		bands.setVisible( val );
		render();

	} );
	ssettings.addListener( 'view', 'colorblind', function ( val ) {

		SettingsControl.setBoolean( 'view', 'colorblind', val );
		StarLabel.setColorScheme( val );
		render();

	} );
	ssettings.addListener( 'view', 'restore', function () {

		viewer.rotateDegrees(
			ssettings.get( 'view', 'elevation' ),
			ssettings.get( 'view', 'rotation' ),
			ssettings.get( 'view', 'roll' )
		);
		bands.setVisible( ssettings.get( 'view', 'lines' ) );
		StarLabel.setColorScheme( ssettings.get( 'view', 'colorblind' ) );

		viewer.setZoom( ssettings.get( 'view', 'zoom' ) );
		//redraw();
		//refresh( true, true );

	} );

	ssettings.addListener( 'stars', 'starradius', refresh );
	ssettings.addListener( 'stars', 'starbrightness', refresh );
	ssettings.addListener( 'stars', 'colorlevel', refresh );
	ssettings.addListener( 'stars', 'restore', refresh );


	function redrawPlanets() {

		DecoratedPlanet.updatePlanetRadii();
		refresh( false, true );

	}

	ssettings.addListener( 'planets', 'planetmag', redrawPlanets );
	ssettings.addListener( 'planets', 'planetcolor', redrawPlanets );
	ssettings.addListener( 'planets', 'sunmoonmag', redrawPlanets );
	ssettings.addListener( 'planets', 'sunbrightness',
		function ( val ) {

			pointLight.intensity = val * sunBaseBrightness;

			redrawPlanets();

		} );
	ssettings.addListener( 'planets', 'restore', redrawPlanets );

	function timeUpdate() {

		SettingsControl.setTimeValues();
		refresh();

	}

	// To avoid race condition when rate is updated on time tick.
	function timeRateUpdate() {

		SettingsControl.setTimeRate();

	}

	ssettings.addListener( 'time', 'realtime', timeUpdate );
	ssettings.addListener( 'time', 'rate', timeRateUpdate );
	ssettings.addListener( 'time', 'timeset', timeUpdate );
	ssettings.addListener( 'time', 'restore', timeUpdate );

	window.onblur = function () {

		disablePPointerEvents = true;

	};
	window.onfocus = function () {

		disablePPointerEvents = false;
		// If this was triggered by a mouse click on our scene, prevent
		// that click from triggering a labeling change.
		justFocused = true;

		// So that we don't stay in "justFocused" state if we get
		// focus by, say, a click on the frame.
		setTimeout(
			function () {

				justFocused = false;

			},
			50
		);

	};

}

if ( ! webgl ) {

	let warning = getWebGLErrorMessage();
	document.getElementById( 'WebGL-output' ).appendChild( warning );

}

export {
	init,
	ssettings,
	SettingsControl,
	controls,
	disableMouseEvents,
	disablePPointerEvents,
};
export {
	setTrueNorth,
	setNoDOC,
	doOrient,
	deviceOrientationHandler,
	orientationChangeHandler,
} from './Orientation.js';
export {
	dismissContextMenu
} from './ContextMenu.js';
