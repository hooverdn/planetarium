
var ElemStore = function ( elemType, elemClass, parent ) {

    this.elemType = elemType;
    this.elemClass = elemClass;
    this.parent = parent;

    this.elems = [];
    this.elemCt = 0;

}

ElemStore.prototype = {

    get: function () {

        if ( this.elemCt < this.elems.length ) {

            return this.elems[ this.elemCt++ ];

        } else {

            var elem = document.createElement( this.elemType );
            elem.classList.add( this.elemClass );
            this.parent.appendChild( elem );
            this.elems.push( elem );
            this.elemCt++;

            return elem;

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


var ConstellationDisplay = function ( camera, renderer ) {

    this.camera = camera;
    this.renderer = renderer;

    var parent = document.getElementById( "WebGL-output" );
    this.starDivs = new ElemStore('div', 'starInfo', parent);
    this.constellDivs = new ElemStore('div', 'constellInfo', parent);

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

    displayConstellation: function ( constell ) {

        // XXX: should we sort stars by letter?

        for ( var idx = 0; idx < constell.stars.length; idx++ ) {

            var stardata = constell.stars[ idx ];
            var star = stardata.star;
        
            if ( star && star.mesh ) {

                this.displayStarInfo( star, constell.color );

            }
        }

        // display constellation name
        var div = this.constellDivs.get();
        div.innerHTML = constell.nom;
        div.style.opacity = 0.2;
        div.style.color = constell.color;

        // A hack: assuming the constellation barycenter is really in
        // world coordinates.
        var coords = worldCoordsToScreen( constell.barycenter.clone(),
                                          this.camera, this.renderer );

        div.style.left = ( coords.x - div.clientWidth / 2 ) + 'px';
        div.style.top = ( coords.y - div.clientHeight / 2 ) + 'px';

        console.log( div.innerHTML +
                     ' (' + div.style.left +
                     ', ' + div.style.top + ')' );

    },


    displayStarInfo: function ( star, color ) {

        var label = star.getShortName();
        
        if ( label ) {

            var div = this.starDivs.get();

            div.innerHTML = star.getShortName();
            div.style.opacity = 0.6;
            div.style.color = color;
    
            var coords = toScreenPosition( star.mesh, this.camera, this.renderer );
            
            var adj = Math.ceil( Math.sqrt( star.brightness * 12*2 ) );
            div.style.left = (coords.x + adj) + 'px';
            div.style.top = (coords.y - div.clientHeight/2) + 'px';
            //console.log(div.innerHTML + ' ' + star.brightness + ' ' + adj );

            console.log( div.innerHTML +
                         ' (' + div.style.left +
                         ', ' + div.style.top + ')' );

        }
    },

};
