import babel from 'rollup-plugin-babel';
import eslint from 'rollup-plugin-eslint';
import uglify from 'rollup-plugin-uglify';

export default {
	external: [ 'three' ],
	input: 'src/js/planetlib2.js',
	output: [
		{
			format: 'umd',
			name: 'DOGULEAN',
			file: 'js/planetlib2.umd.js',
			globals: {
				'three': 'THREE',
			},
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
		(process.env.NODE_ENV === 'production' && uglify()),
	],
};
