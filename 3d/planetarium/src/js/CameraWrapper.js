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

import {
	Group,
} from '../../js/three.js/three.module.js';


class CameraWrapper extends Group {

	constructor( camera ) {

		super();

		this._camera = camera;
		this.add( camera );

	}

	get zoom() {

		return this._camera.zoom;

	}

	get projectionMatrix() {

		return this._camera.projectionMatrix;

	}

	get matrixWorldInverse() {

		return this._camera.projectionMatrix;

	}

	get zoom() {

		return this._camera.zoom;

	}

	get fov() {

		return this._camera.fov;

	}

	set zoom( z ) {

		this._camera.zoom = z;

	}

	set aspect( a ) {

		this._camera.aspect = a;

	}

	get camera() {

		return this._camera;

	}

	updateProjectionMatrix() {

		this._camera.updateProjectionMatrix();

	}

	getWorldPosition( wPos ) {

		this._camera.getWorldPosition( wPos );

	}

	getWorldQuaternion( wQ ) {

		this._camera.getWorldQuaternion( wQ );

	}

}

export default CameraWrapper;
