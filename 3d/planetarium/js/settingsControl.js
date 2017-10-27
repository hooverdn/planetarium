'use_strict';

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

var defaultSettings = {
    location: {
        planet: "earth",
        latitude: 500,
        longitude: 500,
    },
    view: {
        elevation: 25,
        rotation: 0,
        zoom: 1,
        lines: true,
    },
    planets: {
        planetmag: 40,
        planetcolor: 'green',
        sunmoonmag: 5,
        sunbrightness: 10,
    },
    stars: {
        starradius: 1,
        starbrightness: 20,
        colorlevel: 3,
    },
    time: {
        realtime: true,
        rate: 1,
        timeset: 0,
        stopped: false,
    },
};

var ssettings = new SSettings(defaultSettings, 'settings');
var time;
if (ssettings.get('time', 'realtime')) {
    time = new Time(Date.now(), ssettings.get('time', 'rate'));
} else {
    time = new Time(ssettings.get('time', 'timeset'),
                    ssettings.get('time', 'rate'),
                    ssettings.get('time', 'stopped'));
}

function updateNumber(section, item, type1, type2) {
    var input = document.getElementById(item + '-' + type1);

    if ( input ) {
        var disp = document.getElementById(item + '-' + type2);
        if ( disp ) {

            disp.value = input.value;

        }
        ssettings.set(section, item, parseFloat(input.value));

    }
}

function setNumber(section, item) {
    var value = ssettings.get(section, item);

    var range = document.getElementById(item + '-range');
    if ( range ) range.value = value;

    var number = document.getElementById(item + '-number');
    if ( number ) document.getElementById(item + '-number').value = value;
}

function updateValue(section, item) {
    ssettings.set(section, item, document.getElementById(item).value);
}

function setValue(section, item) {
    var value = ssettings.get(section, item);
    var elem = document.getElementById(item);
    if ( elem ) elem.value = value;
}

function updateBoolean(section, item) {
    ssettings.set(section, item, document.getElementById(item).value === 'true');
}

function setBoolean(section, item) {
    var value = ssettings.get(section, item);
    var elem = document.getElementById(item);
    if ( elem ) elem.value = value ? 'true' : 'false';
}

var devicePosition;
function setLocationValues() {
    var latitude = ssettings.get('location', 'latitude');
    var longitude = ssettings.get('location', 'longitude');
    if (latitude == 500 || longitude == 500) {
        // geolocate
        if (navigator && navigator.geolocation) {
            if (devicePosition) {
                successCallback(devicePosition);
            } else {
                navigator.geolocation.getCurrentPosition(successCallback, errorCallback);
            }
            return;
        }
        // use backup values
        ssettings.set('location', 'latitude', 37.4);
        ssettings.set('location', 'longitude', -122.0);
    } else {
        var latRange = document.getElementById('latitude-range');
        if ( latRange ) latRange.value = latitude;
        document.getElementById('latitude-number').value = latitude;
        var longRange = document.getElementById('longitude-range');
        if ( longRange ) longRange.value = longitude;
        document.getElementById('longitude-number').value = longitude;
    }

    //setValue('location', 'planet');

}

function successCallback( position ) {
    ssettings.set('location', 'latitude', roundTo1(position.coords.latitude) );
    ssettings.set('location', 'longitude', roundTo1(position.coords.longitude) );
    setNumber('location', 'latitude', roundTo1(position.coords.latitude) );
    setNumber('location', 'longitude', roundTo1(position.coords.longitude) );

    requestCompassCorrection();
}

function errorCallback() {
    // set backup values
    ssettings.set('location', 'latitude', 37.4);
    ssettings.set('location', 'longitude', -122.0);
    setNumber('location', 'latitude', roundTo1(position.coords.latitude) );
    setNumber('location', 'longitude', roundTo1(position.coords.longitude) );
}

function setViewValues() {
    setNumber('view', 'elevation');
    setNumber('view', 'rotation');
    setNumber('view', 'zoom');
    setBoolean('view', 'lines'); 
}

function updateTimeRate(section, item) {
    var val;
    if (typeof item === 'number') {
        val = item;
    } else {
        val = parseInt(document.getElementById(item).value);
    }
    time.setRate(val);
    if (val != 1) {
        ssettings.set('time', 'realtime', false);
    }
    ssettings.set('time', 'rate', val);
}

function toggleTimeStopped() {
    if ( time.stopped ) {
        time.start();
    } else {
        time.stop();
        ssettings.set('time', 'realtime', false);
    }
    ssettings.set('time', 'stopped', time.stopped);
    setTimeValues();
}

function intToString(number, minDigits) {
    var str = '' + number;
    for (var ct = minDigits - str.length; ct > 0; ct--) {
        str = '0' + str;
    }
    return str;
}

function realTime() {
    time.setRate(1);
    time.start();
    time.setTime(Date.now());
    ssettings.set('time', 'realtime', true);
    ssettings.set('time', 'rate', 1);
    ssettings.set('time', 'stopped', false);
    setTimeValues();
}

function changeTime(timeMod) {
    time.incrementTime(timeMod);
    ssettings.set('time', 'realtime', false);
    ssettings.set('time', 'timeset', time.getTime());
    setTimeValues();
}

function enableOptionElement(elem, enabled) {
    if (enabled) {
        elem.style = {};
        elem.className = 'option';
        elem.onclick = realTime;
    } else {
        elem.style.color = 'grey';
        elem.className = 'nonoption';
        elem.onclick = null;
    }
}

function setTimeValues() {
    if ( document.getElementById('real-time') ) {
        enableOptionElement(document.getElementById('real-time'),
                            !(ssettings.get('time', 'realtime') &&
                              time.getRate() == 1 && !time.stopped) );
        document.getElementById('time-rate').value = time.getRate();

        var datetime = new Date(time.getTime());

        document.getElementById('datetime-year').innerHTML =
            intToString(datetime.getUTCFullYear(), 4);
        document.getElementById('datetime-month').innerHTML =
            intToString(datetime.getUTCMonth() + 1, 2);
        document.getElementById('datetime-date').innerHTML =
            intToString(datetime.getUTCDate(), 2);
        document.getElementById('datetime-hours').innerHTML =
            intToString(datetime.getUTCHours(), 2);
        document.getElementById('datetime-minutes').innerHTML =
            intToString(datetime.getUTCMinutes(), 2);
        document.getElementById('datetime-seconds').innerHTML =
            intToString(datetime.getUTCSeconds(), 2);
        document.getElementById('datetime-millis').innerHTML =
            intToString(datetime.getUTCMilliseconds(), 3);

        document.getElementById('toggle-clock').value =
            time.stopped ? 'Start Clock' : 'Stop Clock';
        document.getElementById('clock-state').innerHTML =
             time.stopped ? 'Clock is Stopped' : 'Clock is Started';
           
    }
}

function setStarValues() {
    setNumber('stars', 'starradius');
    setNumber('stars', 'starbrightness');
    setNumber('stars', 'colorlevel');
}

function setPlanetValues() {
    setNumber('planets', 'planetmag');
    setValue('planets', 'planetcolor');
    setNumber('planets', 'sunmoonmag');
    setNumber('planets', 'sunbrightness');
}

function setPlanetLocations(unixtime) {

    if ( !isMobile ) return;

    document.getElementById('sun-location').innerHTML
        = sun.getDataString(unixtime);
    document.getElementById('moon-location').innerHTML
        = moon.getDataString(unixtime);
    document.getElementById('mercury-location').innerHTML
        = mercury.getDataString(unixtime);
    document.getElementById('venus-location').innerHTML
        = venus.getDataString(unixtime);
    document.getElementById('mars-location').innerHTML
        = mars.getDataString(unixtime);
    document.getElementById('jupiter-location').innerHTML
        = jupiter.getDataString(unixtime);
    document.getElementById('saturn-location').innerHTML = saturn.getDataString(unixtime);
    document.getElementById('uranus-location').innerHTML = uranus.getDataString(unixtime);
    document.getElementById('neptune-location').innerHTML = neptune.getDataString(unixtime);
}

function initValues() {
    // initialize controls from settings
    setLocationValues();
    setViewValues();
    setTimeValues();
    setStarValues();
    setPlanetValues();
}

function toggleFullScreen() {

    if ( screenfull.enabled ) {

        screenfull.toggle();

    }

}

function showFullScreenMenu() {

    var menu = document.querySelector('#fullscreen');

    //menu.style.alignSelf = "center";
    menu.style.left = '0';
    menu.style.right = '0';
    menu.style.top = '0';
    menu.style.bottom = '0';
    menu.style.margin = 'auto';
    menu.style.height = '180px';
    menu.style.width = '200px';
    menu.style.display = "block";

}

function dismissFullScreenMenu( event ) {

    event.preventDefault();
    event.stopPropagation();

    var menu = document.querySelector('#fullscreen');
    menu.style.display = "none";

}

function requestFullScreen( event ) {

    dismissFullScreenMenu( event );
    
    if (screenfull.enabled) {

        screenfull.request();

    }

}

function restoreLocationDefaults() {
    ssettings.restoreDefaults('location');
    setLocationValues();
}

function restoreViewDefaults() {
    ssettings.restoreDefaults('view');
    setViewValues();
}

function restoreTimeDefaults() {
    ssettings.restoreDefaults('time');

    time.setRate(ssettings.get('time', 'rate'));

    if (ssettings.get('time', 'realtime')) {
        time.setTime(Date.now());
    } else {
        time.setTime('time', 'timeset');
    }
        
    setTimeValues();
}

function restoreStarDefaults() {
    ssettings.restoreDefaults('stars');
    setStarValues();
}

function restorePlanetDefaults() {
    ssettings.restoreDefaults('planets');
    setPlanetValues();
}

function restoreAllDefaults() {
    restoreViewDefaults();
    restoreTimeDefaults();
    restoreStarDefaults();
    restorePlanetDefaults();
}

var compassHeading = 0;
var compassEnabled = true;
var sighting;
var compassCorrection = ssettings.get( 'location', 'compassCorrection' );
compassCorrection = compassCorrection === undefined ? 0 : compassCorrection;

// function adjustCompassHeading( event ) {

//     event.preventDefault();
//     event.stopPropagation();

//     var rotation = ssettings.get( 'view', 'rotation' );
//     compassCorrection += rotation - sighting;
//     compassCorrection %= 360;
//     if ( compassCorrection > 180 ) compassCorrection -= 360;
//     if ( compassCorrection < -180 ) compassCorrection += 360;
//     ssettings.set( 'location', 'compassCorrection', compassCorrection );

//     alert( 'correction:: ' + compassCorrection );
// }

var needAlphaAdjustment = true;
var alphaAdjustment = 0;

function requestCompassCorrection() {

    //if ( !useCompass ) { return; }

    var httpRequest = new XMLHttpRequest();

    httpRequest.onreadystatechange = handleCompassCorrection;

    httpRequest.open( 'POST', 'https://www.ngdc.noaa.gov/geomag-web/calculators/calculateDeclination', true );
    httpRequest.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
    httpRequest.send('browserRequest=true&lat1=37.4&lat1Hemisphere=N&lon1=122&lon1Hemisphere=W&model=WMM&startYear=2017&startMonth=7&startDay=27&resultFormat=xml');

    function handleCompassCorrection() {

        if (httpRequest.readyState === XMLHttpRequest.DONE) {

            if (httpRequest.status === 200) {

                var doc = httpRequest.responseXML;
                var xpathResult =
                    doc.evaluate( '//declination', doc, null, XPathResult.NUMBER_TYPE, null);
                if ( xpathResult && !xpathResult.invalidIteratorState && xpathResult.resultType === XPathResult.NUMBER_TYPE ) {

                    setCompassCorrection( xpathResult.numberValue );

                    console.log( 'Compass correction: ' + compassCorrection );
                    return;
                } 
            }

            // log any error
            console.log( 'Compass correction request failed:' +
                         ' status: ' + httpRequest.status +
                         ', responseText ' + httpRequest.responseText );

            clearCompassCorrection();
    
        }
    }
}

function setCompassCorrection( angle ) {

    compassCorrection = angle;
    ssettings.set( 'location', 'compassCorrection', compassCorrection );

}

function clearCompassCorrection() {

    setCompassCorrection( 0 );

}

var lastTrueAlpha = -1000;
var lastBeta = -1000;

function setTrueNorth() {

    alphaAdjustment = lastTrueAlpha;
    needAlphaAdjustment = false;

}

function setDirectionFromCompass() {

    needAlphaAdjustment = true;

}
