

//import { webgl, getWebGLErrorMessage } from './three.js/Detector.js';
import {

	ObjectControlManager,
	DirectionControl,
	DistanceMouseControl,
	DistanceTouchControl,
	DistanceWheelControl,
	RotationControl,
	MOUSE_BUTTONS,
	ControlledObjectWrapper,
	CameraMoveControl,
	CameraDistanceControl,
	CameraRotationControl,

} from '../../build/js/object-controls.module.js';

import DualPair from './DualPair.js';

var fov = 28;
var origin = new THREE.Vector3( 0, 0, 0 );

function init() {

	const clock = new THREE.Clock();
	const scene = new THREE.Scene();
	scene.background = new THREE.Color( 0x3f3f3f );
	//const text = document.getElementById( 'text' );
	const container = document.getElementById( 'webgl' );
	let height = window.innerHeight;// - text.clientHeight;
	let width = window.innerWidth;

	const cameraGroup = new THREE.Group();
	cameraGroup.position.z = 70;
	scene.add( cameraGroup );
	let camera;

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

	cameraGroup.add( camera );
	camera.lookAt( origin );

	const renderer = new THREE.WebGLRenderer( { antialias: true } );
	renderer.setPixelRatio( window.devicePixelRatio );
	renderer.setSize( width, height );
	renderer.setClearColor( 0x000000, 1 );
	container.appendChild( renderer.domElement );

	const lights = [];
	lights[ 0 ] = new THREE.PointLight( 0xffffff, 1, 0 );
	lights[ 1 ] = new THREE.PointLight( 0xffffff, 1, 0 );
	lights[ 2 ] = new THREE.PointLight( 0xffffff, 1, 0 );

	lights[ 0 ].position.set( 0, 200, 0 );
	lights[ 1 ].position.set( 100, 200, 100 );
	lights[ 2 ].position.set( - 100, - 200, - 100 );

	scene.add( lights[ 0 ] );
	scene.add( lights[ 1 ] );
	scene.add( lights[ 2 ] );

	const tetraTetra = new DualPair(
		new THREE.TetrahedronBufferGeometry( 7 ),
		new THREE.TetrahedronBufferGeometry( 7 )
	);

	const tetraGroup = new THREE.Group();
	tetraGroup.add( tetraTetra.group );

	if ( width > height ) {

		tetraGroup.rotation.x = Math.PI / 8;
		tetraGroup.position.x = - 5;
		tetraGroup.position.y = 5;
		tetraTetra.setPosition( - 14, 0, 5 );

	} else {

		tetraGroup.rotation.x = Math.PI / 8;
		tetraGroup.position.x = - 5;
		tetraGroup.position.y = 5;
		tetraTetra.setPosition( 5, - 24, 0 );

	}

	tetraTetra.rotateDual( Math.PI / 2, 0, 0 );
	//tetraTetra.addTo( scene );
	scene.add( tetraGroup );

	const cubeOcta = new DualPair(
		new THREE.BoxBufferGeometry( 12, 12, 12 ),
		new THREE.OctahedronBufferGeometry( 6 )
	);

	cubeOcta.setPosition( 0, 0, 0 );
	cubeOcta.rotatePrimary( Math.PI / 8, 0, 0 );
	cubeOcta.rotateDual( Math.PI / 8, 0, 0 );
	cubeOcta.addTo( scene );

	const dodecaIcosa = new DualPair(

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

	const controlledObjectWrappers = [

		new ControlledObjectWrapper( tetraTetra.group, 8, 0xffff7f ),
		new ControlledObjectWrapper( cubeOcta.group, 8, 0xffff7f ),
		new ControlledObjectWrapper( dodecaIcosa.group, 8, 0xffff7f )

	];


	const controlledObjects = controlledObjectWrappers.map(	function ( wrapper ) {

		return wrapper.sphere;

	} );

	const objectControl = new ObjectControlManager(
		camera,
		renderer.domElement,
		controlledObjects
	);
	const rotationControlMouse = new RotationControl();
	//rotationControl.addEventListener( 'change', render );

	objectControl.addMouseControl( MOUSE_BUTTONS.LEFT, rotationControlMouse );
	objectControl.addMouseControl( MOUSE_BUTTONS.LEFT | MOUSE_BUTTONS.RIGHT,
								   rotationControlMouse );
	objectControl.addTouchControl( 1, rotationControlMouse );

	const distanceMouseControl = new DistanceMouseControl( camera );
	const distanceTouchControl = new DistanceTouchControl( camera );
	const distanceWheelControl = new DistanceWheelControl( camera );
	//distanceMouseControl.addEventListener( 'change', render );
	//distanceTouchControl.addEventListener( 'change', render );
	//distanceWheelControl.addEventListener( 'change', render );
	objectControl.addMouseControl( MOUSE_BUTTONS.WHEEL, distanceMouseControl );
	objectControl.addTouchControl( 2, distanceTouchControl );
	objectControl.addWheelControl( distanceWheelControl );


	const directionControlMouse = new DirectionControl( camera, renderer );
	//directionControl.addEventListener( 'change', render );
	objectControl.addMouseControl( MOUSE_BUTTONS.RIGHT, directionControlMouse );
	objectControl.addMouseControl( MOUSE_BUTTONS.LEFT | MOUSE_BUTTONS.RIGHT,
								   directionControlMouse );
	objectControl.addTouchControl( 3, directionControlMouse );

	const cameraMoveControl = new CameraMoveControl( camera, renderer );
	objectControl.addMouseControl(

		MOUSE_BUTTONS.MIDDLE | MOUSE_BUTTONS.RIGHT,
		cameraMoveControl

	);

	const cameraDistanceControl = new CameraDistanceControl( camera, renderer );
	objectControl.addMouseControl(

		MOUSE_BUTTONS.MIDDLE | MOUSE_BUTTONS.LEFT,
		cameraDistanceControl

	);

	const cameraRotationControl = new CameraRotationControl( camera, renderer );
	objectControl.addMouseControl(

		MOUSE_BUTTONS.MIDDLE | MOUSE_BUTTONS.LEFT | MOUSE_BUTTONS.RIGHT,
		cameraRotationControl

	);

	for ( let idx = 0; idx < controlledObjectWrappers.length; idx ++ ) {

		let wrapper = controlledObjectWrappers[ idx ];
		objectControl.addEventListener( 'start', wrapper.startListener, false );
		objectControl.addEventListener( 'end', wrapper.endListener, false );

	}

	let tcos = Math.cos( 2 * Math.PI / 3 );

	animate();


	function scaleAll() {

		const elapsedTime = clock.getElapsedTime();
		const cosTime1 = Math.cos( elapsedTime / 2 );
		const cosTime2 = Math.cos( 3 * elapsedTime / ( 2 * Math.PI ) );
		const cosTime3 = Math.cos( Math.E * elapsedTime / ( 2 * Math.PI ) );

		const tscalePrimary = ( 1 + tcos ) * ( 1 + cosTime1 ) - tcos;
		const tscaleDual = ( 1 + tcos ) * ( 1 - cosTime1 ) - tcos;
		tetraTetra.setScale( tscalePrimary, tscaleDual );


		const coScalePrimary = ( 1 / Math.sqrt( 3 ) - 1 ) * ( 1 - cosTime2 ) / 2 + 1;
		const coScaleDual = ( Math.sqrt( 3 ) - 1 ) * ( 1 - cosTime2 ) / 2 + 1;
		cubeOcta.setScale( coScalePrimary, coScaleDual );
		dodecaIcosa.setScale( 1 + cosTime3 / 8, 1 - cosTime3 / 8 );

	}


	let animating = false;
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


	document.addEventListener( 'visibilitychange', function () {

		if ( ! document.hidden && ! animating ) {

			animating = true;
			animate();

		}

	}, false );

	function onWindowResize() {

		camera.aspect = window.innerWidth / window.innerHeight;
		camera.updateProjectionMatrix();

		renderer.setSize( window.innerWidth, window.innerHeight );

	}

	window.addEventListener( 'resize', onWindowResize );


}

if ( Detector.webgl ) {

	window.onload = init;

} else {

	window.onload = function () {

		const warning = Detector.getWebGLErrorMessage();
		document.getElementById( 'webgl' ).appendChild( warning );

	};

}

document.addEventListener( 'contextmenu', function ( e ) {

	e.preventDefault();

} );
