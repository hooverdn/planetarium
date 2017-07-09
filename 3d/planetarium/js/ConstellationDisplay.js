
var ElemStore = function ( elemType, elemClass, parent, ct ) {

    this.elemType = elemType;
    this.elemClass = elemClass;
    this.parent = parent;

    this.elems = [];
    this.elemCt = 0;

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

        }

        this.elemCt = 0;

    },

};


var ConstellationDisplay = function ( camera, renderer, starDistance ) {

    this.camera = camera;
    this.renderer = renderer;
    this.starDistance = starDistance;

    var parent = document.getElementById( "WebGL-output" );
    this.starDivs = new ElemStore('div', 'starInfo', parent, 80);
    this.constellDivs = new ElemStore('div', 'constellInfo', parent, 20);

    this.frustum = new THREE.Frustum();
};


ConstellationDisplay.prototype = {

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

    displayConstellation: function ( constell, displayType ) {

        if ( !this.frustum.intersectsBox( constell.box ) ) return;
        
        // XXX: should we sort stars by letter?
        var starDisplayed = false;
        for ( var idx = 0; idx < constell.stars.length; idx++ ) {

            var stardata = constell.stars[ idx ];
            var star = stardata.star;

            if ( star && star.mesh ) {

                starDisplayed =
                    this.displayStarInfo( star, constell.color, displayType ) ||
                    starDisplayed;

            }
        }

        if ( starDisplayed ) {

            // A hack: assuming the constellation barycenter is really in
            // world coordinates.
            // If any stars *were* displayed, move into frustum.
            if ( !this.frustum.containsPoint( constell.barycenter ) ) return;

            var coords = worldCoordsToScreen( constell.barycenter.clone(),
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


    displayStarInfo: function ( star, color, displayType ) {

        if ( !this.frustum.containsPoint( star.mesh.position ) ) return false;

        var coords = toScreenPosition( star.mesh, this.camera, this.renderer );
        if ( !coords ) return false;


        //var label = star.getShortName();
        var label;

        switch (displayType) {

        // case 1: 
        //     label = star.getCommonName();
        //     break;

        case 1:
            label = star.magnitude <= 4 ? star.getShortName() : '';
            //label = star.magnitude <= 4 ? greekAlpha[star.letter] : '';
            break;

        case 2:
            label = star.magnitude <= 4 ? greekAlpha[star.letter] : '';
            break;

        case 3:
            label = greekAlpha[star.letter];
            break;

        case 4:
            label = star.getLetter();
            break;

        case 5:
            label = star.bsNo;
            color = 'grey';
            break;

        }

        if ( label ) {

            var div = this.starDivs.get();

            //div.innerHTML = star.getShortName();
            div.innerHTML = label;
            div.style.opacity = 0.6;
            div.style.color = color;
    
            // I don't know why 1000, but it works well.  
            var adj = star.mesh.geometry.parameters.radius / this.starDistance * this.camera.zoom * 1000;
            //var adj = Math.ceil( Math.sqrt( star.brightness * 12*2 ) );
            div.style.left = (coords.x + adj + 2) + 'px';
            div.style.top = (coords.y - div.clientHeight/2) + 'px';
            //console.log(div.innerHTML + ' ' + star.brightness + ' ' + adj );

            console.log( div.innerHTML +
                         ' (' + div.style.left +
                         ', ' + div.style.top + ')' );

            return true;

        }

        return false;

    },

    displayPlanetInfo: function ( planet, color ) {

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
        div.style.opacity = 0.6;
        div.style.color = color;
    
            
        div.style.left = (coords.x + adj) + 'px';
        div.style.top = (coords.y - div.clientHeight/2) + 'px';
        //console.log(div.innerHTML + ' ' + star.brightness + ' ' + adj );

        console.log( div.innerHTML +
                     ' (' + div.style.left +
                     ', ' + div.style.top + '), adj ' + adj );

    },

    updateFrustum: function () {

        this.frustum.setFromMatrix(
            new THREE.Matrix4().multiplyMatrices(this.camera.projectionMatrix,
                                                 this.camera.matrixWorldInverse)
        );  

    },


};
