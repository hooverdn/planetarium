/*
 * (MIT License)
 * Copyright © 2017-2021  Douglas N. Hoover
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

import { ssettings, } from './SSettings.js';

class Time {

	// If clockStarted is 0, clock is stopped; if clockStarted is
	// undefined, clock is started now.
	constructor( baseTime, rate, stopped ) {

		this.baseTime = baseTime || Date.now();
		this.rate = rate === undefined ? 1 : rate;
		this.clockStarted = Date.now();
		this.stopped = !! stopped;
		this.currentTime = this.baseTime;
		let self = this;

		if ( document ) {

			document.addEventListener( 'visibilitychange', function () {

				if ( document.visibilityState === 'visible' ) {

					self.setUpdateInterval( self.updateInterval );

				}

			} );

		}

	}

	setRate( rate ) {

		if ( ! this.stopped ) {

			var now = Date.now();
			this.baseTime += this.rate * ( now - this.clockStarted );
			this.clockStarted = now;
			this.currentTime = this.baseTime;

		}

		this.rate = rate;
		if ( rate !== 1 ) {

			ssettings.set( 'time', 'realtime', false, false );

		}

		ssettings.set( 'time', 'rate', rate );
		this.setUpdateInterval( this.updateInterval );

	}

	stop() {

		if ( ! this.stopped ) {

			this.stopped = true;
			if ( this.timeoutId ) clearTimeout( this.timeoutId );
			this.baseTime += this.rate * ( Date.now() - this.clockStarted );
			this.currentTime = this.baseTime;
			ssettings.set( 'time', 'stopped', true, false );
			ssettings.set( 'time', 'realtime', false, false );
			ssettings.set( 'time', 'timeset', this.currentTime );

		}

	}

	start() {

		if ( this.stopped ) {

			this.clockStarted = Date.now();
			this.stopped = false;
			ssettings.set( 'time', 'stopped', false );
			this.setUpdateInterval( this.updateInterval );

		}

	}

	getRate() {

		return this.rate;

	}

	increment( timeChange ) {

		this.baseTime += timeChange;
		this.currentTime = this.baseTime;

	}

	getTime() {

		return this.currentTime;

	}

	setUpdateInterval( millis ) {

		if ( this.timeoutId !== undefined ) clearTimeout( this.timeoutId );
		this._updateTime();
		this.updateInterval = millis;
		if ( ! this.stopped ) {

			let self = this;
			let updateFn = function () {

				self._updateTime();
				if ( document.visibilityState === 'visible' ) {

					self.timeoutId = setTimeout(
						updateFn,
						Math.max( 1000 / ssettings.get( 'time', 'maxFps' ), millis / self.getRate() )
					);

				}

			};

			updateFn();

		}

	}

	_updateTime() {

		this.currentTime = this.baseTime +
			( this.stopped
			  ? 0
			  : this.rate * ( Date.now() - this.clockStarted ) );

		ssettings.set( 'time', 'timeset', this.currentTime );
		return this.currentTime;

	}

	setTime( newTime ) {

		this.baseTime = newTime;
		this.clockStarted = Date.now();
		this.currentTime = this.baseTime;
		ssettings.set( 'time', 'timeset', this.currentTime );

	}

}


Time.prototype.incrementTime = function () {

	const date = new Date();

	return function ( timeMod ) {

		const years = timeMod.years || 0;
		const months = timeMod.months || 0;
		const days = timeMod.days || 0;
		const hours = timeMod.hours || 0;
		const minutes = timeMod.minutes || 0;
		const seconds = timeMod.seconds || 0;
		let millis = timeMod.millis || 0;

		if ( ! ( years || months || days ||
				 hours || minutes || seconds || millis ) ) {

			return;

		}

		millis += seconds * 1000 + minutes * 60000 + hours * 3600000 +
			days * 24 * 3600000;
		this.baseTime += millis;
		this.currentTime = this.baseTime;
		this.clockStarted = Date.now();

		if ( months || years ) {

			date.setTime( this.getTime() );
			months += date.getUTCMonth();
			years += date.getUTCFullYear();

			// normalize months and years
			years += months / 12;
			months = ( months + 12 ) % 12; // because we want -1 -> 11

			date.setUTCFullYear( years );
			date.setUTCMonth( months );
			this.setTime( date.getTime() );

		}

		ssettings.set( 'time', 'realtime', false, false );
		ssettings.set( 'time', 'timeset', this.currentTime );

	};

}();

let time;
Time.init = function () {

	let rate = ssettings.get( 'time', 'rate' );

	if ( localStorage.getItem( 'masterMode' ) !== 'true' && rate > 1 )
		ssettings.set( 'time', 'rate', 1.0 );

	if ( ssettings.get( 'time', 'realtime' ) ) {

		time = new Time( Date.now(), ssettings.get( 'time', 'rate' ) );

	} else {

		time = new Time(
			ssettings.get( 'time', 'timeset' ),
			ssettings.get( 'time', 'rate' ),
			ssettings.get( 'time', 'stopped' )
		);

	}

};

export default Time;
export { time };
