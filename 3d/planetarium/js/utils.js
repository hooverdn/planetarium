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

