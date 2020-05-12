
class VideoControl {

	/**
	 *  One section per video.  Each section must a) be the id 
	 *  of a text section and b) must correspond to a video.
	 *
	 *  videoPath must end in '/'.
	 */
	constructor( textDiv, videoPath, sections ) {

		this.textDiv = textDiv;
		this.videoPath = videoPath;
		this.sections = sections;
		this.currentSection = 0;

	}

	setVideo( path ) {

		let mp4 = document.getElementById( 'mp4' );
		let webm = document.getElementById( 'webm' );

		mp4.src = path + '.mp4';
		webm.src = path + '.webm';

		let video = document.getElementById( 'video' );
		video.load();

		return video;

	}

	id2SectionNo( id ) {

		for ( let idx = 0; idx < this.sections.length; idx ++ ) {

			if ( this.sections[ idx ].id === id ) return idx;

		}
		return undefined;

	}

	setCurrentById( id ) {

		return this.setCurrentSection( this.id2SectionNo( id ) );

	}

	setCurrentSection( newSection ) {

		if ( newSection !== undefined ) {

			this.currentSection = newSection;

		}
		return this.currentSection;

	}

	setVideoByName( name ) {

		return this.setVideo( this.videoPath + name );

	}

	showCurrentText() {

		let elem = this.sections[ this.currentSection ];
		elem.scrollIntoView();
		return elem;

	}

	setSectionAndVideo() {
	
		let elem = this.showCurrentText();
		this.setVideo( this.videoPath + elem.id ); 

	}

	next() {

		if ( this.currentSection === this.sections.length - 1 ) return;

		this.currentSection ++;

		this.setSectionAndVideo();

	}

	prev() {

		if ( this.currentSection === 0 ) return;

		this.currentSection --;

		this.setSectionAndVideo();

	}

}

export default VideoControl;
