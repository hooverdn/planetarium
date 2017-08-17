function createLabelSprite( color, label, fontSize, opacity ) {

    if ( !label ) return null;

    var labels = label.split( ' ' );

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
		{ map: texture, color: color, opacity: opacity, side: THREE.DoubleSide } );
	var sprite = new THREE.Sprite( spriteMaterial );
    sprite.scale.set( canvas.width, canvas.height, 1 );
    sprite.scale.multiplyScalar( unit/2.5 );
    sprite.radius =
        ( unit / 2.5 ) *
        Math.sqrt( width * width + height * height ) / 2;

    return sprite;

}


/**
 *  Given two circles of radius r1 and r2, respectively, with centers
 *  distance d apart, return the angle that one of the points of
 *  intersection, if any, of the two circles, makes with the center of
 *  the first circle and the line segment joining the centers of the
 *  two circles.
 */
function findAngle(r1, r2, d) {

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

    if ( arc.left === arc.right ) {

        return arcList;

    }
    
    var newList = [];
    for ( var idx = 0; idx < arcList.length; idx++ ) {

        removeArc( arc, arcList[ idx ], newList )
    }

    return newList;

}


var ElemStore = function ( elemType, elemClass, parent, ct ) {

    this.elemType = elemType;
    this.elemClass = elemClass;
    this.parent = parent;

    this.elems = [];

    for ( var idx = 0; idx < ct; idx++ ) {

        this.createElement();
    }

    this.elemCt = 0;
    
}

ElemStore.prototype = {

    createElement: function () {

        var elem = document.createElement( this.elemType );
        elem.classList.add( this.elemClass );
        this.parent.appendChild( elem );
        this.elems.push( elem );
        this.elemCt++;

        return elem;

    },
    
    get: function () {

        if ( this.elemCt < this.elems.length ) {

            return this.elems[ this.elemCt++ ];

        } else {

            return this.createElement();

        }
    },

    clearDisplay: function () {

        this.elemCt = 0;

    },

};


var DisplayItem = function ( star, coords, adj, div, windowBox ) {

    this.star = star;
    this.coords = coords;
    this.adj = adj;

    this.littleBox = new THREE.Box2();
    this.littleBox.setFromCenterAndSize(
        this.coords,
        new THREE.Vector2( 2 * this.adj, 2 * this.adj )
    );
                
    if ( div ) {

        this.div = div;
        this.width = div.clientWidth;
        this.height = div.clientHeight -
            ( ( stringAscends( this.div.innerHTML ) ? 0 : 5 ) +
              ( stringDescends( this.div.innerHTML ) ? 0 : 3 ) );

        this.initBox = new THREE.Box2();
        this.initBox.setFromCenterAndSize(
            this.coords,
            new THREE.Vector2( 2.3 * ( this.width + this.adj ),
                               2.3 * ( this.height + this.adj ) )
        );
        //this.initBox.intersect( windowBox );

    }
    
    this.items.push( this );


};

DisplayItem.prototype = {

    constructor: DisplayItem,

    items: [],

    clearDisplay: function () {

        if ( this.div ) {

            this.div.opacity = 0;
            this.div.innerHTML = null;
            delete this.div.style.top;
            delete this.div.style.left;;
            this.div = null;

        }
        
        delete this.neighbors;
        delete this.adj;
        delete this.coords;
        delete this.box;
        delete this.bbox;

    },
    
    clientWidth: function () { return this.div ? this.div.clientWidth : 0; },

    clientHeight: function () { return this.div ? this.div.clientHeight : 0; },

    divideBox: function (ourBox, theirBox, boxList ) {

        var boxList = boxList || [];
        var newBox;

        if ( !ourBox.intersectsBox( theirBox ) ) {

            boxList.push( ourBox );
            return boxList;

        }
             
        if ( theirBox.min.x - ourBox.min.x >= this.width ) {

            newBox = ourBox.clone();
            newBox.max.x = theirBox.min.x;
            boxList.push( newBox );

        }

        if ( ourBox.max.x - theirBox.max.x >= this.width ) {

            newBox = ourBox.clone();
            newBox.min.x = theirBox.max.x;
            boxList.push( newBox );

        }

        if ( theirBox.min.y - ourBox.min.y >= this.height ) {

            newBox = ourBox.clone();
            newBox.max.y = theirBox.min.y;
            boxList.push( newBox );

        }

        if ( ourBox.max.y - theirBox.max.y >= this.height ) {

            newBox = ourBox.clone();
            newBox.min.y = theirBox.max.y;
            boxList.push( newBox );

        }

        return boxList;
    },

    // elems are neighbors if their labels could possible touch each
    // other or come close to respective stars
    isNeighbor: function ( otherItem ) {

        if ( this === otherItem ) return false;

        if ( !this.div && !otherItem.div ) return false;
        
        var bbox = otherItem.boundingBox();
        
        return bbox && this.initBox.intersectsBox( bbox );

    },

    checkNeighbor: function ( item, boxList ) {

        var itemBBox = item.boundingBox();
        var newBoxList = [];

        for ( var idx = 0; idx < boxList.length; idx++ ) {

            this.divideBox( boxList[ idx ], itemBBox, newBoxList );
            
        }
        
        return newBoxList;
    },
    
    checkNeighbors: function ( box, withUnlabeled ) {

        // start by dividing the given box using a box around our center
        var boxList = this.divideBox( box, this.littleBox, [] );
        
        // just go through everything - we will figure out which are
        // real neighbors as we go
        var item;
        var items = DisplayItem.prototype.items;
        
        for ( var idx = 0; idx < items.length && boxList.length > 0; idx++ ) {

            item = items[ idx ];
            if ( this.isNeighbor( item ) && ( withUnlabeled || item.div ) ) {

                boxList = this.checkNeighbor( item, boxList );

            }
        }

        return boxList;

    },

    adjustAndDisplayLabel: function( withUnlabeled ) {

        if ( !this.div ) return;

        var boxList = this.checkNeighbors( this.initBox, withUnlabeled );
        
        if ( boxList.length > 0 ) {

            var tmpDist;
            var box;
            var dist = 10000;

            // choose the box that is best in some sense
            // on this try, that means closest to star or planet's coordinates.

            for ( var idx = 0; idx < boxList.length; idx++ ) {

                tmpDist = boxList[ idx ].distanceToPoint( this.coords );

                // the requiring a 0.1 improvement stabilizes label positions
                if ( tmpDist + 0.1 < dist ) {

                    dist = tmpDist;
                    box = boxList[ idx ];

                }
            }

            // make a box around where the label should go
            var clamped = box.clampPoint( this.coords );

            if ( clamped.x === box.min.x || clamped.x === box.max.x ) {

                // x on one side - if right, adjust
                if ( clamped.x === box.max.x ) {

                    clamped.x -= this.width;

                }

                // try to center the y
                clamped.y -= this.height / 2;
                clamped.y = Math.min( clamped.y, box.max.y - this.height );
                clamped.y = Math.max( clamped.y, box.min.y );

            } else if ( clamped.y === box.min.y || clamped.y === box.max.y ) {

                // y on top or bottom - if bottom, adjust
                if ( clamped.y === box.max.y ) {

                    clamped.y -= this.height;

                }

                // fit x
                clamped.x = Math.min( clamped.x, box.max.x - this.width );
                clamped.x = Math.max( clamped.x, box.min.x );

            } else {

                // coords point in the box - do both adjustments
                clamped.x = Math.min( clamped.x, box.max.x - this.width );
                clamped.x = Math.max( clamped.x, box.min.x );
                
                clamped.y -= this.height / 2;
                clamped.y = Math.min( clamped.y, box.max.y - this.height );
                clamped.y = Math.max( clamped.y, box.min.y );

            }
            
            clamped.y -= ( stringAscends( this.div.innerHTML ) ? 0 : 5 );

            this.div.style.left = clamped.x + 'px';
            this.div.style.top = clamped.y + 'px';
            this.div.style.opacity = 0.5;

            this.bbox = new THREE.Box2(
                clamped,
                new THREE.Vector2( clamped.x + this.width,
                                   clamped.y + this.height )
            );

            this.bbox.union( this.littleBox );

            return true;
            
        } else {

            // debug
            console.log( 'Label doesn\'t fit: ' + this.div.innerHTML +
                         '(' + this.coords.x + ', ' + this.coords.y + ')' );
            if ( !withUnlabeled ) this.clearDisplay();

            return false;

        }
    },


    boundingBox: function () {

        if ( this.bbox ) return this.bbox;

        if ( !this.box ) return this.littleBox;
        
        
        var min = new THREE.Vector2( this.coords.x - this.adj,
                                     this.coords.y - this.adj );
        var max = new THREE.Vector2( this.coords.x + this.adj,
                                     this.coords.y + this.adj );

        this.bbox = new THREE.Box2( min, max );

        this.bbox.union( this.box );

        return this.bbox;

    },
    
};

var ConstellationItem = function( constell, div ) {

    this.constell = constell;

    this.div = div;
    this.div.style.color = colors[ constell.color ];    
    this.div.innerHTML = constell.nom.replace( ' ', '<br>' );
    
    this.dims = new THREE.Vector2( this.div.clientWidth, this.div.clientHeight );

    // when no display, clientWidth and clientHeight are 0
    this.div.style.display = 'none';

    this.boxList = [];

    this.items.push( this );
    this.itemMap[ this.constell.abbr ] = this;

    this.starCount = 0;
    this.labeledCount = 0;

};

ConstellationItem.prototype = {

    items: [],
    itemMap: {},

    finalizeBoxList: function( windowBox ) {

        var box;
        for ( var idx = this.boxList.length - 1; idx >= 0; idx-- ) {

            box = this.boxList[idx];
            //box.intersect( windowBox );

            if ( box.max.x - box.min.x < this.dims.x ||
                 box.max.y - box.min.y < this.dims.y ) {

                // box too small, discard
                this.boxList.splice( idx, 1 );

            }
        }
    },

    addStar: function( starElem ) {

        this.starCount++;
        if ( starElem.div ) {

            this.labeledStarCount++;

            var starBox = new THREE.Box2();
            starBox.expandByPoint( starElem.coords );
            starBox.expandByScalar( 2 * starElem.adj );
            starBox.expandByVector( this.dims );
            this.boxList.push( starBox );

        }

    },
    
    clearDisplay: function () {
        
        this.div.style.display = 'none';
        //delete this.div.style.top;
        //delete this.div.style.left;
        this.boxList = [];
        this.starCount = 0;
        this.labeledStarCount = 0;
        //this.div = null;

    },

    boundingBox: function () { return this.bbox; },

    // isNeighbor: function ( item ) {

    //     var bbox = item.boundingBox();
        
    //     return item.div && bbox && this.initBox.intersectsBox( bbox );

    // },

    divideBox: function (ourBox, theirBox, boxList ) {

        var boxList = boxList || [];
        var newBox;

        if ( !ourBox.intersectsBox( theirBox ) ) {

            boxList.push( ourBox );
            return;

        }
             
        
        if ( theirBox.min.x - ourBox.min.x >= this.dims.x ) {

            newBox = ourBox.clone();
            newBox.max.x = theirBox.min.x;
            boxList.push( newBox );

        }

        if ( ourBox.max.x - theirBox.max.x >= this.dims.x ) {

            newBox = ourBox.clone();
            newBox.min.x = theirBox.max.x;
            boxList.push( newBox );

        }

        if ( theirBox.min.y - ourBox.min.y >= this.dims.y ) {

            newBox = ourBox.clone();
            newBox.max.y = theirBox.min.y;
            boxList.push( newBox );

        }

        if ( ourBox.max.y - theirBox.max.y >= this.dims.y ) {

            newBox = ourBox.clone();
            newBox.min.y = theirBox.max.y;
            boxList.push( newBox );

        }

        return boxList;
    },
    
    // findNeighbors: function () {

    //     var item;
    //     var items = DisplayItem.prototype.items;
    //     for ( var idx = 0; idx < items.length; idx++ ) {

    //         item = items[ idx ];
    //         if ( this.starIsNeighbor( item ) ) {

    //             this.neighbors.push( item );

    //         }
    //     }
    // },


    checkNeighbor: function ( item, boxList ) {

        if ( !item.div ) return boxList;
        
        var itemBBox = item.boundingBox();
        if ( !itemBBox ) return boxList;

        var newBoxList = [];

        for ( var idx = 0; idx < boxList.length; idx++ ) {

            this.divideBox( boxList[ idx ], itemBBox, newBoxList );
            
        }
        
        return newBoxList;
    },
    
    checkNeighbors: function( boxList ) {

        var item;

        // just go through everything - we will figure out which are
        // real neighbors as we go
        var items = DisplayItem.prototype.items;
        
        for ( var idx = 0; idx < items.length && boxList.length > 0; idx++ ) {

            item = items[ idx ];
            boxList = this.checkNeighbor( item, boxList );

        }

        var items = ConstellationItem.prototype.items;

        for ( var idx = 0; idx < items.length && boxList.length > 0; idx++ ) {

            item = items[ idx ];
            if ( item !== this ) {

                boxList = this.checkNeighbor( item, boxList );

            }
        }

        return boxList;
        
    },


    adjustAndDisplayLabel: function () {

        if ( this.labeledStarCount === 0 ) {

            // constellation has no labeled stars on screen,
            // no display this time, no need
            // to match prev label location next time
            delete this.coords;
            return;

        }

        var boxList = this.checkNeighbors( this.boxList );
        
        if ( boxList.length > 0 ) {

            var tmpDist, tmpBuf;
            var box, tmpBox;
            var buf = -1;
            var dist = 10000;
            var shortList = [];
            var boxAdj = new THREE.Vector2( -this.dims.x/2, -this.dims.y/2 );
            
            // choose the box that is best in some sense
            // on this try, that means:
            // 1) contains or close to previous location
            // 2) biggest and therefore has more room for
            //    the same location to be valid next time.

            for ( var idx = 0; idx < boxList.length; idx++ ) {

                // shrink box and look for nearest center of label
                tmpBox = boxList[ idx ].expandByVector( boxAdj );
                if ( this.coords ) {
                    
                    tmpDist = boxList[ idx ].distanceToPoint( this.coords );
                    if ( tmpDist < dist ) {

                        box = tmpBox;

                    }

                } else {

                    // no prev position
                    tmpBuf = Math.min( tmpBox.max.x - tmpBox.min.x + boxAdj.x,
                                       tmpBox.max.y - tmpBox.min.y + boxAdj.y );

                    if ( tmpBuf < buf ) {
                        
                        buf = tmpBuf;
                        box = tmpBox;

                    }
                }
            }


            var clamped
            if ( this.coords ) {

                // move prev position into the box
                clamped = box.clampPoint( this.coords );

            } else {

                // use the center of the new box
                clamped = box.getCenter();
                
            }
            
            // clamped should now be at intended center of label -
            // move to top left
            this.div.style.left = ( clamped.x + boxAdj.x ) + 'px';
            this.div.style.top = ( clamped.y + boxAdj.y ) + 'px';

            this.bbox = new THREE.Box2(
                clamped,
                new THREE.Vector2( clamped.x + this.dims.width,
                                   clamped.y + this.dims.height )
            );

            // set coords to center of label
            this.coords = clamped;            
            
        } else {

            console.log( 'no room for constellation label ' + this.constell.nom );
            // if ( this.coords ) {
            //     this.div.style.left = ( this.coords.x - this.div.clientWidth / 2 ) + 'px';
            //     this.div.style.top = ( this.coords.y - this.div.clientHeight / 2 ) + 'px';
            //     this.bbox = new THREE.Box2();
            //     this.bbox.setFromCenterAndSize(
            //         this.coords,
            //         new THREE.Vector2( this.div.clientWidth, this.div.clientHeight )
            //     );
            // }
        }

        this.div.style.display = 'block';
        this.div.style.opacity = 0.3;
        
    },
};


var ConstellationDisplay = function ( scene, infoTextGroup,
                                      camera, renderer, starDistance ) {

    this.scene = scene;
    this.infoTextGroup = infoTextGroup;
    this.camera = camera;
    this.renderer = renderer;
    this.windowBox = new THREE.Box2(
        new THREE.Vector2( 0, 0 ),
        new THREE.Vector2( renderer.context.canvas.width,
                           renderer.context.canvas.height )
    );

    this.starDistance = starDistance;
    this.displayMode = 0;
    this.enabled = true;
    
    var parent = document.getElementById( "WebGL-output" );
    this.starDivs = new ElemStore('div', 'starInfo', parent, 80);
    this.constellDivs = new ElemStore('div', 'constellInfo', parent, 20);

    this.frustum = new THREE.Frustum();
    this.raycaster = new THREE.Raycaster();

    this.displayConstellations();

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

        return true;

        // return this.displayMode === this.shortNames ||
        //     this.displayMode === this.greekOrBright ||
        //     this.displayMode === this.greekLettersBright ||
        //     this.displayMode === this.greekLetters;

    },
    
    displayOff: function () {

        return this.displayMode === this.noDisplay;

    },

    nextDisplayMode: function () {

        var off = this.displayOff();
        var modeMax = this.displayModeMax ;
        this.displayMode = ( this.displayMode + 1 ) % modeMax;

        if ( off && !this.displayOff() ) {

            this.scene.add( this.infoTextGroup );

        } else if ( !off && this.displayOff() ) {

            this.scene.remove( this.infoTextGroup );

        }
    },
    
    getInfoDiv: function () {

        this.starDivs.get();

    },

    getConstellDiv: function () {

        this.constellDivs.get();

    },

    clearDisplay: function () {

        this.scene.remove( this.infoTextGroup );

        //this.clearStarInfoDisplay();
        //this.clearConstellInfoDisplay();

    },
    
    clearStarInfoDisplay: function () {

        var items = DisplayItem.prototype.items;
        for ( var idx = 0; idx < items.length; idx++ ) {

            items[ idx ].clearDisplay();
            items[ idx ] = null;

        }
        DisplayItem.prototype.items = [];
        this.starDivs.clearDisplay();

    },

    clearConstellInfoDisplay: function () {

        var items = ConstellationItem.prototype.items;
        for ( var idx = 0; idx < items.length; idx++ ) {

            items[ idx ].clearDisplay();

        }

    },

    disable: function () {

        this.enabled = false;
        this.scene.remove( this.infoTextGroup );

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

    checkStarNeighbors: function ( star1 ) {

        star1.arcList = [ { left: 0, right: twoPi } ]; 
        
        var constell;
        for ( var cstl in constellations ) {

            if ( constellations.hasOwnProperty( cstl ) ) {
            //if ( cstl == 'Tau' ) {

                constell = constellations[ cstl ];
                for ( var idx = 0; idx < constell.stars.length; idx++ ) {

                    var stardata = constell.stars[ idx ];
                    var star = stardata.star;

                    if ( star && star.mesh && star !== star1 ) {

                        this.checkStarNeighbor(
                            star1,
                            star.mesh.position,
                            star.spherical,
                            star.mesh.geometry.parameters.radius
                        );

                        if ( star.sprite && star.sprite.spherical ) {

                            // sprite has been positioned
                            this.checkStarNeighbor(
                                star1,
                                star.sprite.position,
                                star.sprite.spherical,
                                star.sprite.radius
                            );
                            
                        }
                    }

                    if ( star1.arcList.length === 0 ) return;

                }
            }
        }
    },

    checkStarNeighbor: function ( star1 , position, spherical, radius ) {

        // remove arc of star and its label, if any, from arc
        // intervals in star1.arcList
        var dist = star1.mesh.position.distanceTo( position );
        var r1 = star1.mesh.geometry.parameters.radius * 1.2 + star1.sprite.radius;
        var r2 = radius * 1.2  + star1.sprite.radius;
        var halfArc = findAngle( r1, r2, dist );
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
        
        star1.arcList = removeArcInList( arc, star1.arcList );

        if ( arc2 ) {

            star1.arcList = removeArcInList( arc2, star1.arcList );

        }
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


    tryAddStarInfo: function ( star, color ) {

        // First, check that the star is on screen and
        // that nothing is in front of it.
        
        // if ( !this.frustum.containsPoint( star.mesh.position ) ) return null;

        // var vector = getProjectedCoordinates( star.mesh, this.camera );
        // var coords = projectedCoordinatesToScreen( vector, this.renderer );
        // if ( !coords ) return null;

        // this.raycaster.setFromCamera( vector, this.camera );
        
        // var intersections = this.raycaster.intersectObjects(
        //     [ earth.mesh, sun.mesh, moon.mesh,
        //       mercury.mesh, venus.mesh, mars.mesh, jupiter.mesh,
        //       saturn.mesh, uranus.mesh, neptune.mesh,
        //       star.mesh ]
        // );
        // if ( intersections.length === 0 ||
        //      intersections[ 0 ].object !== star.mesh ) {

        //     return null;

        // }

        // var coords = toScreenPosition( star.mesh, this.camera, this.renderer );
        // if ( !coords ) return false;

        // var vector = new THREE.Vector3();
        // vector.setFromMatrixPosition(star.mesh.matrixWorld);
        // vector.project( this.camera );
        // this.raycaster.setFromCamera( vector, this.camera );
        
        // var intersections = this.raycaster.intersectObjects(
        //     [ earth.mesh, sun.mesh, moon.mesh,
        //       mercury.mesh, venus.mesh, mars.mesh, jupiter.mesh,
        //       saturn.mesh, uranus.mesh, neptune.mesh,
        //       star.mesh ]
        // );
        // if ( intersections[ 0 ].object !== star.mesh )
        //     return false;

        
        // I don't know why 800, but it works well.
        // var adj = 3 + ( star.mesh.geometry.parameters.radius / this.starDistance ) *
        //     this.camera.zoom * 800;
        
        //var label = star.getShortName();
        var label;

        // switch ( this.displayMode ) {

        // // case 1: 
        // //     label = star.getCommonName();
        // //     break;

        // case this.shortNames:
        //     label =
        //         ( star.magnitude <= 3.9 || star.getWellKnownName() ) ?
        //         star.getShortName() : '';
        //     //label = star.magnitude <= 4 ? greekAlpha[star.letter] : '';
        //     break;

        // case this.greekLettersBright:
        //     label = star.magnitude <= 3.9 ? greekAlpha[star.letter] : '';
        //     break;

        // case this.greekLetters:
        //     label = greekAlpha[star.letter];
        //     break;

        // case this.greekOrBright:
            label = greekAlpha[star.letter] ||
                (star.magnitude <= 3.9 ? star.getLetter() : '');
        //     break;

        // case this.all:
        //     label = star.getLetter();
        //     break;

        // case this.bsNumbers:
        //     label = star.bsNo;
        //     color = 'grey';
        //     break;

        // }

        star.sprite = createLabelSprite( color, label );
        // if ( label && label.length <= 2 ) {

        //     var div = this.starDivs.get();

        //     div.innerHTML = label;
        //     div.style.color = color;

        //     var displayItem = new DisplayItem( star, coords, adj, div,
        //                                        this.windowBox );
        // } else {

        //     var displayItem = new DisplayItem( star, coords, adj );

        // }

        // return displayItem;

    },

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

    displayConstellationLabels: function() {

        var constell;
        for ( var cstl in constellations ) {

            if ( cstl !== '' && constellations.hasOwnProperty( cstl ) ) {

                constell = constellations[ cstl ];

                constell.sprite = createLabelSprite(
                    colors[ constell.color ],
                    constell.nom,
                    28,
                    0.4
                );
                constell.sprite.spherical = new THREE.Spherical(
                    distance * 1.0002,
                    radians( 90 - constell.spritePos.latitude ),
                    radians( 90 + constell.spritePos.longitude ),
                );

                constell.sprite.position.setFromSpherical( constell.sprite.spherical );

                this.infoTextGroup.add( constell.sprite );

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
