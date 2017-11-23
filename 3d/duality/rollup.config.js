export default {
	input: 'src/object-controls.js',
	output: [
		{
			format: 'umd',
			name: 'OCONTROLS',
			file: 'build/object-controls.js'
		},
		{
			file: 'build/js/object-controls.module.js',
			format: 'es',
		},
	],
};
