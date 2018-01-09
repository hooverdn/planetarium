import babel from 'rollup-plugin-babel';
import eslint from 'rollup-plugin-eslint';
import uglify from 'rollup-plugin-uglify';

export default {
	external: [ 'three.js', 'Detector', ],
	globals: {
		'three.js': 'THREE',
		'Detector': 'Detector',
	},
	input: 'src/js/planetarium.js',
	output: [
		{
			format: 'umd',
			name: 'DOGULEAN',
			file: 'js/planetarium.umd.js'
		},
		{
			file: 'js/planetarium.module.js',
			format: 'es',
		},
	],
	plugins: [
		eslint({
			exclude: [
				'src/styles/**',
			]
		}),
		babel({
			exclude: 'node_modules/**',
		}),
		(process.env.NODE_ENV === 'production' && uglify()),
	],
};
