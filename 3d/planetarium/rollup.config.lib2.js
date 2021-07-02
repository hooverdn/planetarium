import babel from 'rollup-plugin-babel';
import { eslint } from 'rollup-plugin-eslint';

export default {
	input: 'src/js/planetlib2.js',
	output: [
		{
			format: 'umd',
			name: 'DOGULEAN',
			file: 'js/planetlib2.umd.js',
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
			"presets": [
				[
					"@babel/preset-env",
					{
						"modules": false,
						"targets": { "node": "current" }
					}
				]
			]
		}),
	],
};
