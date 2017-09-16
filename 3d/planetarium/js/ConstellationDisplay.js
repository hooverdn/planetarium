function createLabelSprite( color, label, fontSize, opacity, split ) {

    if ( !label ) return null;

    var labels = split ? label.split( ' ' ) : [ label ];

    fontSize = fontSize || 24;
    opacity = opacity || 0.6;
    var font = fontSize + "px sans-serif";
    
    var canvas = document.createElement('canvas');
	var context = canvas.getContext('2d');

    context.font = font;
    
    var coascent = stringAscends( label ) ? 0 : fontSize/8;
    var codescent = stringDescends( label ) ? 0 : fontSize/8;
    var descent = stringDescends( label ) ? fontSize/8 : 0;
    var lineHeight = fontSize * 8/6 - coascent - codescent;

    var height = labels.length * lineHeight;
    var width = 0;
    var metrics;
    var idx;
    for ( idx = 0; idx < labels.length; idx++ ) {

        metrics = context.measureText( labels[ idx ] );
        width = Math.max( width, metrics.width );

    }

    canvas.width = Math.pow( 2, Math.ceil( Math.log2( width ) ) );
    canvas.height = Math.pow( 2, Math.ceil( Math.log2( height ) ) );
    htOffset = ( canvas.height - height ) / 2;
    
    context.font = font;
    context.textAlign = 'center';
    context.fillStyle = 'rgb(255, 255, 255)';
    //context.fillText( label, context.width/2, canvas.height - descent - fontSize/4 ); 
    for ( idx = 0; idx < labels.length; idx++ ) {

        context.fillText(
            labels[ idx ],
            canvas.width/2,
            htOffset + ( idx + 1 ) * lineHeight - descent - fontSize/4
        );

    }

    var texture = new THREE.CanvasTexture( canvas );

	var spriteMaterial = new THREE.SpriteMaterial( 
		{ map: texture, color: color, opacity: opacity, side: THREE.FrontSide } );
	var sprite = new THREE.Sprite( spriteMaterial );
    sprite.scale.set( canvas.width, canvas.height, 1 );
    sprite.scale.multiplyScalar( unit/2.5 );
    sprite.radius = ( unit / 2.5 ) * height / 2;
        //Math.sqrt( width * width + height * height ) / 2;
    return sprite;

}

function createLabelPlane( color, label, fontSize, opacity, split ) {

    if ( !label ) return null;

    // first check if it is a string
    color = new THREE.Color( color);
    
    var labels = split ? label.split( ' ' ) : [ label ];

    fontSize = fontSize || 24;
    opacity = opacity || 0.6;
    color.multiplyScalar( opacity );
    var font = fontSize + "px sans-serif";
    
    var canvas = document.createElement('canvas');
	var context = canvas.getContext('2d');

    context.font = font;
    
    var coascent = stringAscends( label ) ? 0 : fontSize/8;
    var codescent = stringDescends( label ) ? 0 : fontSize/8;
    var descent = stringDescends( label ) ? fontSize/8 : 0;
    var lineHeight = fontSize * 8/6 - coascent - codescent;

    var height = labels.length * lineHeight;
    var width = 0;
    var metrics;
    var idx;
    for ( idx = 0; idx < labels.length; idx++ ) {

        metrics = context.measureText( labels[ idx ] );
        width = Math.max( width, metrics.width );

    }

    canvas.width = Math.pow( 2, Math.ceil( Math.log2( width ) ) );
    canvas.height = Math.pow( 2, Math.ceil( Math.log2( height ) ) );
    htOffset = ( canvas.height - height ) / 2;
    
    context.font = font;
    context.textAlign = 'center';
    //opacity = Math.round( opacity * 255 );
    //context.fillStyle = 'rgb(' + opacity + ',' + opacity + ',' + opacity + ')';
    context.fillStyle = 'rgb(255, 255, 255)';
    //context.fillStyle = '#' + color.getHexString(); //'rgb(' + color.r + ',' + color.g + ',' + color.b + ')';
    //console.log( context.fillStyle );

    //context.fillText( label, context.width/2, canvas.height - descent - fontSize/4 ); 
    for ( idx = 0; idx < labels.length; idx++ ) {

        context.fillText(
            labels[ idx ],
            canvas.width/2,
            htOffset + ( idx + 1 ) * lineHeight - descent - fontSize/4
        );

    }

    var texture = new THREE.CanvasTexture( canvas );

	var material = new THREE.MeshBasicMaterial( 
		{ alphaMap: texture, transparent: true, opacity: opacity, color: color, side: THREE.DoubleSide } );
	var geometry = new THREE.PlaneBufferGeometry( 1, 1 );
    var mesh = new THREE.Mesh( geometry, material );
    mesh.scale.set( canvas.width, canvas.height, 1 );
    mesh.scale.multiplyScalar( unit/2.5 );
    mesh.radius =
        ( unit / 2.5 ) *
        Math.sqrt( width * width + height * height ) / 2;
    mesh.width = width * unit/2.5;
    mesh.height = height * unit/2.5;
    
    return mesh;

}


function createLabel( color, label, fontSize, opacity, split ) {

    var obj;
    
    if ( label.length <= 2 ) {

        obj = createLabelSprite( color, label, fontSize, opacity, split );

    } else {

        obj = createLabelPlane( color, label, fontSize, opacity, split );

    }

    if (obj) obj.label = label;
    return obj;
}

/**
 *  Given two circles of radius r1 and r2, respectively, with centers
 *  distance d apart, return the angle that one of the points of
 *  intersection, if any, of the two circles, makes with the center of
 *  the first circle and the line segment joining the centers of the
 *  two circles.
 */
function findAngleCircles(r1, r2, d) {

    // Case 1: disks don't intersect
    if ( r1 + r2 <= d ) {

        return 0;

    }

    // Case 2: disk 2 contains disk 1
    if ( r1 + d <= r2 ) {

        // no space available
        return Math.PI;

    }

    // Case 3: disk 1 contains disk 2
    if ( r2 + d <= r1 ) {

        // special treatment: exclude points on circle 1 that are
        // closer to the center of circle 2.
        // ???
        return Math.acos( (d / 2) / r1 );
        //r2 = r1 + d/2;

    }

    var r1sq = r1 * r1;

    // (x, y) point of intersection
    // x^2 + y^2 = r1^2
    // (d - x)^2 + y^2 = r2^2
    // Substitute y^2 = r1^2 - x^2 in second equation and simplify to get:
    var x = (d*d + r1sq - r2*r2) / (2*d);
    var y = Math.sqrt( r1sq - x*x );

    return Math.asin( y/r1 );

}

/**
 *  Given to points, p and q, distance d apart, and:
 *  <ul>
 *   <li> A circle of radius r around q.
 *   <li> A rectangle of given length and with with p at the center of one end.
 *  </ul>
 *  Return angle alpha such that the center line rectangle must have angle
 *  of at least alpha radians relative to the line between p and q.
 */
function findRectangleAngle( len, width, r, d ) {

    var hw = width / 2;
    
    if ( d > Math.sqrt( len * len + hw * hw ) + r ) {

        // no intersection possible
        return 0;

    }

    return Math.asin( ( r + hw ) / d );
    
}


function angle( phi, theta ) {

    return new THREE.Vector2( theta, phi ).angle();

}

var twoPi = 2 * Math.PI;

/**
 *  Remove newInt from oldInt and put any resulting nonempty pieces on
 *  intervalList.
 */
function removeArc( newInt, oldInt, intervalList ) {

    var newInt2;

    // It is not supposed to be possible for newInt.left < 0 and
    // nreInt.right > twoPi both to be true.
    // We won't fuss about = 0 or = twoPi.
    if ( newInt.left < 0 ) {

        newInt2 = { left: newInt.left + twoPi, right: twoPi };
        newInt.left = 0;

    } else if ( newInt.right > twoPi ) {

        newInt2 = { left: 0, right: newInt.right - twoPi };
        newInt.right = twoPi;

    }

    removeInterval( newInt, oldInt, intervalList );
    if ( newInt2 ) {

        removeInterval( newInt2, oldInt, intervalList );

    }
}

/**
 *  Remove newInt from oldInt and put any resulting nonempty pieces on
 *  intervalList.
 */
function removeInterval( newInt, oldInt, intervalList ) {

    if ( newInt.right <= oldInt.left || newInt.left >= oldInt.right ) {

        // no overlap
        intervalList.push( oldInt );

    } else if ( newInt.left <= oldInt.left && newInt.right < oldInt.right ) {

        oldInt.left = newInt.right;
        intervalList.push( oldInt );
        
    } else if ( newInt.left > oldInt.left && newInt.right >= oldInt.right ) {

        oldInt.right = newInt.left;
        intervalList.push( oldInt );
        
    } else if ( newInt.left > oldInt.left && newInt.right < oldInt.right ) {

        intervalList.push( { left: oldInt.left, right: newInt.left } );
        intervalList.push( { left: newInt.right, right: oldInt.right } );

    }
}

function removeArcInList( arc, arcList ) {

    if ( !arc || arc.left === arc.right ) {

        return arcList;

    }
    
    var newList = [];
    for ( var idx = 0; idx < arcList.length; idx++ ) {

        removeArc( arc, arcList[ idx ], newList )
    }

    return newList;

}


var ConstellationDisplay = function ( infoTextGroup ) {

    this.infoTextGroup = infoTextGroup;
    this.displayGroups = [];
    this.shortNameGroup = new THREE.Group();
    this.letterGroup = new THREE.Group();
    this.commonGroup = new THREE.Group();
    this.displayGroups.push( this.shortNameGroup );
    this.displayGroups.push( this.letterGroup );
    this.displayGroups.push( this.commonGroup );
    
    this.displayMode = 0;
    this.enabled = true;
    
    //this.frustum = new THREE.Frustum();
    //this.raycaster = new THREE.Raycaster();

    //this.displayConstellations();

    // for ( var cstl in constellations ) {

    //     if ( constellations.hasOwnProperty( cstl ) ) {

    //         new ConstellationItem( constellations[ cstl ], this.constellDivs.get() );

    //     }
    // }
};


ConstellationDisplay.prototype = {

    noDisplay: 0,
    shortNames: 1,
    all: 2,
    greekOrBright: 3,
    bsNos: 4,
    greekLettersBright: 5,
    greekLetters: 6,
    displayModeMax: 3,

    constellationDisplayOn: function() {

        // Always show constellation names when display on.
        return true;

    },
    
    displayOff: function () {

        return this.displayMode === this.noDisplay;

    },

    nextDisplayMode: function () {

        this.displayMode = ( this.displayMode + 1 ) % this.displayModeMax;

        for ( var idx = 0; idx < this.displayModeMax - 1; idx++ ) {

            if ( this.displayMode === idx + 1 ) {

                this.infoTextGroup.add( this.displayGroups[ idx ] );
                this.infoTextGroup.add( this.commonGroup );

            } else {
                
                this.infoTextGroup.remove( this.displayGroups[ idx ] );

            }
        }
        if ( this.displayOff() ) {

            this.infoTextGroup.remove( this.commonGroup );

        }
    },


    disable: function () {

        this.enabled = false;
        this.displayMode = 0;
        
        for ( var idx = 0; idx < this.displayModeMax; idx++ ) {

            this.infoTextGroup.remove( this.nameGroups[ idx ] );

        }
        
    },

    enable: function () {

        this.enabled = true;

    },

    displayConstellations: function () {

        // if ( !this.enabled ) return;

        // if ( this.displayOff() ) {

        //     this.scene.remove( this.infoTextGroup );
        //     return;

        // }
        
        // this.updateFrustum();

        // planets
        
        // this.tryAddPlanetInfo( sun, null );
        // this.tryAddPlanetInfo( moon, null );
        // this.tryAddPlanetInfo( mercury, 'lime' );
        // this.tryAddPlanetInfo( venus, 'lime' );
        // this.tryAddPlanetInfo( mars, 'lime' );
        // this.tryAddPlanetInfo( jupiter, 'lime' );
        // this.tryAddPlanetInfo( saturn, 'lime' );
        // this.tryAddPlanetInfo( uranus, 'lime' );
        // this.tryAddPlanetInfo( neptune, 'lime' );
        
        // var displayed = [];
        // for ( var idx = 0; idx < ConstellationItem.prototype.items.length; idx++ ) {

        //     this.checkConstellationDisplay( ConstellationItem.prototype.items[ idx ] );

        // }
        var constell;
        for ( var cstl in constellations ) {

            if ( constellations.hasOwnProperty( cstl ) ) {
            //if ( cstl == 'Tau' ) {

                constell = constellations[ cstl ];
                this.checkConstellationDisplay( constell );
                for ( var idx = 0; idx < constell.stars.length; idx++ ) {
      
                    var stardata = constell.stars[ idx ];
                    var star = stardata.star;

                    if ( star && star.mesh ) {

                        this.tryAddStarInfo( star, colors[ constell.color ] );

                    }
                }
            }
        }


        for ( var cstl in constellations ) {

            if ( constellations.hasOwnProperty( cstl ) ) {
            //if ( cstl == 'Tau' ) {

                constell = constellations[ cstl ];
                for ( var idx = 0; idx < constell.stars.length; idx++ ) {
      
                    var stardata = constell.stars[ idx ];
                    var star = stardata.star;

                    if ( star && star.mesh && star.sprite ) {

                        this.checkStarNeighbors( star );

                        if ( star.arcList.length > 0 ) {

                            // put the sprite in the middle of the largest interval
                            // first, rejoin any intervals split at 0, 2pi


                            // Note: angle pi seem to be due north - shouldn't it be west?
                            var zeroStart, twoPiEnd;
                            var arc;
                            for ( var jdx = 0; jdx < star.arcList.length; jdx++ ) {

                                arc = star.arcList[ jdx ];
                                if ( arc.left === 0 && arc.right === twoPi ) {

                                    arc.left = - Math.PI;
                                    arc.right = Math.PI;
                                    break;

                                }
                                                                    
                                if ( arc.left === 0 ) {

                                    if ( twoPiEnd ) {

                                        twoPiEnd.right = arc.right + twoPi;
                                        break;

                                    } else {

                                        zeroStart = arc;

                                    }

                                } else if ( arc.right === twoPi ) {

                                    if ( zeroStart ) {

                                        zeroStart.left = arc.left - twoPi;
                                        break;

                                    } else {

                                        zeroStart = arc;

                                    }
                                }
                            }

                            var len = 0, newArc, newLen;
                            for ( var jdx = 0; jdx < star.arcList.length; jdx++ ) {

                                newArc = star.arcList[ jdx ];
                                newLen = newArc.right - newArc.left;

                                if ( newLen > len ) {

                                    arc = newArc;
                                    len = newLen;

                                }

                            }

                            var angle = ( arc.right + arc.left ) / 2;
                            var r = star.mesh.geometry.parameters.radius + star.sprite.radius;
                            r /= distance * 1.0001;
                            var phi = star.spherical.phi + r * Math.sin( angle );
                            var theta =
                                star.spherical.theta + r * Math.cos( angle ) / Math.sin( phi );
                            star.sprite.spherical = new THREE.Spherical(

                                distance * 1.0001,
                                phi,
                                theta,

                            );
                                
                            star.sprite.position.setFromSpherical( star.sprite.spherical );
                            this.infoTextGroup.add( star.sprite );

                        }
                    }
                }
            }
        }
        //this.scene.add( this.infoTextGroup );
        //this.displayStarLabels();
        this.displayConstellationLabels();
    },

    checkStarNeighbors: function ( star1, arcList, labelName ) {

        var constell;
        for ( var cstl in constellations ) {


            // XXX: just check constellations adjacent to star's constellation?
            
            if ( constellations.hasOwnProperty( cstl ) ) {
            //if ( cstl == 'Tau' ) {

                constell = constellations[ cstl ];
                for ( var idx = 0; idx < constell.stars.length; idx++ ) {

                    var stardata = constell.stars[ idx ];
                    var star = stardata.star;

                    if ( star && star.mesh && star !== star1 ) {

                        arcList = this.checkStarNeighbor(
                            star1,
                            arcList,
                            labelName,
                            star.mesh.position,
                            star.spherical,
                            star.mesh.geometry.parameters.radius
                        );

                        if ( star[ labelName ] && star[ labelName ].spherical ) {

                            // label has been positioned
                            if ( star[ labelName ].height ) {

                                // label is long text in a fixed rectangle
                                // label is in a "spherical" sprite
                                arcList = this.checkStarNeighborBox(

                                    star1,
                                    arcList,
                                    labelName,
                                    star[ labelName ].position,
                                    star[ labelName ].spherical,
                                    star[ labelName ].radius,
                                    star[ labelName ].width,
                                    star[ labelName ].height,
                                    star[ labelName ].angle,
                                
                                );
                                
                            } else {

                                // label is in a "spherical" sprite
                                arcList = this.checkStarNeighbor(

                                    star1,
                                    arcList,
                                    labelName,
                                    star[ labelName ].position,
                                    star[ labelName ].spherical,
                                    star[ labelName ].radius,
                                
                                );

                            }
                            
                        }
                    }

                    if ( arcList.length === 0 ) return [];

                }
            }
        }

        return arcList;
    },

    checkStarNeighbor: function (

        star1, arcList, labelName,
        position, spherical, radius,

    ) {

        // remove arc of star and its label, if any, from arc
        // intervals in arcList
        var dist = star1.mesh.position.distanceTo( position );
        var halfArc;
        var label = star1[ labelName ];

        if ( label.height ) {

            var len = star1.mesh.geometry.parameters.radius + label.width;
            var width = label.height;
            halfArc = findRectangleAngle( len, width, radius, dist );

        } else {
            
            var r1 = star1.mesh.geometry.parameters.radius * 1.2 + label.radius;
            var r2 = radius * 1.2  + label.radius;
            halfArc = findAngleCircles( r1, r2, dist );

        }

        var phi = spherical.phi - star1.spherical.phi;
        var theta = spherical.theta - star1.spherical.theta;
        var angle = new THREE.Vector2( theta, phi ).angle();
        var arc = { left: angle - halfArc, right: angle + halfArc };
        var arc2;
        if ( arc.left < 0 ) {

            arc2 = { left: arc.left + 2 * Math.PI, right: 2 * Math.PI };

        } else if ( arc.right > 2 * Math.PI ) {

            arc2 = { left: 0, right: arc.right - 2 * Math.PI };

        }
        
        arcList = removeArcInList( arc, arcList );

        if ( arc2 ) {

            arcList = removeArcInList( arc2, arcList );

        }

        return arcList;
    },


    checkStarNeighborBox: function (

        star1, arcList, labelName,
        position, spherical, radius,
        angle, width, height,

    ) {

        var arc;
        if ( star1[ labelName ].width ) {

            // rectangular label
            arc = findExcludedAngles(

                star1.mesh.position,
                star1.mesh.geometry.parameters.radius +
                    star1[ labelName ].width,
                star1.mesh.geometry.parameters.radius,
                position, angle, width, height

            );

        } else {

            // circular label
            arc = findExcludedAngles( 

                star1.mesh.position,
                star1.mesh.geometry.parameters.radius +
                    star1[ labelName ].radius,
                star1[ labelName ].radius,
                position, angle, width, height

            );

        }

        arcList = removeArcInList( arc, arcList );
        return arcList;

    },
    
    checkConstellationDisplay: function ( constell ) {

        //if ( constellItem.constell.abbr !== 'CVn' ) return;

        //var constell = constellItem.constell;
        // if ( !this.frustum.intersectsBox( constell.box ) ) return;

        for ( var idx = 0; idx < constell.stars.length; idx++ ) {

        //     if ( constellItem.unprojected ) {

        //         constellItem.coords = worldCoordsToScreen(
        //             constellItem.unprojected, this.camera, this.renderer
        //         );

        //     }
                
            var stardata = constell.stars[ idx ];
            var star = stardata.star;

            if ( star && star.mesh ) {

                this.tryAddStarInfo( star, colors[ constell.color ] );
                // var nextStar = this.tryAddStarInfo( star, colors[ constell.color ] );
                // if ( nextStar && this.constellationDisplayOn() ) {

                //     constellItem.addStar( nextStar );

                // }
            }
        }

        // constellItem.finalizeBoxList( this.windowBox );
    },

    addLabelsToStar: function ( star ) {

        var letter = greekAlpha[star.letter] ||
            (star.magnitude <= 3.9 ? star.getLetter() : '');
//star.getLetter();
        var color = star.getNameColor();
        if ( letter ) {

            star.letterLabel = createLabel( color, letter );

        }

        var shortName = ( star.magnitude <= 3.9 || star.getWellKnownName() ) ?
            star.getShortName() : '';

        if ( shortName === letter ) {

            star.shortNameLabel = star.letterLabel;

        } else {

            star.shortNameLabel = createLabel( color, shortName );

        }
    },

    removeStarLabels: function ( star ) {

        if ( star.shortNameLabel ) {

            this.shortNameGroup.remove( star.shortNameLabel );

        }

        this.letterGroup.remove( star.letterLabel );
        this.commonGroup.remove( star.letterLabel );

    },

    fuseArcs: function ( arcList ) {

        // Note: angle pi seem to be due north - shouldn't it be west?
        var zeroStart, twoPiEnd;
        var arc;
        for ( var jdx = 0; jdx < arcList.length; jdx++ ) {

            arc = arcList[ jdx ];
            if ( arc.left === 0 && arc.right === twoPi ) {

                arc.left = - Math.PI;
                arc.right = Math.PI;
                break;

            }
            
            if ( arc.left === 0 ) {

                if ( twoPiEnd ) {

                    twoPiEnd.right = arc.right + twoPi;
                    break;

                } else {

                    zeroStart = arc;

                }

            } else if ( arc.right === twoPi ) {

                if ( zeroStart ) {

                    zeroStart.left = arc.left - twoPi;
                    break;

                } else {

                    zeroStart = arc;

                }
            }
        }

    },

    tryAddStarLabels: function ( star ) {

        if ( star.letterLabel && star.shortNameLabel === star.letterLabel ) {

            this.tryAddStarLabel( star, 'letterLabel', this.commonGroup );
            
        } else {
            
            if ( star.shortNameLabel ) {
            
                this.tryAddStarLabel( star, 'shortNameLabel', this.shortNameGroup );

            }

            if ( star.letterLabel ) {

                this.tryAddStarLabel( star, 'letterLabel', this.letterGroup );

            }
        }
    },

    tryAddStarLabel: function ( star, labelName, labelGroup ) {

        var arcList = this.checkStarNeighbors( star,
                                               [ { left: 0, right: twoPi } ],
                                               labelName );

        if ( arcList.length > 0 ) {

            // first, rejoin any intervals split at 0, 2pi
            this.fuseArcs( arcList );

            // put the label object in the middle of the largest interval
            var len = 0, newArc, newLen;
            for ( var jdx = 0; jdx < arcList.length; jdx++ ) {

                newArc = arcList[ jdx ];
                newLen = newArc.right - newArc.left;

                if ( newLen > len ) {

                    arc = newArc;
                    len = newLen;

                }
            }

            var r = star.mesh.geometry.parameters.radius + star[ labelName ].radius;
            r /= distance * 1.0001;

            var angle = ( arc.right + arc.left ) / 2;
            var phi = star.spherical.phi + r * Math.sin( angle );
            // if ( phi < 0.1 || phi > Math.PI - 0.1 ) {

            //     // avoid putting label close to pole because many lines cross there
            //     angle = arc.left;
            //     phi = star.spherical.phi + r * Math.sin( angle );

            // }
            
            var theta = //star.spherical.theta + r / Math.sin( phi );
                star.spherical.theta + r * Math.cos( angle ) / Math.sin( phi );
            star[ labelName ].spherical = new THREE.Spherical(

                distance * 1.0001,
                phi,
                theta,

            );

            star[ labelName ].angle = angle;
            star[ labelName ].position.setFromSpherical( star[ labelName ].spherical );
            labelGroup.add( star[ labelName ] );

            var axis = star.mesh.position.clone().sub( star[ labelName ].position).normalize();
            //rotateAroundAxisAngle( star[ labelName ], axis, angle, star.mesh.position );
            //if ( angle > Math.PI/2) angle = Math.PI - angle;
            //if ( angle < - Math.PI/2) angle = - Math.PI - angle;
            star[ labelName ].up.projectOnPlane( axis );//applyAxisAngle( axis, angle );
            star[ labelName ].lookAt( origin );
            
            // if ( star[ labelName ].label.length > 2 ) {

            //     this.infoTextGroup.updateMatrixWorld();
            //     labelGroup.updateMatrixWorld();
                
            console.log( star[ labelName ].label + ' ' + angle );
            //     // it is a plane obj
            //     //star[ labelName ].lookAt( origin );
            //     var unit = new THREE.Vector3();
            //     unit.setFromMatrixPosition( star[ labelName ].matrixWorld );
            //     unit.normalize();
            //     //if ( angle > Math.PI/2) angle = Math.PI - angle;
            //     //if ( angle < - Math.PI/2) angle = - Math.PI - angle;
            //     //star[ labelName ].rotateOnAxis( unit, - angle );
            //     //rotateAroundAxisAngle( star[ labelName ], unit, 0.01 ); //angle );
            //     //star[ labelName ].lookAt( origin );
                
            // }
            
            //star[ labelName ].material.rotation = angle <= Math.PI ? twoPi - angle : Math.PI/2 + angle;

        } else {

            console.log( 'No room for star label ' +
                         star.getShortName() + ', ' + labelName );

        }
    },

    
    // tryAddStarInfo: function ( star, color ) {

    //     switch ( this.displayMode ) {

    //     // // case 1: 
    //     // //     label = star.getCommonName();
    //     // //     break;

    //     case this.shortNames:
    //         label =
    //         //label = star.magnitude <= 4 ? greekAlpha[star.letter] : '';
    //         break;

    //     // case this.greekLettersBright:
    //     //     label = star.magnitude <= 3.9 ? greekAlpha[star.letter] : '';
    //     //     break;

    //     // case this.greekLetters:
    //     //     label = greekAlpha[star.letter];
    //     //     break;

    //     case this.greekOrBright:
    //         label = greekAlpha[star.letter] ||
    //             (star.magnitude <= 3.9 ? star.getLetter() : '');
    //          break;

    //     case this.all:
    //         label = star.getLetter();
    //         break;

    //     // case this.bsNumbers:
    //     //     label = star.bsNo;
    //     //     color = 'grey';
    //     //     break;

    //     }

    //     star.sprite = createLabelSprite( color, label );
    //     // if ( label && label.length <= 2 ) {

    //     //     var div = this.starDivs.get();

    //     //     div.innerHTML = label;
    //     //     div.style.color = color;

    //     //     var displayItem = new DisplayItem( star, coords, adj, div,
    //     //                                        this.windowBox );
    //     // } else {

    //     //     var displayItem = new DisplayItem( star, coords, adj );

    //     // }

    //     // return displayItem;

    // },

    tryAddPlanetInfo: function ( planet, color ) {

        // get world coords of planet
        var vector = new THREE.Vector3();
        planet.mesh.updateMatrixWorld();
        vector.setFromMatrixPosition(planet.mesh.matrixWorld);

        if ( !this.frustum.containsPoint( vector ) ) return;

        vector.project( this.camera );
        var coords = projectedCoordinatesToScreen( vector, this.renderer );
        if ( !coords ) return;

        this.raycaster.setFromCamera( vector, this.camera );
        
        var intersections = this.raycaster.intersectObjects(
            [ earth.mesh, sun.mesh, moon.mesh, planet.mesh ]
        );
        if ( intersections.length === 0 ||
             intersections[ 0 ].object !== planet.mesh ) {

            return false;

        }

        // planet.distance is in AU = 10000
        var adj = planet.mesh.geometry.parameters.radius / (planet.distance * 8);

        // abort if planet is probably not visible
        if ( adj < .5 ) {
            return;
        }

        // a bit of a hack - no color = no display of name
        if ( color ) {

            var label = planet.getName();
            var div = this.starDivs.get();

            div.innerHTML = label;
            div.style.color = color;
            
            var displayItem = new DisplayItem( planet, coords, adj, div,
                                               this.windowBox );

        } else {

            // Sun, Moon - no display
            var displayItem = new DisplayItem( planet, coords, adj );

        }
 
    },
    
    // actually, *planets* and stars
    displayStarLabels: function() {

        var items = DisplayItem.prototype.items;
        
        for ( var idx = 0; idx < items.length; idx++ ) {

            // try to place label, first without stomping unlabeled, then
            // however it can be done.
            items[ idx ].adjustAndDisplayLabel( true ) ||
                items[ idx ].adjustAndDisplayLabel( false ) ;

        }
    },

    addConstellationLabels: function() {

        var constell;
        for ( var cstl in constellations ) {

            if ( cstl !== '' && constellations.hasOwnProperty( cstl ) ) {

                constell = constellations[ cstl ];

                constell.sprite = createLabelSprite(
                    
                    colors[ constell.color ],
                    constell.nom,
                    28,
                    0.4,
                    true

                );
                var split = true;
                constell.sprite.spherical = new THREE.Spherical(

                    distance * 1.0002,
                    radians( 90 - constell.spritePos.latitude ),
                    radians( 90 + constell.spritePos.longitude )

                );

                constell.sprite.position.setFromSpherical( constell.sprite.spherical );

                this.commonGroup.add( constell.sprite );

            }
        }
    },

    updateFrustum: function () {

        this.frustum.setFromMatrix(
            new THREE.Matrix4().multiplyMatrices(this.camera.projectionMatrix,
                                                 this.camera.matrixWorldInverse)
        );  

    },


};
