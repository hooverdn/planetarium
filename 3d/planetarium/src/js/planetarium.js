/*
 * (MIT License)
 * Copyright 2017  Douglas N. Hoover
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

import * as THREE from 'three.js';
import { webgl, getWebGLErrorMessage } from 'Detector';
import {

	ssettings,
	time,
	initValues,
	setLocationValues,
	setPlanetLocations,
	setTimeValues,
	setBoolean,
	setNumber,
	successCallback,
	initOrientation

} from './settingsControl.js';

import Bands from './Bands.js';

import Utils from './Utils.js';
import DecoratedPlanet, {
	j2000obliquity,
	planets,
} from './DecoratedPlanet.js';

import { unit, distance } from './Star.js';
import LabeledStar from './LabeledStar';
import ShadowStar from './ShadowStar.js';

import { constellations, allStars } from './constellations.js';
import ConstellationDisplay from './ConstellationDisplay.js';
import { initContextMenu } from './ContextMenu.js';
import Controls from './controls/Controls.js';

const xaxis = Utils.xaxis;

const radians = Utils.radians;

let disablePPointerEvents = window.disablePPointerEvents;
let disableMouseEvents = window.disableMouseEvents;
let isMobile = window.isMobile;
let isApple = window.isApple;

let settingsElem = null;
let constellationDisplay;

const pos = new THREE.Vector3();
const sph = new THREE.Spherical();

const sun = planets.sun;
const mercury = planets.mercury;
const venus = planets.venus;
const earth = planets.earth;
const moon = planets.moon;
const mars = planets.mars;
const jupiter = planets.jupiter;
const saturn = planets.saturn;
const uranus = planets.uranus;
const neptune = planets.neptune;

const planetMeshes = [
	sun.mesh,
	mercury.mesh,
	venus.mesh,
	earth.mesh,
	mars.mesh,
	jupiter.mesh,
	saturn.mesh,
	uranus.mesh,
	neptune.mesh,
	moon.mesh
];

function isInElem( elem, pageX, pageY ) {

	if ( ! elem ) return false;

	let domRect = elem.getBoundingClientRect();
	return domRect.x <= pageX && pageX <= domRect.x + domRect.width &&
        domRect.y <= pageY && pageY <= domRect.y + domRect.height;

}

let controls = null;
let refreshObj = {};

// once everything is loaded, we run our Three.js stuff.
function init() {

	// Another rough test for "should we request full-screen?"
	// var requestFullScreen = navigator.userAgent.indexOf( 'Mobile' ) >= 0 ||
	//     navigator.userAgent.indexOf( 'Android' ) >= 0;



	// if ( isMobile ) {

	//     // declared at end of contextmenu.js
	//     contextMenu = document.getElementById( 'controls' );
	//     contextMenu.style.width = 'auto';
	//     contextMenu.style.height = 'auto';
	//     contextMenu.style[ 'font-size' ] = '28pt';


	//     if ( isApple ) {

	//         document.getElementById( 'toggleFullScreen' ).style.display = 'none';

	//     }
	// }

	// if ( requestFullScreen && screenfull.enabled ) {

	//     if ( !screenfull.isFullScreen ) {

	//         showFullScreenMenu();

	//     }

	//     // this should be like context menu, but with only
	//     // "set full screen" and "dismiss"
	//     window.addEventListener( 'focus', function ( event ) {

	//         if ( !screenfull.isFullScreen ) {

	//             showFullScreenMenu();
	//         }
	//     });

	// }

	//var useDeviceOrientation = false;
	initValues();
	initOrientation( isMobile, isApple );

	var raycaster = new THREE.Raycaster();
	var mouse = new THREE.Vector2();
	var fov = 60;

	var scene = new THREE.Scene();
	scene.background = new THREE.Color( 0x000000 );
	//var shellRadius = distance * 1.5;//0003; // + 5 * unit;

	var cameraGroup = new THREE.Group();
	cameraGroup.name = 'cameraGroup';
	// To move the camera and the NESW markers together.
	let cameraInnerGroup = new THREE.Group();
	cameraGroup.add( cameraInnerGroup );
	var camera = new THREE.PerspectiveCamera( fov, window.innerWidth / window.innerHeight,
											  0.00001, distance + 10 * unit );
	// We get snapback problems dragging the view if we don't put the
	// camera up a bit (!?)
	camera.position.set( 0, 5 * camera.near, 0 );
	var cameraHelper = new THREE.Object3D();
	cameraHelper.visible = false;
	camera.helper = cameraHelper;
	cameraInnerGroup.add( camera );
	cameraInnerGroup.add( cameraHelper );

	// Create a render and set the size.
	// Use logarithmic depth buffer to fix problem of lines in
	// front of stars or sun.
	var renderer = new THREE.WebGLRenderer(
		{ antialias: true, logarithmicDepthBuffer: true }
	);
	renderer.setClearColor( new THREE.Color( 0x000000, 1.0 ), 0 );
	renderer.setSize( window.innerWidth, window.innerHeight );
	renderer.gammaInput = true;
	renderer.gammaOutput = true;
	renderer.physicallyCorrectLights = true;
	//renderer.shadowMap.enabled = true;
	//renderer.shadowMap.type = THREE.BasicShadowMap;

	var group = new THREE.Group();
	group.name = 'group';
	scene.add( group );
	var infoTextGroup = new THREE.Group();
	infoTextGroup.name = 'infoTextGroup';
	group.add( infoTextGroup );

	var solarSystem = new THREE.Group();
	solarSystem.name = 'solarSystem';
	group.add( solarSystem );
	var planetInfoGroup = new THREE.Group();
	planetInfoGroup.name = 'planetInfoGroup';
	planetInfoGroup.visible = false;
	solarSystem.add( planetInfoGroup );
	var pointLight = new THREE.PointLight(
		0xffffff,
		ssettings.get( 'planets', 'sunbrightness' ),
		distance - unit,
		2
	);
	// pointLight.castShadow = true;
	// pointLight.shadow.mapSize.width = 512; // default 512
	// pointLight.shadow.mapSize.height = 512; // default 512
	// pointLight.shadow.camera.near = camera.near;
	// pointLight.shadow.camera.far = camera.far;//500 * unit;
	scene.add( pointLight );
	// var shadowHelper = new THREE.CameraHelper( pointLight.shadow.camera );
	// scene.add( shadowHelper );
	solarSystem.rotateOnAxis( xaxis, radians( j2000obliquity ) );

	initStars();
	constellationDisplay =
        new ConstellationDisplay( infoTextGroup, planetInfoGroup, camera, renderer );

	// star with short name labels on mobile
	if ( isMobile ) constellationDisplay.nextDisplayMode();
	var unixtime = time.getTime();
	addPlanets( unixtime );
	constellationDisplay.addConstellationLabels( camera.zoom );

	let bands = new Bands( group );
	bands.setVisible( ssettings.get( 'view', 'lines' ) );

	// either do this or put zoom in settings and do the converse assignment
	ssettings.set( 'view', 'zoom', camera.zoom );
	// position camera on earth
	// The extra is to keep rounding errors in position of earth
	// from putting camera underground.

	setHomePlanet( ssettings.get( 'location', 'planet' ) );

	function setHomePlanet( planetName ) {

		let planet = planets[ planetName ];
		let oldHomePlanet = DecoratedPlanet.homePlanet;
		DecoratedPlanet.homePlanet = planet;
		planet.updateRadius();
		planet.updateColor();
		switch ( planet.name ) {

		case 'Earth':
			planets.moon.updateRadius();
			break;

		case 'Moon':
			planets.earth.updateRadius();
			break;

		default:
			break;

		}

		planet.group.add( cameraGroup );
		cameraInnerGroup.position.set(
			0,
			ssettings.get( 'location', 'altitude' ) * planet.eqRadius * 1.001,
			0
		);
		planet.group.updateMatrixWorld();
		if ( oldHomePlanet ) {

			oldHomePlanet.updateRadius();
			oldHomePlanet.updateColor();
			switch ( oldHomePlanet.name ) {

			case 'Earth':
				planets.moon.updateRadius();
				break;

			case 'Moon':
				planets.earth.updateRadius();
				break;

			default:
				break;

			}

		}
		bands.orientBands( planet.northPole.phi, planet.northPole.theta );
		DecoratedPlanet.homePlanet.computeOrbitalPole( unixtime, sph );
		bands.orientEcliptic( sph.phi, sph.theta );
		setCameraPosition();
		camera.updateProjectionMatrix();
		refresh();

	}

	function setLatLong( obj, latitude, longitude ) {

		latitude = Math.PI / 2 - radians( latitude );
		longitude = radians( longitude );

		var euler =
            new THREE.Euler( 0, longitude, - latitude );

		obj.setRotationFromEuler( euler );

	}

	function rotate( obj, elevation, rotation ) {

		var euler =
            new THREE.Euler(
				elevation,
				- rotation + Math.PI / 2,
				0,
				'YXZ'
			);

		// assumes center at origin
		obj.setRotationFromEuler( euler );

	}

	setLatLong( cameraGroup, ssettings.get( 'location', 'latitude' ),
		ssettings.get( 'location', 'longitude' ) );
	rotate( camera,
		radians( ssettings.get( 'view', 'elevation' ) ),
		radians( ssettings.get( 'view', 'rotation' ) ) );
	camera.updateProjectionMatrix();

	controls = new Controls( camera, renderer );

	var options1 = { passive: false };
	//var options = { capture: true, passive: false };

	// add the output of the renderer to the html element
	var webglDiv = document.getElementById( 'WebGL-output' );
	// this helps with iOS
	webglDiv.style.width = '100%';
	webglDiv.style.height = '100%';

	webglDiv.appendChild( renderer.domElement );


	if ( ! disableMouseEvents ) {

		// "options1" is needed for IE.
		document.addEventListener( 'mousedown', onDocumentMouseDown, options1 );
		document.addEventListener( 'mousemove', onDocumentMouseMove, options1 );
		document.addEventListener( 'mouseout', onDocumentMouseOut, options1 );
		document.addEventListener( 'mouseup', onDocumentMouseUp, options1 );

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
	var refreshTurnedOn = true;
	refreshSeries();

	function initStars() {

		const zoom = ssettings.get( 'view', 'zoom' );
		const baseBrightness = ssettings.get( 'stars', 'starbrightness' );
		// what is this 1000 in terms of distance?
		const baseRadius = 1000 * ssettings.get( 'stars', 'starradius' );
		const colorLevel = ssettings.get( 'stars', 'colorlevel' );

		LabeledStar.initStars( zoom, colorLevel, baseBrightness, baseRadius, group );
		ShadowStar.init( camera );

	}

	function updateStars() {

		const zoom = ssettings.get( 'view', 'zoom' );
		const baseBrightness = ssettings.get( 'stars', 'starbrightness' );
		// what is this 1000 in terms of distance?
		const baseRadius = 1000 * ssettings.get( 'stars', 'starradius' );
		const colorLevel = ssettings.get( 'stars', 'colorlevel' );

		LabeledStar.updateStars( zoom, colorLevel, baseBrightness, baseRadius, group );
		constellationDisplay.updateDisplay();

	}


	function addStars() {

		var constell;
		var constellList = [];

		const zoom = ssettings.get( 'view', 'zoom' );
		const baseBrightness = ssettings.get( 'stars', 'starbrightness' );
		// what is this 1000 in terms of distance?
		const baseRadius = 1000 * ssettings.get( 'stars', 'starradius' );
		const colorLevel = ssettings.get( 'stars', 'colorlevel' );

		for ( let idx = 0; idx < allStars.length; idx ++ ) {

			if ( ! allStars[ idx ].star ) {

				let star =
					new LabeledStar(
						allStars[ idx ],
						zoom,
						colorLevel,
						baseBrightness,
						baseRadius
					);
				star.stardata = allStars[ idx ];
				allStars[ idx ] = star;

			} else {

				allStars[ idx ].updateBrightnessAndRadius(
					zoom,
					colorLevel,
					baseBrightness,
					baseRadius
				);

			}

			if ( allStars[ idx ].radius < .01 ) {

				allStars[ idx ].removeFromGroup();

			} else {

				allStars[ idx ].addToGroup( group );

			}

		}

		for ( constell in constellations ) {

			if ( constellations.hasOwnProperty( constell ) ) {

				constellList.push( constell );

			}

		}
		// var stardata = constellations[ constell ].stars;

		// for ( var idx = 0; idx < stardata.length; idx ++ ) {

		// 	if ( ! stardata[ idx ].star ) {

		// 		stardata[ idx ].star =
		// 			new DecoratedStar( stardata[ idx ],
		// 							   zoom,
		// 							   colorLevel,
		// 							   baseBrightness,
		// 							   baseRadius
		// 							 );
		// 		stardata[ idx ].star.stardata = stardata[ idx ];
		// 		constellationDisplay.addLabelsToStar( stardata[ idx ].star );

		// 	} else {

		// 		stardata[ idx ].star.updateBrightnessAndRadius(
		// 			zoom,
		// 			colorLevel,
		// 			baseBrightness,
		// 			baseRadius
		// 		);

		// 	}

		// 	if ( stardata[ idx ].star.radius < .01 ) {

		// 		stardata[ idx ].star.removeFromGroup();

		// 	} else {

		// 		stardata[ idx ].star.addToGroup( group );

		// 	}

		// }

		// 	}

		// }

		var constellIdx = 0;
		constellationDisplay.setUpDirection();
		function addConstellLabel() {

			const zoom = ssettings.get( 'view', 'zoom' );
			var constell = constellList[ constellIdx ++ ];
			var stardata = constellations[ constell ].stars;

			for ( var idx = 0; idx < stardata.length; idx ++ ) {

				let star = allStars[ stardata[ idx ] ].star;

				// we can't do this till all the stars have been created;
				// only label stars that appear
				if ( star.mesh ) {

					constellationDisplay.tryAddStarLabels( star, zoom );

				}

			}
			if ( constellIdx < constellList.length ) {

				setTimeout( addConstellLabel, 1 );
				render();

			}

		}
		setTimeout( addConstellLabel, 1 );

	}

	function refreshPlanetLabels() {

		// constellationDisplay.setUpDirection();

		// constellationDisplay.tryAddPlanetLabel( mercury );
		// constellationDisplay.tryAddPlanetLabel( venus );
		// constellationDisplay.tryAddPlanetLabel( mars );
		// constellationDisplay.tryAddPlanetLabel( jupiter );
		// constellationDisplay.tryAddPlanetLabel( saturn );
		// constellationDisplay.tryAddPlanetLabel( uranus );
		// constellationDisplay.tryAddPlanetLabel( neptune );

	}

	function refreshStarLabels() {

		constellationDisplay.updateDisplay();
		// for ( let constell in constellations ) {

		// 	if ( constellations.hasOwnProperty( constell ) ) {

		// 		//if ( constell === 'Lyr' ) {

		// 		var constellation = constellations[ constell ];
		// 		constellationDisplay.orientConstellationLabels( constellation, camera.zoom );

		// 	}

		// }

		// for ( var idx = 0; idx < allStars.length; idx ++ ) {

		// 	let star = allStars[ idx ].star;

		// 	// we can't do this till all the stars have been created;
		// 	// only label stars that appear
		// 	if ( star.mesh ) {

		// 		constellationDisplay.orientStarLabels( star, camera.zoom );

		// 	}

		// }

	}


	function addPlanets( unixtime ) {

		let homePlanet = DecoratedPlanet.homePlanet;

		for ( let planetName in planets ) {

			let planet = planets[ planetName ];

			planet.setParent( solarSystem );
			if ( planet !== sun && planet !== homePlanet &&
				 ! ( planet === moon && homePlanet === earth ) ) {

				//constellationDisplay.addLabelToPlanet( planet );

			}

		}

		refreshPlanets( unixtime );

	}


	function refreshPlanets( unixtime ) {

		unixtime = unixtime || time.getTime();

		// planets
		mercury.updatePositionAndRotation( unixtime );
		venus.updatePositionAndRotation( unixtime );
		earth.updatePositionAndRotation( unixtime );
		moon.updatePositionAndRotation( unixtime );
		mars.updatePositionAndRotation( unixtime );
		jupiter.updatePositionAndRotation( unixtime );
		saturn.updatePositionAndRotation( unixtime );
		uranus.updatePositionAndRotation( unixtime );
		neptune.updatePositionAndRotation( unixtime );

		if ( ! isMobile ) {

			getPositionInSolarSystem( camera, pos );
			setPlanetLocations( unixtime, pos, DecoratedPlanet.homePlanet );

		}

	}

	function redraw() {

		// only remove existing stars on case-by-case basis
		updateStars();
		var unixtime = time.getTime();
		redrawPlanets( unixtime );

		setCameraPosition();

	}

	function getPositionInSolarSystem( obj, local = new THREE.Vector3() ) {

		obj.parent.updateMatrixWorld();
		obj.getWorldPosition( local );

		solarSystem.updateMatrixWorld();
		solarSystem.worldToLocal( local );

		return local;

	}

	/**
     *  Set position of group so camera is still on earth, and
     *  update camera position to take account of rotation of
     *  earth.
     */
	function setCameraPosition() {

		setLatLong( cameraGroup, ssettings.get( 'location', 'latitude' ),
			ssettings.get( 'location', 'longitude' ) );

	}

	function render() {

		renderer.render( scene, camera );

	}

	function refresh() {

		if ( ! ( isMobile && disablePPointerEvents ) ) {

			var timeNow = time.getTime();
			refreshPlanets( timeNow );
			refreshPlanetLabels();
			refreshStarLabels();
			render();

		}

	}
	refreshObj.refresh = refresh;

	function refreshSeries() {

		if ( document.hidden ) {

			refreshTurnedOn = false;

		}

		if ( refreshTurnedOn ) {

			// XXX Restore!!
			var timeNow = time.getTime();
			ssettings.set( 'time', 'timeset', timeNow );
			// setting time will trigger a refresh
			setTimeout( refreshSeries, 5000 / camera.zoom );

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
	//loadMilkyWayTexture();

	// var shellMesh;
	// function loadMilkyWayTexture() {
	//     // var loader = new THREE.TextureLoader();
	//     // //var image = 'images/2000px-MessierStarChart.svg.png';
	//     // var image = 'images/MilkyWayRev.png';
	//     // var texture = loader.load( image, function (texture) {
	//     //     if (texture) {
	//     //         render();
	//     //     }
	//     // } );

	//     var shellGeom =
	//         new THREE.SphereBufferGeometry(shellRadius, 180, 180);
	//     var shellMaterial =
	//         new THREE.MeshBasicMaterial({
	//             //map: texture,
	//             color: 0x000000,
	//             transparent: true,
	//             opacity: 0.0,
	//             side: THREE.BackSide,
	//         });
	//     shellMesh = new THREE.Mesh(shellGeom, shellMaterial);
	//     shellMesh.rotateOnAxis(yaxis, Math.PI);
	//     scene.add(shellMesh);
	//     cameraControl.shellMesh = shellMesh;

	// }


	function loadFont() {

		var loader = new THREE.FontLoader();
		loader.load( 'js/three.js/fonts/helvetiker_regular.typeface.json',
			function ( font ) {

				if ( font ) {

					redraw();
					displayText( font );

				}

			} );

	}

	function displayText( font ) {

		var material = new THREE.MeshBasicMaterial( {
			color: 0x444444,
			transparent: true,
			opacity: 0.5,
		} );

		// Zenith marker
		// var tgPlus = new THREE.TextGeometry( '+', {
		//     font: font,
		//     size: 0.15,
		//     height: 0.1,
		// });
		// var tmPlus = new THREE.Mesh(tgPlus, material);
		// var bBox = new THREE.Box3().setFromObject( tmPlus );
		// console.log( 'zenith bbox ' + JSON.stringify( bBox ) );
		// tmPlus.position.x = - 0.5 * ( bBox.max.x - bBox.min.x );
		// tmPlus.position.y = 5;
		// tmPlus.position.z = - 0.5 * ( bBox.max.z - bBox.min.z );
		// tmPlus.lookAt(camera.position);
		// cameraInnerGroup.add(tmPlus);

		var tgE = new THREE.TextGeometry( 'E', {
			font: font,
			size: 0.1,
			height: 0.1
		} );
		var tmE = new THREE.Mesh( tgE, material );
		tmE.position.x = - 0.035;
		tmE.position.y = 0;
		tmE.position.z = - 5;
		tmE.lookAt( camera.position );
		cameraInnerGroup.add( tmE );

		var tgN = new THREE.TextGeometry( 'N', {
			font: font,
			size: 0.1,
			height: 0.1
		} );
		var tmN = new THREE.Mesh( tgN, material );
		tmN.position.x = - 5;
		tmN.position.y = 0;
		tmN.position.z = 0.04;
		tmN.lookAt( camera.position );
		cameraInnerGroup.add( tmN );

		var tgW = new THREE.TextGeometry( 'W', {
			font: font,
			size: 0.1,
			height: 0.1
		} );
		var tmW = new THREE.Mesh( tgW, material );
		tmW.position.x = 0.055;
		tmW.position.y = 0;
		tmW.position.z = 5;
		tmW.lookAt( camera.position );
		cameraInnerGroup.add( tmW );

		var tgS = new THREE.TextGeometry( 'S', {
			font: font,
			size: 0.1,
			height: 0.1
		} );
		var tmS = new THREE.Mesh( tgS, material );
		tmS.position.x = 5;
		tmS.position.y = 0;
		tmS.position.z = - 0.03;
		tmS.lookAt( camera.position );
		cameraInnerGroup.add( tmS );

		var nameGeom = new THREE.TextGeometry(
			'\u0394\u039F\u0393\u039F\u03A5\u039B\u0397\u03A3', {
				font: font,
				size: 0.065,
				height: 0.03
			} );
		var nameMesh = new THREE.Mesh( nameGeom, material );
		nameMesh.position.x = - 0.22;
		nameMesh.position.y = - 0.15;
		nameMesh.position.z = - 5;
		nameMesh.lookAt( camera.position );
		cameraInnerGroup.add( nameMesh );

		render();

	}

	function onWindowResize() {

		camera.aspect = window.innerWidth / window.innerHeight;
		camera.updateProjectionMatrix();

		renderer.setSize( window.innerWidth, window.innerHeight );

		render();

	}

	var downX = 0;
	var downY = 0;
	function onDocumentMouseDown( event ) {

		if ( disablePPointerEvents || event.button !== 0 ) return;

		if ( event.button == 0 && event.buttons == 1 ) {

			// &&
			//( !contextMenu || !contextMenu.menuOn() ) ) {

			downX = event.clientX;
			downY = event.clientY;

		}

	}


	function onDocumentTouchStart( event ) {

		if ( disablePPointerEvents ) return;
		event.preventDefault();

		var touches = event.changedTouches || event.touches;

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

	function onDocumentMouseMove( event ) {

		if ( disablePPointerEvents || event.button !== 0 ) return;

		var rect = renderer.domElement.getBoundingClientRect();
		mouse.x = ( ( event.clientX - rect.left ) / rect.width ) * 2 - 1;
		mouse.y = - ( ( event.clientY - rect.top ) / rect.height ) * 2 + 1;

		raycaster.setFromCamera( mouse, camera );

		let msg = document.getElementById( 'msg' );
		if ( msg === null ) return; // nothing to do

		msg.innerHTML = '';

		var displayed = {};

		var intersections = raycaster.intersectObjects( planetMeshes );
		var unixtime = time.getTime();
		if ( intersections.length > 0 ) {

			getPositionInSolarSystem( camera, pos );

		}
		for ( var idx = 0; idx < intersections.length; idx ++ ) {

			if ( ! displayed[ intersections[ idx ] ] ) {

				var planet = intersections[ idx ].object.planet;
				var text = planet.getDataString( unixtime, pos );

				if ( msg.innerHTML != '' ) {

					msg.innerHTML += '<br>';

				}
				msg.innerHTML += text;
				// for debugging: + ' ' +  intersections[idx].distance;

				displayed[ intersections[ idx ] ] = true;

			}

		}

		intersections = raycaster.intersectObjects( group.children );

		for ( var idx = 0; idx < intersections.length; idx ++ ) {

			if ( ! displayed[ intersections[ idx ] ] &&
                intersections[ idx ].object.star ) {

				if ( msg.innerHTML != '' ) {

					msg.innerHTML += '<br>';

				}
				msg.innerHTML += intersections[ idx ].object.star.getDataString();
				// for debugging:  + ' ' +  intersections[idx].distance;
				displayed[ intersections[ idx ] ] = true;

				// for debugging:
				// } else {
				//     if (msg.innerHTML != '') {
				//         msg.innerHTML += '<br>';
				//     }
				//     //msg.innerHTML += "other object " + intersections[idx].distance;

			}

		}

		if ( msg.innerHTML != '' ) {

			var msgWidth = msg.offsetWidth + 4;
			var msgHeight = msg.offsetHeight + 4;

			if ( window.innerWidth - ( event.clientX + 0 ) < msgWidth ) {

				msg.style.left = ( window.innerWidth - msgWidth ) + 'px';

			} else {

				msg.style.left = ( event.clientX + 8 ) + 'px';

			}
			if ( window.innerHeight - ( event.clientY + 16 ) < msgHeight ) {

				msg.style.top = ( window.innerHeight - msgHeight ) + 'px';

			} else {

				msg.style.top = ( event.clientY + 16 ) + 'px';

			}
			msg.style.opacity = 0.8;
			msg.style.display = '';

		} else {

			msg.style.display = 'none';

		}

	}

	function onDocumentMouseOut() {

		let msg = document.getElementById( 'msg' );
		if ( msg === null ) return;
		msg.style.display = 'none';

	}

	function onDocumentMouseUp( event ) {

		if ( disablePPointerEvents || event.button !== 0 ) return;
		mouseUp( event.clientX, event.clientY );

	}

	function onDocumentTouchMove( ev ) {

		if ( disablePPointerEvents ) return;

		var touches = ev.changedTouches || ev.touches;

		if ( touches.length === 1 &&
             isInElem( settingsElem, touches[ 0 ].pageX, touches[ 0 ].pageY ) ) {

			return;

		}

	}


	function onDocumentTouchEnd( event ) {

		if ( disablePPointerEvents ) return;

		var touches = event.changedTouches || event.touches;

		switch ( touches.length ) {

		case 1:

			if ( isInElem( settingsElem, touches[ 0 ].pageX, touches[ 0 ].pageY ) )
				return;
			mouseUp( touches[ 0 ].pageX,
				touches[ 0 ].pageY );
			break;

		default:
			break;

		}

	}

	function mouseUp( posX, posY ) {

		var dist = Math.sqrt(
			( downX - posX ) * ( downX - posX ) +
                ( downY - posY ) * ( downY - posY )
		);

		if ( dist < 10 ) {

			constellationDisplay.nextDisplayMode();
			refresh();

		} else {

			refresh();

		}

	}

	initContextMenu(

		function () {

			controls.disable();
			disablePPointerEvents = true;

		},
		function () {

			controls.enable();
			disablePPointerEvents = false;

		}
	);

	ssettings.addListener( 'location', 'planet', function () {

		setHomePlanet( ssettings.get( 'location', 'planet' ) );

	} );
	ssettings.addListener( 'location', 'latitude', function ( e ) {

		setLatLong( cameraGroup, e, ssettings.get( 'location', 'longitude' ) );
		camera.updateProjectionMatrix();
		refresh();

	} );
	ssettings.addListener( 'location', 'longitude', function ( e ) {

		setLatLong( cameraGroup, ssettings.get( 'location', 'latitude' ), e );
		camera.updateProjectionMatrix();
		refresh();

	} );
	ssettings.addListener( 'location', 'altitude', function ( val ) {

		setNumber( 'location', 'altitude', val );
		let planet = DecoratedPlanet.homePlanet;
		if ( planet ) {

			cameraInnerGroup.position.set(
				0,
				val * planet.eqRadius * 1.001,
				0
			);

		}
		refresh();

	} );
	ssettings.addListener( 'location', 'restore', function ( /* e */ ) {

		setLatLong( cameraGroup,
			ssettings.get( 'location', 'latitude' ),
			ssettings.get( 'location', 'longitude' ) );
		camera.updateProjectionMatrix();
		refresh();

	} );
	ssettings.addListener( 'view', 'elevation', function ( elev ) {

		setNumber( 'view', 'elevation', elev );
		rotate( camera,
			radians( elev ),
			radians( ssettings.get( 'view', 'rotation' ) ) );
		refresh();

	} );
	ssettings.addListener( 'view', 'rotation', function ( rot ) {

		setNumber( 'view', 'rotation', rot );
		rotate( camera,
			radians( ssettings.get( 'view', 'elevation' ) ),
			radians( rot ) );
		refresh();

	} );
	ssettings.addListener( 'view', 'zoom', function ( val ) {

		setNumber( 'view', 'zoom', val );
		camera.zoom = val;
		camera.updateProjectionMatrix();
		bands.setZoom( val );
		//redraw();
		//render();
		refresh();

	} );
	ssettings.addListener( 'view', 'lines', function ( val ) {

		setBoolean( 'view', 'lines', val );
		bands.setVisible( val );
		render();

	} );
	ssettings.addListener( 'view', 'restore', function () {

		rotate( camera,
			radians( ssettings.get( 'view', 'elevation' ) ),
			radians( ssettings.get( 'view', 'rotation' ) ) );
		bands.setVisible( ssettings.get( 'view', 'lines' ) );

		camera.zoom = ssettings.get( 'view', 'zoom' );
		camera.updateProjectionMatrix();
		//redraw();
		render();

	} );

	function redrawStars() {

		updateStars();
		render();

	}
	ssettings.addListener( 'view', 'zoom', redrawStars );
	ssettings.addListener( 'stars', 'starradius', redrawStars );
	ssettings.addListener( 'stars', 'starbrightness', redrawStars );
	ssettings.addListener( 'stars', 'colorlevel', redrawStars );
	ssettings.addListener( 'stars', 'restore', redrawStars );

	function redrawPlanets() {

		sun.updateRadius();
		mercury.updateRadius();
		venus.updateRadius();
		earth.updateRadius();
		moon.updateRadius();
		mars.updateRadius();
		jupiter.updateRadius();
		saturn.updateRadius();
		uranus.updateRadius();
		neptune.updateRadius();
		refreshPlanets();
		render();

	}
	function updatePlanetColor() {

		sun.updateColor();
		mercury.updateColor();
		venus.updateColor();
		earth.updateColor();
		moon.updateColor();
		mars.updateColor();
		jupiter.updateColor();
		saturn.updateColor();
		uranus.updateColor();
		neptune.updateColor();
		refreshPlanets();
		render();

	}

	ssettings.addListener( 'planets', 'planetmag', redrawPlanets );
	ssettings.addListener( 'planets', 'planetcolor', updatePlanetColor );
	ssettings.addListener( 'planets', 'sunmoonmag', redrawPlanets );
	ssettings.addListener( 'planets', 'sunbrightness',
		function ( val ) {

			pointLight.intensity = val;
			refresh();

		} );
	ssettings.addListener( 'planets', 'restore', redrawPlanets );

	function timeUpdate() {

		setTimeValues(); refresh();

	}
	ssettings.addListener( 'time', 'realtime', timeUpdate );
	ssettings.addListener( 'time', 'rate', timeUpdate );
	ssettings.addListener( 'time', 'timeset', timeUpdate );
	ssettings.addListener( 'time', 'restore', timeUpdate );

}

if ( webgl ) {

	window.onload = init;

} else {

	window.onload = function () {

		var warning = getWebGLErrorMessage();
		document.getElementById( 'WebGL-output' ).appendChild( warning );

	};

}

export {
	init,
	ssettings,
	setLocationValues,
	controls,
	successCallback,
	initOrientation,
	refreshObj,
};
