import babel from 'rollup-plugin-babel';
import { eslint } from 'rollup-plugin-eslint';
import cleanup from 'rollup-plugin-cleanup';

export default {
	external: [ './datalib.js' ],
	input: [ 'src/js/onload.js' ],
	output: [
		{
			file: 'js/planetarium.module.js',
			format: 'es',
		},
		{
			file: 'js/planetarium.module.min.js',
			format: 'es',
		},
	],
	plugins: [
		eslint({
			exclude: [
				'js/**',
				'src/styles/**',
				'node_modules/**',
			]
		}),
		babel({
			exclude: [
				'js/three.js/**',
				'node_modules/**',
			],
			presets: [
			  [
				'@babel/preset-env',
				{
					modules: false,
					"targets": "> 0.25%, not dead"
				}
			  ]
			]
		}),
		cleanup(),
	],
};
