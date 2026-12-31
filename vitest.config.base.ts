import {resolve} from 'node:path';
import {type ViteUserConfig} from 'vitest/config';

export const baseConfig: ViteUserConfig = {
	test: {
		reporters: ['default', 'html'],
		coverage: {
			provider: 'v8',
			include: ['src/**/*.ts'],
		},
		root: resolve(import.meta.dirname),
		globals: true,
	},
	server: {
		watch: {
			ignored: ['**/coverage/**', '**/html/**', '**/*.db'],
		},
	},
	resolve: {
		alias: {
			'@': resolve(import.meta.dirname, './src'),
		},
	},
};

