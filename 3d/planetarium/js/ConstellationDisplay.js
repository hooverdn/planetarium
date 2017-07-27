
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
        this.initBox.intersect( windowBox );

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

var ConstellationItem = function( defaultPosition, div, windowBox ) {

    this.coords = defaultPosition;
    this.div = div;
    this.width = this.div.clientWidth;
    this.height = this.div.clientHeight;

    this.initBox = new THREE.Box2();
    this.initBox.setFromCenterAndSize(
        defaultPosition,
        new THREE.Vector2( 3.3 * div.clientWidth, 5.3 * div.clientHeight )
    );

    this.initBox.intersect( windowBox );

    this.items.push( this );

};

ConstellationItem.prototype = {

    items: [],
    
    clearDisplay: function () {
        
        this.div.style.opacity = 0;
        this.div.innerHTML = null;
        delete this.div.style.top;
        delete this.div.style.left;
        delete this.coords;
        delete this.bbox;
        delete this.initBox;
        this.div = null;

    },

    boundingBox: function () { return this.bbox; },

    isNeighbor: function ( item ) {

        var bbox = item.boundingBox();
        
        return item.div && bbox && this.initBox.intersectsBox( bbox );

    },

    divideBox: function (ourBox, theirBox, boxList ) {

        var boxList = boxList || [];
        var newBox;

        if ( !ourBox.intersectsBox( theirBox ) ) {

            boxList.push( ourBox );
            return;

        }
             
        
        if ( theirBox.min.x - ourBox.min.x >= this.div.clientWidth ) {

            newBox = ourBox.clone();
            newBox.max.x = theirBox.min.x;
            boxList.push( newBox );

        }

        if ( ourBox.max.x - theirBox.max.x >= this.div.clientWidth ) {

            newBox = ourBox.clone();
            newBox.min.x = theirBox.max.x;
            boxList.push( newBox );

        }

        if ( theirBox.min.y - ourBox.min.y >= this.div.clientHeight ) {

            newBox = ourBox.clone();
            newBox.max.y = theirBox.min.y;
            boxList.push( newBox );

        }

        if ( ourBox.max.y - theirBox.max.y >= this.div.clientHeight ) {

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

        var itemBBox = item.boundingBox();
        var newBoxList = [];

        for ( var idx = 0; idx < boxList.length; idx++ ) {

            this.divideBox( boxList[ idx ], itemBBox, newBoxList );
            
        }
        
        return newBoxList;
    },
    
    checkNeighbors: function( box ) {

        // start with the given box
        var boxList = [ box ];
        var item;

        // just go through everything - we will figure out which are
        // real neighbors as we go
        var items = DisplayItem.prototype.items;
        
        for ( var idx = 0; idx < items.length && boxList.length > 0; idx++ ) {

            item = items[ idx ];
            if ( this.isNeighbor( item ) ) {

                boxList = this.checkNeighbor( item, boxList );

            }
        }

        var items = ConstellationItem.prototype.items;

        for ( var idx = 0; idx < items.length && boxList.length > 0; idx++ ) {

            item = items[ idx ];
            if ( item !== this && this.isNeighbor( item ) ) {

                boxList = this.checkNeighbor( item, boxList );

            }
        }

        return boxList;
        
    },


    adjustAndDisplayLabel: function () {

        var boxList = this.checkNeighbors( this.initBox );
        
        if ( boxList.length > 0 ) {

            var tmpDist;
            var box;
            var dist = 10000;

            // choose the box that is best in some sense
            // on this try, that means closest to the original center.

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
            
            this.div.style.left = clamped.x + 'px';
            this.div.style.top = clamped.y + 'px';

            this.bbox = new THREE.Box2(
                clamped,
                new THREE.Vector2( clamped.x + this.width,
                                   clamped.y + this.height )
            );
            
        } else {

            this.div.style.left = ( this.coords.x - this.div.clientWidth / 2 ) + 'px';
            this.div.style.top = ( this.coords.y - this.div.clientHeight / 2 ) + 'px';
            this.bbox = new THREE.Box2();
            this.bbox.setFromCenterAndSize(
                this.coords,
                new THREE.Vector2( this.div.clientWidth, this.div.clientHeight )
            );

        }

        this.div.style.opacity = 0.3;
        
    },
};


var ConstellationDisplay = function ( camera, renderer, starDistance ) {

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

        var modeMax = this.displayModeMax ;
        if ( useCompass ) modeMax--;
        this.displayMode = ( this.displayMode + 1 ) % modeMax;

    },
    
    getInfoDiv: function () {

        this.starDivs.get();

    },

    getConstellDiv: function () {

        this.constellDivs.get();

    },

    clearDisplay: function () {

        this.clearStarInfoDisplay();
        this.clearConstellInfoDisplay();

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
            items[ idx ] = null;

        }
        ConstellationItem.prototype.items = [];
        this.constellDivs.clearDisplay();

    },

    disable: function () {

        this.enabled = false;
        this.clearDisplay();

    },

    enable: function () {

        this.enabled = true;

    },

    displayConstellations: function () {

        if ( !this.enabled ) return;

        this.clearDisplay();

        if ( this.displayOff() ) return;

        this.updateFrustum();

        // planets
        
        this.tryAddPlanetInfo( sun, null );
        this.tryAddPlanetInfo( moon, null );
        this.tryAddPlanetInfo( mercury, 'lime' );
        this.tryAddPlanetInfo( venus, 'lime' );
        this.tryAddPlanetInfo( mars, 'lime' );
        this.tryAddPlanetInfo( jupiter, 'lime' );
        this.tryAddPlanetInfo( saturn, 'lime' );
        this.tryAddPlanetInfo( uranus, 'lime' );
        this.tryAddPlanetInfo( neptune, 'lime' );
        
        var displayed = [];
        for ( var cstl in constellations ) {

            if ( constellations.hasOwnProperty( cstl ) ) {

                //var cstl = 'Vir';
                var constell = constellations[ cstl ];
                this.checkConstellationDisplay( constell );

            }
        }

        this.displayStarLabels();
        this.displayConstellationLabels();
    },

    checkConstellationDisplay: function ( constell ) {

        var box = new THREE.Box2();
        box.min.x = constell.box.min.x;
        box.min.y = constell.box.min.y;
        box.max.x = constell.box.max.x;
        box.max.y = constell.box.max.y;
        
        if ( !this.frustum.intersectsBox( constell.box ) ) return;
        
        var starCount = 0;
        var labeledStarCount = 0;
        var namePosition = new THREE.Vector2( 0, 0 );
        for ( var idx = 0; idx < constell.stars.length; idx++ ) {

            var stardata = constell.stars[ idx ];
            var star = stardata.star;

            if ( star && star.mesh ) {

                var nextStar = this.tryAddStarInfo( star, colors[ constell.color ] );
                if ( nextStar ) {

                    starCount++;
                    namePosition.add( nextStar.coords );

                    if ( nextStar.div ) labeledStarCount++;
                    
                }
            }
        }

        if ( labeledStarCount > 0 && this.constellationDisplayOn() ) {
            
            // Center constellation name on the
            // barycenter of its stars on screen.
            // Need to adjust this to avoid labels and labeled stars,
            // especially those with names.  And maybe don't move it
            // as we step through the degrees of labeling.
            namePosition.divideScalar( starCount );

            var div = this.constellDivs.get();
            div.innerHTML = constell.nom.replace( ' ', '<br>' );
            // if ( this.displayMode === this.shortNames && constell.explan ) {

            //     div.innerHTML +=
            //         '<br><span class="explan">' +
            //         constell.explan + '</span>';

            // }
            
            div.style.color = colors[ constell.color ];

            new ConstellationItem( namePosition, div, this.windowBox );

        }
    },


    tryAddStarInfo: function ( star, color ) {

        // First, check that the star is on screen and
        // that nothing is in front of it.
        
        if ( !this.frustum.containsPoint( star.mesh.position ) ) return null;

        var vector = getProjectedCoordinates( star.mesh, this.camera );
        var coords = projectedCoordinatesToScreen( vector, this.renderer );
        if ( !coords ) return null;

        this.raycaster.setFromCamera( vector, this.camera );
        
        var intersections = this.raycaster.intersectObjects(
            [ earth.mesh, sun.mesh, moon.mesh,
              mercury.mesh, venus.mesh, mars.mesh, jupiter.mesh,
              saturn.mesh, uranus.mesh, neptune.mesh,
              star.mesh ]
        );
        if ( intersections.length === 0 ||
             intersections[ 0 ].object !== star.mesh ) {

            return null;

        }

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
        var adj = 3 + ( star.mesh.geometry.parameters.radius / this.starDistance ) *
            this.camera.zoom * 800;
        
        //var label = star.getShortName();
        var label;

        switch ( this.displayMode ) {

        // case 1: 
        //     label = star.getCommonName();
        //     break;

        case this.shortNames:
            label =
                ( star.magnitude <= 3.9 || star.getWellKnownName() ) ?
                star.getShortName() : '';
            //label = star.magnitude <= 4 ? greekAlpha[star.letter] : '';
            break;

        case this.greekLettersBright:
            label = star.magnitude <= 3.9 ? greekAlpha[star.letter] : '';
            break;

        case this.greekLetters:
            label = greekAlpha[star.letter];
            break;

        case this.greekOrBright:
            label = greekAlpha[star.letter] ||
                (star.magnitude <= 3.9 ? star.getLetter() : '');
            break;

        case this.all:
            label = star.getLetter();
            break;

        case this.bsNumbers:
            label = star.bsNo;
            color = 'grey';
            break;

        }

        if ( label ) {

            var div = this.starDivs.get();

            div.innerHTML = label;
            div.style.color = color;

            var displayItem = new DisplayItem( star, coords, adj, div,
                                               this.windowBox );
        } else {

            var displayItem = new DisplayItem( star, coords, adj );

        }

        return displayItem;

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

        if ( !this.constellationDisplayOn() ) return;

        var items = ConstellationItem.prototype.items;
        
        for ( var idx = 0; idx < items.length; idx++ ) {

            items[ idx ].adjustAndDisplayLabel() ;

        }
    },

    updateFrustum: function () {

        this.frustum.setFromMatrix(
            new THREE.Matrix4().multiplyMatrices(this.camera.projectionMatrix,
                                                 this.camera.matrixWorldInverse)
        );  

    },


};
