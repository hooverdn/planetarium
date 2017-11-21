/*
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

var origin = new THREE.Vector3( 0, 0, 0 );

var xaxis = new THREE.Vector3( 1, 0, 0 );
var yaxis = new THREE.Vector3( 0, 1, 0 );
var zaxis = new THREE.Vector3( 0, 0, 1 );


/**
 *	Rotate the object around the given point using the unit quaternion.
 */
var rotateAroundQuaternion = function ( obj, q, p ) {

	var pos = p || obj.position.clone();
	obj.position.sub( pos );
	obj.setRotationFromQuaternion( q );
	obj.position.add( pos );

};

/**
 *	Rotate the object around the given point using the given angle and axis.
 */
var rotateAroundAxisAngle = function ( obj, axis, angle, p ) {

	var pos = p || obj.position.clone();
	obj.position.sub( pos );
	obj.setRotationFromAxisAngle( axis, angle );
	obj.position.add( pos );

};

var quaternionToEuler = function ( q, order ) {

	order = order || 'XYZ';
	var euler = new THREE.Euler( 0, 0, 0, 'YXZ' );
	euler.setFromQuaternion( q );
	return euler;

};

var getQuaternion = function ( ctr, start, end, q ) {

	var v1 = new THREE.Vector3().subVectors( start, ctr );
	v1.normalize();

	var v2 = new THREE.Vector3().subVectors( end, ctr );
	v2.normalize();

	q = q || new THREE.Quaternion();

	return q.setFromUnitVectors( v1, v2 );

};

var radians = function ( degrees ) {

	return ( Math.PI * degrees ) / 180;

};

var degrees = function ( radians ) {

	return ( 180 * radians ) / Math.PI;

};


// cos, sin, etc. in degrees
var cosd = function ( degrees ) {

	return Math.cos( radians( degrees ) );

};

var sind = function ( degrees ) {

	return Math.sin( radians( degrees ) );

};

var acosd = function ( x ) {

	return degrees( Math.acos( x ) );

};

var asind = function ( y ) {

	return degrees( Math.asin( y ) );

};

function roundTo1( num ) {

	return Math.round( num * 10 ) / 10;

}

function roundTo2( num ) {

	return Math.round( num * 100 ) / 100;

}

function clamp( x, min, max ) {

	if ( x === undefined ) {

		return undefined;

	}

	return x < min ? min : ( x > max ? max : x );

}

/**
 *	From https://stackoverflow.com/questions/27409074/converting-3d-position-to-2d-screen-position-r69
 */

function getWorldCoordinates( obj, vector ) {

	vector = vector || new THREE.Vector3();

	obj.updateMatrixWorld();
	vector.setFromMatrixPosition( obj.matrixWorld );

	return vector;

}

function setWorldCoordinates( obj, world ) {

	obj.parent.updateMatrixWorld();
	obj.position.copy( world );
	obj.position.applyMatrix4( new THREE.Matrix4().getInverse( obj.parent.matrixWorld ) );

}

function worldCoordinatesToLocal( obj, world, local ) {

	local = local || new THREE.Vector3();
	local.copy( world );

	local.applyMatrix4( new THREE.Matrix4().getInverse( obj.parent.matrixWorld ) );

}

function getProjectedCoordinates( obj, camera, vector ) {

	vector = getWorldCoordinates( obj, vector );
	vector.project( camera );

	return vector;

}

function toScreenPosition( obj, camera, renderer ) {

	var vector = getProjectedCoordinates( obj, camera );
	return projectedCoordinatesToScreen( vector, renderer );

}

function worldCoordsToScreen( vector, camera, renderer ) {

	//camera.updateMatrix();
	//camera.updateMatrixWorld();
	//camera.matrixWorldInverse.getInverse( camera.matrixWorld );

	vector.project( camera );

	return projectedCoordinatesToScreen( vector, renderer );

}

function projectedCoordinatesToScreen( vector, renderer ) {

	var widthHalf = 0.5 * renderer.context.canvas.width;
	var heightHalf = 0.5 * renderer.context.canvas.height;

	var vector2 = new THREE.Vector2( ( vector.x * widthHalf ) + widthHalf,
									 - ( vector.y * heightHalf ) + heightHalf );

	if ( vector2.x >= 0 && vector2.y >= 0 &&
		 vector2.x < 2 * widthHalf && vector2.y < 2 * heightHalf ) {

		return vector2;

	} else {

		return null;

	}

}

function screenCoordsToWorld( coords, camera, renderer ) {

	var vector = screenCoordinatesToProjected( coords, renderer, new THREE.Vector3() );

	vector.z = - 1;
	vector.unproject( camera );

	return vector;

}

function screenCoordinatesToProjected( coords, renderer, vector ) {

	var widthHalf = 0.5 * renderer.context.canvas.width;
	var heightHalf = 0.5 * renderer.context.canvas.height;

	var vector = vector || new THREE.Vector2();
	vector.set( ( coords.x - widthHalf ) / widthHalf,
				- ( coords.y - heightHalf ) / heightHalf );

	return vector;

}

/**
 *	Find a world unit vector that points "up" on the screen.
 */
function findScreenUpDirection( camera, renderer ) {

	var start = screenCoordsToWorld( { x: 100, y: 200 }, camera, renderer );
	var end = screenCoordsToWorld( { x: 100, y: 100 }, camera, renderer );

	return end.sub( start ).normalize();

}

function makeBox( x, y, w, h, box ) {

	box = box || new THREE.Box2();
	box.min.x = x;
	box.min.y = y;
	box.max.x = x + w;
	box.max.y = y + h;
	return box;

}

var sqrt2 = Math.sqrt( 2 );


/**
 *	Return a random integer in [0, n).
 */
function randomInt( n ) {

	return n === 1 ? 0 : Math.floor( n * Math.random() );

}


function computeCameraFrustum( camera, frustum ) {

	frustum = frustum || new THREE.Frustum();
	
	camera.updateMatrix(); // make sure camera's local matrix is updated
	camera.updateMatrixWorld(); // make sure camera's world matrix is updated
	camera.matrixWorldInverse.getInverse( camera.matrixWorld );

	frustum.setFromMatrix(

		new THREE.Matrix4().multiplyMatrices(

			camera.projectionMatrix,
			camera.matrixWorldInverse

		)

	);

	return frustum;

}

