var xaxis = new THREE.Vector3(1, 0, 0);
var yaxis = new THREE.Vector3(0, 1, 0);
var zaxis = new THREE.Vector3(0, 0, 1);


/**
 *  Rotate the object around the given point using the unit quaternion.
 */
var rotateAroundQuaternion = function(obj, q, p) {
    var pos = p || obj.position.clone();
    obj.position.sub(pos);
    obj.setRotationFromQuaternion(q);
    //obj.quaternion.multiply(q);
    obj.position.add(pos);
};

/**
 *  Rotate the object around the given point using the given angle and axis.
 */
var rotateAroundAxisAngle = function(obj, axis, angle, p) {
    var pos = p || obj.position.clone();
    obj.position.sub(pos);
    obj.setRotationFromAxisAngle(axis, angle);
    obj.position.add(pos);
};


var radians = function(degrees) {
    return Math.PI * (degrees/180);
};

var degrees = function(radians) {
    return 180 * (radians/Math.PI);
};


// cos, sin, etc. in degrees
var cosd = function(degrees) { return Math.cos(radians(degrees)); };
var sind = function(degrees) { return Math.sin(radians(degrees)); };
var acosd = function(x) { return degrees(Math.acos(x)); };
var asind = function(y) { return degrees(Math.asin(y)); };


function roundTo1(num) {
    return Math.round(num * 10)/10;
}

function roundTo2(num) {
    return Math.round(num * 100)/100;
}

function clamp( x, min, max ) {

    if ( x === undefined ) { return undefined; }

    return x < min ? min : ( x > max ? max : x );

}

/**
 *  From https://stackoverflow.com/questions/27409074/converting-3d-position-to-2d-screen-position-r69
 */
function toScreenPosition( obj, camera, renderer ) {

    var vector = new THREE.Vector3();

    obj.updateMatrixWorld();
    vector.setFromMatrixPosition(obj.matrixWorld);

    return worldCoordsToScreen( vector, camera, renderer );

};

function worldCoordsToScreen( vector, camera, renderer ) {

    //camera.updateMatrix();
    //camera.updateMatrixWorld();
    //camera.matrixWorldInverse.getInverse( camera.matrixWorld );
    
    vector.project(camera);

    var widthHalf = 0.5*renderer.context.canvas.width;
    var heightHalf = 0.5*renderer.context.canvas.height;

    vector.x = ( vector.x * widthHalf ) + widthHalf;
    vector.y = - ( vector.y * heightHalf ) + heightHalf;

    if ( vector.x >= 0 && vector.y >= 0 &&
         vector.x < 2* widthHalf && vector.y < 2 * heightHalf ) {

        return new THREE.Vector2( vector.x, vector.y );

    } else {

        return null;

    }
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
