import babel from 'rollup-plugin-babel';
import eslint from 'rollup-plugin-eslint';
import uglify from 'rollup-plugin-uglify';
import cleanup from 'rollup-plugin-cleanup';

export default {
	external: [ 'three' ],
	input: 'src/js/onload.js',
	output: [
		{
			format: 'umd',
			name: 'DOGULEAN',
			file: 'js/planetarium.min.js',
			globals: {
				'three': 'THREE',
			},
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
				'node_modules/**',
			]
		}),
		babel({
			exclude: 'node_modules/**',
		}),
		cleanup(),
		(process.env.NODE_ENV === 'production' && uglify()),
	],
};
