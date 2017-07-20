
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

        for ( var idx = 0; idx < this.elemCt; idx++ ) {

            this.elems[ idx ].style.opacity = 0;

        }

        this.elemCt = 0;

    },

};


var DisplayItem = function ( star, coords, adj, zoom ) {

    this.star = star;
    this.coords = coords;

    this.items.push( this );

    this.adj = adj;

};

DisplayItem.prototype = {

    constructor: DisplayItem,

    items: [],

    clearDisplay: function () {
        
        delete this.neighbors;
        delete this.adj;
        delete this.coords;
        delete this.box;
        delete this.bbox;

    },
    
    clientWidth: function () { return this.div ? this.div.clientWidth : 0; },

    clientHeight: function () { return this.div ? this.div.clientHeight : 0; },
    
    // elems are neighbors if their labels could possible touch each
    // other or come close to respective stars
    isNeighbor: function ( otherItem ) {

        if ( this === otherItem ) return false;

        if ( !this.div && !otherItem.div ) return false;
        
        var xDist = Math.abs( this.coords.x - otherItem.coords.x );
        var yDist = Math.abs( this.coords.y - otherItem.coords.y );

        return xDist < ( this.adj + this.clientWidth() +
                         otherItem.adj + otherItem.clientWidth() ) &&
            yDist < ( this.adj + this.clientHeight() +
                      otherItem.adj + otherItem.clientHeight() );

    },
    
    findNeighbors: function () {

        var hasDiv = !!this.div;
        
        if ( hasDiv ) {
            
            this.neighbors = [];

        }

        var item;
        for ( var idx = 0; idx < this.items.length; idx++ ) {

            item = this.items[ idx ];
            if ( this.isNeighbor( item ) ) {

                // if you don't have a div, it doesn't matter who
                // your neighbors are, only that you should be
                // counted as a neighbor of any that have a div.
                
                if ( hasDiv ) {

                    this.neighbors.push( item );

                }

                if ( item.div ) {

                    item.neighbors.push( this );

                }
            }
        }
    },

    checkNeighbors: function ( box, withUnlabeled ) {

        var pt = new THREE.Vector2();
        var distance = 20; // "far enough", and a value for "no neighbors"
        var item;
        
        for ( var idx = 0; idx < this.neighbors.length; idx++ ) {

            item = this.neighbors[ idx ];

            // how far from neighbor star, beyond the minimum
            if ( withUnlabeled || item.div ) {
                
                distance = Math.min( distance, box.distanceToPoint( item.coords ) - item.adj );

            }
            
            if ( distance > 0 && item.box ) {

                if ( box.intersectsBox( item.box ) ) {

                    return -1;

                } else {

                    distance = Math.min( distance,
                                         box.distanceToPoint( item.box.min ) );
                    distance = Math.min( distance,
                                         box.distanceToPoint( item.box.max ) );

                    pt.x = item.box.max.x;
                    pt.y = item.box.min.y;
                    distance = Math.min( distance,
                                         box.distanceToPoint( pt ) );

                    pt.x = item.box.min.x;
                    pt.y = item.box.max.y;
                    distance = Math.min( distance,
                                         box.distanceToPoint( pt ) );

                }
            }
        }

        return distance;

    },

    adjustAndDisplayLabel: function( withUnlabeled ) {

        if ( !this.div ) return;
        
        var box;
        var boxIdx = -1;
        var dist = -20;
        var ascentAdj = stringAscends( this.div.innerHTML ) ? 0 : 5;
        var descentAdj = stringDescends( this.div.innerHTML ) ? 0 : 3;

        // find position most distant from neighbors
        for ( var idx = 0; idx < 10; idx++ ) {

            box = this.makeLabelBox( idx, box, ascentAdj, descentAdj );

            var newDist = this.checkNeighbors( box, withUnlabeled );

            if (newDist > dist ) {

                dist = newDist;
                boxIdx = idx;

            }
        }

        if ( dist > 0 ) {

            this.box = this.makeLabelBox( boxIdx, box, ascentAdj, descentAdj );
            this.div.style.left = box.min.x + 'px';
            this.div.style.top = box.min.y + 'px';
            this.div.style.opacity = 0.6;
            return true;
            
        } else {
            // debug
            console.log( 'Label doesn\'t fit: ' + this.div.innerHTML +
                         '(' + this.coords.x + ', ' + this.coords.y + ')' );
            //this.box = this.makeLabelBox( 0, box );
            //this.div.style.left = box.min.x + 'px';
            //this.div.style.top = box.min.y + 'px';
            //this.div.style.opacity = 0.6;
            return false;
        }
    },

    makeLabelBox: function ( positionId, box, ascentAdj, descentAdj ) {

        var div = this.div;
        var htAdj = ascentAdj + descentAdj;
        var divHeight = div.clientHeight - htAdj;
        
        switch ( positionId ) {

        case 0:
            // to immediate right
            return makeBox( this.coords.x + this.adj,
                            this.coords.y - div.clientHeight/2 + ascentAdj,
                            div.clientWidth, divHeight,
                            box );

        case 1:
            // to right and below
            return makeBox( this.coords.x + this.adj / sqrt2,
                            this.coords.y - ascentAdj,
                            div.clientWidth, divHeight,
                            box );

        case 2:
            // to right and above
            return makeBox( this.coords.x + this.adj / sqrt2,
                            this.coords.y - divHeight - this.adj / sqrt2 ,
                            div.clientWidth, divHeight,
                            box );

        case 3:
            // starts directly below
            return makeBox( this.coords.x,
                            this.coords.y + this.adj - ascentAdj,
                            div.clientWidth, divHeight,
                            box );

        case 4:
            // starts directly above
            return makeBox( this.coords.x,
                            this.coords.y - this.adj - divHeight,
                            div.clientWidth, divHeight,
                            box );

        case 5:
            // centered below
            return makeBox( this.coords.x - div.clientWidth / 2,
                            this.coords.y + this.adj - ascentAdj,
                            div.clientWidth, div.clientHeight,
                            box );

        case 6:
            // centered above
            return makeBox( this.coords.x - div.clientWidth / 2,
                            this.coords.y - this.adj - divHeight,
                            div.clientWidth, divHeight,
                            box );

        case 7:
            // to left
            return makeBox( this.coords.x - this.adj - div.clientWidth,
                            this.coords.y - div.clientHeight / 2 + ascentAdj,
                            div.clientWidth, divHeight,
                            box );

        case 8:
            // to left below
            return makeBox( this.coords.x - div.clientWidth,
                            this.coords.y + this.adj / sqrt2 - ascentAdj,
                            div.clientWidth, divHeight,
                            box );

        case 9:
            // to left above
            return makeBox( this.coords.x - div.clientWidth,
                            this.coords.y - div.clientHeight - this.adj / sqrt2 + ascentAdj,
                            div.clientWidth, divHeight,
                            box );

        }
        
    },

    boundingBox: function () {

        if ( this.bbox ) return this.bbox;

        if ( !this.box ) return null;
        
        
        var min = new THREE.Vector2( this.coords.x - this.adj,
                                     this.coords.y - this.adj );
        var max = new THREE.Vector2( this.coords.x + this.adj,
                                     this.coords.y + this.adj );

        this.bbox = new THREE.Box2( min, max );

        this.bbox.union( this.box );

        return this.bbox;

    },
    
};

var ConstellationItem = function( defaultPosition, div ) {

    this.coords = defaultPosition;
    this.div = div;

    this.initBox = new THREE.Box2();
    this.initBox.setFromCenterAndSize(
        defaultPosition,
        new THREE.Vector2( 3 * div.clientWidth, 5 * div.clientHeight )
    );
    
    this.items.push( this );

};

ConstellationItem.prototype = {

    items: [],
    
    clearDisplay: function () {
        
        this.div.style.opacity = 0;
        delete this.coords;
        delete this.bbox;
        delete this.initBox;

    },

    boundingBox: function () { return this.bbox; },

    isNeighbor: function ( item ) {

        var bbox = item.boundingBox();
        
        return bbox && this.initBox.intersectsBox( bbox );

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

        if ( this.div.innerHTML === 'Scutum' ) {
            console.log('Scutum');
        }
        if ( this.div.innerHTML === 'Serpens Cauda' ) {
            console.log('Serpens C');
        }

        
        var boxList = this.checkNeighbors( this.initBox );
        
        if ( boxList.length > 0 ) {

            var tmpCenter;
            var tmpDist;
            var center;
            var dist = 10000; //

            // choose the box that is best in some sense
            // on this try, that means closest to the original center.

            for ( var idx = 0; idx < boxList.length; idx++ ) {

                tmpCenter = boxList[ idx ].getCenter();
                tmpDist = tmpCenter.distanceTo( this.coords );

                if ( tmpDist < dist ) {

                    dist = tmpDist;
                    center = tmpCenter;
                    
                }
            }

            
            // center the div on the "best center" that we have found
            this.div.style.left = (center.x - this.div.clientWidth / 2) + 'px';
            this.div.style.top = (center.y - this.div.clientHeight / 2) + 'px';
            this.bbox = new THREE.Box2();
            this.bbox.setFromCenterAndSize(
                center,
                new THREE.Vector2( this.div.clientWidth, this.div.clientHeight )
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

        this.div.style.opacity = 0.6;
        
    },
};


var ConstellationDisplay = function ( camera, renderer, starDistance ) {

    this.camera = camera;
    this.renderer = renderer;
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
    greekOrBright: 2,
    all: 3,
    bsNos: 4,
    greekLettersBright: 5,
    greekLetters: 6,
    displayModeMax: 4,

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
        
        this.displayMode = ( this.displayMode + 1 ) % this.displayModeMax;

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

        }
        DisplayItem.prototype.items = [];
        this.starDivs.clearDisplay();

    },

    clearConstellInfoDisplay: function () {

        var items = ConstellationItem.prototype.items;
        for ( var idx = 0; idx < items.length; idx++ ) {

            items[ idx ].clearDisplay();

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
                //var cstl = 'SrC';
                var constell = constellations[ cstl ];
                this.checkConstellationDisplay( constell );

                //         var cstl = 'Sct';
                // var constell = constellations[ cstl ];
                // this.checkConstellationDisplay( constell );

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
        var namePosition = new THREE.Vector2( 0, 0 );
        for ( var idx = 0; idx < constell.stars.length; idx++ ) {

            var stardata = constell.stars[ idx ];
            var star = stardata.star;

            if ( star && star.mesh ) {

                var nextStar = this.tryAddStarInfo( star, colors[ constell.color ] );
                if ( nextStar ) {

                    starCount++;
                    namePosition.add( nextStar.coords );
                    
                }
            }
        }

        if ( starCount > 0 && this.constellationDisplayOn() ) {
            
            // Center constellation name on the
            // barycenter of its stars on screen.
            // Need to adjust this to avoid labels and labeled stars,
            // especially those with names.  And maybe don't move it
            // as we step through the degrees of labeling.
            namePosition.divideScalar( starCount );

            var div = this.constellDivs.get();
            div.innerHTML = constell.nom;
            if ( this.displayMode === this.shortNames && constell.explan ) {

                div.innerHTML +=
                    '<br><span class="explan">' +
                    constell.explan + '</span>';

            }
            
            div.style.color = colors[ constell.color ];

            new ConstellationItem( namePosition, div );

        }
    },


    tryAddStarInfo: function ( star, color ) {

        // First, check that the star is on screen and
        // that nothing is in front of it.
        
        if ( !this.frustum.containsPoint( star.mesh.position ) ) return null;

        var vector = getProjectedCoordinates( star.mesh, this.camera );
        var coords = projectedCoordinatesToScreen( vector, this.renderer );
        if ( !coords ) return false;

        this.raycaster.setFromCamera( vector, this.camera );
        
        var intersections = this.raycaster.intersectObjects(
            [ earth.mesh, sun.mesh, moon.mesh,
              mercury.mesh, venus.mesh, mars.mesh, jupiter.mesh,
              saturn.mesh, uranus.mesh, neptune.mesh,
              star.mesh ]
        );
        if ( intersections[ 0 ].object !== star.mesh ) return null;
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
        var displayItem = new DisplayItem( star, coords, adj );
        
        //var label = star.getShortName();
        var label;

        switch ( this.displayMode ) {

        // case 1: 
        //     label = star.getCommonName();
        //     break;

        case this.shortNames:
            label =
                ( star.magnitude <= 4.1 || star.getCommonName() ) ?
                star.getShortName() : '';
            //label = star.magnitude <= 4 ? greekAlpha[star.letter] : '';
            break;

        case this.greekLettersBright:
            label = star.magnitude <= 4.1 ? greekAlpha[star.letter] : '';
            break;

        case this.greekLetters:
            label = greekAlpha[star.letter];
            break;

        case this.greekOrBright:
            label = greekAlpha[star.letter] ||
                (star.magnitude <= 4 ? star.getLetter() : '');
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

            displayItem.div = this.starDivs.get();

            //div.innerHTML = star.getShortName();
            displayItem.div.innerHTML = label;
            displayItem.div.style.color = color;
            displayItem.findNeighbors();

            return displayItem;

        } else {

            displayItem.findNeighbors();
            return null;

        }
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
        if ( intersections[ 0 ].object !== planet.mesh ) return false;

        // planet.distance is in AU = 10000
        var adj = planet.mesh.geometry.parameters.radius / (planet.distance * 8);

        // abort if planet is probably not visible
        if ( adj < .5 ) {
            return;
        }
        
        var displayItem = new DisplayItem( planet, coords, adj );
        
        var label = planet.getName();
        displayItem.div = this.starDivs.get();

        displayItem.div.innerHTML = label;
        displayItem.div.style.color = color;
            
        displayItem.findNeighbors();
 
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
