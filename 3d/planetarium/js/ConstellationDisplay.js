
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

    // elems are neighbors if their labels could touch the
    areNeighbors: function ( div1, div2 ) {

        if ( div1 === div2 ) return false;
        
        var dist = Math.sqrt( Math.pow( div1.coords.x - div2.coords.x, 2 ) +
                              Math.pow( div1.coords.y - div2.coords.y, 2 ) );

        return dist < ( div1.adj + div1.clientWidth + div1.clientHeight +
                        div2.adj + div2.clientWidth + div2.clientHeight );

    },
    
    findNeighbors: function ( div ) {

        div.neighbors = [];

        var div2;
        for ( idx = 0; idx < this.elemCt; idx++ ) {

            div2 = this.elems[ idx ];
            if ( this.areNeighbors( div, div2 ) ) {

                div.neighbors.push( div2 );
                div2.neighbors.push( div );

            }                                    
        }
    }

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
};


ConstellationDisplay.prototype = {

    noDisplay: 0,
    shortNames: 1,
    greekLetters: 2,
    all: 3,
    bsNos: 4,
    greekLettersBright: 5,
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

                var constell = constellations[ cstl ];
                this.checkConstellationDisplay( constell );

            }
        }

        this.displayStarLabels();

    },

    checkConstellationDisplay: function ( constell ) {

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

        if ( !this.frustum.containsPoint( star.mesh.position ) ) return false;

        var coords = toScreenPosition( star.mesh, this.camera, this.renderer );
        if ( !coords ) return false;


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

            //div.innerHTML = star.getShortName();
            div.innerHTML = label;
            div.style.color = color;
    
            // I don't know why 1000, but it works well.  
            var adj = 1 + star.mesh.geometry.parameters.radius / this.starDistance * this.camera.zoom * 1000;

            div.coords = coords;
            div.adj = adj;

            this.starDivs.findNeighbors( div );
            return true;

        }

        return false;

    },

    tryAddPlanetInfo: function ( planet, color ) {

        var vector = new THREE.Vector3();
        planet.mesh.updateMatrixWorld();
        vector.setFromMatrixPosition(planet.mesh.matrixWorld);
        if ( !this.frustum.containsPoint( vector ) ) return false;

        var coords = toScreenPosition( planet.mesh, this.camera, this.renderer );

        if ( !coords ) return;
        
        // planet.distance is in AU = 10000
        var adj = planet.mesh.geometry.parameters.radius / (planet.distance * 8);

        // abort if planet is probably not visible
        if ( adj < .5 ) {
            return;
        }
        
        var label = planet.getName();
        var div = this.starDivs.get();

        div.innerHTML = label;
        div.style.color = color;
            
        div.coords = coords;
        div.adj = adj + 2;

        this.starDivs.findNeighbors( div );
 
    },

    checkNeighbors: function ( div, box ) {

        var div2;
        
        for ( var idx = 0; idx < div.neighbors.length; idx++ ) {

            div2 = div.neighbors[idx];
            if ( div !== div2 ) {

                if ( box.distanceToPoint( div2.coords ) < div2.adj ||
                     ( div2.box && box.intersectsBox( div2.box ) ) ) {

                    return false;

                }
            }
        }

        return true;
        
    },
    
    makeLabelBox: function ( div, position, box ) {

        switch ( position ) {

        case 0:
            // to immediate right
            return makeBox( div.coords.x + div.adj,
                            div.coords.y - div.clientHeight/2,
                            div.clientWidth, div.clientHeight,
                            box );

        case 1:
            // to right and below
            return makeBox( div.coords.x + div.adj / sqrt2,
                            div.coords.y,
                            div.clientWidth, div.clientHeight,
                            box );

        case 2:
            // to right and above
            return makeBox( div.coords.x + div.adj / sqrt2,
                            div.coords.y - div.clientHeight + div.adj / sqrt2,
                            div.clientWidth, div.clientHeight,
                            box );

        case 3:
            // starts directly below
            return makeBox( div.coords.x,
                            div.coords.y + div.adj,
                            div.clientWidth, div.clientHeight,
                            box );

        case 4:
            // starts directly above
            return makeBox( div.coords.x,
                            div.coords.y + div.adj - div.clientHeight,
                            div.clientWidth, div.clientHeight,
                            box );

        case 5:
            // centered below
            return makeBox( div.coords.x - div.clientWidth / 2,
                            div.coords.y, // + div.adj,
                            div.clientWidth, div.clientHeight,
                            box );

        case 6:
            // centered above
            return makeBox( div.coords.x - div.clientWidth / 2,
                            div.coords.y - div.adj - div.clientHeight,
                            div.clientWidth, div.clientHeight,
                            box );

        case 7:
            // to left
            return makeBox( div.coords.x - div.adj - div.clientWidth,
                            div.coords.y - div.clientHeight / 2,
                            div.clientWidth, div.clientHeight,
                            box );

        case 8:
            // to left below
            return makeBox( div.coords.x - div.clientWidth,
                            div.coords.y + div.adj / sqrt2,
                            div.clientWidth, div.clientHeight,
                            box );

        case 9:
            // to left above
            return makeBox( div.coords.x - div.clientWidth,
                            div.coords.y - div.clientHeight - div.adj / sqrt2,
                            div.clientWidth, div.clientHeight,
                            box );

        }
        
    },

    adjustAndDisplayLabel: function( div ) {

        var box;
        
        // for each position, it overlaps any neighbor
        for ( var idx = 0; idx < 10; idx++ ) {

            box = this.makeLabelBox( div, idx, box );
            if ( this.checkNeighbors( div, box ) ) {

                break;

            }
        }

        div.box = box;
        div.style.left = box.min.x + 'px';
        div.style.top = box.min.y + 'px';
        div.style.opacity = 0.6;

    },

    // actually, *planets* and stars
    displayStarLabels: function() {

        var elems = this.starDivs.elems;
        var ct = this.starDivs.elemCt;
        
        for ( var idx = 0; idx < ct; idx++ ) {

            this.adjustAndDisplayLabel( elems[ idx ] );

        }
    },
    
    updateFrustum: function () {

        this.frustum.setFromMatrix(
            new THREE.Matrix4().multiplyMatrices(this.camera.projectionMatrix,
                                                 this.camera.matrixWorldInverse)
        );  

    },


};
