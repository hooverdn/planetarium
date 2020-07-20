import {

	CanvasTexture,
	Sprite,
	SpriteMaterial,

} from 'three';

class CanvasSprite {

	constructor( canvas, xRelPos, yRelPos, color, fontSize, font, fontStyle ) {

		this.canvas = canvas;
		this.ctx = canvas.getContext( '2d' );
		this.ctx.fillStyle = 'white';
		this.ctx.textAlign = 'left';

		color = color || 'white';

		this.fontSize = fontSize;
		this.font = font || 'sans-serif';
		this.fontStyle = fontStyle;
		this._setCtxFont();

		this.texture = new CanvasTexture( canvas );
		//this.texture.needsUpdate = true;
		let material = new SpriteMaterial(
			{
				alphaMap: this.texture,
				transparent: true,
				useScreenCoordinates: false,
				color: color,
			}
		);
		this._sprite = new Sprite( material );

		this.xRelPos = xRelPos;
		this.yRelPos = yRelPos;
		let width = window.innerWidth / 2;
		let height = window.innerHeight / 2;
		this._sprite.position.x = xRelPos * width;
		this._sprite.position.y = yRelPos * height;
		this._sprite.position.z = 0;
		this.vOffset = 0;

		this._sprite.center.set( 0.0, 1.0 );
		this._sprite.scale.set(
			this.canvas.width / 2, this.canvas.height / 2, 1
		);

	}

	_setCtxFont() {

		let fontStr = this.fontSize + 'px ' + this.font;
		if ( this.fontStyle ) {

			fontStr = this.fontStyle + ' ' + fontStr;

		}
		this.ctx.font = fontStr;

	}

	canvasUpdated() {

		this.texture.needsUpdate = true;

	}

	setRelPosition( xRelPos, yRelPos ) {

		if ( xRelPos != undefined ) {

			this.xRelPos = xRelPos;
			this._sprite.position.x = xRelPos * window.innerWidth / 2;

		}
		if ( yRelPos != undefined ) {

			this.yRelPos = yRelPos;
			this._sprite.position.y = yRelPos * window.innerHeight / 2;

		}

	}

	get sprite() {

		return this._sprite;

	}

	resize( width, height ) {

		this._sprite.position.x = this.xRelPos * width / 2;
		this._sprite.position.y = this.yRelPos * height / 2;

	}

	advance( lineCt ) {

		if ( lineCt === undefined ) lineCt = 0.5;
		this.vOffset += this.fontSize * lineCt;

	};

	clear( update ) {

		this.ctx.clearRect( 0, 0, this.canvas.width, this.canvas.height );
		this.vOffset = 0;
		if ( update !== false ) this.canvasUpdated();

	}

	writeLine( line ) {

		this.writeLines( [ line ] );

	}

	writeLines( lines ) {

		this.clear( false );
		this.appendLines( lines );

	}

	appendLines( lines ) {

		for ( let idx = 0; idx < lines.length; idx ++ ) {

			this.vOffset += this.fontSize * 1.125;
			this.ctx.fillText( lines[ idx ], 0, this.vOffset );

		}
		this.canvasUpdated();

	}

}

export default CanvasSprite;
