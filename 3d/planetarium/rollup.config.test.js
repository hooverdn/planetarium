import babel from 'rollup-plugin-babel';
import { eslint } from 'rollup-plugin-eslint';
import cleanup from 'rollup-plugin-cleanup';

export default [
	{
		input: 'src/js/testlib.js',
		output: [
			{
				format: 'umd',
				name: 'DOGULEAN',
				file: 'js/testlib.umd.js',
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
		],
	}
];
