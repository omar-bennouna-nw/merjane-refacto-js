import {type ViteUserConfig, mergeConfig} from 'vitest/config';
import {baseConfig} from './vitest.config.base.js';

export default mergeConfig<ViteUserConfig, ViteUserConfig>(baseConfig, {
	test: {
		include: ['**/*.spec.ts', '!**/*.integration.spec.ts'],
		globalSetup: ['src/utils/test-utils/unit-test-setup.ts'],
	},
});
