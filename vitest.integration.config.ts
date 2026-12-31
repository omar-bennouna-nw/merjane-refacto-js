import {type ViteUserConfig, mergeConfig} from 'vitest/config';
import {baseConfig} from './vitest.config.base.js';

export default mergeConfig<ViteUserConfig, Partial<ViteUserConfig>>(baseConfig, {
	test: {
		include: ['**/*.integration.spec.ts'],
		setupFiles: ['src/utils/test-utils/integration-test-setup.ts'],
		maxWorkers: 1,
	},
});
