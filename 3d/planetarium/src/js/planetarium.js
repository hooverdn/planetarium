/*
 * (MIT License)
 * Copyright © 2017-2019  Douglas N. Hoover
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
import { ssettings, } from './SSettings.js';
import SettingsControl, { time, } from './SettingsControl.js';
import Bands from './Bands.js';
import Viewer from './Viewer.js';

import Utils from './Utils.js';
import DecoratedPlanet, {
	j2000obliquity,
	planets,
	planetMeshes,
	sunBaseBrightness,
} from './DecoratedPlanet.js';

import { unit, distance } from './Star.js';
import StarLabel from './StarLabel.js';
import LabeledStar from './LabeledStar.js';
import ShadowStar from './ShadowStar.js';

import LabelManager from './LabelManager.js';
import { contextMenu, initContextMenu } from './ContextMenu.js';
import Controls from './controls/Controls.js';

const xaxis = Utils.xaxis;

let disableMouseEvents = false;

let controlsElem = document ? document.getElementById( 'controls' ) : null;
let controlElements = document ? document.getElementsByClassName( 'onscreen_controls' ) : null;

const pos = new THREE.Vector3();
let isApple;
let isAndroid;
let isMobile;

let firstBody = null;
let msgHTML = '';
let msgTimeout = undefined;


function isInElem( elem, pageX, pageY ) {

	if ( ! elem ) return false;

	let domRect = elem.getBoundingClientRect();
	let left = domRect.x || domRect.left;
	let top = domRect.y || domRect.top;

	return left <= pageX && pageX <= left + domRect.width &&
        top <= pageY && pageY <= top + domRect.height;

}

function isInControlElem( pageX, pageY ) {

	return isInElem( controlsElem, pageX, pageY ) ||
		isInOnscreenControlElem( pageX, pageY );

}

function isInOnscreenControlElem( pageX, pageY ) {

	for ( let idx = 0; idx < controlElements.length; idx ++ ) {

		if ( isInElem( controlElements.item( idx ), pageX, pageY ) )
			return true;

	}
	return false;

}

let controls = null;

// once everything is loaded, we run our Three.js stuff.
function init( window, isMobileIn, isAndroidIn, isAppleIn ) {

	isMobile = isMobileIn;
	isApple = isAppleIn;
	isAndroid = isAndroidIn;

	DecoratedPlanet.loadTextures( function () {

		init2( window );

	} );

}

function init2( window ) {

	let raycaster = new THREE.Raycaster();
	let mouse = new THREE.Vector2();

	let scene = new THREE.Scene();
	scene.name = 'scene';
	scene.background = new THREE.Color( 0x000000 );

	let group = new THREE.Group();
	group.name = 'group';
	scene.add( group );

	let solarSystem = new THREE.Group();
	solarSystem.name = 'solarSystem';
	group.add( solarSystem );
	solarSystem.rotateOnAxis( xaxis, Utils.radians( j2000obliquity ) );

	LabeledStar.initStars( group );
	DecoratedPlanet.init( solarSystem );

	// Planets have to exist before we can create viewer.
	let unixtime = time.getTime();
	addPlanets( unixtime );

	let viewer = Viewer.createViewer(
		0.000000001 * unit,
		1.1 * Bands.radius,
		isMobile
	);

	// We didn't have a home planet when we created planets, so we
	// have to update radii now.
	DecoratedPlanet.updatePlanetRadii();

	ShadowStar.init( viewer.camera );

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

	let zoom = ssettings.get( 'view', 'zoom' );
	let bands = new Bands( group, isMobile );
	bands.setZoom( zoom );
	viewer.setZoom( zoom );

	controls = new Controls( viewer, renderer );

	// add the output of the renderer to the html element
	let webglDiv = document.getElementById( 'WebGL-output' );
	// this helps with iOS
	webglDiv.style.width = '100%';
	webglDiv.style.height = '100%';

	webglDiv.appendChild( renderer.domElement );

	let labelManager = LabelManager.createLabelManager( viewer.camera, renderer );
	labelManager.addConstellationLabels();

	viewer.setInitialHomePlanet( ssettings.get( 'location', 'planet' ) );
	// SettingsControl.InitValues needs to happen *after* a home
	// planet has been set, as it triggers Viewer actions that assume
	// that the camera has been attached to a home planet.
	SettingsControl.initValues( window, isMobile );

	// start with short name labels on mobile
	// this has to be done *after* render.domElement has been added to the page
	bands.setVisible( ssettings.get( 'decoration', 'lines' ) );
	labelManager.setLabels( ssettings.get( 'decoration', 'labels' ) );
	labelManager.updateDisplay( true, true );
	ShadowStar.updateShadowPositions();
	StarLabel.setColorScheme( ssettings.get( 'decoration', 'colorblind' ) );
	viewer.addViewListener( function () {

		LabeledStar.updateStars( group );
		labelManager.updateDisplay( true, true );
		render();

	} );

	refresh();
	bands.setPlanet( viewer.homePlanet );
	redrawPlanets();

	let options1 = { passive: false };
	//let options = { capture: true, passive: false };
	// XXX: check for mobile
	disableMouseEvents = isMobile || isAndroid;
	if ( ! disableMouseEvents ) {

		// "options1" is needed for IE.
		document.addEventListener( 'mousedown', onDocumentMouseDown, options1 );
		document.addEventListener( 'mousemove', onDocumentMouseMove, options1 );
		document.addEventListener( 'mouseout', onDocumentMouseOut, options1 );
		// Mac OS X may be more likely to get the click event, maybe.
		//document.addEventListener( 'mouseup', onDocumentMouseUp, options1 );
		document.addEventListener( 'dblclick', onDocumentMouseUp, options1 );

	} else {

		document.addEventListener( 'click', function ( ev ) {

			if ( isInControlElem( ev.clientX, ev.clientY ) ) {

				ev.stopPropagation();
				ev.preventDefault();

			}

		}, options1 );

	}

	document.addEventListener( 'touchstart', onDocumentTouchStart, options1 );
	document.addEventListener( 'touchmove', onDocumentTouchMove, options1 );
	document.addEventListener( 'touchend', onDocumentTouchEnd, options1 );

	// Not supported by Chrome or Opera on Android.
	if ( ! isMobile ) {

		document.addEventListener( 'contextmenu', onDocumentContextEvent, true );
		document.addEventListener( 'keyup', onDocumentKeyEvent, true );

	}
	window.addEventListener( 'resize', onWindowResize );

	// trigger time updates that will invoke update and render
	time.setUpdateInterval( 5000 / viewer.getZoom() );

	function addPlanets( unixtime ) {

		refreshPlanets( unixtime );

	}


	function refreshPlanets( unixtime ) {

		unixtime = unixtime || time.getTime();

		// planets
		DecoratedPlanet.updatePlanetPositionsAndRotations( unixtime );

		//getPositionInSolarSystem( viewer.camera, pos );

	}

	function getPositionInSolarSystem( obj, local = new THREE.Vector3() ) {

		obj.parent.updateMatrixWorld();
		obj.getWorldPosition( local );
		solarSystem.updateMatrixWorld();
		solarSystem.worldToLocal( local );

		return local;

	}

	function render() {

		// if ( scheduled === undefined ) {

		// 	scheduled = setTimeout( function render2() {

		// scheduled = undefined;
		renderer.render( scene, viewer.camera );

		// 	}, 250 );

		// }

	}

	function refresh( doRender ) {

		refreshPlanets();
		viewer.timeUpdate();

		LabeledStar.updateStars( group );
		labelManager.updateDisplay( true, true );
		if ( doRender !== false ) {

			render();

		}

	}

	document.addEventListener( 'visibilitychange', function ( /* ev */ ) {

		if ( ! document.hidden ) {

			time.setUpdateInterval( 5000 / viewer.getZoom() );

		} else if ( document.hidden ) {

			time.setUpdateInterval( undefined );

		}

	}, false );

	loadFont();
	// sprites on background don't appear
	// if we load the milky way texture as it stands
	//loadMilkyWayTexture();

	//let shellMesh;
	// function loadMilkyWayTexture() {

	//     // let loader = new THREE.TextureLoader();
	//     // //let image = 'images/2000px-MessierStarChart.svg.png';
	//     // let image = 'images/MilkyWayRev.png';
	//     // let texture = loader.load( image, function (texture) {
	//     //     if (texture) {
	//     //         render();
	//     //     }
	//     // } );

	//     let shellGeom =
	//         new THREE.SphereBufferGeometry( 510000.0, 180, 180 );
	//     let shellMaterial = new THREE.MeshBasicMaterial(
	// 		{

	// 			//map: texture,
	// 			color: 0x000000,
	// 			transparent: true,
	// 			opacity: 0.0,
	// 			side: THREE.BackSide,

	// 		}
	// 	);
	//     shellMesh = new THREE.Mesh( shellGeom, shellMaterial );
	//     scene.add( shellMesh );
	//     controls.setShellMesh( shellMesh );

	// }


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

		if ( event.button !== 0 ) return;
		if ( isInControlElem( event.clientX, event.clientY ) )
			return;

		if ( event.button == 0 && event.buttons == 1 ) {

			// &&
			//( !contextMenu || !contextMenu.menuOn() ) ) {

			downX = event.clientX;
			downY = event.clientY;

		}

	}

	function onDocumentMouseMove( event ) {

		if ( event.buttons !== 0 ) return;
		if ( isInControlElem( event.clientX, event.clientY ) )
			return;

		showInfo( event.clientX, event.clientY );

	}

	function clearMsgTimeout() {

		if ( msgTimeout !== undefined ) {

			window.clearTimeout( msgTimeout );
			msgTimeout = undefined;

		}

	}

	function setMsgTimeout( msg ) {

		clearMsgTimeout();
		msgTimeout = window.setTimeout( function () {

			msgTimeout = undefined;
			msg.style.opacity = 0;

		}, 3000 );

	}

	let tolerance = Math.PI * distance / ( isMobile ? 150 : 360 );
	function showInfo( clientX, clientY ) {

		let msg = document.getElementById( 'msg' );
		if ( msg === null ) return; // nothing to do

		let firstBodyThisTime = null;
		msgHTML = '';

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

		// should discard moon if we are on an outer planet.
		for ( let idx = 0; idx < intersections.length; idx ++ ) {

			if ( msgHTML != '' ) {

				msgHTML += '<br>';

			}
			let planet = intersections[ idx ].object.planet;
			if ( planet !== planets.barycenter && planet !== planets.earth_moon ) {

				msgHTML += planet.getDataString( unixtime, pos );
				firstBodyThisTime = firstBodyThisTime || planet;

			}
			planetsNearRay = planetsNearRay.filter( item => item !== planet );

		}

		for ( let idx = 0; idx < planetsNearRay.length; idx ++ ) {

			if ( msgHTML != '' ) {

				msgHTML += '<br>';

			}
			let planet = planetsNearRay[ idx ];
			if ( planet !== planets.barycenter && planet !== planets.earth_moon ) {

				msgHTML += planet.getDataString( unixtime, pos );
				firstBodyThisTime = firstBodyThisTime || planet;

			}

		}

		let starsNearRay =
			LabeledStar.getStarsNearRay(
				raycaster.ray,
				Math.pow( tolerance / viewer.getZoom(), 2 )
			);

		for ( let idx = 0; idx < starsNearRay.length; idx ++ ) {

			if ( msgHTML != '' ) {

				msgHTML += '<br>';

			}
			let star = starsNearRay[ idx ];
			msgHTML += star.getDataString();
			firstBodyThisTime = firstBodyThisTime || star;
			// for debugging:  + ' ' +  intersections[idx].distance;
			//displayed[ intersections[ idx ] ] = true;

			// for debugging:
			// } else {
			//     if (msgHTML != '') {
			//         msgHTML += '<br>';
			//     }
			//     //msgHTML += "other object " + intersections[idx].distance;

		}

		if ( msgHTML !== '' ) {

			msg.innerHTML = msgHTML;
			if ( msg.offsetWidth !== 0 && msg.offsetHeight !== 0 ) {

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

				} else {

					if ( firstBodyThisTime !== firstBody ) {

						firstBody = firstBodyThisTime;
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
						msg.style[ 'font-size' ] = '22px';
						setMsgTimeout( msg );

					}

				}

			} else {

				msg.style.opacity = 0.0;
				msg.style.display = '';
				firstBody = null;

			}

		} else {

			firstBody = null;
			msg.style.opacity = 0;
			msg.innerHTML = msgHTML;

		}

	}

	function onDocumentMouseOut() {

		let msg = document.getElementById( 'msg' );
		if ( msg === null ) return;
		msg.style.opacity = 0.0;
		//msg.style.display = 'none';

	}

	function onDocumentMouseUp( event ) {

		if ( event.button !== 0 ) return;
		if ( isInControlElem( event.clientX, event.clientY ) )
			return;

		event.preventDefault();
		event.stopPropagation();
		//let now = Date.now();
		//if ( now - lastTouch < 500 ) {

		//	lastTouch = 0;
		mouseUp( event, event.clientX, event.clientY );

		//} else {

		//	lastTouch = now;

		//}

	}

	function onDocumentContextEvent( ev ) {

		ev.preventDefault();
		ev.stopPropagation();
		let pageX = ev.clientX;
		let pageY = ev.clientY;

		// Toggle context menu wherever we are.
		contextMenu.listener( { x: pageX, y: pageY }, true );

	}

	if ( ssettings.get( 'general', 'kbAccessible' ) ) {

		document.body.className = 'kbAccessible';

	} else {

		document.body.className = '';

	}

	function onDocumentKeyEvent( ev ) {

		switch ( ev.code ) {

		case 'Escape':

			ev.preventDefault();
			ev.stopPropagation();
			// Toggle context menu wherever we are.
			contextMenu.listener( { x: 20, y: 160 } );
			break;

		case 'KeyL':
			// toggle labels
			labelManager.nextDisplayMode();
			break;

		case 'KeyX':
			// Toggle focus CSS for keyboard accessibility.
			// Modify to support other classes on <body>!
			let kbAccessible = ! ssettings.get( 'general', 'kbAccessible' );
			if ( kbAccessible ) {

				document.body.className = 'kbAccessible';

			} else {

				document.body.className = '';
				// let str = document.body.className;
				// if ( str.endsWith( ' kbAccessible' ) ) {

				// 	document.body.className
				// 		= str.substring( 0, str.length - ' kbAccessible'.length );

				// }

			}
			ssettings.set( 'general', 'kbAccessible', kbAccessible );
			break;

		}

	}

	function onDocumentTouchStart( ev ) {

		if ( ctxTimeoutId !== undefined ) {

			window.clearTimeout( ctxTimeoutId );
			ctxTimeoutId = undefined;

		}
		if ( infoTimeoutId !== undefined ) {

			window.clearTimeout( infoTimeoutId );
			infoTimeoutId = undefined;

		}


		let touches = ev.touches; //ev.changedTouches.length > 0 ? ev.changedTouches : ev.touches;

		let pageX = touches[ 0 ].pageX || touches[ 0 ].clientX;
		let pageY = touches[ 0 ].pageY || touches[ 0 ].clientY;

		switch ( touches.length ) {

		case 1:
			if ( isInControlElem( pageX, pageY ) )
				return;

			ev.preventDefault();
			downX = pageX;
			downY = pageY;

			ctxTimeoutId = window.setTimeout( function () {

				ctxTimeoutId = undefined;
				// ignore contextmenu events while contextMenu is up.
				contextMenu.listener( { x: pageX, y: pageY } );

			}, 700 );
			infoTimeoutId = window.setTimeout( function () {

				infoTimeoutId = undefined;
				showInfo( pageX, pageY );
				setTimeout( function () {

					let msg = document.getElementById( 'msg' );
					msg.style.opacity = 0;
					//msg.style.display = 'none';
					//msg.innerHTML = '';

				}, 3000 );

			}, 400 );

			break;

		default:
			break;

		}

	}

	function onDocumentTouchMove( ev ) {

		let touches = ev.touches; //ev.changedTouches.length > 0 ? ev.changedTouches : ev.touches;
		let pageX = touches[ 0 ].pageX || touches[ 0 ].clientX;
		let pageY = touches[ 0 ].pageY || touches[ 0 ].clientY;

		switch ( touches.length ) {

		case 1:
			ev.preventDefault();

			if ( Math.abs( downX - pageX ) > 20 ||
				 Math.abs( downY - pageY ) > 20 ) {

				if ( ctxTimeoutId !== undefined ) {

					window.clearTimeout( ctxTimeoutId );
					ctxTimeoutId = undefined;

				}

				if ( infoTimeoutId !== undefined ) {

					window.clearTimeout( infoTimeoutId );
					infoTimeoutId = undefined;

				}

			}
			break;

		case 2:
			ev.preventDefault();
			if ( ctxTimeoutId !== undefined ) {

				window.clearTimeout( ctxTimeoutId );
				ctxTimeoutId = undefined;

			}

			if ( isInControlElem( pageX, pageY ) )
				return;
			break;

		default:
			ev.preventDefault();
			if ( ctxTimeoutId !== undefined ) {

				window.clearTimeout( ctxTimeoutId );
				ctxTimeoutId = undefined;

			}

			if ( infoTimeoutId !== undefined ) {

				window.clearTimeout( infoTimeoutId );
				infoTimeoutId = undefined;

			}

		}

	}

	let lastTouch = 0;
	let ctxTimeoutId = undefined;
	let infoTimeoutId = undefined;
	function onDocumentTouchEnd( ev ) {

		if ( ctxTimeoutId !== undefined ) {

			window.clearTimeout( ctxTimeoutId );
			ctxTimeoutId = undefined;

		}

		let touches = ev.changedTouches; //ev.changedTouches.length > 0 ? ev.changedTouches : ev.touches;
		let pageX = touches[ 0 ].pageX || touches[ 0 ].clientX;
		let pageY = touches[ 0 ].pageY || touches[ 0 ].clientY;
		if ( isInControlElem( pageX, pageY ) )
			return;

		ev.preventDefault();

		switch ( touches.length ) {

		case 1:
			if ( Date.now() - lastTouch < 500 ) {

				lastTouch = 0;
				mouseUp( ev, pageX, pageY );

			} else {

				lastTouch = Date.now();

			}
			break;

		default:
			break;

		}

	}

	function mouseUp( ev, posX, posY ) {

		// if ( isApple && ! isMobile ) {

		// 	if ( ! ev.ctrlKey ) {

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

		},
		function () {

			controls.enable();

		}
	);
	if ( isMobile ) contextMenu.menuOn();



	ssettings.addListener( 'general', 'mode', function () {

		render();

	} );
	ssettings.addListener( 'location', 'latitude', function ( e ) {

		SettingsControl.setNumber( 'location', 'latitude', e );

	} );
	ssettings.addListener( 'location', 'longitude', function ( e ) {

		SettingsControl.setNumber( 'location', 'longitude', e );

	} );
	ssettings.addListener( 'location', 'altitude', function ( val ) {

		SettingsControl.setNumberLogarithmic( 'location', 'altitude', val );

	} );
	ssettings.addListener( 'location', 'restore', function ( /* e */ ) {

		viewer.setCameraPosition();
		LabeledStar.updateStars( group );
		labelManager.updateDisplay( true, true );
		//refresh();
		render();

	} );

	ssettings.addListener( 'view', 'tracking', function ( tracking ) {

		switch ( tracking ) {

		case 'point':
		case 'planet':
			viewer.updatePositionAndView();
			break;

		}

	} );

	ssettings.addListener( 'view', 'elevation', function ( elev ) {

		SettingsControl.setNumber( 'view', 'elevation', elev );

	} );
	ssettings.addListener( 'view', 'rotation', function ( rot ) {

		SettingsControl.setNumber( 'view', 'rotation', rot );

	} );
	ssettings.addListener( 'view', 'roll', function ( roll ) {

		SettingsControl.setNumber( 'view', 'roll', roll );

	} );
	ssettings.addListener( 'view', 'declination', function ( decl ) {

		SettingsControl.setNumber( 'view', 'declination', decl );
		SettingsControl.setRaAndDecl( ssettings.get( 'view', 'rt_ascension' ), decl );

	} );
	ssettings.addListener( 'view', 'rt_ascension', function ( ra ) {

		SettingsControl.setNumber( 'view', 'rt_ascension', ra );
		SettingsControl.setRaAndDecl( ra, ssettings.get( 'view', 'declination' ) );

	} );

	ssettings.addListener( 'view', 'zoom', function ( val ) {

		time.setUpdateInterval( 5000 / val );
		SettingsControl.setNumberLogarithmic( 'view', 'zoom', val );

	} );
	ssettings.addListener( 'decoration', 'lines', function ( val ) {

		SettingsControl.setBoolean( 'decoration', 'lines', val );
		render();

	} );
	ssettings.addListener( 'decoration', 'labels', function ( val ) {

		SettingsControl.setValue( 'decoration', 'labels', val );
		render();

	} );
	ssettings.addListener( 'decoration', 'colorblind', function ( val ) {

		SettingsControl.setBoolean( 'decoration', 'colorblind', val );
		render();

	} );
	ssettings.addListener( 'decoration', 'directions', function ( val ) {

		SettingsControl.setBoolean( 'decoration', 'decorations', val );
		render();

	} );
	ssettings.addListener( 'view', 'restore', function () {

		viewer.setTracking( ssettings.get( 'view', 'tracking' ) );
		viewer.rotateDegrees(
			ssettings.get( 'view', 'elevation' ),
			ssettings.get( 'view', 'rotation' ),
			ssettings.get( 'view', 'roll' )
		);

		bands.setZoom( ssettings.get( 'view', 'zoom' ) );
		viewer.setZoom( ssettings.get( 'view', 'zoom' ) );
		refresh();

	} );

	ssettings.addListener( 'decoration', 'restore', function () {

		bands.setVisible( ssettings.get( 'decoration', 'lines' ) );
		labelManager.setLabels( ssettings.get( 'decoration', 'labels' ) );
		StarLabel.setColorScheme( ssettings.get( 'decoration', 'colorblind' ) );
		viewer.setDirectionTextVisible();

		refresh();

	} );

	ssettings.addListener( 'stars', 'starradius', refresh );
	ssettings.addListener( 'stars', 'starbrightness', refresh );
	ssettings.addListener( 'stars', 'colorlevel', refresh );
	ssettings.addListener( 'stars', 'restore', refresh );


	function redrawPlanets() {

		DecoratedPlanet.updatePlanetRadii();
		refresh();

	}

	ssettings.addListener( 'planets', 'planetmag', redrawPlanets );
	ssettings.addListener( 'planets', 'planetcolor', redrawPlanets );
	ssettings.addListener( 'planets', 'sunmoonmag', redrawPlanets );
	ssettings.addListener( 'planets', 'sunbrightness',
		function ( val ) {

			pointLight.intensity = val * sunBaseBrightness;

			redrawPlanets();

		} );
	ssettings.addListener( 'planets', 'restore',
		function () {

			let brt = ssettings.get( 'planets', 'sunbrightness' );
			pointLight.intensity = brt * sunBaseBrightness;

			redrawPlanets();

		} );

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

}

export {
	init,
	ssettings,
	SettingsControl,
	controls,
	disableMouseEvents,
};
export {
	setTrueNorth,
	setNoDOC,
	doOrient,
	deviceOrientationHandler,
	orientationChangeHandler,
} from './Orientation.js';
export {
	dismissContextMenu,
} from './ContextMenu.js';
