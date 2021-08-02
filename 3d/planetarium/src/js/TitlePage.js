
import {
	Scene,
	OrthographicCamera,
} from '../../js/three.js/three.module.js';


class TitlePage {

	constructor( renderer ) {

		this.renderer = renderer;
		this.scene = new Scene();

		let width = window.innerWidth;
		let height = window.innerHeight;

		this.camera = new OrthographicCamera(
			- width / 2, width / 2,
			height / 2, - height / 2,
			1, 10000 ); // near and far
		this.camera.position.set( 0, 0, 10 );

		this.scene.add( this.camera );
		// If the browser changes its window size to indicate frame downloads
		// at the bottom, the following code will change the size of the
		// camera's frames.  We don't want that.
		// let self = this;
		// window.addEventListener(
		// 	'resize',
		// 	() => self.resize( window.innerWidth, window.innerHeight ),
		// 	false
		// );
		this.sprites = [];

	}

	resize( width, height ) {

		this.camera.left = - width / 2;
		this.camera.right = width / 2;
		this.camera.top = height / 2;
		this.camera.bottom = - height / 2;
		this.camera.updateProjectionMatrix();

		let len = this.sprites.length;
		for ( let idx = 0; idx < len; idx ++ ) {

			this.sprites[ idx ].resize( width, height );

		}

	}

	render() {

		this.renderer.render( this.scene, this.camera );

	}

	addCanvasSprite( canvasSprite ) {

		this.scene.add( canvasSprite.sprite );
		this.sprites.push( canvasSprite );

	}

	removeCanvasSprite( canvasSprite ) {

		for ( let idx = 0; idx < this.sprites.length; idx ++ ) {

			if ( this.sprites[ idx ] === canvasSprite ) {

				this.sprites.splice( idx, 1 );

			}

		}

		this.scene.remove( canvasSprite.sprite );

	}

}

export default TitlePage;
