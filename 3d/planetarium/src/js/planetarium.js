/*
 * (MIT License)
 * Copyright © 2017-2020  Douglas N. Hoover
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

import {
	//AmbientLight,
	Color,
	FontLoader,
	GammaEncoding,
	Group,
	PointLight,
	Raycaster,
	Scene,
	Vector2,
	Vector3,
	WebGLRenderer,
} from '../../js/three.js/three.module.js';
import { ssettings, } from './SSettings.js';
import HtmlView from './HtmlView.js';
import API, { time } from './API.js';
import Bands from './Bands.js';
import Viewer from './Viewer.js';
import Script from './Script.js';
//import Script from './ScriptSaturnEquinoxPromises.js';
//import Script from './ScriptMercuryPerihelion.js';
//import Script from './ScriptLazy.js';
import TitlePage from './TitlePage.js';
import Trackball from './Trackball.js';

import Utils from './Utils.js';
import DecoratedPlanet, {
	getPositionInSolarSystem,
	j2000obliquity,
	planets,
	planetMeshes,
	solarSystem,
	sunBaseBrightness,
	updateSunColor
} from './DecoratedPlanet.js';

import { unit, distance } from './Star.js';
import StarLabel from './StarLabel.js';
import LabeledStar from './LabeledStar.js';
import ShadowStar from './ShadowStar.js';

import LabelManager from './LabelManager.js';
import { constellations } from './datalib.js';
import ConstellationLabel from './ConstellationLabel.js';
//import { contextMenu, initContextMenu } from './ContextMenu.js';
import Controls from './controls/Controls.js';

const xaxis = Utils.xaxis;

let disableMouseEvents = false;

//let controlsElem = document ? document.getElementById( 'controls' ) : null;
// let controlElements =
// 	document ? document.getElementsByClassName( 'onscreen_controls' ) : null;
let webglDiv = document ? document.getElementById( 'WebGL-output' ) : null;
let controlpanelDiv = document ? document.getElementById( 'controls' ) : null;


const pos = new Vector3();
let isApple;
let isAndroid;
let isMobile = false;

let firstBody = null;
let msgHTML = '';
let msgTimeout = undefined;
let tolerance;

// function isInElem( elem, pageX, pageY ) {

// 	if ( ! elem ) return false;

// 	let domRect = elem.getBoundingClientRect();
// 	let left = domRect.x || domRect.left;
// 	let top = domRect.y || domRect.top;

// 	return left <= pageX && pageX <= left + domRect.width &&
// 		top <= pageY && pageY <= top + domRect.height;

// }

let controls = null;

// once everything is loaded, we run our Three.js stuff.
function init( window, isMobileIn, isAndroidIn, isAppleIn ) {

	isMobile = isMobileIn;
	isApple = isAppleIn;
	isAndroid = isAndroidIn;
	tolerance = Math.PI * distance / ( isMobile ? 150 : 360 );

	DecoratedPlanet.loadTextures( function () {

		init2( window );

	} );

}

function init2( window ) {

	let raycaster = new Raycaster();
	let mouse = new Vector2();

	let scene = new Scene();
	scene.name = 'scene';
	scene.background = new Color( 0x000000 );

	let group = new Group();
	group.name = 'group';
	scene.add( group );

	solarSystem.rotateOnAxis( xaxis, Utils.radians( j2000obliquity ) );
	group.add( solarSystem );

	// Create a render and set the size.
	// Use logarithmic depth buffer to fix problem of lines in
	// front of stars or sun.
	let renderer = new WebGLRenderer( {
		canvas: document.getElementById( 'webgl-canvas' ),
		antialias: true,
		logarithmicDepthBuffer: true
	} );
	renderer.setClearColor( new Color( 0x000000, 1.0 ), 0 );
	renderer.setSize( window.innerWidth, window.innerHeight );
	renderer.outputEncoding = GammaEncoding;
	// so title page can render on top of planetarium
	renderer.autoClear = false;
	let titlePage = new TitlePage( renderer );
	//renderer.physicallyCorrectLights = true;

	//let planetInfoGroup = new Group();
	//planetInfoGroup.name = 'planetInfoGroup';
	//planetInfoGroup.visible = false;
	//solarSystem.add( planetInfoGroup );
	let pointLight = new PointLight(
		0xffffff,
		ssettings.get( 'planets', 'sunbrightness' ) * sunBaseBrightness,
		distance - unit,
		0
	);
	scene.add( pointLight );

	DecoratedPlanet.init( solarSystem );

	// Planets have to exist before we can create viewer.
	let unixtime = time.getTime();
	addPlanets( unixtime );

	let viewer = Viewer.createViewer(
		0.000000001 * unit,
		1.1 * Bands.radius,
		isMobile
	);

	controls = new Controls( viewer, renderer );
	let trackball = new Trackball( renderer, controls, render );
	trackball.addMouseListener();
	controls.addMouseListeners();

	// We didn't have a home planet when we created planets, so we
	// have to update radii now.
	DecoratedPlanet.updatePlanetRadii();

	ShadowStar.init( viewer.camera );

	// for debugging
	//const ambientLight = new AmbientLight( 0x404040 );
	//scene.add( ambientLight );

	// The solarSystem is in Earth's ecliptic plane because
	// star positions are in Earth equatorial coordinates.

	let zoom = ssettings.get( 'view', 'zoom' );
	// Don't need to adjust position of a tracked planet since we
	// aren't *changing* the zoom.
	viewer.setZoomNoAdjust( zoom );
	if ( zoom > 5 ) {

		// Reduce zoom to 5 to avoid overheating.
		zoom = 5;
		// Set without callbacks as otherwise it slows the load a lot.
		ssettings.set( 'view', 'zoom', zoom, true );
		viewer.setZoom( zoom );
		LabeledStar.updateStars();

	}
	viewer.setInitialHomePlanet( ssettings.get( 'location', 'planet' ) );
	let bands = new Bands( group, isMobile );
	bands.setZoom( zoom );

	StarLabel.setColorScheme( ssettings.get( 'decoration', 'labelpalette' ) );
	LabeledStar.initStars( group, viewer.camera, render );

	// add the output of the renderer to the html element
	// this helps with iOS
	webglDiv.style.width = '100%';
	webglDiv.style.height = '100%';

	webglDiv.appendChild( renderer.domElement );

	let labelManager
		= LabelManager.createLabelManager( viewer.camera );
	labelManager.addConstellationLabels();
	labelManager.setLabels( ssettings.get( 'decoration', 'labels' ) );

	// HtmlController.InitValues needs to happen *after* a home
	// planet has been set, as it triggers Viewer actions that assume
	// that the camera has been attached to a home planet.
	HtmlView.initValues( window, isMobile );

	// start with short name labels on mobile
	// this has to be done *after* render.domElement has been added to the page
	bands.setVisible( ssettings.get( 'decoration', 'lines' ) );
	//labelManager.updateDisplay( true, true );
	ShadowStar.updateShadowPositions( zoom );
	viewer.addViewListener( function () {

		LabeledStar.updateStars( group );
		updateSunColor();
		labelManager.updateDisplay( true, true );
		//render();

	} );

	ssettings.setRender( render );
	bands.setPlanet( DecoratedPlanet.homePlanet );
	redrawPlanets();
	render();

	let options1 = { passive: false };
	//let options = { capture: true, passive: false };
	// XXX: check for mobile
	disableMouseEvents = isMobile || isAndroid;
	if ( ! disableMouseEvents ) {

		// "options1" was needed for IE.  Can we drop now?
		webglDiv.addEventListener( 'mousedown', onDocumentMouseDown, options1 );
		webglDiv.addEventListener( 'mouseup', onDocumentMouseUp, options1 );
		webglDiv.addEventListener( 'mousemove', onDocumentMouseMove, options1 );
		webglDiv.addEventListener( 'mouseout', onDocumentMouseOut, options1 );
		webglDiv.addEventListener( 'dblclick', onDocumentDblClick, options1 );

	// } else {

	// 	webglDiv.addEventListener( 'click', function ( ev ) {

	// 		if ( isInControlElem( ev.clientX, ev.clientY ) ) {

	// 			ev.stopPropagation();
	// 			ev.preventDefault();

	// 		}

	// 	}, options1 );

	}

	webglDiv.addEventListener( 'touchstart', onDocumentTouchStart, options1 );
	webglDiv.addEventListener( 'touchmove', onDocumentTouchMove, options1 );
	webglDiv.addEventListener( 'touchend', onDocumentTouchEnd, options1 );

	// Not supported by Chrome or Opera on Android.
	if ( ! isMobile ) {

		document.addEventListener(
			'contextmenu', onDocumentContextEvent, true );
		document.addEventListener( 'keyup', onDocumentKeyEvent, true );

	}
	window.addEventListener( 'resize', onWindowResize );
	onWindowResize();
	//const resizeObserver = new ResizeObserver( onElementResize );
	//resizeObserver.observe( webglDiv );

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

	// Hack to avoid circular dependency.
	API.getPositionInSolarSystem = getPositionInSolarSystem;

	function render() {

		renderer.clear();
		renderer.render( scene, viewer.camera );
		// Scenes rendered later will be in front.
		renderer.clearDepth();
		trackball.render();
		renderer.clearDepth();
		titlePage.render();

	}

	function refresh() {

		refreshPlanets();
		viewer.timeUpdate();

		// LabeledStar.updateStars( group );
		// labelManager.updateDisplay( true, true );

	}

	function refreshStars() {

		LabeledStar.updateStars( group );
		viewer.timeUpdate();

	}

	document.addEventListener( 'visibilitychange', function ( /* ev */ ) {

		if ( ! document.hidden ) {

			time.setUpdateInterval( 5000 / viewer.getZoom() );

		} else if ( document.hidden ) {

			time.setUpdateInterval( undefined );

		}

	}, false );

	const loadFont = function () {

		let loader = new FontLoader();

		return function () {

			loader.load(
				'js/three.js/fonts/helvetiker_regular.typeface.json',
				function ( font ) {

					if ( font ) {

						viewer.displayDirectionText( font );
						render();

					}

				}
			);

		};

	}();

	loadFont();
	// sprites on background don't appear
	// if we load the milky way texture as it stands
	//loadMilkyWayTexture();

	//let shellMesh;
	// function loadMilkyWayTexture() {

	//     // let loader = new TextureLoader();
	//     // //let image = 'images/2000px-MessierStarChart.svg.png';
	//     // let image = 'images/MilkyWayRev.png';
	//     // let texture = loader.load( image, function (texture) {
	//     //     if (texture) {
	//     //         render();
	//     //     }
	//     // } );

	//     let shellGeom =
	//         new SphereBufferGeometry( 510000.0, 180, 180 );
	//     let shellMaterial = new MeshBasicMaterial(
	// 		{

	// 			//map: texture,
	// 			color: 0x000000,
	// 			transparent: true,
	// 			opacity: 0.0,
	// 			side: BackSide,

	// 		}
	// 	);
	//     shellMesh = new Mesh( shellGeom, shellMaterial );
	//     scene.add( shellMesh );
	//     controls.setShellMesh( shellMesh );

	// }


	function onWindowResize() {

		let canvas = renderer.domElement;
		let width = window.innerWidth;
		let height = window.innerHeight;//canvas.clientHeight;
		if ( controlpanelDiv.style.display !== 'none' ) {

			width -= canvas.offsetLeft + canvas.offsetParent.offsetLeft;
			controlpanelDiv.style.height = height + 'px';

		}

		if ( canvas.width !== width ||
			 canvas.height !== height ) {

			renderer.setSize( width, height );
			titlePage.resize( width, height );
			viewer.onWindowResize( width, height );

		}
		trackball.onWindowResize( width, height );
		render();

	}

	// function onElementResize( entries ) {

	// 	const entry = entries[ 0 ];
	// 	const width = entry.contentBoxSize[ 0 ].inlineSize;
	// 	renderer.setSize( width, window.innerHeight );
	// 	titlePage.resize( width, window.innerHeight );
	// 	viewer.onWindowResize( width, window.innerHeight );

	// 	render();

	// }


	let downX = 0;
	let downY = 0;
	function onDocumentMouseDown( event ) {

		if ( event.button !== 0 ) return;

		downX = event.clientX;
		downY = event.clientY;
		console.log( 'mousedown', downX, downY );

	}

	let jauntTimeout = undefined;
	function onDocumentMouseUp( event ) {

		if ( event.button !== 0 ) return;

		let dist =
			( downX - event.clientX ) * ( downX - event.clientX ) +
			( downY - event.clientY ) * ( downY - event.clientY );

		console.log( 'mouseclick', downX, downY, event.clientX, event.clientY );
		if ( dist > 4 ) return;

		let planetName = getPlanetAtPointer( event.clientX, event.clientY );

		if ( planetName ) {

			jauntTimeout =	window.setTimeout( function () {

				if ( jauntTimeout !== undefined ) {

					jauntTimeout = undefined;
					API.setHomePlanet( planetName, true );

				}

			}, 200 );

		}

	}

	function onDocumentMouseMove( event ) {

		// event.buttons !== 1 is a hack because on Fedora 32
		// event.buttons is 1 with no buttons down except when
		// crossing into the window.
		if ( event.buttons !== 0 && event.buttons !== 1 ) return;
		// if ( isInControlElem( event.clientX, event.clientY ) )
		// 	return;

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
			msg.style.display = 'none';

		}, 3000 );

	}

	function getPlanetAtPointer( clientX, clientY ) {

		let rect = renderer.domElement.getBoundingClientRect();
		mouse.x = ( ( clientX - rect.left ) / rect.width ) * 2 - 1;
		mouse.y = - ( ( clientY - rect.top ) / rect.height ) * 2 + 1;

		raycaster.setFromCamera( mouse, viewer.camera );
		let intersections = raycaster.intersectObjects( planetMeshes );
		for ( let idx = 0; idx < intersections.length; idx ++ ) {

			let planet = intersections[ idx ].object.planet;
			if ( planet !== planets.barycenter &&
				 planet !== planets[ 'earth-moon' ] ) {

				return planet.name.toLowerCase();

			}

		}

		let planetsNearRay =
			ShadowStar.getPlanetsNearRay(
				raycaster.ray,
				Math.pow( tolerance / viewer.getZoom(), 2 )
			);
		for ( let idx = 0; idx < planetsNearRay.length; idx ++ ) {

			let planet = planetsNearRay[ idx ];
			if ( planet !== planets.barycenter &&
				 planet !== planets[ 'earth-moon' ] ) {

				return planet.name.toLowerCase();

			}

		}

	}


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

		if ( intersections.length || planetsNearRay.length > 0 ) {

			let unixtime = time.getTime();
			getPositionInSolarSystem( viewer.camera, pos );

			// We are keeping intersections and not just using
			// planetsNearRay, because planetsNearRay finds only
			// planets whose *center* is within a few degrees of the ray,
			// whereas intersections can find objects whose disk is bigger
			// than that.
			// If the raycaster finds any planets, we only show the first
			// one, and not any from planetsNearRay.  That is to avoid
			// listing a planet and moons that can't be seen.  If a moon
			// is in front of the planet, only it will be listed, but for
			// now that seems rather neat.

			for ( let idx = 0; idx < intersections.length; idx ++ ) {

				if ( msgHTML != '' ) {

					msgHTML += '<br>';

				}
				let planet = intersections[ idx ].object.planet;
				if ( planet !== planets.barycenter &&
					 planet !== planets[ 'earth-moon' ] ) {

					msgHTML += planet.getDataString( unixtime, pos );
					firstBodyThisTime = firstBodyThisTime || planet;
					break;

				}
				planetsNearRay = planetsNearRay.filter( item => item !== planet );

			}

			if ( firstBodyThisTime === null ) {

				for ( let idx = 0; idx < planetsNearRay.length; idx ++ ) {

					if ( msgHTML != '' ) {

						msgHTML += '<br>';

					}
					let planet = planetsNearRay[ idx ];
					if ( planet !== planets.barycenter &&
						 planet !== planets[ 'earth-moon' ] ) {

						msgHTML += planet.getDataString( unixtime, pos );
						firstBodyThisTime = firstBodyThisTime || planet;

					}

				}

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

		if ( msgHTML === '' && ssettings.get( 'decoration', 'labels' ) === 'all' ) {

			intersections = raycaster.intersectObjects( ConstellationLabel.labelMeshes );
			for ( let idx = 0; idx < intersections.length; idx ++ ) {

				let abbr = intersections[ idx ].object.abbr;
				let constell;
				if ( abbr && ( constell = constellations[ abbr ] ) && constell.explan ) {

					msgHTML = constell.explan;
					firstBodyThisTime = intersections[ idx ].object;

					break;

				}

			}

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
		msg.style.display = 'none';

	}

	function onDocumentDblClick( event ) {

		if ( event.button !== 0 ) return;

		if ( jauntTimeout !== undefined ) {

			window.clearTimeout( jauntTimeout );
			jauntTimeout = undefined;

		}
		event.preventDefault();
		event.stopPropagation();

		labelManager.nextDisplayMode();

	}

	function toggleControlPanel() {

		if ( controlpanelDiv.style.display === 'none' ) {

			controlpanelDiv.style.display = 'block';

		} else {

			controlpanelDiv.style.display = 'none';

		}
		onWindowResize();

	}

	function onDocumentContextEvent( ev ) {

		ev.preventDefault();
		ev.stopPropagation();

		// Toggle context menu wherever we are.
		//contextMenu.listener( { x: pageX, y: pageY }, true );
		toggleControlPanel();

	}

	function onDocumentKeyEvent( ev ) {

		switch ( ev.code ) {

		case 'Escape':

			ev.preventDefault();
			ev.stopPropagation();

			toggleControlPanel();
			break;

		case 'KeyL':
			// toggle labels
			labelManager.nextDisplayMode();
			break;

		case 'KeyS':
			Script.run(
				renderer.domElement,
				() => ( refresh(), render() ),
				scene,
				titlePage,
			);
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
			// if ( isInControlElem( pageX, pageY ) )
			// 	return;

			ev.preventDefault();
			downX = pageX;
			downY = pageY;

			ctxTimeoutId = window.setTimeout( function () {

				ctxTimeoutId = undefined;
				// ignore contextmenu events while contextMenu is up.
				//contextMenu.listener( { x: pageX, y: pageY } );
				toggleControlPanel();

			}, 700 );
			infoTimeoutId = window.setTimeout( function () {

				infoTimeoutId = undefined;
				showInfo( pageX, pageY );
				setTimeout( function () {

					let msg = document.getElementById( 'msg' );
					msg.style.opacity = 0;
					msg.style.display = 'none';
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

			// if ( isInControlElem( pageX, pageY ) )
			// 	return;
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

		let touches = ev.changedTouches;
		//  ev.changedTouches.length > 0 ? ev.changedTouches : ev.touches;
		let pageX = touches[ 0 ].pageX || touches[ 0 ].clientX;
		let pageY = touches[ 0 ].pageY || touches[ 0 ].clientY;
		// if ( isInControlElem( pageX, pageY ) )
		// 	return;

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

	function mouseUp( ev, posX, posY, force ) {

		// if ( isApple && ! isMobile ) {

		// 	if ( ! ev.ctrlKey ) {

		// 		labelManager.nextDisplayMode();
		// 		refresh();

		// 	}

		// } else {

		if ( ! force ) {

			let dist =
				( downX - posX ) * ( downX - posX ) +
				( downY - posY ) * ( downY - posY );
			force = dist < 25;

		}

		if ( force ) {

			labelManager.nextDisplayMode();

		} else {

			refresh();

		}

		// }

	}

	// initContextMenu(
	// 	function () {

	// 		controls.disable();

	// 	},
	// 	function () {

	// 		controls.enable();

	// 	}
	// );
	// if ( isMobile ) contextMenu.menuOn();

	ssettings.addListener( 'location', 'restore', function ( /* e */ ) {

		viewer.setCameraPosition();
		//LabeledStar.updateStars( group );
		//labelManager.updateDisplay( true, true );
		//refresh();
		//render();

	} );

	ssettings.addListener( 'view', 'tracking', function ( tracking ) {

		switch ( tracking ) {

		case 'point':
		case 'planet':
			viewer.updatePositionAndView();
			break;

		}

	} );

	ssettings.addListener( 'view', 'zoom', function ( zoom ) {

		time.setUpdateInterval( 5000 / zoom );
		Bands.bands.setZoom( zoom );
		viewer.setZoom( zoom );
		redrawPlanets();

	} );
	ssettings.addListener( 'decoration', 'lines', function ( linesOn ) {

		Bands.bands.setVisible( linesOn );

	} );
	ssettings.addListener( 'decoration', 'directions', function ( markersOn ) {

		viewer.setDirectionTextVisible( markersOn );

	} );
	// ssettings.addListener( 'decoration', 'labels', render );
	// ssettings.addListener( 'decoration', 'labelpalette', render );
	// ssettings.addListener( 'decoration', 'directions', render );

	// ssettings.addListener( 'view', 'restore', function () {

	// 	refresh();

	// } );

	// ssettings.addListener( 'decoration', 'restore', refresh );
	//ssettings.addListener( 'stars', 'starradius', refreshStars );
	ssettings.addListener( 'stars', 'starbrightness', refreshStars );
	ssettings.addListener( 'stars', 'colorlevel', refreshStars );
	ssettings.addListener( 'stars', 'restore', refreshStars );


	function redrawPlanets() {

		DecoratedPlanet.updatePlanetRadii();
		// Update labels for planets.  We need to updatePlanetRadii
		// first for this to reflect changes in magnification.
		labelManager.updateDisplay( false, true );
		//refresh();

	}

	ssettings.addListener( 'planets', 'planetmag', redrawPlanets );
	ssettings.addListener( 'planets', 'localsystemmag', redrawPlanets );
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

		HtmlView.setTimeValues();
		refresh();

	}

	// To avoid race condition when rate is updated on time tick.
	// function timeRateUpdate() {

	// 	HtmlView.setTimeRate();

	// }

	ssettings.addListener( 'time', 'realtime', timeUpdate );
	//ssettings.addListener( 'time', 'rate', timeRateUpdate );
	ssettings.addListener( 'time', 'timeset', timeUpdate );
	ssettings.addListener( 'time', 'restore', timeUpdate );

}

export {
	init,
	ssettings,
	controls,
	disableMouseEvents,
	getPositionInSolarSystem,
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
