import { defineConfig } from 'vitest/config';
import path from 'path';

const configDir = __dirname;
const src = path.resolve(configDir, 'src');
const mocks = path.resolve(configDir, '__tests__/__mocks__');

export default defineConfig({
	root: configDir,
	resolve: {
		alias: [
			{ find: /[/\\]src[/\\]fs[/\\]browser(?:\.ts)?$/, replacement: path.join(mocks, 'browser.ts') },
			{ find: /[/\\]src[/\\]store(?:[/\\]index)?(?:\.ts)?$/, replacement: path.join(mocks, 'store.ts') },
			{ find: /[/\\]src[/\\]route(?:[/\\]index)?(?:\.ts)?$/, replacement: path.join(mocks, 'route.ts') },
			{ find: /[/\\]src[/\\]utils[/\\]entity(?:\.ts)?$/, replacement: path.join(mocks, 'entity.ts') },
			{ find: /[/\\]src[/\\]utils[/\\]process(?:\.ts)?$/, replacement: path.join(mocks, 'process.ts') },
			{ find: /[/\\]src[/\\]utils[/\\]remote(?:\.ts)?$/, replacement: path.join(mocks, 'remote.ts') },
			{ find: /[/\\]src[/\\]utils[/\\]node(?:\.ts)?$/, replacement: path.join(mocks, 'node.ts') },
			{ find: /[/\\]src[/\\]utils[/\\]notify(?:\.ts)?$/, replacement: path.join(mocks, 'notify.ts') },
			{ find: /[/\\]src[/\\]components[/\\]playwright-scripts(?:\.ts)?$/, replacement: path.join(mocks, 'playwright-scripts.ts') },
			{ find: '@', replacement: src },
			{ find: 'root', replacement: configDir }
		]
	},
	test: {
		globals: true,
		setupFiles: [path.join(configDir, '__tests__/setup.ts')]
	}
});
