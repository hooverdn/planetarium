
import {

	CanvasTexture,
	Sprite,

} from '../../js/three.js/three.module.js';

class TitleSprite {

	constructor( lines, fontSize, fontStyle, color, bgColor ) {

		fontStyle = fontStyle || '';
		if ( fontStyle ) fontStyle += ' ';
		let font = fontStyle + fontSize + 'px sans-serif';

		this.canvas = document.createElement( 'canvas' );
		this.context = canvas.getContext( '2d' );
		this.context.font = font;

		this.lineHeight = fontSize * 1.25; // 1/8 for each of ascent and descent
		this.height = this.lineHeight * lines.length;

	}

}
