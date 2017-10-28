/*
 * (MIT License)
 * Copyright 2017  Douglas N. Hoover
 * 
 * Permission is hereby granted, free of charge, to any person obtaining
 * a copy of this software and associated documentation files (the
 * "Software"), to deal in the Software without restriction, including
 * without limitation the rights to use, copy, modify, merge, publish,
 * distribute, sublicense, and/or sell copies of the Software, and to
 * permit persons to whom the Software is furnished to do so, subject to
 * the following conditions:
 * 
 * The above copyright notice and this permission notice shall be
 * included in all copies or substantial portions of the Software.
 * 
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
 * MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
 * LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
 * OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
 * WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
 */

var settingsElem = null;
var cameraControl;
var constellationDisplay;
var noDOC = false;
var refresh = null;

function isInElem( elem, pageX, pageY ) {

    if ( !elem ) return false;

    var domRect = elem.getBoundingClientRect();
    return domRect.x <= pageX && pageX <= domRect.x + domRect.width &&
        domRect.y <= pageY && pageY <= domRect.y + domRect.height;

}

// once everything is loaded, we run our Three.js stuff.
function init() {

    // Another rough test for "should we request full-screen?"
    // var requestFullScreen = navigator.userAgent.indexOf( 'Mobile' ) >= 0 ||
    //     navigator.userAgent.indexOf( 'Android' ) >= 0;



    // if ( isMobile ) {

    //     // declared at end of contextmenu.js
    //     contextMenu = document.getElementById( 'controls' );
    //     contextMenu.style.width = 'auto';
    //     contextMenu.style.height = 'auto';
    //     contextMenu.style[ 'font-size' ] = '28pt';


    //     if ( isApple ) {

    //         document.getElementById( 'toggleFullScreen' ).style.display = 'none';

    //     }
    // }
    
    // if ( requestFullScreen && screenfull.enabled ) {

    //     if ( !screenfull.isFullScreen ) {

    //         showFullScreenMenu();

    //     }

    //     // this should be like context menu, but with only
    //     // "set full screen" and "dismiss"
    //     window.addEventListener( 'focus', function ( event ) {

    //         if ( !screenfull.isFullScreen ) {

    //             showFullScreenMenu();
    //         }
    //     });

    // }

    //var useDeviceOrientation = false;
    
    // We need this check because otherwise we get an "elevation 0" event on
    // webkit browsers.
    if ( isMobile ) {

        if ( 'ondeviceorientationabsolute' in window ) {

            window.addEventListener('deviceorientationabsolute', absoluteOrientationHandler, false);

        }

        if ( 'ondeviceorientation' in window ||
             ( isApple && window.DeviceOrientationEvent ) ) {

            window.addEventListener('deviceorientation', deviceOrientationHandler, false);

        }
    }

    var raycaster = new THREE.Raycaster();
	var mouse = new THREE.Vector2();
    var bands = [];
    var bandsShowing = false;
    var fov = 60;

    var scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000000);
    var shellRadius = distance * 1.5;//0003; // + 5 * unit;

    var cameraGroup = new THREE.Group();
    var camera = new THREE.PerspectiveCamera(fov, window.innerWidth / window.innerHeight,
                                             0.0001, distance + 10*unit);
    var cameraHelper = new THREE.Object3D();
    cameraHelper.visible = false;
    camera.helper = cameraHelper;
    cameraGroup.add(camera);
    cameraGroup.add(cameraHelper);
    scene.add(cameraGroup);

    // Create a render and set the size.
    // Use logarithmic depth buffer to fix problem of lines in
    // front of stars or sun.
    var renderer = new THREE.WebGLRenderer(
        { logarithmicDepthBuffer: true }
    );
    renderer.setClearColor(new THREE.Color(0x000000, 1.0), 0 );
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.gammaInput = true;
    renderer.gammaOutput = true;

    var group = new THREE.Group();
    scene.add( group );
    var infoTextGroup = new THREE.Group();
    group.add( infoTextGroup );

    var solarSystem = new THREE.Group();
    group.add(solarSystem);
    var planetInfoGroup = new THREE.Group();
    planetInfoGroup.visible = false;
    solarSystem.add( planetInfoGroup );
    var pointLight = new THREE.PointLight(0xffffff,
                                          ssettings.get('planets', 'sunbrightness'),
                                          distance - unit,
                                          2);
    solarSystem.add(pointLight);

    solarSystem.rotateOnAxis(xaxis, radians(j2000obliquity));

    constellationDisplay =
        new ConstellationDisplay( infoTextGroup, planetInfoGroup, camera, renderer );

    // star with short name labels on mobile
    if ( isMobile ) constellationDisplay.nextDisplayMode();
    var unixtime = time.getTime();
    addPlanets(unixtime);
    addStars();
    constellationDisplay.addConstellationLabels();

    createBands();
    if (ssettings.get('view', 'lines')) {
        addBands();
    }

    // set earth back so pole points to declination 90 degrees.
    rotateAroundAxisAngle(earth.mesh, xaxis, -radians(j2000obliquity));

    // either do this or put zoom in settings and do the converse assignment
    ssettings.set('view', 'zoom', camera.zoom);
    // position camera on earth
    // The extra is to keep rounding errors in position of earth
    // from putting camera underground.
    camera.position.y = earth.mesh.geometry.parameters.radius + 0.0005;
    //plane.position.y = earth.mesh.geometry.parameters.radius + 0.0002;
    setCameraPosition(unixtime);

    function setLatLong(obj, latitude, longitude, unixtime) {

        unixtime = unixtime || time.getTime();
        latitude = Math.PI/2 - radians(latitude);
        longitude += siderealTimeAtGreenwichDegrees(unixtime);
        longitude = radians(longitude);

        var euler =
            new THREE.Euler( 0, longitude, -latitude );

        obj.setRotationFromEuler( euler );

    }

    function rotate(obj, elevation, rotation) {
        var q1 = new THREE.Quaternion();
        var euler =
            new THREE.Euler( elevation,
                             -rotation + Math.PI/2,
                             0,
                             'YXZ' );

        // assumes center at origin
        obj.setRotationFromEuler( euler );

    }

    setLatLong(cameraGroup, ssettings.get('location', 'latitude'),
               ssettings.get('location', 'longitude'));
    rotate(camera,
           radians(ssettings.get('view', 'elevation')),
           radians(ssettings.get('view', 'rotation')));
    camera.updateProjectionMatrix();

    cameraControl = new CameraControl(camera, renderer);

    cameraControl.startCallback = function () {

        var angles = {};
        angles.elevation = ssettings.get('view', 'elevation');
        angles.rotation = ssettings.get('view', 'rotation');
        return angles;

    }

    cameraControl.changeCallback = function (elevation, rotation) {

        if (elevation > 89) {
            elevation = 89;
        } else if ( elevation < 0 ) {
            elevation = 0;
        } else {
            elevation = Math.round(elevation * 10)/10;
        }
        rotation = (Math.round(rotation * 10)/10);
        if (rotation > 180) {
            rotation -= 360;
        } else if (rotation < -180) {
            rotation += 360;
        }
        ssettings.set('view', 'elevation', elevation);
        ssettings.set('view', 'rotation', rotation);

        setNumber('view', 'elevation');
        setNumber('view', 'rotation');

    }
    // if ( useDeviceOrientation ) {

    //     cameraControl.disable();

    // }
    
    var options1 = { passive: false };
    var options = { capture: true, passive: false };
    
    // add the output of the renderer to the html element
    var webglDiv = document.getElementById("WebGL-output");
    // this helps with iOS
    webglDiv.style.width = '100%';
    webglDiv.style.height = '100%';

    webglDiv.appendChild(renderer.domElement);
    

    if ( !disableMouseEvents ) {

        // "options1" is needed for IE.
        document.addEventListener( 'mousedown', onDocumentMouseDown, options1 );
        document.addEventListener( 'mousemove', onDocumentMouseMove, options1 );
        document.addEventListener( 'mouseup', onDocumentMouseUp, options1 );

    } else {

        document.addEventListener( 'click', function ( ev ) {

            if ( !disablePPointerEvents ) {
                ev.stopPropagation();
                ev.preventDefault();
            }
            
        }, options1 );
    }

    document.addEventListener( 'touchstart', onDocumentTouchStart, options1 );
    document.addEventListener( 'touchmove', onDocumentTouchMove, options1 );
    document.addEventListener( 'touchend', onDocumentTouchEnd, options1 );

    window.addEventListener( 'resize', onWindowResize );

    // call the render function
    var refreshTurnedOn = true;
    refreshSeries();

    
    function addStars () {

        var constell;
        var star;
        var constellList = [];

        for ( constell in constellations ) {

            if ( constellations.hasOwnProperty( constell ) ) {

                constellList.push( constell );
                var stardata = constellations[ constell ].stars;
                
                for (var idx = 0; idx < stardata.length; idx++) {
                    
                    star = stardata[idx].star;
                    if (!stardata[idx].star) {
                        
                        stardata[idx].star = new Star(stardata[ idx ]);
                        stardata[idx].star.stardata = stardata[ idx ];
                        constellationDisplay.addLabelsToStar( stardata[idx].star );

                    }
                    createFixedStar(stardata[idx].star);

                }
            }
        }

        var constellIdx = 0;
        constellationDisplay.setUpDirection();
        function addConstellLabel() {

            var constell = constellList[ constellIdx++ ];
            var stardata = constellations[ constell ].stars;
            
            for (var idx = 0; idx < stardata.length; idx++) {

                star = stardata[ idx ].star;

                // we can't do this till all the stars have been created;
                // only label stars that appear
                if ( star.mesh ) {
                    
                    constellationDisplay.tryAddStarLabels( star );

                }
            }
            if ( idx < constellList.length ) {

                setTimeout( addConstellLabel, 1 );
                render();

            }
        }
        setTimeout( addConstellLabel, 1 );
    }

    function refreshPlanetLabels() {

        constellationDisplay.setUpDirection();

        constellationDisplay.tryAddPlanetLabel( mercury );
        constellationDisplay.tryAddPlanetLabel( venus );
        constellationDisplay.tryAddPlanetLabel( mars );
        constellationDisplay.tryAddPlanetLabel( jupiter );
        constellationDisplay.tryAddPlanetLabel( saturn );
        constellationDisplay.tryAddPlanetLabel( uranus );
        constellationDisplay.tryAddPlanetLabel( neptune );
    }
    
    function refreshStarLabels() {

        for ( constell in constellations ) {

            if ( constellations.hasOwnProperty( constell ) ) {
                //if ( constell === 'Lyr' ) {

                var constellation = constellations[ constell ];
                constellationDisplay.orientConstellationLabels( constellation );
                var stardata = constellation.stars;
                
                for (var idx = 0; idx < stardata.length; idx++) {

                    star = stardata[ idx ].star;

                    // we can't do this till all the stars have been created;
                    // only label stars that appear
                    if ( star.mesh ) {
                        
                        constellationDisplay.orientStarLabels( star );

                    }
                }
            }
        }
    }

    function setPlanetPosition(planet, unixtime, center) {
        var pos = planet.getPosition(unit, unixtime);
        planet.mesh.position.set(pos.x, pos.z, - pos.y)
        if (center) {
            planet.mesh.position.add(center);
        }

        planet.spherical = new THREE.Spherical();
        //planet.mesh.updateMatrixWorld();
        var pos = planet.mesh.position.clone();
        //new THREE.Vector3().setFromMatrixPosition( planet.mesh.matrixWorld );
        planet.spherical.setFromVector3( pos.sub( camera.position ) );

    }

    function addPlanets(unixtime) {
        
        // planets
        
        createPlanet(sun, true);
        solarSystem.add(sun.mesh);

        createPlanet(mercury);
        solarSystem.add(mercury.mesh);
        constellationDisplay.addLabelToPlanet( mercury );
        
        createPlanet(venus);
        solarSystem.add(venus.mesh);
        constellationDisplay.addLabelToPlanet( venus );
        
        createPlanet(earth);
        solarSystem.add(earth.mesh);
        earth.mesh.material.emissive = new THREE.Color(0x010101);
        earth.mesh.material.emissiveIntensity = 1;
        earth.mesh.material.side = THREE.FrontSide;

        createPlanet(moon);
        solarSystem.add(moon.mesh);
        moon.mesh.material.emissive = new THREE.Color(0x010101);
        moon.mesh.material.emissiveIntensity = 1;

        createPlanet(mars);
        solarSystem.add(mars.mesh);
        constellationDisplay.addLabelToPlanet( mars );

        createPlanet(jupiter);
        solarSystem.add(jupiter.mesh);
        constellationDisplay.addLabelToPlanet( jupiter );

        createPlanet(saturn);
        solarSystem.add(saturn.mesh);
        constellationDisplay.addLabelToPlanet( saturn );

        createPlanet(uranus);
        solarSystem.add(uranus.mesh);
        constellationDisplay.addLabelToPlanet( uranus );

        createPlanet(neptune);
        solarSystem.add(neptune.mesh);
        constellationDisplay.addLabelToPlanet( neptune );

        refreshPlanets(unixtime);
    }

    function refreshPlanets(unixtime) {
        unixtime = unixtime || time.getTime();
        
        // planets
        setPlanetPosition(mercury, unixtime);
        setPlanetPosition(venus, unixtime);
        setPlanetPosition(earth, unixtime);
        setPlanetPosition(moon, unixtime);
        // should the follow be earth world position?
        //moon.mesh.lookAt(earth.mesh.position);
        setPlanetPosition(mars, unixtime);
        setPlanetPosition(jupiter, unixtime);
        setPlanetPosition(saturn, unixtime);
        setPlanetPosition(uranus, unixtime);
        setPlanetPosition(neptune, unixtime);

        if ( !isMobile ) {

            setPlanetLocations(unixtime);

        }

        // earth has moved - reset camera position
        setCameraPosition(unixtime);

    }

    var starFont;
    function redraw () {
        // only remove existing stars on case-by-case basis
        addStars();
        var unixtime = time.getTime();
        addPlanets(unixtime);

        setCameraPosition(unixtime);
    }

    /**
     *  Set position of group so camera is still on earth, and
     *  update camera position to take account of rotation of
     *  earth.
     */
    function setCameraPosition( unixtime ) {
        // move everything so earth is at the center - that
        // makes camera manipulation easier
        var pos = new THREE.Vector3();
        scene.updateMatrixWorld();
        pos.setFromMatrixPosition(earth.mesh.matrixWorld);
        group.position.sub( pos );

        setLatLong(cameraGroup, ssettings.get('location', 'latitude'),
                   ssettings.get('location', 'longitude'), unixtime);
    }

    // Crudely derived from list of B - V and corresponding colors.
    function bvToColor(b_v, level) {
        var min = 1.0 - level/10;
        var comin = 1.0 - min;
        var r, g, b ;
        if (b_v < -0.33) {
            r = g = min;
            b = 1.0;
        } else if (b_v <= .20) {
            // blue (-0.33) to white (0.20)
            b = 1.0;
            r = g = 1.0 - comin * (.20 - b_v)/.53 ;
        } else if (b_v <= .60) {
            // white (0.20) to yellow (0.68)
            r = g = 1.0;
            b = 1.0 + comin * (0.20 - b_v)/0.48;
        } else if (b_v <= 1.64) {
            // yellow (0.68) to red
            b = min;
            g = 1.0 + comin * (0.68 - b_v)/0.94;
            r = 1.0;
        } else {
            b = min;
            g = min;
            r = 1.0;
        }
        return new THREE.Color(r, g, b);
    }

    function disposeGeometryAndMaterial(mesh) {
        var geom = mesh.geometry;
        mesh.geometry = null;
        geom.dispose();
        var material = mesh.material;
        mesh.material = null;
        material.dispose();
    }
    
    function createFixedStar (star) {

        var baseRadius = ssettings.get('stars', 'starradius')*unit;
        var baseBrightness = ssettings.get('stars', 'starbrightness');
        var brightness = star.brightness;                 
        var mesh = star.mesh;
        var starTextMesh = star.textMesh;
        
        var noMesh = !mesh;
        var color = bvToColor(star.b_v, ssettings.get('stars', 'colorlevel'));
        var intrinsicBrightness = (color.r + color.g + color.b)/3.0;
        // why does camera.zoom need to be here?
        // twice, apparently for area
        brightness *= baseBrightness * camera.zoom * camera.zoom/intrinsicBrightness;
        if (brightness < 0.01) {
            if (mesh) {
                group.remove(mesh);
                disposeGeometryAndMaterial(mesh);
                star.mesh = null;
            }
            constellationDisplay.removeStarLabels( star );
            return;
        }
        var radius = baseRadius/camera.zoom;
        // if brightness is bigger than limit for emissive intensity,
        // increase radius so intensity * area == pi * brightness. 
        if (brightness > 1.0) {
            radius *= Math.sqrt(brightness);
            brightness = 1.0;
        }

        if (noMesh) {
            var geom = new THREE.CircleBufferGeometry(radius, 16);
            var material = new THREE.MeshBasicMaterial({
                color: color.multiplyScalar(brightness),
                //emissive: color.multiplyScalar(brightness),
                //emissiveIntensity: 1.0,
                lights: false,
                side: THREE.FrontSide,
            });
            mesh = new THREE.Mesh(geom, material);
            var theta = star.longitude * Math.PI/180;
            var phi = (90 - star.latitude) * Math.PI/180;
            star.spherical =
                new THREE.Spherical( distance, phi, Math.PI/2 + theta );
            mesh.position.setFromSpherical( star.spherical );
            mesh.lookAt(origin);
            group.add(mesh);
            star.mesh = mesh;
            //if ( star.constell === 'UMi' ) {

            // var label =
            //     ( star.magnitude <= 3.9 || star.getWellKnownName() ) ?
            //     star.getShortName() : '';
            // // var label = star.getLetter();
            // var sprite = createStarInfoSprite( star, mesh, label );
            // if ( sprite ) {
            //     var sDistance = distance + unit/10 +
            //         (label.length > 2 ? unit/10 : 0 );
            //     x = sDistance * Math.cos( theta ) * Math.sin(phi);
            //     y = sDistance * Math.cos(phi + Math.PI/160 );
            //     z = - sDistance * Math.sin( theta ) * Math.sin(phi + Math.PI/160);

            //     sprite.position.set( x, y, z );
            //     sprite.scale.multiplyScalar( unit/2.5 );
            //     scene.add( sprite );
            // }
            //}
        } else {
            // can we just replace the geometry?
            if (mesh.geometry.parameters.radius != radius) {
                group.remove(mesh);
                mesh.geometry.dispose();
                mesh.geometry = null;
                
                var geom = new THREE.CircleBufferGeometry(radius, 16);
                mesh = new THREE.Mesh(geom, mesh.material);
                var theta = star.longitude * Math.PI/180;
                var phi = (90 - star.latitude) * Math.PI/180;
                star.spherical =
                    new THREE.Spherical( distance, phi, Math.PI/2 + theta );
                mesh.position.setFromSpherical( star.spherical );
                // lookAt takes a position in world space - origin ends
                // up being the center of Earth
                mesh.lookAt(origin);  
                group.add(mesh);
                star.mesh = mesh;
            }
            mesh.material.color = color.multiplyScalar(brightness);
        }
        mesh.star = star;

    }

    function createPlanet(planet) {
        var mesh = planet.mesh;
        var geom = null;
        var material = null;
        if (mesh) {
            solarSystem.remove(mesh);
            geom = mesh.geometry;
            material = mesh.material;
        }
        
        if (planet.name == 'Sun') {
            // if it is the sun, color level and magnification can change
            material = material ||
                new THREE.MeshBasicMaterial({
                    side: THREE.FrontSide,
                });
            // always use color level 5 for sun because it doesn't refresh with stars
            material.color = new THREE.Color(bvToColor(0.656, 5));
            var radius = planet.radius * unit * ssettings.get('planets', 'sunmoonmag');
            if (!mesh || radius != mesh.geometry.radius) {
                if (geom) {
                    geom.dispose();
                }
                geom = new THREE.SphereBufferGeometry(radius, 180, 180);
                mesh = new THREE.Mesh(geom, material);
            }
            // else keep the old mesh, with modified material
        } else {
            var colorType = ssettings.get('planets', 'planetcolor');
            var color;
            switch (colorType) {

            case 'green':
                color = 0x00ff00;
                break;

            case 'blue':
                color = 0x1010ff;
                break;

            case 'white':
                color = 0xffffff;
                break;

            case 'natural':
                color = planet.color;
                break;
            };
            if (planet.name == 'Moon' || planet.name == 'Earth') {
                color = planet.color;
            }
            material = material || new THREE.MeshLambertMaterial({
                side: THREE.FrontSide,
                //wireframe: true,
                emissive: 0x020202,
                emissiveIntensity: 1.0,
            });
            material.color = new THREE.Color(color);

            var radius = planet.radius*unit;
            if (planet.name == 'Moon') {
                radius *= ssettings.get('planets', 'sunmoonmag');
            } else if (planet.name != 'Earth') {
                radius *= ssettings.get('planets', 'planetmag');
            }
            if (!mesh || mesh.geometry.parameters.radius != radius) {
                if (geom) {
                    geom.dispose();
                }
                geom = new THREE.SphereBufferGeometry(radius, 180, 180);
                mesh = new THREE.Mesh(geom, material);
            }
            // else keep the old mesh
        }
        planet.mesh = mesh;
        mesh.planet = planet;
    }

    function createBands() {
        var bandMaterial = new THREE.MeshBasicMaterial({
            color: 0x080808,
            transparent: false,
            side: THREE.BackSide,
        });
        var specialBandMaterial = new THREE.MeshBasicMaterial({
            color: 0x111100,
            transparent: false,
            side: THREE.BackSide,
        });

        var radius = distance * 1.2;
        
        // lines of longitude
        // 0 and 180 degrees
        createBand(radius, zaxis.clone(), specialBandMaterial)

        var axis = null;
        for (var idx = 15; idx < 180; idx += 15) {
            axis = zaxis.clone().applyAxisAngle(yaxis, idx*Math.PI/180);
            createBand(radius, axis, bandMaterial)
        }

        // lines of latitude
        for (var idx = 1; idx < 18; idx++) {
            var phi = idx*Math.PI/18;
            createBand(radius*Math.sin(phi), yaxis,
                       idx == 9 ? specialBandMaterial : bandMaterial,
                       new THREE.Vector3(0, radius*Math.cos(phi), 0));
        }

        // ecliptic
        var eclipticMaterial = new THREE.MeshBasicMaterial({
            color: 0x110011,
            transparent: false,
            side: THREE.BackSide,
        });
        var eclipticMesh = createBand(radius, yaxis, eclipticMaterial);
        eclipticMesh.rotateOnAxis(xaxis, radians(j2000obliquity));
    }
    
    function createBand(radius, axis, material, position) {
        var p1 = axis.clone().multiplyScalar(-.3*unit);
        var p2 = axis.clone().multiplyScalar(.3*unit);

        var tubeGeom = new THREE.TubeBufferGeometry(
            new THREE.LineCurve3(p1, p2),
            1, radius, 64
        );
        var mesh = new THREE.Mesh(tubeGeom, material);
        if (position) {
            mesh.position.set(position.x, position.y, position.z);
        }
        bands.push(mesh);
        return mesh;
    }

    function addBands() {
        if (!bandsShowing) {
            for (var idx = 0; idx < bands.length; idx++) {
                group.add(bands[idx]);
            }
            bandsShowing = true;
        }
    }
    
    function removeBands() {
        if (bandsShowing) {
            for (var idx = 0; idx < bands.length; idx++) {
                group.remove(bands[idx]);
            }
            bandsShowing = false;
        }
    }

    function render() {
        renderer.render(scene, camera);
    }

    refresh = function() {

        if ( !(isMobile && disablePPointerEvents) ) {

            var timeNow = time.getTime();
            refreshPlanets(timeNow);
            refreshPlanetLabels();
            refreshStarLabels();
            render();

        }
    }

    function refreshSeries() {

        if ( document.hidden ) {

            refreshTurnedOn = false;

        }
        
        if ( refreshTurnedOn ) {

            // XXX Restore!!
            var timeNow = time.getTime();
            ssettings.set('time', 'timeset', timeNow);
            // setting time will trigger a refresh
            setTimeout(refreshSeries, 15000);

        }
    }

    document.addEventListener( 'visibilitychange', function ( ev ) {

        if ( !document.hidden && !refreshTurnedOn ) {

            refreshTurnedOn = true;
            refreshSeries();

        }
    }, false );
    
    loadEarthTexture();
    loadFont();
    // sprites on background don't appear
    // if we load the milky way texture as it stands
    //loadMilkyWayTexture();

    // var shellMesh;
    // function loadMilkyWayTexture() {
    //     // var loader = new THREE.TextureLoader();
    //     // //var image = 'images/2000px-MessierStarChart.svg.png';
    //     // var image = 'images/MilkyWayRev.png';
    //     // var texture = loader.load( image, function (texture) {
    //     //     if (texture) {
    //     //         render();
    //     //     }
    //     // } );
    
    //     var shellGeom =
    //         new THREE.SphereBufferGeometry(shellRadius, 180, 180);
    //     var shellMaterial =
    //         new THREE.MeshBasicMaterial({
    //             //map: texture,
    //             color: 0x000000,
    //             transparent: true,
    //             opacity: 0.0,
    //             side: THREE.BackSide,
    //         });
    //     shellMesh = new THREE.Mesh(shellGeom, shellMaterial);
    //     shellMesh.rotateOnAxis(yaxis, Math.PI);
    //     scene.add(shellMesh);
    //     cameraControl.shellMesh = shellMesh;

    // }

    function loadEarthTexture() {
        var loader = new THREE.TextureLoader();
        loader.load('js/three.js/textures/land_ocean_ice_cloud_2048.jpg',
                    function (texture) {
                        earth.mesh.material.map = texture;
                        earth.mesh.material.needsUpdate = true;
                        //earth.mesh.material.overdraw = 0.5;
                        render();
                    });
        // need to rotate moon to face earth else this won't look right
        // loader.load('EarthAndMoon3D/EarthAndMoon3D/moon_color.jpg',
        //             function (texture) {
        //                 moon.mesh.material.map = texture;
        //                 moon.mesh.material.needsUpdate = true;
        //                 //earth.mesh.material.overdraw = 0.5;
        //                 render();
        //             });
    }
    
    function loadFont() {
        var loader = new THREE.FontLoader();
        loader.load('js/three.js/fonts/helvetiker_regular.typeface.json',
                    function ( font ) {
                        if (font) {
                            starFont = font;
                            redraw();
                            displayText( font );
                        }
                    });
    }

    function displayText( font ) {
        var material = new THREE.MeshBasicMaterial( {
            color: 0x444444,
            transparent: true,
            opacity: 0.5,
        });
        var height = earth.mesh.geometry.parameters.radius;

        // Zenith marker
        // var tgPlus = new THREE.TextGeometry( '+', {
        //     font: font,
        //     size: 0.15,
        //     height: 0.1,
        // });
        // var tmPlus = new THREE.Mesh(tgPlus, material);
        // var bBox = new THREE.Box3().setFromObject( tmPlus );
        // console.log( 'zenith bbox ' + JSON.stringify( bBox ) );
        // tmPlus.position.x = - 0.5 * ( bBox.max.x - bBox.min.x );
        // tmPlus.position.y = height + 5;
        // tmPlus.position.z = - 0.5 * ( bBox.max.z - bBox.min.z );
        // tmPlus.lookAt(camera.position);
        // cameraGroup.add(tmPlus);

        var tgE = new THREE.TextGeometry('E', {
            font: font,
            size: 0.1,
            height: 0.1
        });
        var tmE = new THREE.Mesh(tgE, material);
        tmE.position.x = 0;
        tmE.position.y = height;
        tmE.position.z = -5;
        tmE.lookAt(camera.position);
        cameraGroup.add(tmE);

        var tgN = new THREE.TextGeometry('N', {
            font: font,
            size: 0.1,
            height: 0.1
        });
        var tmN = new THREE.Mesh(tgN, material);
        tmN.position.x = -5;
        tmN.position.y = height
        tmN.position.z = 0;
        tmN.lookAt(camera.position);
        cameraGroup.add(tmN);
        
        var tgW = new THREE.TextGeometry('W', {
            font: font,
            size: 0.1,
            height: 0.1
        });
        var tmW = new THREE.Mesh(tgW, material);
        tmW.position.x = 0;
        tmW.position.y = height;
        tmW.position.z = 5;
        tmW.lookAt(camera.position);
        cameraGroup.add(tmW);

        var tgS = new THREE.TextGeometry('S', {
            font: font,
            size: 0.1,
            height: 0.1
        });
        var tmS = new THREE.Mesh(tgS, material);
        tmS.position.x = 5;
        tmS.position.y = height;
        tmS.position.z = 0;
        tmS.lookAt(camera.position);
        cameraGroup.add(tmS);

        var nameGeom = new THREE.TextGeometry(
            '\u0394\u03BF\u03B3\u03BF\u03C5\u03BB\u03ae\u03C2', {
                font: font,
                size: 0.065,
                height: 0.03
            });
        var nameMesh = new THREE.Mesh(nameGeom, material);
        nameMesh.position.x = - 0.15;
        nameMesh.position.y = height*0.66;
        nameMesh.position.z = -5;
        nameMesh.lookAt(camera.position);
        cameraGroup.add(nameMesh);
        
        render();
    }
    
    function onWindowResize() {
        camera.aspect = window.innerWidth / window.innerHeight;
		camera.updateProjectionMatrix();

		renderer.setSize( window.innerWidth, window.innerHeight );

		cameraControl.handleResize();

		render();

	}

    var prevX = 0;
    var prevY = 0;
    var downX = 0;
    var downY = 0;
    function onDocumentMouseDown( event ) {

        if ( disablePPointerEvents || event.button !== 0 ) return;

        if (event.button == 0 && event.buttons == 1 ) {
               // &&
            //( !contextMenu || !contextMenu.menuOn() ) ) {
            
            prevX = downX;
            prevY = downY;

            downX = event.clientX;
            downY = event.clientY;

        }
    }

    var savedTouches = [];
    var initialDistance = 0;
    var initialZoom = 0;
    
    //var contextTimeout = null;
    function onDocumentTouchStart( event ) {

        if ( disablePPointerEvents ) return;
        event.preventDefault();

        var touches = event.changedTouches || event.touches;

        for ( var idx = 0; idx < touches.length; idx++ ) {

            savedTouches.push( touches[ idx ] );

        }
        if ( savedTouches.length === 2 ) {

            var diffX = savedTouches[ 0 ].pageX - savedTouches[ 1 ].pageX;
            var diffY = savedTouches[ 0 ].pageY - savedTouches[ 1 ].pageY;

            initialDistance = Math.sqrt( diffX * diffX + diffY * diffY );
            initialZoom = ssettings.get( 'view', 'zoom' );

        }

        switch ( touches.length ) {

        case 1:
            if ( isInElem( settingsElem, touches[0].pageX, touches[0].pageY ) )
                return;

            prevX = downX;
            prevY = downY;
            downX = touches[0].pageX;
            downY = touches[0].pageY;

            break;

        default:
            break;

        }

        // if ( isApple ) {

        //     if ( savedTouches.length === 1 ) {

        //         contextTimeout = setTimeout(
        //             function () {

        //                 contextMenu.listener( { x: downX, y: downY } ); },
        //             500 );

        //     } else if ( contextTimeout ) {

        //         clearTimeout( contextTimeout );
        //         contextTimeout = null;

        //     }
        // }

    }

    function onDocumentMouseMove( event ) {

        if ( disablePPointerEvents || event.button !== 0 ) return;

        var rect = renderer.domElement.getBoundingClientRect();
        mouse.x = ( ( event.clientX - rect.left ) / rect.width ) * 2 - 1;
		mouse.y = - ( ( event.clientY - rect.top ) / rect.height ) * 2 + 1;

        raycaster.setFromCamera(mouse, camera);
        msg.innerHTML = '';

        var displayed = {};

        var intersections = raycaster.intersectObjects(solarSystem.children);
        var unixtime = time.getTime();
        for (var idx = 0; idx < intersections.length; idx++) {
            if (!displayed[intersections[idx]]) {
                //var text = intersections[idx].object.planet.getDataString();
                var planet = intersections[idx].object.planet;
                //var pos = planet.mesh.position.clone();
                //scene.updateMatrixWorld();
                //pos.setFromMatrixPosition(planet.mesh.matrixWorld);

                var text = planet.getDataString(unixtime);
                //planet.name +
                //    ' distance ' + roundTo2(pos.length()) + ', diameter ' +
                //    roundTo2(2 * planet.mesh.geometry.parameters.radius);
                //' (' + pos.x + ', ' + pos.y + ', ' + pos.z + ')';
                if (msg.innerHTML != '') {
                    msg.innerHTML += '<br>';
                }
                msg.innerHTML += text;
                // for debugging: + ' ' +  intersections[idx].distance;
                
                displayed[intersections[idx]] = true;
            }
        }

        intersections = raycaster.intersectObjects(group.children);

        for (var idx = 0; idx < intersections.length; idx++) {
            if (!displayed[intersections[idx]] &&
                intersections[idx].object.star) {
                if (msg.innerHTML != '') {
                    msg.innerHTML += '<br>';
                }
                msg.innerHTML += intersections[idx].object.star.getDataString();
                // for debugging:  + ' ' +  intersections[idx].distance;
                displayed[intersections[idx]] = true;

                // for debugging:
                // } else {
                //     if (msg.innerHTML != '') {
                //         msg.innerHTML += '<br>';
                //     }
                //     //msg.innerHTML += "other object " + intersections[idx].distance;
            }
        }

        if (msg.innerHTML != '') {
            var msgWidth = msg.offsetWidth + 4;
            var msgHeight = msg.offsetHeight + 4;

            if ( window.innerWidth - (event.clientX + 0) < msgWidth ) {
                msg.style.left = (window.innerWidth - msgWidth) + 'px';
            } else {
                msg.style.left = (event.clientX + 8) + 'px';
            }
            if ( window.innerHeight - (event.clientY + 16) < msgHeight ) {
                msg.style.top = (window.innerHeight - msgHeight) + 'px';
            } else {
                msg.style.top = (event.clientY + 16) + 'px';
            }
            msg.style.opacity = 0.8;
        } else {
            msg.style.opacity = 0;
        }
    }


    function onDocumentMouseUp( event ) {

        if ( disablePPointerEvents || event.button !== 0 ) return;
        mouseUp( event.clientX, event.clientY );

    }

    function onDocumentTouchMove( ev ) {
        
        if ( disablePPointerEvents ) return;

        var touches = ev.changedTouches || ev.touches;

        if ( touches.length === 1 &&
             isInElem( settingsElem, touches[0].pageX, touches[0].pageY ) ) {

            return;

        } else if ( touches.length === 2 ) {

            var diffX = touches[ 0 ].pageX - touches[ 1 ].pageX;
            var diffY = touches[ 0 ].pageY - touches[ 1 ].pageY;

            var dist = Math.sqrt( diffX * diffX + diffY * diffY );

            // The Math.sqrt really helps keep zoom under control!
            var zoom = initialZoom * Math.sqrt( dist / initialDistance );
            setNumber( 'view', 'zoom', zoom );
            ssettings.set( 'view', 'zoom', zoom );

            ev.preventDefault();
            ev.stopPropagation();

            // if ( isApple && contextTimeout ) {

            //     clearTimeout( contextTimeout );
            //     contextTimeout = null;

            // }

            // } else if ( isApple && touches.length === 1 ) {

            //     if ( touches[ 0 ].pageX - downX > 5 ||
            //          touches[ 0 ].pageY - downY > 5 ) {

            //         clearTimeout( contextTimeout );
            //         contextTimeout = null;

            //     }
        }

    }

    //var lastTouch;
    function onDocumentTouchEnd( event ) {

        if ( disablePPointerEvents ) return;

        savedTouches.length = 0;

        var touches = event.changedTouches || event.touches;

        switch ( touches.length ) {

        case 1:

            if ( isInElem( settingsElem, touches[0].pageX, touches[0].pageY ) )
                return;

            mouseUp( touches[0].pageX,
                     touches[0].pageY );

            // if ( isApple && contextTimeout ) {

            //     clearTimeout( contextTimeout );

            // }
            

            break;

        default:
            break;

        }

    }

    function mouseUp( posX, posY ) {

        //if ( contextMenu && contextMenu.menuOn() ) return;
        
        var dist = Math.sqrt(
            (downX - posX)*(downX - posX) +
                (downY - posY)*(downY - posY)
        );

        if ( dist < 10 ) {

            constellationDisplay.nextDisplayMode();
            refresh();

        }

    }
    
    contextMenu = initContextMenu(
            
        function () {

            cameraControl.disable();
            disablePPointerEvents = true;
            //constellationDisplay.disable();

        },
        function () {

            //if ( !useDeviceOrientation ) {
                
            cameraControl.enable();
            disablePPointerEvents = false;

            //}

            }
        );

    initValues();
    ssettings.addListener('location', 'latitude', function (e) {
        setLatLong(cameraGroup, e, ssettings.get('location', 'longitude'));
        camera.updateProjectionMatrix();
        refresh();
    });
    ssettings.addListener('location', 'longitude', function (e) {
        setLatLong(cameraGroup, ssettings.get('location', 'latitude'), e);
        camera.updateProjectionMatrix();
        refresh();
    });
    ssettings.addListener('location', 'restore', function (e) {
        setLatLong(cameraGroup,
                   ssettings.get('location', 'latitude'),
                   ssettings.get('location', 'longitude'));
        camera.updateProjectionMatrix();
        refresh();
    });
    ssettings.addListener('view', 'elevation', function (elev) {
        rotate(camera,
               radians(elev),
               radians(ssettings.get('view', 'rotation')));
        refresh();
    });
    ssettings.addListener('view', 'rotation', function (rot) {
        rotate(camera,
               radians(ssettings.get('view', 'elevation')),
               radians(rot));
        refresh();
    });
    ssettings.addListener('view', 'zoom', function (val) {
        camera.zoom = val;
        camera.updateProjectionMatrix();
        //redraw();
        //render();
        refresh();
    });
    ssettings.addListener('view', 'lines', function (val) {
        if (val) {
            addBands();
        } else {
            removeBands();
        }
        render();
    });
    ssettings.addListener('view', 'restore', function () {
        rotate(camera,
               radians(ssettings.get('view', 'elevation')),
               radians(ssettings.get('view', 'rotation')));
        if (ssettings.get('view', 'lines')) {
            addBands();
        } else {
            removeBands();
        }                
        camera.zoom = ssettings.get('view', 'zoom');
        camera.updateProjectionMatrix();
        redraw();
        render();
    });

    function redrawStars() { addStars(); render(); }
    ssettings.addListener('stars', 'starradius', redrawStars);
    ssettings.addListener('stars', 'starbrightness', redrawStars);
    ssettings.addListener('stars', 'colorlevel', redrawStars);
    ssettings.addListener('stars', 'restore', redrawStars);

    function redrawPlanets() { addPlanets(); render(); }
    ssettings.addListener('planets', 'planetmag', redrawPlanets);
    ssettings.addListener('planets', 'planetcolor', redrawPlanets);
    ssettings.addListener('planets', 'sunmoonmag', redrawPlanets);
    ssettings.addListener('planets', 'sunbrightness',
                          function (val) {
                              pointLight.intensity = val;
                              refresh();
                          });
    ssettings.addListener('planets', 'restore', redrawPlanets);

    function timeUpdate() { setTimeValues(); refresh(); }
    ssettings.addListener('time', 'realtime', timeUpdate);
    ssettings.addListener('time', 'rate', timeUpdate);
    ssettings.addListener('time', 'timeset', timeUpdate);
    ssettings.addListener('time', 'restore', timeUpdate);


    function absoluteOrientationHandler( e ) {

        if ( noDOC ) return;
        
        //useDeviceOrientation = true;
        //cameraControl.disable();

        compassHeading = 360 - e.alpha + compassCorrection;

    }


    function deviceOrientationHandler( e ) {

        if ( noDOC ) return;

        // we can't really tell if we are going to get device
        // orientation events until we get them

        //useDeviceOrientation = true;
        //cameraControl.disable();
        
        var rawAlpha = 360 - e.alpha;

        if ( isApple && e.webkitCompassHeading && needAlphaAdjustment ) {

            alphaAdjustment = e.alpha - e.webkitCompassHeading + compassCorrection;
            needAlphaAdjustment = false;

        } else if ( compassHeading && needAlphaAdjustment ) {

            alphaAdjustment = compassHeading - rawAlpha;
            needAlphaAdjustment = false;

        }

        var trueAlpha = rawAlpha + alphaAdjustment;
        
        var trueAlpha = trueAlpha % 360;
        if ( trueAlpha > 180 ) trueAlpha -= 360;
        if ( trueAlpha < -180 ) trueAlpha += 360;

        if ( Math.abs( trueAlpha - lastTrueAlpha ) > 1 ||
             Math.abs( e.beta - lastBeta ) > 1 ) {

            lastTrueAlpha = e.alpha;
            lastBeta = e.beta;

            var alt = e.beta;
            if ( alt < 0 ) alt = 0;
            if ( alt > 89 ) alt = 89;
            ssettings.set( 'view', 'rotation', trueAlpha );
            ssettings.set( 'view', 'elevation', alt );

        }
    }
}

