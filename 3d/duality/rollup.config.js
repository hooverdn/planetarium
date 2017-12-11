import eslint from 'rollup-plugin-eslint';

export default {
	input: 'src/object-controls.js',
	output: [
		{
			format: 'umd',
			name: 'OCONTROLS',
			file: 'build/js/object-controls.js'
		},
		{
			file: 'build/js/object-controls.module.js',
			format: 'es',
		}
	],
	plugins: [
		eslint({
			exclude: [
				'src/styles/**',
			]
		}),
	],
};
