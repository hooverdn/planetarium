/*
(MIT License)
Copyright 2017  Douglas N. Hoover

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
"Software"), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
*/

// Routimes for basic spherical geometry computations


// what is relation of the following to projecting q onto tangent
// plane of p and finding polar coords?


/**
 *  Act as if s2 is in the tangent plane at s1 of the sphere
 *  containing s1 and return approximate &theta; value of s2 in polar
 *  coordinates centered at s1.
 */
function findAngle( p, q ) {

    var s1 = new THREE.Spherical();
    var s2 = new THREE.Spherical();
    s1.setFromVector3( p );
    s2.setFromVector3( q );

    return findAngleSpherical( s1, s2 );

}


/**
 *  Act as if s2 is in the tangent plane at s1 of the sphere
 *  containing s1 and return approximate &theta; value of s2 in polar
 *  coordinates centered at s1.
 */
function findAngleSpherical( s1, s2 ) {

    var dphi = s2.phi - s1.phi;
    var dtheta = s2.theta - s1.theta;

    return Math.atan2( dphi, Math.sin( s1.phi ) * dtheta );

}

/**
 *  Return a THREE.Vector3 approximating the position of q in the
 *  tangent plane of p, with p at the origin and north as the y-axis,
 *  with an angle by which to rotate the result around the origin.
 *
 *  <p>We return a Vector3 with z-coordinate 0 because we want to use
 *  some Line3 stuff&mdash;there is no Line2.
 */
function findVectorInTangentPlane( p, q) {

    var s1 = new THREE.Spherical();
    var s2 = new THREE.Spherical();
    s1.setFromVector3( p );
    s2.setFromVector3( q );

    var dphi = s2.phi - s1.phi;
    var dtheta = s2.theta - s1.theta;

    return new THREE.Vector3( s1.radius * dtheta * Math.sin( s1.phi ),
                              s2.radius * dphi,
                              0 );

}

function rotateVector2( v, angle, target ) {

    target = target || new THREE.Vector2();

    target.set( Math.cos( angle ) * v.x - Math.sin( angle ) * v.y,
                Math.sin( angle ) * v.x + Math.cos( angle ) * v.y );

}


/**
 *  Find the side of the Box2 box that is closest to p and return it
 *  as a line.
 *
 *  <p>If the nearest point is a corner, use the line representing the
 *  long side, which we assume is the 
 *
 *  <p>Since there is no THREE.Line2, we are returning this as a THREE.Line3.
 *
 *  <p>Should we use Vector3 with z === 0 instead of Vector2?
 */
function findNearSideOfBox( p, box ) {

    // just give up if p is inside the box, at least for now.
    if ( box.containsPoint( p ) ) {

        return null;

    }

    var p2 = box.clampPoint( p );

    if ( p2.x === box.min.x || p2.x === box.max.x ) {

        // on one of the long sides
        return new THREE.Line3( new THREE.Vector3( p2.x, box.min.y, 0 ),
                                new THREE.Vector3( p2.x, box.max.y, 0 ) );

    } else {

        // on a short side
        return new THREE.Line3( new THREE.Vector3( box.min.x, p2.y, 0 ),
                                new THREE.Vector3( box.max.x, p2.y, 0 ) );
        
    }
}


/**
 *  Given a point p and a line (infinitely extended), we want to find
 *  an angle &alpha; such that if:
 *
 *  <ol>
 *    <li>We drop a perpendicular from the point p to the line.
 *
 *    <li>And we choose any point q in the plane of p and the line, of
 *        distance d from p, so that the line (p, q) forms an angle at
 *        least &alpha;.
 *
 *   <li>Then the circle or radius radius about q will not touch the line.
 *  </ol>
 */
function findAngleToLine( p, dist, radius, line ) {

    var nearest = line.closestPointToPoint( p );
    var d = p.distanceTo( nearest );
    nearest.sub( p );
    var angleToNearest = Math.atan2( nearest.y, nearest.x );

    var angle =  Math.acos( Math.max( Math.min( (d - radius) / dist, 1 ), -1 ) );
    return { left: angle - angleToNearest, right: angle + angleToNearest };

}

/**
 *  It is probably desirable bump up ("adjust") the distances described
 *  below by a factor of, say, 1.1 to allow for the approximations
 *  involved and allow a little space between labels and between labels and stars.
 *
 *  @param p - the point at which we want to put a new label
 *  @param d - the distance from p that the label as to go.
 *             <ol>
 *                <li>For a circular label (sprite) attached to a star,
 *                    this will be the radius of the star plus
 *                    the radius of the label.
 *                <li>For a rectangle label, it will be the radius
 *                    of the star plus the width of the label.
 *             </ol>
 *  @param r - the distance that the label needs to be from the obstructing 
 *             label at point q.  For a circular label, for is the radius 
 *             of the label.  For a rectangular label, it is half the height of 
 *             the label.
 *
 *  @param q - the point where an obstructing label is located, usually the
 *             center of a star.
 *  @param h - the height of the obstruction.  For a circular label
 *             max of 2*radius of star and 2*radius of label.  For a,
 *             rectangular label, max of the height of the label and 2*radius of star.
 *  @param w - for a circular label, 2*radius of label + radius of star.  For 
 *             a rectangular label, width of label + radius of star.
 *  @param angle - the angle that the obstructing label makes with q, in local
 *             polar coordinates in the tangent plane at q.
 */
function findExcludedAngles( p, d, r, q, w, h, angle) {

    if ( p.distanceTo( q ) > d + r + w + h ) {

        return null;

    }
    
    // 1. rotate p by (pi/2 - angle) around q, so long axis of q's
    // label is straight up.
    var p2 = new THREE.Vector3( p.x, p.y, p.z ).sub( q );
    var n = new THREE.Vector3( q.x, q.y, q.z ).normalize();

    p2.applyAxisAngle( n, Math.PI/2 - angle );
    p2.add( q );
    
    // First, put p into local polar coordinates at q.
    var s1 = new THREE.Spherical();
    var s2 = new THREE.Spherical();
    s1.setFromVector3( p );
    s2.setFromVector3( q );

    p2 = new THREE.Vector2( s2.radius * Math.sin( s2.phi ) * ( s1.theta - s2.theta ),
                            s2.radius * (s1.phi - s2.phi ) );
    var box = new THREE.Box2( new THREE.Vector2( - h/2, 0 ),
                              new THREE.Vector2( h/2, w ) );

    var line = findNearSideOfBox( p2, box );

    if ( line ) {
    
        var interval = findAngleToLine( new THREE.Vector3( p2.x, p2.y, 0 ),
                                        d, r, line );

        interval.left -= Math.PI/2 - angle;
        interval.right -= Math.PI/2 - angle;

        return interval;

    } else {

        // all angles excluded
        return { left: 0, right: 2 * Math.PI };
        
    }
}


