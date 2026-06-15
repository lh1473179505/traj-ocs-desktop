import { defineConfig } from 'vitest/config';
import path from 'path';

export default defineConfig({
	resolve: {
		alias: {
			'@ocs-desktop/common/src/api': path.resolve(__dirname, '__tests__/__mocks__/common-api.ts'),
			'@ocs-desktop/common': path.resolve(__dirname, '__tests__/__mocks__/common.ts'),
			'@ocs-desktop/app': path.resolve(__dirname, '__tests__/__mocks__/app.ts'),
			'@': path.resolve(__dirname, './src')
		}
	}
});
