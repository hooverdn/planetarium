'use_strict';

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

var SSettings = function(defaults, source) {
    // handle non-"new" calls
    if (!(this instanceof SSettings)) {
        return new SSettings(defaults, source);
    }
    
    this.source = source;
    var settingsJSON = source ? localStorage.getItem(source) : null;
    this.settings = (settingsJSON && JSON.parse(settingsJSON)) || {};
    if (defaults) {
        this.defaults = this.deepCopy(defaults);
        this.reconcile(this.settings, this.defaults);
        localStorage.setItem(source, JSON.stringify(this.settings));
    }
    this.listeners = {};
};

//SSettings.prototype = {}; //Object.prototype;

SSettings.prototype.constructor = SSettings;

SSettings.prototype.deepCopy = function (obj) {
    return JSON.parse(JSON.stringify(obj));
};

SSettings.prototype.reconcile = function (settings, defaults) { 
    var section;
    for (section in settings) {
        if (settings.hasOwnProperty(section)) {
            if (!defaults.hasOwnProperty(section)) {
                // obsolete section
                delete settings[section];
            } else {
                var settingsSection = settings[section];
                var defaultsSection = defaults[section];
                if (typeof settingsSection === 'object' &&
                    typeof defaultsSection === 'object') {
                    // Reconcile common sections.
                    this.reconcile(settingsSection, defaultsSection);
                } else if (typeof settingsSection !== typeof defaultsSection) {
                    // type has changed - settings section must be obsolete
                    settings[section] = this.deepCopy(defaultsSection);
                }
            }
        }
    }

    // 3. Any default that is not in the settings is new -- add it.
    for (section in defaults) {
        if (!settings.hasOwnProperty(section) && defaults.hasOwnProperty(section)) {
            settings[section] = this.deepCopy(defaults[section]);
        }
    }
};

/**
 *  Add change listener for a section/item.  Does not remove duplicates!  
 */
SSettings.prototype.addListener = function(section, item, listener) {
    if (!this.listeners[section]) {
        this.listeners[section] = {};
    }
    if (!this.listeners[section][item]) {
        this.listeners[section][item] = [listener];
    } else {
        this.listeners[section][item].push(listener);
    }
};

/**
 *  Remove change listener for section/item.  
 */
//SSettings.prototype.removeListener(section, item, listener) {
//}

SSettings.prototype.fireListeners = function(section, item, val) {
    if (!this.listeners[section]) {
        return;
    }
    var listeners = this.listeners[section][item]
    if (listeners) {
        for (var idx = 0; idx < listeners.length; idx++) {
            listeners[idx](val);
        }
    }
}

SSettings.prototype.get = function (section, item) {
    var sec = this.settings[section];
    return sec ? sec[item] : undefined;
};

SSettings.prototype.set = function (section, item, value) {
    if (!this.settings[section] || this.settings[section][item] != value) {
        if (!this.settings[section]) {
            this.settings[section] = {};
        }
        this.settings[section][item] = value;
        // var element = this.get(section, item);
        // if (element) {
        //     element.value = value;
        // }
        if (this.source) {
            localStorage.setItem(this.source, JSON.stringify(this.settings));
        }

        this.fireListeners(section, item, value);
    }
};

SSettings.prototype.restoreDefaults = function(section) {
    if (section) {
        if (this.defaults.hasOwnProperty(section)) {
            this.settings[section] = this.deepCopy(this.defaults[section]);
            localStorage.setItem(this.source, JSON.stringify(this.settings));
            this.fireListeners(section, 'restore');
        }
    } else {
        this.settings = this.deepCopy(this.defaults);
        localStorage.setItem(this.source, JSON.stringify(this.settings));
    }
}
