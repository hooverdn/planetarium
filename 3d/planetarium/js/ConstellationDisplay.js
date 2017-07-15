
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

        var elem;
        for ( var idx = 0; idx < this.elemCt; idx ++ ) {

            elem = this.elems[ idx ];
            elem.style.opacity = 0;
            delete elem.neighbors;
            delete elem.adj;
            delete elem.coords;
            delete elem.box;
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

    clientWidth: function () { return this.div ? this.div.clientWidth : 0; },

    clientHeight: function () { return this.div ? this.div.clientHeight : 0; },
    
    // elems are neighbors if their labels could possible touch each
    // other or come close to respective stars
    isNeighbor: function ( otherItem ) {

        if ( this === otherItem ) return false;

        if ( !this.div && !otherItem.div ) return false;
        
        var dist = this.coords.distanceTo( otherItem.coords );

        return dist < ( 2 * this.adj + this.clientWidth() + this.clientHeight() +
                        2 * otherItem.adj + otherItem.clientWidth() +
                        otherItem.clientHeight() );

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

            // how enough from neighbor star, beyond the minimum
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
                            this.coords.y + this.adj - divHeight,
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

};


var ConstellationDisplay = function ( camera, renderer, starDistance ) {

    this.camera = camera;
    this.renderer = renderer;
    this.starDistance = starDistance;
    this.displayMode = 0;
    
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

        DisplayItem.prototype.items = [];
        this.starDivs.clearDisplay();
        this.constellDivs.clearDisplay();

    },
    
    clearStarInfoDisplay: function () {

        this.starDivs.clearDisplay();

    },

    clearConstellInfoDisplay: function () {

        this.constellDivs.clearDisplay();

    },

    displayConstellations: function () {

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
                //var cstl = 'Tau';
                var constell = constellations[ cstl ];
                this.checkConstellationDisplay( constell );

            }
        }

        this.displayStarLabels();

    },

    checkConstellationDisplay: function ( constell ) {

        var box = new THREE.Box2();
        box.min.x = constell.box.min.x;
        box.min.y = constell.box.min.y;
        box.max.x = constell.box.max.x;
        box.max.y = constell.box.max.y;
        
        if ( !this.frustum.intersectsBox( constell.box ) ) return;
        
        // XXX: should we sort stars by letter?
        var starDisplayed = false;
        for ( var idx = 0; idx < constell.stars.length; idx++ ) {

            var stardata = constell.stars[ idx ];
            var star = stardata.star;

            if ( star && star.mesh ) {

                starDisplayed =
                    this.tryAddStarInfo( star, constell.color ) ||
                    starDisplayed;

            }
        }

        if ( starDisplayed ) {

            // A hack: assuming the constellation barycenter is really in
            // world coordinates.
            // If any stars *were* displayed, move into frustum.
            var point;
            var location;
            var locations = constell.labelLoc;// constell.barycenter ];

            if ( locations ) {
                
                for ( var idx = 0; idx < locations.length; idx++ ) {

                    point = getStarPosition( locations[ idx ][ 0 ],
                                             locations[ idx ][ 1 ] );
                    if ( this.frustum.containsPoint( point ) ) {

                        location = point;
                        break;
                    
                    }
                }
            }

            if ( !location ) return;
            
            var coords = worldCoordsToScreen( location,
                                              this.camera, this.renderer );
            if ( !coords ) return;

            // display constellation name
            var div = this.constellDivs.get();
            div.innerHTML = constell.nom;
            div.style.opacity = 0.3;
            div.style.color = constell.color;

            div.style.left = ( coords.x - div.clientWidth / 2 ) + 'px';
            div.style.top = ( coords.y - div.clientHeight / 2 ) + 'px';

            console.log( div.innerHTML +
                         ' (' + div.style.left +
                         ', ' + div.style.top + ')' );

        }
    },


    tryAddStarInfo: function ( star, color ) {

        // First, check that the star is on screen and
        // that nothing is in front of it.
        
        if ( !this.frustum.containsPoint( star.mesh.position ) ) return false;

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
        if ( intersections[ 0 ].object !== star.mesh ) return false;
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

        
        // I don't know why 1000, but it works well.
        var adj = 3 + ( star.mesh.geometry.parameters.radius / this.starDistance ) *
            this.camera.zoom * 1000;
        var displayItem = new DisplayItem( star, coords, adj );
        
        //var label = star.getShortName();
        var label;

        switch ( this.displayMode ) {

        // case 1: 
        //     label = star.getCommonName();
        //     break;

        case this.shortNames:
            label = star.magnitude <= 4 ? star.getShortName() : '';
            //label = star.magnitude <= 4 ? greekAlpha[star.letter] : '';
            break;

        case this.greekLettersBright:
            label = star.magnitude <= 4 ? greekAlpha[star.letter] : '';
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

            return true;

        } else {

            displayItem.findNeighbors();
            return false;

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
    
    updateFrustum: function () {

        this.frustum.setFromMatrix(
            new THREE.Matrix4().multiplyMatrices(this.camera.projectionMatrix,
                                                 this.camera.matrixWorldInverse)
        );  

    },


};
