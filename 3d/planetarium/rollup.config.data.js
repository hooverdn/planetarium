import { eslint } from 'rollup-plugin-eslint';
import cleanup from 'rollup-plugin-cleanup';
import { terser } from 'rollup-plugin-terser';
import banner from 'rollup-plugin-banner';
import path from 'path';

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
				file: 'js/datalib.js',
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
			//babel({
			//	exclude: 'node_modules/**',
			//}),
			terser(),
			banner({
				file: path.join( __dirname, 'LICENSE2' ),
				encoding: 'utf-8',
			}),
			cleanup(),
		],
	}
];
