

function DualPair ( primaryGeom, dualGeom ) {

	const primaryMaterial = new THREE.MeshLambertMaterial( {
		color: 0x156289,
		emissive: 0x072534,
		side: THREE.DoubleSide,
		shading: THREE.FlatShading,
		transparent: true,
		opacity: 0.5
	} );
	const dualMaterial = new THREE.MeshLambertMaterial( {
		color: 0xea9d76,
		emissive: 0x52d444,
		side: THREE.DoubleSide,
		shading: THREE.FlatShading,
		transparent: true,
		opacity: 0.6
	} );

	const primaryMesh = new THREE.Mesh( primaryGeom, primaryMaterial );
	const primaryLines = makeEdgeLines( primaryGeom, 0xffff00 );
	this.primaryGroup = new THREE.Group();
	this.primaryGroup.add( primaryMesh );
	this.primaryGroup.add( primaryLines );


	const dualMesh = new THREE.Mesh( dualGeom, dualMaterial );
	const dualLines = makeEdgeLines( dualGeom, 0xff00ff );
	this.dualGroup = new THREE.Group();
	this.dualGroup.add( dualMesh );
	this.dualGroup.add( dualLines );

	this.group = new THREE.Group();
	this.group.add( this.primaryGroup );
	this.group.add( this.dualGroup );


	function makeEdgeLines( geometry, color ) {

		const edges = new THREE.EdgesGeometry( geometry );
		const lineMaterial = new THREE.LineBasicMaterial( { color: color } );
		return new THREE.LineSegments( edges, lineMaterial );

	}

};

DualPair.prototype.constructor = DualPair;

DualPair.prototype.setPosition = function ( x, y, z ) {

	this.group.position.set( x, y, z );

};

DualPair.prototype.addTo = function ( object ) {

	object.add( this.group );

};

DualPair.prototype.setScale = function ( primaryScale, dualScale ) {

	this.primaryGroup.scale.set( primaryScale, primaryScale, primaryScale );
	this.dualGroup.scale.set( dualScale, dualScale, dualScale );

};

DualPair.prototype.rotatePrimary = function ( x, y, z ) {

	this.primaryGroup.rotation.set( x, y, z );

};

DualPair.prototype.rotateDual = function ( x, y, z ) {

	this.dualGroup.rotation.set( x, y, z );

};


export default DualPair;
