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
	setPlanetLocations,
	setTimeValues,
	setNumber,
	initOrientation

} from './settingsControl.js';

import Utils from './Utils.js';
import {
	j2000obliquity,
	sun, mercury, venus, earth, mars, jupiter, saturn, uranus, neptune, moon
} from './DecoratedPlanet.js';

import { unit, distance } from './Star.js';
import DecoratedStar from './DecoratedStar';

import { constellations } from './constellations.js';
import ConstellationDisplay from './ConstellationDisplay.js';
import CameraControl from './CameraControl.js';
import { initContextMenu } from './ContextMenu.js';

import ZoomControl from './ZoomControl.js';

const xaxis = Utils.xaxis;
const yaxis = Utils.yaxis;
const zaxis = Utils.zaxis;

const radians = Utils.radians;

let disablePPointerEvents = window.disablePPointerEvents;
let disableMouseEvents = window.disableMouseEvents;
let isMobile = window.isMobile;
let isApple = window.isApple;

let settingsElem = null;
let cameraControl = null;
let zoomControl;
let constellationDisplay;
let refresh = null;
let pos = new THREE.Vector3();

let planetMeshes = [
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
	var bands = [];
	var bandsShowing = false;
	var fov = 60;

	var scene = new THREE.Scene();
	scene.background = new THREE.Color( 0x000000 );
	//var shellRadius = distance * 1.5;//0003; // + 5 * unit;

	var cameraGroup = new THREE.Group();
	cameraGroup.name = 'cameraGroup';
	var camera = new THREE.PerspectiveCamera( fov, window.innerWidth / window.innerHeight,
		0.0001, distance + 10 * unit );
	var cameraHelper = new THREE.Object3D();
	cameraHelper.visible = false;
	camera.helper = cameraHelper;
	cameraGroup.add( camera );
	cameraGroup.add( cameraHelper );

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
	var pointLight = new THREE.PointLight( 0xffffff,
		ssettings.get( 'planets', 'sunbrightness' ),
		distance - unit,
		2 );
	solarSystem.add( pointLight );

	solarSystem.rotateOnAxis( xaxis, radians( j2000obliquity ) );

	constellationDisplay =
        new ConstellationDisplay( infoTextGroup, planetInfoGroup, camera, renderer );

	// star with short name labels on mobile
	if ( isMobile ) constellationDisplay.nextDisplayMode();
	var unixtime = time.getTime();
	addPlanets( unixtime );
	addStars();
	constellationDisplay.addConstellationLabels();

	createBands();
	if ( ssettings.get( 'view', 'lines' ) ) {

		addBands();

	}

	// either do this or put zoom in settings and do the converse assignment
	ssettings.set( 'view', 'zoom', camera.zoom );
	// position camera on earth
	// The extra is to keep rounding errors in position of earth
	// from putting camera underground.
	earth.group.add( cameraGroup );
	camera.position.y = earth.radius * unit + 0.0005;
	setCameraPosition( unixtime );
	camera.updateProjectionMatrix();
	earth.group.updateMatrixWorld();

	function setLatLong( obj, latitude, longitude ) {

		latitude = Math.PI / 2 - radians( latitude );
		longitude = radians( longitude );

		var euler =
            new THREE.Euler( 0, longitude, - latitude );

		obj.setRotationFromEuler( euler );

	}

	function rotate( obj, elevation, rotation ) {

		var euler =
            new THREE.Euler( elevation,
				- rotation + Math.PI / 2,
				0,
				'YXZ' );

		// assumes center at origin
		obj.setRotationFromEuler( euler );

	}

	setLatLong( cameraGroup, ssettings.get( 'location', 'latitude' ),
		ssettings.get( 'location', 'longitude' ) );
	rotate( camera,
		radians( ssettings.get( 'view', 'elevation' ) ),
		radians( ssettings.get( 'view', 'rotation' ) ) );
	camera.updateProjectionMatrix();

	cameraControl = new CameraControl( camera, renderer );

	cameraControl.startCallback = function () {

		var angles = {};
		angles.elevation = ssettings.get( 'view', 'elevation' );
		angles.rotation = ssettings.get( 'view', 'rotation' );
		return angles;

	};

	cameraControl.changeCallback = function ( elevation, rotation ) {

		if ( elevation > 89 ) {

			elevation = 89;

		} else if ( elevation < 0 ) {

			elevation = 0;

		} else {

			elevation = Math.round( elevation * 10 ) / 10;

		}
		rotation = ( Math.round( rotation * 10 ) / 10 );
		if ( rotation > 180 ) {

			rotation -= 360;

		} else if ( rotation < - 180 ) {

			rotation += 360;

		}
		ssettings.set( 'view', 'elevation', elevation );
		ssettings.set( 'view', 'rotation', rotation );

		setNumber( 'view', 'elevation' );
		setNumber( 'view', 'rotation' );

	};

	zoomControl = new ZoomControl( renderer.domElement );

	zoomControl.zoomCallback = function ( scale ) {

		var zoom = scale * ssettings.get( 'view', 'zoom' );
		zoom = Math.max( Math.min( zoom, 10 ), 0.5 );
		setNumber( 'view', 'zoom', zoom );
		ssettings.set( 'view', 'zoom', zoom );

	};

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


	function addStars() {

		var constell;
		var constellList = [];

		const zoom = ssettings.get( 'view', 'zoom' );
		const baseBrightness = ssettings.get( 'stars', 'starbrightness' );
		const baseRadius = ssettings.get( 'stars', 'starradius' );
		const colorLevel = ssettings.get( 'stars', 'colorlevel' );

		for ( constell in constellations ) {

			if ( constellations.hasOwnProperty( constell ) ) {

				constellList.push( constell );
				var stardata = constellations[ constell ].stars;

				for ( var idx = 0; idx < stardata.length; idx ++ ) {

					if ( ! stardata[ idx ].star ) {

						stardata[ idx ].star =
							new DecoratedStar( stardata[ idx ],
											   zoom,
											   colorLevel,
											   baseBrightness,
											   baseRadius
											 );
						stardata[ idx ].star.stardata = stardata[ idx ];
						constellationDisplay.addLabelsToStar( stardata[ idx ].star );

					} else {

						stardata[ idx ].star.updateBrightnessAndRadius(
							zoom,
							colorLevel,
							baseBrightness,
							baseRadius
						);

					}

					if ( stardata[ idx ].star.radius < .01 ) {

						stardata[ idx ].star.removeFromGroup();

					} else {

						stardata[ idx ].star.addToGroup( group );

					}

				}

			}

		}

		var constellIdx = 0;
		constellationDisplay.setUpDirection();
		function addConstellLabel() {

			var constell = constellList[ constellIdx ++ ];
			var stardata = constellations[ constell ].stars;

			for ( var idx = 0; idx < stardata.length; idx ++ ) {

				let star = stardata[ idx ].star;

				// we can't do this till all the stars have been created;
				// only label stars that appear
				if ( star.mesh ) {

					constellationDisplay.tryAddStarLabels( star );

				}

			}
			if ( idx < constellList.length ) {

				setTimeout( addConstellLabel, 1 );
				render();

			}

		}
		setTimeout( addConstellLabel, 1 );

	}

	function refreshPlanetLabels() {

		constellationDisplay.setUpDirection();

		constellationDisplay.tryAddPlanetLabel( mercury );
		constellationDisplay.tryAddPlanetLabel( venus );
		constellationDisplay.tryAddPlanetLabel( mars );
		constellationDisplay.tryAddPlanetLabel( jupiter );
		constellationDisplay.tryAddPlanetLabel( saturn );
		constellationDisplay.tryAddPlanetLabel( uranus );
		constellationDisplay.tryAddPlanetLabel( neptune );

	}

	function refreshStarLabels() {

		for ( let constell in constellations ) {

			if ( constellations.hasOwnProperty( constell ) ) {

				//if ( constell === 'Lyr' ) {

				var constellation = constellations[ constell ];
				constellationDisplay.orientConstellationLabels( constellation );
				var stardata = constellation.stars;

				for ( var idx = 0; idx < stardata.length; idx ++ ) {

					let star = stardata[ idx ].star;

					// we can't do this till all the stars have been created;
					// only label stars that appear
					if ( star.mesh ) {

						constellationDisplay.orientStarLabels( star );

					}

				}

			}

		}

	}


	function addPlanets( unixtime ) {

		sun.setParent( solarSystem );

		mercury.setParent( solarSystem );
		constellationDisplay.addLabelToPlanet( mercury );

		venus.setParent( solarSystem );
		constellationDisplay.addLabelToPlanet( venus );

		earth.setParent( solarSystem );
		earth.mesh.material.emissive = new THREE.Color( 0x010101 );
		earth.mesh.material.emissiveIntensity = 1;
		earth.mesh.material.side = THREE.FrontSide;

		moon.setParent( solarSystem );
		moon.mesh.material.emissive = new THREE.Color( 0x010101 );
		moon.mesh.material.emissiveIntensity = 1;

		mars.setParent( solarSystem );
		constellationDisplay.addLabelToPlanet( mars );

		jupiter.setParent( solarSystem );
		constellationDisplay.addLabelToPlanet( jupiter );

		saturn.setParent( solarSystem );
		constellationDisplay.addLabelToPlanet( saturn );

		uranus.setParent( solarSystem );
		constellationDisplay.addLabelToPlanet( uranus );

		neptune.setParent( solarSystem );
		constellationDisplay.addLabelToPlanet( neptune );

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
			setPlanetLocations( unixtime, pos );

		}

	}

	function redraw() {

		// only remove existing stars on case-by-case basis
		addStars();
		var unixtime = time.getTime();
		redrawPlanets( unixtime );

		setCameraPosition( unixtime );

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


	function createBands() {

		var bandMaterial = new THREE.MeshBasicMaterial( {
			color: 0x080808,
			transparent: false,
			side: THREE.BackSide,
		} );
		var specialBandMaterial = new THREE.MeshBasicMaterial( {
			color: 0x111100,
			transparent: false,
			side: THREE.BackSide,
		} );

		var radius = distance * 1.2;

		// lines of longitude
		// 0 and 180 degrees
		createBand( radius, zaxis.clone(), specialBandMaterial );

		var axis = null;
		for ( var idx = 15; idx < 180; idx += 15 ) {

			axis = zaxis.clone().applyAxisAngle( yaxis, idx * Math.PI / 180 );
			createBand( radius, axis, bandMaterial );

		}

		// lines of latitude
		for ( var idx = 1; idx < 18; idx ++ ) {

			var phi = idx * Math.PI / 18;
			createBand( radius * Math.sin( phi ), yaxis,
				idx == 9 ? specialBandMaterial : bandMaterial,
				new THREE.Vector3( 0, radius * Math.cos( phi ), 0 ) );

		}

		// ecliptic
		var eclipticMaterial = new THREE.MeshBasicMaterial( {
			color: 0x110011,
			transparent: false,
			side: THREE.BackSide,
		} );
		var eclipticMesh = createBand( radius, yaxis, eclipticMaterial );
		eclipticMesh.rotateOnAxis( xaxis, radians( j2000obliquity ) );

	}

	function createBand( radius, axis, material, position ) {

		var p1 = axis.clone().multiplyScalar( - .3 * unit );
		var p2 = axis.clone().multiplyScalar( .3 * unit );

		var tubeGeom = new THREE.TubeBufferGeometry(
			new THREE.LineCurve3( p1, p2 ),
			1, radius, 64
		);
		var mesh = new THREE.Mesh( tubeGeom, material );
		if ( position ) {

			mesh.position.set( position.x, position.y, position.z );

		}
		bands.push( mesh );
		return mesh;

	}

	function addBands() {

		if ( ! bandsShowing ) {

			for ( var idx = 0; idx < bands.length; idx ++ ) {

				group.add( bands[ idx ] );

			}
			bandsShowing = true;

		}

	}

	function removeBands() {

		if ( bandsShowing ) {

			for ( var idx = 0; idx < bands.length; idx ++ ) {

				group.remove( bands[ idx ] );

			}
			bandsShowing = false;

		}

	}

	function render() {

		renderer.render( scene, camera );

	}

	refresh = function () {

		if ( ! ( isMobile && disablePPointerEvents ) ) {

			var timeNow = time.getTime();
			refreshPlanets( timeNow );
			refreshPlanetLabels();
			refreshStarLabels();
			render();

		}

	};

	function refreshSeries() {

		if ( document.hidden ) {

			refreshTurnedOn = false;

		}

		if ( refreshTurnedOn ) {

			// XXX Restore!!
			var timeNow = time.getTime();
			ssettings.set( 'time', 'timeset', timeNow );
			// setting time will trigger a refresh
			setTimeout( refreshSeries, 15000 );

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

	loadEarthTexture();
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

	function loadEarthTexture() {

		var loader = new THREE.TextureLoader();
		loader.load( 'js/three.js/textures/land_ocean_ice_cloud_2048.jpg',
			function ( texture ) {

				earth.mesh.material.map = texture;
				earth.mesh.material.needsUpdate = true;
				//earth.mesh.material.overdraw = 0.5;
				render();

			} );
		// need to rotate moon to face earth else this won't look right
		// loader.load('EarthAndMoon3D/EarthAndMoon3D/moon_color.jpg',
		//             function (texture) {
		//                 moon.mesh.material.map = texture;
		//                 moon.mesh.material.needsUpdate = true;
		//                 //earth.mesh.material.overdraw = 0.5;
		//                 render();
		//             });

	}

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
		var height = earth.radius * unit;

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
		// tmPlus.position.y = height + 5;
		// tmPlus.position.z = - 0.5 * ( bBox.max.z - bBox.min.z );
		// tmPlus.lookAt(camera.position);
		// cameraGroup.add(tmPlus);

		var tgE = new THREE.TextGeometry( 'E', {
			font: font,
			size: 0.1,
			height: 0.1
		} );
		var tmE = new THREE.Mesh( tgE, material );
		tmE.position.x = 0;
		tmE.position.y = height;
		tmE.position.z = - 5;
		tmE.lookAt( camera.position );
		cameraGroup.add( tmE );

		var tgN = new THREE.TextGeometry( 'N', {
			font: font,
			size: 0.1,
			height: 0.1
		} );
		var tmN = new THREE.Mesh( tgN, material );
		tmN.position.x = - 5;
		tmN.position.y = height;
		tmN.position.z = 0;
		tmN.lookAt( camera.position );
		cameraGroup.add( tmN );

		var tgW = new THREE.TextGeometry( 'W', {
			font: font,
			size: 0.1,
			height: 0.1
		} );
		var tmW = new THREE.Mesh( tgW, material );
		tmW.position.x = 0;
		tmW.position.y = height;
		tmW.position.z = 5;
		tmW.lookAt( camera.position );
		cameraGroup.add( tmW );

		var tgS = new THREE.TextGeometry( 'S', {
			font: font,
			size: 0.1,
			height: 0.1
		} );
		var tmS = new THREE.Mesh( tgS, material );
		tmS.position.x = 5;
		tmS.position.y = height;
		tmS.position.z = 0;
		tmS.lookAt( camera.position );
		cameraGroup.add( tmS );

		var nameGeom = new THREE.TextGeometry(
			'\u0394\u039F\u0393\u039F\u03A5\u039B\u0397\u03A3', {
				font: font,
				size: 0.065,
				height: 0.03
			} );
		var nameMesh = new THREE.Mesh( nameGeom, material );
		nameMesh.position.x = - 0.22;
		nameMesh.position.y = height * 0.66;
		nameMesh.position.z = - 5;
		nameMesh.lookAt( camera.position );
		cameraGroup.add( nameMesh );

		render();

	}

	function onWindowResize() {

		camera.aspect = window.innerWidth / window.innerHeight;
		camera.updateProjectionMatrix();

		renderer.setSize( window.innerWidth, window.innerHeight );

		cameraControl.handleResize();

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

		} else {

			msg.style.opacity = 0;

		}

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

		}

	}

	initContextMenu(

		function () {

			cameraControl.disable();
			disablePPointerEvents = true;

		},
		function () {

			cameraControl.enable();
			disablePPointerEvents = false;

		}
	);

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
	ssettings.addListener( 'location', 'restore', function ( /* e */ ) {

		setLatLong( cameraGroup,
			ssettings.get( 'location', 'latitude' ),
			ssettings.get( 'location', 'longitude' ) );
		camera.updateProjectionMatrix();
		refresh();

	} );
	ssettings.addListener( 'view', 'elevation', function ( elev ) {

		rotate( camera,
			radians( elev ),
			radians( ssettings.get( 'view', 'rotation' ) ) );
		refresh();

	} );
	ssettings.addListener( 'view', 'rotation', function ( rot ) {

		rotate( camera,
			radians( ssettings.get( 'view', 'elevation' ) ),
			radians( rot ) );
		refresh();

	} );
	ssettings.addListener( 'view', 'zoom', function ( val ) {

		camera.zoom = val;
		camera.updateProjectionMatrix();
		//redraw();
		//render();
		refresh();

	} );
	ssettings.addListener( 'view', 'lines', function ( val ) {

		if ( val ) {

			addBands();

		} else {

			removeBands();

		}
		render();

	} );
	ssettings.addListener( 'view', 'restore', function () {

		rotate( camera,
			radians( ssettings.get( 'view', 'elevation' ) ),
			radians( ssettings.get( 'view', 'rotation' ) ) );
		if ( ssettings.get( 'view', 'lines' ) ) {

			addBands();

		} else {

			removeBands();

		}
		camera.zoom = ssettings.get( 'view', 'zoom' );
		camera.updateProjectionMatrix();
		//redraw();
		render();

	} );

	function redrawStars() {

		addStars();
		render();

	}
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
	ssettings.addListener( 'planets', 'planetmag', redrawPlanets );
	ssettings.addListener( 'planets', 'planetcolor', redrawPlanets );
	ssettings.addListener( 'planets', 'sunmoonmag', redrawPlanets );
	ssettings.addListener( 'planets', 'sunbrightness',
		function ( val ) {

			pointLight.intensity = val;
			refresh();

		} );
	ssettings.addListener( 'planets', 'restore', redrawPlanets );

	function timeUpdate() {

		setTimeValues(); refresh();
		console.log( 'timeUpdate refresh' );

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
