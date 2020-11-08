import babel from 'rollup-plugin-babel';
import eslint from 'rollup-plugin-eslint';
import uglify from 'rollup-plugin-uglify';
import cleanup from 'rollup-plugin-cleanup';
import { terser } from 'rollup-plugin-terser';

export default [
	{
		input: 'src/js/datalib.js',
		output: [
			{
				format: 'umd',
				name: 'DOGULEAN',
				file: 'js/datalib.min.js',
			},
			{
				file: 'js/datalib.module.min.js',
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
			terser(),
			cleanup(),
		],
	}
];
