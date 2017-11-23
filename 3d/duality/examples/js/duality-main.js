

//import { webgl, getWebGLErrorMessage } from './three.js/Detector.js';
import {

	MultiObjectControl,
	DirectionControl,
	DistanceControl,
	RotationControl,
	MOUSE_BUTTONS,
	ControlledObjectWrapper,

} from '../../build/js/object-controls.module.js';

import DualPair from './DualPair.js';

var fov = 28;
var origin = new THREE.Vector3( 0, 0, 0 );

function init() {

	var clock = new THREE.Clock();
	var scene = new THREE.Scene();
	scene.background = new THREE.Color( 0x3f3f3f );
	//var text = document.getElementById( 'text' );
	var container = document.getElementById( 'webgl' );
	var height = window.innerHeight;// - text.clientHeight;
	var width = window.innerWidth;

	var camera;
	if ( width > height ) {

		camera = new THREE.PerspectiveCamera(
			Math.max( fov, 48 * height / width ),
			width / height,
			0.1,
			200
		);

	} else {

		camera = new THREE.PerspectiveCamera(
			Math.max( fov * height / width, 48 ),
			width / height,
			0.1,
			200
		);

	}
	var cameraGroup = new THREE.Group();
	cameraGroup.position.y = 70;
	cameraGroup.position.z = -70;
	scene.add( cameraGroup );

	camera.position.y = -125;
	camera.position.z = 130;
	cameraGroup.add( camera );
	camera.lookAt( origin );

	var renderer = new THREE.WebGLRenderer( { antialias: true } );
	renderer.setPixelRatio( window.devicePixelRatio );
	renderer.setSize( width, height );
	renderer.setClearColor( 0x000000, 1 );
	container.appendChild( renderer.domElement );

	var lights = [];
	lights[ 0 ] = new THREE.PointLight( 0xffffff, 1, 0 );
	lights[ 1 ] = new THREE.PointLight( 0xffffff, 1, 0 );
	lights[ 2 ] = new THREE.PointLight( 0xffffff, 1, 0 );

	lights[ 0 ].position.set( 0, 200, 0 );
	lights[ 1 ].position.set( 100, 200, 100 );
	lights[ 2 ].position.set( - 100, - 200, - 100 );

	scene.add( lights[ 0 ] );
	scene.add( lights[ 1 ] );
	scene.add( lights[ 2 ] );

	var tetraTetra = new DualPair(
		new THREE.TetrahedronBufferGeometry( 7 ),
		new THREE.TetrahedronBufferGeometry( 7 )
	);

	var tetraGroup = new THREE.Group();
	tetraGroup.add( tetraTetra.group );

	if ( width > height ) {

		tetraGroup.rotation.x = Math.PI/8;
		tetraGroup.position.x = -5;
		tetraGroup.position.y = 5;
		tetraTetra.setPosition( - 14, 0, 5 );

	} else {

		tetraTetra.setPosition( 0, - 19, 0 );

	}

	tetraTetra.rotateDual( Math.PI / 2, 0, 0 );
	//tetraTetra.addTo( scene );
	scene.add( tetraGroup );

	var cubeOcta = new DualPair(
		new THREE.BoxBufferGeometry( 12, 12, 12 ),
		new THREE.OctahedronBufferGeometry( 6 )
	);

	cubeOcta.setPosition( 0, 0, 0 );
	cubeOcta.rotatePrimary( Math.PI / 8, 0, 0 );
	cubeOcta.rotateDual( Math.PI / 8, 0, 0 );
	cubeOcta.addTo( scene );

	var dodecaIcosa = new DualPair(

		new THREE.DodecahedronBufferGeometry( 8 ),
		new THREE.IcosahedronBufferGeometry( 8 )

	);

	if ( width > height ) {

		dodecaIcosa.setPosition( 19, 0, 0 );

	} else {

		dodecaIcosa.setPosition( 0, 19, 0 );

	}

	dodecaIcosa.rotateDual( Math.PI / 2, 0, 0 );
	dodecaIcosa.addTo( scene );

	var controlledObjects =
		[ new ControlledObjectWrapper( tetraTetra.group, 8 ).sphere,
		  new ControlledObjectWrapper( cubeOcta.group, 8 ).sphere,
		  new ControlledObjectWrapper( dodecaIcosa.group, 8 ).sphere ];

	var objectControl = new MultiObjectControl(
		camera,
		renderer.domElement,
		controlledObjects
	);
	var rotationControl = new RotationControl();
	//rotationControl.addEventListener( 'change', render );

	objectControl.addMouseControl( MOUSE_BUTTONS.LEFT, rotationControl );
	objectControl.addMouseControl( MOUSE_BUTTONS.LEFT | MOUSE_BUTTONS.RIGHT,
								   rotationControl );
	objectControl.addTouchControl( 1, rotationControl );

	var distanceControl = new DistanceControl( camera );
	distanceControl.addEventListener( 'change', render );
	objectControl.addMouseControl( MOUSE_BUTTONS.WHEEL, distanceControl );
	objectControl.addTouchControl( 2, distanceControl );
	objectControl.addWheelControl( distanceControl );


	var directionControl = new DirectionControl( camera, renderer );
	directionControl.addEventListener( 'change', render );
	objectControl.addMouseControl( MOUSE_BUTTONS.RIGHT, directionControl );
	objectControl.addMouseControl( MOUSE_BUTTONS.LEFT | MOUSE_BUTTONS.RIGHT,
								   directionControl );
	objectControl.addTouchControl( 3, directionControl );

	// Mouse or touch event not on an object will trigger OrbitControls.
	// On laptop, we seem to get OrbitControls anyway.	Is that because
	// some kind of mouse event is going through, too?
	//var orbitControls =
	//	  new THREE.OrbitControls( camera, renderer.domElement );
	//orbitControls.addEventListener( 'change', render );
	// orbitControls.enableRotate = false;

	window.addEventListener( 'resize', onWindowResize, false );


	var tcos = Math.cos( 2 * Math.PI / 3 );

	animate();


	function scaleAll() {

		var elapsedTime = clock.getElapsedTime();
		var cosTime = Math.cos( elapsedTime / 2 );

		var tscalePrimary = ( 1 + tcos ) * ( 1 + cosTime ) - tcos;
		var tscaleDual = ( 1 + tcos ) * ( 1 - cosTime ) - tcos;
		tetraTetra.setScale( tscalePrimary, tscaleDual );


		var coScalePrimary = ( 1 / Math.sqrt( 3 ) - 1 ) * ( 1 - cosTime ) / 2 + 1;
		var coScaleDual = ( Math.sqrt( 3 ) - 1 ) * ( 1 - cosTime ) / 2 + 1;
		cubeOcta.setScale( coScalePrimary, coScaleDual );
		dodecaIcosa.setScale( 1 + cosTime / 8, 1 - cosTime / 8 );

	}


	var animating = false;
	function animate() {

		if ( ! document.hidden ) {

			scaleAll();
			render();
			requestAnimationFrame( animate );

		} else {

			animating = false;

		}

	}


	function render() {

		renderer.render( scene, camera );

	}


	function onWindowResize() {

		var height = window.innerHeight;// - text.clientHeight;
		var width = window.innerWidth;// - text.clientHeight;

		if ( width > height ) {

			tetraTetra.setPosition( - 19, 0, 0 ); // - width / fov, 0, 0);
			dodecaIcosa.setPosition( 19, 0, 0 ); // width / fov, 0, 0);
			camera.fov = Math.max( fov, 48 * height / width );

		} else {

			tetraTetra.setPosition( 0, - 19, 0 ); // - width / fov, 0, 0);
			dodecaIcosa.setPosition( 0, 19, 0 ); // width / fov, 0, 0);
			camera.fov = Math.max( fov * height / width, 48 );

		}

		camera.aspect = width / height;
		camera.updateProjectionMatrix();

		renderer.setSize( width, height );

	}

	document.addEventListener( 'visibilitychange', function () {

		if ( ! document.hidden && ! animating ) {

			animating = true;
			animate();

		}

	}, false );

}

if ( Detector.webgl ) {

	window.onload = init;

} else {

	window.onload = function () {

		var warning = Detector.getWebGLErrorMessage();
		document.getElementById( "webgl" ).appendChild( warning );

	};

}

document.addEventListener( "contextmenu", function ( e ) {

	e.preventDefault();

} );
