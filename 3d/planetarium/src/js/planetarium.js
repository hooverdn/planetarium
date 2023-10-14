/*
 * (MIT License)
 * Copyright © 2017-2023  Douglas N. Hoover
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
	sRGBEncoding,
	Group,
	PointLight,
	Raycaster,
	Scene,
	Vector2,
	Vector3,
	WebGLRenderer,
	WebGLRenderTarget,
} from '../../js/three.js/three.module.js';

import { ssettings, } from './SSettings.js';
import HtmlView from './HtmlView.js';
import HtmlController from './HtmlController.js';
import API, { time } from './API.js';
import Bands from './Bands.js';
import Viewer from './Viewer.js';
import Utils from './Utils.js';
import DirectionText from './DirectionText.js';
import TouchCircles from './TouchCircles.js';
//import Script from './TimedScript.js';
//import Script from './ScriptGeneric.js';
//import Script from './ScriptSaturnEquinoxPromises.js';
//import Script from './ScriptMercuryPerihelion.js';
//import Script from './ScriptLazy.js';
//import Script from './ScriptTrHead.js';
//import Script from './ScriptTrCards.js';
//import Script from './ScriptTrEndCredits.js';
//import Script from './ScriptTrMerc.js';
//import Script from './ScriptTrVen.js';
//import Script from './ScriptTrLunar.js';
//import Script from './ScriptTrEM.js';
//import Script from './ScriptTrPhobos.js';
//import Script from './ScriptTrDeimos.js';
//import Script from './ScriptTrEuropaJupiter.js';
//import Script from './ScriptTrEuropaEuropa.js';
//import Script from './ScriptTrTitan.js';
//import Script from './ScriptTrUranus.js';
//import Script from './ScriptTrTriton.js';
import TitlePage from './TitlePage.js';
import Trackball from './Trackball.js';
import Annotation from './Annotation.js';

import DecoratedPlanet, {
	getPositionInSolarSystem,
	moons,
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
import Controls from './controls/Controls.js';

let disableMouseEvents = false;

//let controlsElem = document ? document.getElementById( 'controls' ) : null;
// let controlElements =
// 	document ? document.getElementsByClassName( 'onscreen_controls' ) : null;
let webglDiv = document ? document.getElementById( 'WebGL-output' ) : null;
let controlpanelDiv = document ? document.getElementById( 'controls' ) : null;
let osTimeDiv = document ? document.getElementById( 'os-time' ) : null;
let ctrlTab = document ? document.getElementById( 'ctrlTab' ) : null;
let mainTable = document ? document.getElementById( 'main-table' ) : null;


const pos = new Vector3();
let isApple;
let isAndroid;
let isMobile = false;

let firstBody = null;
let msgHTML = '';
let msgTimeout = undefined;
let tolerance;
const starsNearRay = [];
const starsNearRayRel = [];
const planetsNearRay = [];
const planetsNearRayRel = [];

// function isInElem( elem, pageX, pageY ) {

// 	if ( ! elem ) return false;

// 	let domRect = elem.getBoundingClientRect();
// 	let left = domRect.x || domRect.left;
// 	let top = domRect.y || domRect.top;

// 	return left <= pageX && pageX <= left + domRect.width &&
// 		top <= pageY && pageY <= top + domRect.height;

// }

let controls = null;
let toggleControlPanel = undefined;
let initialized = false;

if ( document ) new TouchCircles( webglDiv, 'circle', 4 );

// once everything is loaded, we run our Three.js stuff.
function init( window, isMobileIn, isAndroidIn, isAppleIn ) {

	isMobile = isMobileIn;
	isApple = isAppleIn;
	isAndroid = isAndroidIn;
	tolerance = Math.PI / 360;

	DecoratedPlanet.loadTextures( function () {

		init2( window );
		initialized = true;

	} );

}

let pixels = new Uint8Array( 4 );

function init2( window ) {

	// Make sure free mode is disabled.
	ssettings.set( 'location', 'floatModeCt', 2 );
	if ( ssettings.get( 'location', 'floating' ) >= 2 )
		ssettings.set( 'location', 'floating', 1 );

	API.initTime();
	let raycaster = new Raycaster();
	let mouse = new Vector2();

	let scene = new Scene();
	scene.name = 'scene';
	scene.background = new Color( 0x000000 );

	let group = new Group();
	group.name = 'group';
	scene.add( group );

	group.add( solarSystem );

	// Create a renderer and set the size.
	// Use logarithmic depth buffer to fix problem of lines in
	// front of stars or sun.

	let canvas = document.getElementById( 'webgl-canvas' );
	let renderer = new WebGLRenderer( {
		canvas: canvas,
		antialias: true,
		logarithmicDepthBuffer: true,
		stencil: false,
	} );

	renderer.debug.checkShaderErrors = false;
	renderer.setClearColor( new Color( 0x000000 ), 0 );
	renderer.setSize( window.innerWidth, window.innerHeight );
	renderer.outputEncoding = sRGBEncoding;
	// so title page can render on top of planetarium
	renderer.autoClear = false;
	let titlePage = new TitlePage( renderer );
	//renderer.physicallyCorrectLights = true;

	// Encoding doesn't seem to matter.
	let renderTarget = new WebGLRenderTarget( 1, 1 ); //, { encoding: sRGBEncoding } );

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

	let viewer = Viewer.createViewer(
		0.000000001 * unit,
		1.1 * Bands.radius,
		isMobile
	);
	DecoratedPlanet.updatePlanetPositionsAndRotations( unixtime );
	// viewer.updateCameraPosition();
	DecoratedPlanet.updatePlanetRadii();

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
	viewer.setZoom( zoom );
	if ( zoom > 5 && localStorage.getItem( 'masterMode' ) != 'true' ) {

		// Reduce zoom to 5 to avoid overheating.
		zoom = 5;
		// Set without callbacks as otherwise it slows the load a lot.
		ssettings.set( 'view', 'zoom', zoom, true );
		viewer.setZoom( zoom );

	}

	let bands = new Bands( group, isMobile );
	viewer.setInitialHomePlanet( ssettings.get( 'location', 'planet' ) );
	bands.setZoom( zoom );

	StarLabel.setColorScheme( ssettings.get( 'information', 'labelpalette' ) );

	// Use scheduleRefresh to make sure star labels get drawn.
	LabeledStar.initStars( group, viewer.camera, scheduleRefresh );

	let labelManager
		= LabelManager.createLabelManager( viewer.camera, group );
	labelManager.addConstellationLabels();
	labelManager.setLabels( ssettings.get( 'information', 'labels' ) );

	// HtmlController.InitValues needs to happen *after* a home
	// planet has been set, as it triggers Viewer actions that assume
	// that the camera has been attached to a home planet.
	HtmlView.initValues( window, isMobile );

	// start with short name labels on mobile
	// this has to be done *after* render.domElement has been added to the page
	viewer.setDirectionTextVisible();
	bands.setVisible( ssettings.get( 'information', 'lines' ) );
	//labelManager.updateDisplay( true, true );
	ShadowStar.updateShadowPositions( zoom );

	viewer.addViewListener( scheduleRefresh );
	ssettings.setRender( scheduleRefresh );

	let renderTime = undefined;
	function scheduleRefresh() {

		let now = Date.now();
		if ( renderTime === undefined || now + 1 < renderTime ) {

			renderTime = now + 1;
			window.setTimeout( function () {

				refreshPlanets();
				renderTime = undefined;

			}, 1 );

		}

	}

	let options1 = { passive: false };
	//let options = { capture: true, passive: false };
	// XXX: check for mobile

	controlpanelDiv.addEventListener( 'touchstart', dropMultiTouch, options1 );
	osTimeDiv.addEventListener( 'touchstart', dropMultiTouch, options1 );

	webglDiv.addEventListener( 'touchstart', onDocumentTouchStart, options1 );
	webglDiv.addEventListener( 'touchmove', onDocumentTouchMove, options1 );
	webglDiv.addEventListener( 'touchend', onDocumentTouchEnd, options1 );



	disableMouseEvents = isMobile || isAndroid;
	if ( ! disableMouseEvents ) {

		// "options1" was needed for IE.  Can we drop now?
		webglDiv.addEventListener( 'mousedown', onDocumentMouseDown, options1 );
		webglDiv.addEventListener( 'mouseup', onDocumentMouseUp, options1 );
		webglDiv.addEventListener( 'mousemove', onDocumentMouseMove, options1 );
		webglDiv.addEventListener( 'mouseenter', onDocumentMouseOver, options1 );
		webglDiv.addEventListener( 'mouseleave', onDocumentMouseOut, options1 );
		webglDiv.addEventListener( 'dblclick', onDocumentDblClick, options1 );

	}

	function dropMultiTouch( ev ) {

		if ( ev.touches.length > 1 ) {

			event.preventDefault();

		}

	}

	// Not supported by Chrome or Opera on Android.
	if ( ! ( isAndroid || isMobile ) ) {

		document.addEventListener( 'contextmenu', onDocumentContextEvent, true );
		document.addEventListener( 'keyup', onDocumentKeyEvent, true );

	}

	document.addEventListener( 'visibilitychange', function () {

		if ( document.visibilityState === 'hidden' ) {

			ssettings.save();

		}

	} );

	window.addEventListener( 'resize', onWindowResize );

	// trigger time updates that will invoke update and render
	API.setTimeUpdateInterval();

	function refreshPlanets( unixtime ) {

		unixtime = unixtime || time.getTime();

		// planets

		// Doing this twice irons out jitters during long-distance jaunts.
		if ( viewer ) viewer.updateCameraPosition();
		DecoratedPlanet.updatePlanetPositionsAndRotations( unixtime );
		DecoratedPlanet.updatePlanetRadii();

		if ( viewer ) viewer.updateCameraPosition();
		DecoratedPlanet.updatePlanetPositionsAndRotations( unixtime );
		DecoratedPlanet.updatePlanetRadii();

		if ( viewer ) viewer.updatePositionAndView();

		updateSunColor();
		if ( labelManager ) labelManager.updateDisplay( true, true );

		if ( viewer && ! ssettings.scriptRunning ) render();

	}

	// Hack to avoid circular dependency.
	API.getPositionInSolarSystem = getPositionInSolarSystem;

	function render() {

		renderer.clear();
		renderer.render( scene, viewer.camera.camera );
		// Scenes rendered later will be in front.
		if ( ssettings.get( 'information', 'trackball' ) ) {

			renderer.clearDepth();
			trackball.render();

		}

		renderer.clearDepth();
		titlePage.render();
		playCenterSounds();

	}

	function refresh() {

		scheduleRefresh();

	}

	function refreshStars() {

		LabeledStar.updateStars( group );

	}

	document.addEventListener( 'visibilitychange', function ( /* ev */ ) {

		if ( ! document.hidden ) {

			API.setTimeUpdateInterval();

		} else if ( document.hidden ) {

			time.setUpdateInterval( undefined );

		}

	}, false );

	DirectionText.create( viewer.cameraInnerGroup );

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

			width -= canvas.offsetLeft +
				canvas.offsetParent ? canvas.offsetParent.offsetLeft : 0;
			controlpanelDiv.style.height = height + 'px';

		}

		if ( canvas.width !== width ||
			 canvas.height !== height ) {

			renderer.setSize( width, height );
			titlePage.resize( width, height );
			viewer.onWindowResize( width, height );

		}

		trackball.onWindowResize( width, height );
		scheduleRefresh();

	}

	// function onElementResize( entries ) {

	// 	const entry = entries[ 0 ];
	// 	const width = entry.contentBoxSize[ 0 ].inlineSize;
	// 	renderer.setSize( width, window.innerHeight );
	// 	titlePage.resize( width, window.innerHeight );
	// 	viewer.onWindowResize( width, window.innerHeight );

	// 	render();

	// }


	let downX = - 1000;
	let downY = - 1000;
	let jauntTimeout = undefined;
	let lastClickTime = 0;
	function onDocumentMouseDown( event ) {

		if ( event.button !== 0 ) return;

		downX = event.clientX;
		downY = event.clientY;

		let now = Date.now();
		if ( now - lastClickTime > 500 ) {

			let planetName = getPlanetAtPointer( event.clientX, event.clientY );

			if ( planetName ) {

				let fromName = DecoratedPlanet.homePlanet.name;
				let toName = ( planets[ planetName ] || moons[ planetName ] ).name;

				jauntTimeout =	window.setTimeout( function () {

					if ( jauntTimeout !== undefined ) {

						jauntTimeout = undefined;

						if ( fromName === toName ) {

							Annotation.error(
								'Left-click &ndash; cannot jaunt to current home planet.'
							);

						} else {

							Annotation.error(
								'About to jaunt from ' + fromName + ' to ' + toName + '.'
							);

							jauntTimeout = window.setTimeout( function () {

								if ( jauntTimeout !== undefined ) {

									jauntTimeout = undefined;

									API.setHomePlanet( planetName, true, true );

								}

							}, 1000 );

						}

					}

				}, 500 );

			}

			lastClickTime = now;

		}

	}

	function onDocumentMouseUp( event ) {

		if ( event.button !== 0 ) return;

		if ( jauntTimeout ) {

			window.clearTimeout( jauntTimeout );
			jauntTimeout = undefined;

		}

		let dist =
			( downX - event.clientX ) * ( downX - event.clientX ) +
			( downY - event.clientY ) * ( downY - event.clientY );

		if ( dist > 4 ) return;

	}

	let showInfoTimeout = undefined;
	function clearShowInfoTimeout() {

		if ( showInfoTimeout !== undefined ) {

			window.clearTimeout( showInfoTimeout );
			showInfoTimeout = undefined;

		}

	}

	function onDocumentMouseMove( event ) {

		/*
		 * Out-of-bounds check.  This seems to catch *some* cases where
		 * we miss either MouseOutEvent or MouseOverEvent.
		 */
		let tolX = 0.02 * window.innerWidth;
		let tolY = 0.02 * window.innerHeight;

		if ( event.clientX <= tolX || event.clientX >= window.innerWidth - tolX ||
			 event.clientY <= tolY || event.clientY >= window.innerHeight - tolY ) {

			downX = - 1000;
			downY = - 1000;
			API.setAudioActive( false );
			return;

		} else {

			API.setAudioActive( true );

		}

		if ( event.buttons !== 0 ) {

			if ( Math.abs( downX - event.clientX ) > 20 ||
				 Math.abs( downY - event.clientY ) > 20 ) {

				if ( msgTimeout !== undefined ) {

					clearMsgTimeout();
					let msg = document.getElementById( 'msg' );
					if ( msg === null ) return; // nothing to do
					msg.style.opacity = 0;
					msg.style.display = 'none';

				}

			}

			if ( Math.abs( downX - event.clientX ) > 2 ||
				 Math.abs( downY - event.clientY ) > 2 ) {

				if ( jauntTimeout != undefined ) {

					window.clearTimeout( jauntTimeout );
					jauntTimeout = undefined;

				}

			}

		} else {

			// Wait 0.25 sec. to avoid random info
			// bars while moving mouse.
			clearShowInfoTimeout();
			showInfoTimeout = setTimeout(
				() => {

					showInfoTimeout = undefined;
					showInfo( event.clientX, event.clientY );

				},
				250
			);

		}

	}

	function clearMsgTimeout() {

		if ( msgTimeout !== undefined ) {

			window.clearTimeout( msgTimeout );
			msgTimeout = undefined;

		}

	}

	function setMsgTimeout( msg, touch ) {

		clearMsgTimeout();
		msgTimeout = window.setTimeout( function () {

			msgTimeout = undefined;
			msg.style.opacity = 0;
			msg.style.display = 'none';

		}, touch ? 5000 : 3000 );

	}

	function getPlanetAtPointer( clientX, clientY, touch ) {

		let rect = renderer.domElement.getBoundingClientRect();
		mouse.x = ( ( clientX - rect.left ) / rect.width ) * 2 - 1;
		mouse.y = - ( ( clientY - rect.top ) / rect.height ) * 2 + 1;

		raycaster.setFromCamera( mouse, viewer.camera.camera );
		let intersections = raycaster.intersectObjects( planetMeshes );
		for ( let idx = 0; idx < intersections.length; idx ++ ) {

			let planet = intersections[ idx ].object.planet;
			if ( ! planet.isPseudoplanet ) {

				return planet.name.toLowerCase();

			}

		}

		planetsNearRay.length = 0;
		ShadowStar.getPlanetsNearRay(
			raycaster.ray,
			Math.pow( ( touch ? 3 * tolerance : tolerance ) / viewer.getZoom(), 2 ),
			planetsNearRay
		);
		for ( let idx = 0; idx < planetsNearRay.length; idx ++ ) {

			let planet = planetsNearRay[ idx ];
			if ( ! planet.isPseudoplanet && planet !== DecoratedPlanet.homePlanet ) {

				return planet.name.toLowerCase();

			}

		}

		return undefined;

	}

	function playPlanetSounds( chordSets, intersections, isRing, planetsNearRay, clientX, clientY ) {

		if ( chordSets ) {

			planetsNearRay.forEach( planet => planet.audioColor = planet.color );

			if ( intersections.length > 0 ) {

				// Turn lines and labels off while we get the pixel at ( clientX, clientY ).
				let visible = bands.visible;
				if ( visible ) bands.setVisible( ! visible );
				let labelState = ssettings.get( 'information', 'labels' );
				labelManager.setLabels( 'none' );

				viewer.camera.camera.setViewOffset(
					canvas.width, canvas.height,
					( clientX - window.innerWidth + canvas.width ) || 0,
					clientY || 0,
					1, 1 );

				renderer.setRenderTarget( renderTarget );
				renderer.render( scene, viewer.camera.camera );
				viewer.camera.camera.clearViewOffset();
				renderer.readRenderTargetPixels( renderTarget, 0, 0, 1, 1, pixels );
				renderer.setRenderTarget( null );

				if ( visible ) bands.setVisible( visible );
				labelManager.setLabels( labelState );

				if ( isRing ) {

					chordSets.ringChord.setFromRGB(
						pixels[ 0 ] / 255, pixels[ 1 ] / 255, pixels[ 2 ] / 255,
						0.1, 1 );
					pos.copy( intersections[ 0 ].point );
					chordSets.ringChord.setPan( pos.project( viewer.camera.camera ).x );

				} else {

					intersections[ 0 ].object.planet.audioColor =
						( pixels[ 0 ] << 16 ) + ( pixels[ 1 ] << 8 ) + pixels[ 2 ];

				}

			}

			if ( ! isRing ) chordSets.ringChord.setInactive( 0.075 );
			chordSets.planets.setActive( isRing ? [] : planetsNearRay, 0.075 );

		}

	}

	function playStarSounds( chordSets, starsNearRay ) {

		if ( chordSets ) {

			chordSets.stars.setActive( starsNearRay, 0.1 );

		}

	}


	function playCenterSounds() {

		let chordSets = API.getCenterChordSets();
		if ( ! chordSets ) return;

		mouse.x = 0;
		mouse.y = 0;

		raycaster.setFromCamera( mouse, viewer.camera.camera );

		let ringMeshes = DecoratedPlanet.getAllRingMeshes();
		let intersections = raycaster.intersectObjects( planetMeshes.concat( ringMeshes ) );

		let firstPlanetIntersection =
			intersections.find( intn => {

				return intn.object.planet &&
					! intn.object.planet.isPseudoplanet;

			} );

		let firstPlanetIntersected =
			firstPlanetIntersection ? firstPlanetIntersection.object.planet : null;

		let planetSound = intersections.length > 0;

		// Sorry, hacky - mesh is not a planet mesh.
		const isRing = planetSound && ! intersections[ 0 ].object.planet;
		const isSun = planetSound && intersections[ 0 ].object.planet === planets.sun;

		let canvas = renderer.domElement;
		let rect = canvas.getBoundingClientRect();
		let clientX = 0.5 * rect.width + rect.left;
		let clientY = 0.5 * rect.height + rect.top;

		let planetHalo = ssettings.get( 'audio', 'planetHalo' );
		planetsNearRayRel.length = 0;

		if ( planetHalo > 0 ) {

			ShadowStar.getPlanetsNearRayRel( raycaster.ray, planetHalo, planetsNearRayRel );

		} else if ( firstPlanetIntersected ) {

			firstPlanetIntersected.distToRay = 0;
			planetsNearRayRel.push( firstPlanetIntersected );

		}

		if ( ! isSun ) {

			playPlanetSounds( chordSets, intersections, isRing, planetsNearRayRel,
							  clientX, clientY );

		}

		// 5 degree tolerance for stars.
		let starHalo = ssettings.get( 'audio', 'starHalo' );
		starsNearRayRel.length = 0;
		if ( ! planetSound )
			LabeledStar.getStarsNearRayRel( raycaster.ray, starHalo, starsNearRayRel );

		if ( isSun )
			starsNearRayRel.push( planets.sun );

		playStarSounds( chordSets, starsNearRayRel );

	}


	let lastFirstPlanet = null;

	function showInfo( clientX, clientY, touch ) {

		let msg = document.getElementById( 'msg' );
		if ( msg === null ) return; // nothing to do

		let firstBodyThisTime = null;
		msgHTML = '';

		let canvas = renderer.domElement;
		let rect = canvas.getBoundingClientRect();
		mouse.x = ( ( clientX - rect.left ) / rect.width ) * 2 - 1;
		mouse.y = - ( ( clientY - rect.top ) / rect.height ) * 2 + 1;

		raycaster.setFromCamera( mouse, viewer.camera.camera );

		// We should use only non-dusty ringmeshes when the dusty ones wouldn't be visible.
		// Make a method in DecoratedPlanet.
		let ringMeshes = DecoratedPlanet.getAllRingMeshes();
		let intersections = raycaster.intersectObjects( planetMeshes.concat( ringMeshes ) );

		// Sorry, hacky - mesh is not a planet mesh.
		let isRing = intersections.length > 0 && ! intersections[ 0 ].object.planet;
		let isSun = intersections.length > 0 && intersections[ 0 ].object.planet === planets.sun;

		let noStarSounds = intersections.length > 0 && ! isSun;
		let firstPlanetIntersection =
			intersections.find( intn => {

				return intn.object.planet &&
					! intn.object.planet.isPseudoplanet;

			} );

		let firstPlanetIntersected =
			firstPlanetIntersection ? firstPlanetIntersection.object.planet : null;

		let chordSets = API.getPointerChordSets();
		if ( ! touch && chordSets ) {

			let planetHalo = ssettings.get( 'audio', 'planetHalo' );
			planetsNearRayRel.length = 0;

			if ( planetHalo > 0 ) {

				ShadowStar.getPlanetsNearRayRel( raycaster.ray, planetHalo, planetsNearRayRel );

			} else if ( firstPlanetIntersected ) {

				firstPlanetIntersected.distToRay = 0;
				planetsNearRayRel.push( firstPlanetIntersected );

			}

			if ( ! isSun )
				playPlanetSounds( chordSets, intersections, isRing, planetsNearRayRel, clientX, clientY );

		} else {

			planetsNearRayRel.length = 1;

		}

		if ( ssettings.get( 'information', 'infobars' ) !== 'none' ) {

			// XXX: do we need the zoom here?
			planetsNearRay.length = 0;
			ShadowStar.getPlanetsNearRay(
				raycaster.ray,
				Math.pow( ( touch ? 3 * tolerance : tolerance ) / viewer.getZoom(), 2 ),
				planetsNearRay
			);

			if ( firstPlanetIntersected || planetsNearRay.length > 0 ) {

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

				if ( firstPlanetIntersected !== lastFirstPlanet || msg.innerHTML !== '' ) {

					if ( firstPlanetIntersected )
						msgHTML += firstPlanetIntersected.getDataString( unixtime, pos );
					firstBodyThisTime = firstBodyThisTime || firstPlanetIntersected;

				}

				for ( let idx = 0; idx < planetsNearRay.length; idx ++ ) {

					let planet = planetsNearRay[ idx ];
					if ( planet !== firstBodyThisTime &&
						 ! planet.isPseudoplanet ) {

						if ( msgHTML != '' ) {

							msgHTML += '<br>';

						}

						msgHTML += planet.getDataString( unixtime, pos );
						firstBodyThisTime = firstBodyThisTime || planet;

					}

				}

			}

		}

		if ( ! firstPlanetIntersected && ssettings.get( 'information', 'infobars' ) === 'all' ) {

			starsNearRay.length = 0;
			LabeledStar.getStarsNearRay(
				raycaster.ray,
				( touch ? 3 * tolerance : tolerance ) / viewer.getZoom(),
				starsNearRay
			);

			for ( let idx = 0; idx < starsNearRay.length; idx ++ ) {

				if ( msgHTML != '' ) {

					msgHTML += '<br>';

				}

				let star = starsNearRay[ idx ];
				msgHTML += star.name; // long name //star.getDataString();
				if ( star.magnitude ) {

					msgHTML += ' (' + star.magnitude + ', ' +
						Utils.roundTo2( 100 * star.intensity ) + ')';

				}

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

			if ( msgHTML === '' && ssettings.get( 'information', 'labels' ) === 'all' ) {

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

		}

		if ( ! firstPlanetIntersected || firstPlanetIntersected !== lastFirstPlanet ) {

			lastFirstPlanet = firstPlanetIntersected;

		}

		if ( msgHTML !== '' ) {

			// Sorry, HACK.
			let offsetLeft = canvas.offsetParent.offsetLeft - 2 * canvas.offsetLeft;
			let canvasWidth = canvas.width;
			clientX -= offsetLeft;
			msg.innerHTML = msgHTML;
			msg.style.display = 'block';

			if ( msg.offsetWidth !== 0 && msg.offsetHeight !== 0 ) {

				let msgWidth = msg.offsetWidth + 4;
				let msgHeight = msg.offsetHeight + 4;

				if ( isMobile ) {

					if ( clientX + msgWidth / 2 > canvasWidth ) {

						let left = Math.max( 0, canvasWidth - msgWidth );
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
					setMsgTimeout( msg, touch );

				} else {

					if ( firstBodyThisTime !== firstBody || planetsNearRay.length > 0 ) {

						firstBody = firstBodyThisTime;
						if ( canvasWidth - ( clientX + 0 ) < msgWidth ) {

							msg.style.left = ( canvasWidth - msgWidth ) + 'px';

						} else {

							msg.style.left = ( clientX - + 8 ) + 'px';

						}

						if ( clientY < msgHeight + 16 ) {

							msg.style.top = ( clientY + 16 ) + 'px';

						} else {

							msg.style.top = ( clientY - 16 - msgHeight ) + 'px';

						}

						msg.style.opacity = 0.8;
						msg.style[ 'font-size' ] = '22px';
						setMsgTimeout( msg, touch );

					}

				}

			} else {

				msg.style.opacity = 0.0;
				firstBody = null;

			}

		} else {

			firstBody = null;
			msg.style.opacity = 0;
			msg.innerHTML = msgHTML;

		}

		if ( noStarSounds || touch ) {

			playStarSounds( chordSets, [] );

		} else {

			let starHalo = ssettings.get( 'audio', 'starHalo' );
			starsNearRayRel.length = 0;

			if ( ! isSun ) {

				LabeledStar.getStarsNearRayRel(
					raycaster.ray,
					starHalo,
					starsNearRayRel
				);

			}

			if ( isSun )
				starsNearRayRel.push( planets.sun );

			playStarSounds( chordSets, starsNearRayRel );

		}

	}

	function onDocumentMouseOut() {

		let msg = document.getElementById( 'msg' );
		if ( msg === null ) return;
		msg.style.opacity = 0.0;
		msg.style.display = 'none';

		API.setAudioActive( false );

	}

	function onDocumentMouseOver() {

		API.setAudioActive( true );

	}

	function onDocumentDblClick( event ) {

		if ( event.button !== 0 ) return;

		if ( jauntTimeout !== undefined ) {

			window.clearTimeout( jauntTimeout );
			jauntTimeout = undefined;

		}

		event.preventDefault();
		event.stopPropagation();

		Annotation.annotate( 'Double left-click', 'quickfade' );
		labelManager.nextDisplayMode();

	}

	function setControlPanel( cpOn ) {

		if ( cpOn ) {

			controlpanelDiv.style.display = 'block';
			ctrlTab.style.display = 'none';

			if ( ssettings.get( 'information', 'os_controls_on' ) !== 'yes' ) {

				osTimeDiv.style.display = 'none';

			} else {

				osTimeDiv.style.display = 'block';

			}

		} else {

			controlpanelDiv.style.display = 'none';
			ctrlTab.style.display = 'block';

			if ( ssettings.get( 'information', 'controlstab' ) ) {

				ctrlTab.style.opacity = '1.0';

			} else {

				ctrlTab.style.opacity = '0.0';

			}

			if ( ssettings.get( 'information', 'os_controls_on' ) === 'no' ) {

				osTimeDiv.style.display = 'none';

			} else {

				osTimeDiv.style.display = 'block';

			}

		}

		onWindowResize();

	}

	setControlPanel( ssettings.get( 'information', 'controlpanel' ) );

	toggleControlPanel = function () {

		let cpOn = ! ssettings.get( 'information', 'controlpanel' );
		setControlPanel( cpOn );
		ssettings.set( 'information', 'controlpanel', cpOn );

	};

	let contextEventTimeout = undefined;
	function onDocumentContextEvent( ev ) {

		ev.preventDefault();
		ev.stopPropagation();

		if ( contextEventTimeout === undefined ) {

			contextEventTimeout = window.setTimeout( function () {

				contextEventTimeout = undefined;
				console.log( 'context event timed out' );

			}, 300 );

		} else {

			window.clearTimeout( contextEventTimeout );
			contextEventTimeout = undefined;
			toggleControlPanel();
			Annotation.annotate( 'Double right-click' );

		}

	}

	ctrlTab.addEventListener( 'mousedown', tdHandler, true );
	ctrlTab.addEventListener( 'touchstart', tdHandler, true );
	ctrlTab.addEventListener( 'keydown', ev => {

		if ( ev.code === 'Enter' )
			tdHandler( ev );

	}, true );
	function tdHandler( ev ) {

		ev.preventDefault();
		ev.stopPropagation();
		toggleControlPanel();
		if ( ev instanceof MouseEvent ) {

			Annotation.annotate( 'Left  mouse click', 'quickfade' );

		} else if ( ev instanceof TouchEvent ) {

			Annotation.annotate( 'Touch', 'quickfade' );

		} else if ( ev instanceof KeyboardEvent ) {

			Annotation.annotate( 'Enter', 'quickfade' );

		}

	}


	function onDocumentKeyEvent( ev ) {

		switch ( ev.key ) {

		case 'Escape':

			ev.preventDefault();
			ev.stopPropagation();

			Annotation.annotate( 'Escape' );
			toggleControlPanel();
			break;

		case 'c':
		case 'C':
			// cycle labels
			Annotation.annotate( 'Key C' );
			HtmlController.updateLabelpalette( 'information', 'labelpalette' );
			break;

		case 'l':
		case 'L':
			// cycle labels
			Annotation.annotate( 'Key L' );
			labelManager.nextDisplayMode();
			break;

		// case 's':
		// case 'S':
		// 	Script.run(
		// 		renderer.domElement,
		// 		() => ( refresh(), render() ),
		// 		scene,
		// 		new Date( 2084, 10, 23 ),
		// 		30
		// 	);
		// 	break;

		}

	}

	let singleTouch = false;
	function onDocumentTouchStart( ev ) {

		if ( jauntTimeout !== undefined ) {

			window.clearTimeout( jauntTimeout );
			jauntTimeout = undefined;

		}

		clearShowInfoTimeout();

		let touches = ev.touches; //ev.changedTouches.length > 0 ? ev.changedTouches : ev.touches;

		let pageX = touches[ 0 ].pageX || touches[ 0 ].clientX;
		let pageY = touches[ 0 ].pageY || touches[ 0 ].clientY;

		switch ( touches.length ) {

		case 1:
			ev.preventDefault();
			//ev.stopPropagation();
			singleTouch = true;
			downX = pageX;
			downY = pageY;

			let planetName = getPlanetAtPointer( pageX, pageY, true );

			if ( planetName ) {

				let fromName = DecoratedPlanet.homePlanet.name;
				let toName = ( planets[ planetName ] || moons[ planetName ] ).name;

				jauntTimeout = window.setTimeout( function () {

					jauntTimeout = undefined;

					if ( fromName === toName ) {

						Annotation.error(
							'Long touch &ndash; cannot jaunt to current home planet.'
						);

					} else {

						Annotation.error(
							'About to jaunt from ' + fromName + ' to ' + toName + '.'
						);

						jauntTimeout = window.setTimeout( function () {

							if ( jauntTimeout !== undefined ) {

								jauntTimeout = undefined;

								API.setHomePlanet( planetName, true, true );
								showInfo( pageX, pageY );

							}

						}, 1000 );

					}

				}, 500 );

			} else {

				jauntTimeout = window.setTimeout( function () {

					jauntTimeout = undefined;

					Annotation.annotate( 'Long touch &ndash; toggle control panel.' );
					toggleControlPanel();

				}, 1000 );

			}

			showInfo( pageX, pageY, true );
			break;

		default:
			singleTouch = false;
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
			//ev.stopPropagation();

			if ( Math.abs( downX - pageX ) + Math.abs( downY - pageY ) > 20 ) {

				lastTouch = 0;

				if ( jauntTimeout !== undefined ) {

					window.clearTimeout( jauntTimeout );
					jauntTimeout = undefined;

				}

			}

			if ( Math.abs( downX - pageX ) > 40 ||
				 Math.abs( downY - pageY ) > 40 ) {

				if ( msgTimeout !== undefined ) {

					clearMsgTimeout();
					let msg = document.getElementById( 'msg' );
					if ( msg === null ) return; // nothing to do
					msg.style.opacity = 0;
					msg.style.display = 'none';
					msg.innerHTML = '';

				}

			}

			break;

		case 2:
			ev.preventDefault();
			if ( jauntTimeout !== undefined ) {

				window.clearTimeout( jauntTimeout );
				jauntTimeout = undefined;

			}

			break;

		default:
			ev.preventDefault();
			if ( jauntTimeout !== undefined ) {

				window.clearTimeout( jauntTimeout );
				jauntTimeout = undefined;

			}

		}

	}

	let lastTouch = 0;
	function onDocumentTouchEnd( ev ) {

		if ( jauntTimeout !== undefined ) {

			window.clearTimeout( jauntTimeout );
			jauntTimeout = undefined;

		}

		let touches = ev.changedTouches;
		let pageX = touches[ 0 ].pageX || touches[ 0 ].clientX;
		let pageY = touches[ 0 ].pageY || touches[ 0 ].clientY;

		ev.preventDefault();

		let chordSets = API.getPointerChordSets();
		if ( chordSets ) {

			chordSets.stars.setActive( [], 0.1 );
			chordSets.planets.setActive( [], 0.1, true );

		}

		switch ( touches.length ) {

		case 1:
			if ( singleTouch ) {

				let elapsed = Date.now() - lastTouch;
				// Without lower bound we get spurious double touches after a pinch.
				// With this value we don't get spurious double touches on rapidly repeated drags.
				if ( elapsed < 250 ) {

					lastTouch = 0;
					Annotation.annotate( 'Double-touch' );
					mouseUp( ev, pageX, pageY, true );

				} else {

					lastTouch = Date.now();

				}

			} else {

				lastTouch = 0;

			}

			break;

		default:
			break;

		}

		singleTouch = false;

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
			force = dist < 10;

		}

		if ( force ) {

			labelManager.nextDisplayMode();

		}

		// }

	}

	ssettings.addListener( 'location', 'restore', function ( /* e */ ) {

		let lat = ssettings.get( 'location', 'latitude' );
		let longt = ssettings.get( 'location', 'longitude' );
		let alt = ssettings.get( 'location', 'altitude' );
		let planetName = ssettings.get( 'location', 'planet' );
		viewer.setHomePlanet( planetName );
		viewer.setLatLongAlt( lat, longt, alt );

	} );

	ssettings.addListener( 'view', 'zoom', function ( zoom ) {

		API.setTimeUpdateInterval();
		Bands.bands.setZoom( zoom );
		refreshStars(); // To adjust star min radius.
		viewer.setZoom( zoom );

	} );
	ssettings.addListener( 'view', 'baseTimeUpdateInterval', function ( millis ) {

		API.setTimeUpdateInterval( millis );

	} );
	ssettings.addListener( 'information', 'lines', function ( linesOn ) {

		Bands.bands.setVisible( linesOn );

	} );
	ssettings.addListener( 'information', 'directions', function ( markersOn ) {

		viewer.setDirectionTextVisible( markersOn );

	} );

	let oldPlanet = DecoratedPlanet.homePlanet;
	let oldAltitude = ssettings.get( 'location', 'altitude' );
	ssettings.addListener( 'location', 'altitude', function ( newAltitude ) {

		// Check if color update needed.
		if ( oldPlanet != DecoratedPlanet.homePlanet ||
			 ( DecoratedPlanet.homePlanet === planets.earth &&
			   ( oldAltitude < 1.01 || newAltitude < 1.01 ) ) )
			refreshStars();

		oldPlanet = DecoratedPlanet.homePlanet;
		oldAltitude = newAltitude;

	} );
	ssettings.addListener( 'stars', 'starbrightness', refreshStars );
	ssettings.addListener( 'stars', 'colorlevel', refreshStars );
	ssettings.addListener( 'stars', 'restore', refreshStars );

	ssettings.addListener( 'planets', 'sunbrightness',
		function ( val ) {

			pointLight.intensity = val * sunBaseBrightness;


		} );
	ssettings.addListener( 'planets', 'restore',
		function () {

			let brt = ssettings.get( 'planets', 'sunbrightness' );
			pointLight.intensity = brt * sunBaseBrightness;

		} );

	// ssettings.addListener( 'audio', 'noiseHz',
	// 	function ( noiseHz ) {

	// 		let chordSets = API.getPointerChordSets();
	// 		if ( chordSets ) {

	// 			chordSets.stars.setNoiseHz( noiseHz );
	// 			chordSets.planets.setNoiseHz( noiseHz );
	// 			chordSets.ringChord.setNoiseHz( noiseHz );

	// 		}

	// 	} );

	function timeUpdate() {

		HtmlView.setTimeValues();
		refresh();

	}

	// To avoid race condition when rate is updated on time tick.
	// function timeRateUpdate() {

	// 	HtmlView.setTimeRate();

	// }

	ssettings.addListener( 'time', 'realtime', timeUpdate );
	ssettings.addListener( 'time', 'timeset', timeUpdate );
	ssettings.addListener( 'time', 'restore', timeUpdate );

	scheduleRefresh();

}

export {
	init,
	ssettings,
	controls,
	disableMouseEvents,
	getPositionInSolarSystem,
	initialized,
	toggleControlPanel,
};
export {
	setTrueNorth,
	setNoDOC,
	doOrient,
	deviceOrientationHandler,
	orientationChangeHandler,
} from './Orientation.js';
