import {

	CanvasTexture,
	Sprite,
	SpriteMaterial,

} from '../../js/three.js/three.module.js';
import { time } from './Time.js';
import { realTime } from './ScriptUtils.js';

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
				opacity: 1.0,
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

		this._sprite.onBeforeRender = this.stepFade.bind( this );

	}

	_setCtxFont() {

		let fontStr = this.fontSize + 'px ' + this.font;
		if ( this.fontStyle ) {

			fontStr = this.fontStyle + ' ' + fontStr;

		}

		this.ctx.font = fontStr;

	}

	setColor( color ) {

		this._sprite.material.color = color;

	}

	setFont( font ) {

		this.font = font;
		this._setCtxFont();

	}

	setFontSize( fontSize ) {

		this.fontSize = fontSize;
		this._setCtxFont();

	}

	setCenter( x, y ) {

		this._sprite.center.set( x, y );

	}

	setTextAlign( str ) {

		this.ctx.textAlign = str;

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

	setDepth( z ) {

		this._sprite.position.z = z;

	}

	fill( color, x, y, width, height ) {

		this.ctx.save();

		this.ctx.fillStyle = color;
		this.ctx.fillRect( x, y, width, height );

		this.ctx.restore();

	}

	advance( lineCt ) {

		if ( lineCt === undefined ) lineCt = 0.5;
		this.vOffset += this.fontSize * lineCt;

	}

	clear( update ) {

		this.ctx.clearRect( 0, 0, this.canvas.width, this.canvas.height );
		this.vOffset = 0;
		if ( update !== false ) this.canvasUpdated();

	}

	getAlignPos( align ) {

		let textStart;

		switch ( align ) {

		case 'left':
			textStart = 0;
			break;

		case 'center':
			textStart = this.canvas.width / 2;
			break;

		case 'right':
			textStart = this.canvas.width; // ???
			break;

		default:
			console.log( 'Illegal text align ' + align );
			// throw?
			textStart = 0;

		}

		return textStart;

	}

	writeString( str, align, pos, font ) {

		if ( ! str ) return;

		align = align || this.ctx.textAlign;
		pos = pos === undefined ? this.getAlignPos( align ) : pos;

		if ( font ) this.ctx.font = font;

		let savedAlign = this.ctx.textAlign;
		this.ctx.textAlign = align;
		this.ctx.fillText( str, pos, this.vOffset );
		this.ctx.textAlign = savedAlign;

		if ( font ) this._setCtxFont();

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

			let str = lines[ idx ];
			this.vOffset += str.length === 0 ? this.fontSize * 0.375 : this.fontSize * 1.125;
			if ( typeof str === 'string' ) {

				this.writeString( str );

			} else {

				this.writeString( str[ 0 ], 'left', undefined, str[ 3 ] );
				this.writeString( str[ 1 ], 'center', undefined, str[ 3 ] );
				this.writeString( str[ 2 ], 'right', undefined, str[ 3 ] );

			}

		}

		this.canvasUpdated();

	}

	fadeToLines( from, wait, to, lines, rtFade ) {

		let self = this;
		let savedOpacity = this.sprite.material.opacity;
		this.startFade( 0, from, rtFade, function () {

			self.startFade( 0, wait, rtFade, function () {

				self.writeLines( lines );
				self.startFade( savedOpacity, to, rtFade );

			} );

		} );

	}

	fadeInOutLines( to, wait, from, lines, rtFade ) {

		let self = this;
		this.sprite.material.opacity = 0;
		this.writeLines( lines );
		this.startFade( 1, to, rtFade, function () {

			self.startFade( 1, wait, rtFade, function () {

				self.startFade( 0, from, rtFade );

			} );

		} );

	}

	setOpacity( opacity ) {

		this.sprite.material.opacity = opacity;

	}

	startFade( goalOpacity, millis, rtFade, doAfter ) {

		if ( typeof rtFade === 'function' ) {

			doAfter = rtFade;
			rtFade = undefined;

		}

		this.fadeStart = rtFade ? realTime() : time.getTime();
		this.rtFade = rtFade;
		this.goalOpacity = goalOpacity;
		this.startOpacity = this.sprite.material.opacity;
		this.fadeMillis = millis;
		this.doAfter = doAfter;

	}

	stepFade() {

		if ( this.fadeStart !== undefined ) {

			let now = this.rtFade ? realTime() : time.getTime();
			let lambda = ( now - this.fadeStart ) / this.fadeMillis;

			if ( this.fadeMillis > 0 && lambda <= 1.0 ) {

				this.sprite.material.opacity =
					( 1 - lambda ) * this.startOpacity +
					lambda * this.goalOpacity;

			} else {

				this.sprite.material.opacity = this.goalOpacity;
				this.fadeStart = undefined;
				this.rtFade = undefined;
				if ( this.doAfter ) {

					let doAfter = this.doAfter;
					this.doAfter = undefined;
					doAfter();

				}

			}

		}

	}

}
export default CanvasSprite;
