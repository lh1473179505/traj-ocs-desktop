import { describe, it, expect, vi, beforeEach } from 'vitest';

// Mock heavy dependencies before importing Folder/Browser
vi.mock('vue', () => ({
	reactive: (obj: any) => obj,
	watch: vi.fn(),
	nextTick: vi.fn((fn: any) => fn?.())
}));
vi.mock('../src/store', () => ({
	store: {
		render: { browser: { root: {}, currentFolderUid: '', currentBrowserUid: '' }, setting: { launchOptions: {} } },
		server: {},
		paths: {}
	}
}));
vi.mock('../src/route', () => ({ router: { push: vi.fn() } }));
vi.mock('../src/utils/entity', () => ({ resetSearch: vi.fn() }));
vi.mock('../src/utils/remote', () => ({ remote: { fs: { call: vi.fn() }, path: { call: vi.fn() } } }));
vi.mock('../src/utils/process', () => ({ Process: class {}, processes: [] }));
vi.mock('../src/utils/node', () => ({ child_process: { exec: vi.fn() } }));
vi.mock('../src/components/playwright-scripts', () => ({}));

import { Folder } from '../src/fs/folder';

function makeBrowserData(uid: string, parent: string) {
	return {
		type: 'browser' as const,
		uid,
		name: `browser-${uid}`,
		parent,
		createTime: Date.now(),
		renaming: false,
		tags: [],
		notes: '',
		checked: false,
		cachePath: '',
		histories: [],
		playwrightScripts: []
	};
}

function makeFolderData(uid: string, parent: string, children: Record<string, any> = {}) {
	return {
		type: 'folder' as const,
		uid,
		name: `folder-${uid}`,
		parent,
		createTime: Date.now(),
		renaming: false,
		children
	};
}

/**
 * Tree structure:
 *
 * rootFolder (folder, uid: "root-1")
 * ├── folderA (folder, uid: "folder-a")
 * │   ├── browserX (browser, uid: "browser-x")
 * │   └── folderB (folder, uid: "folder-b")
 * │       └── browserY (browser, uid: "browser-y")
 * └── browserZ (browser, uid: "browser-z")
 */
describe('Folder.find', () => {
	let tree: Folder;

	beforeEach(() => {
		tree = new Folder({
			type: 'folder',
			uid: 'root-1',
			name: 'root',
			parent: 'none',
			createTime: Date.now(),
			renaming: false,
			children: {
				'folder-a': makeFolderData('folder-a', 'root-1', {
					'browser-x': makeBrowserData('browser-x', 'folder-a'),
					'folder-b': makeFolderData('folder-b', 'folder-a', {
						'browser-y': makeBrowserData('browser-y', 'folder-b')
					})
				}),
				'browser-z': makeBrowserData('browser-z', 'root-1')
			}
		});
	});

	it('should find a direct child folder by correct type', () => {
		const result = tree.find('folder', 'folder-a');
		expect(result).toBeDefined();
		expect(result.uid).toBe('folder-a');
		expect(result.type).toBe('folder');
	});

	it('should find a direct child browser by correct type', () => {
		const result = tree.find('browser', 'browser-z');
		expect(result).toBeDefined();
		expect(result.uid).toBe('browser-z');
		expect(result.type).toBe('browser');
	});

	it('should find a deeply nested browser', () => {
		const result = tree.find('browser', 'browser-x');
		expect(result).toBeDefined();
		expect(result.uid).toBe('browser-x');
		expect(result.type).toBe('browser');
	});

	it('should find a deeply nested folder', () => {
		const result = tree.find('folder', 'folder-b');
		expect(result).toBeDefined();
		expect(result.uid).toBe('folder-b');
		expect(result.type).toBe('folder');
	});

	it('should find a browser nested two levels deep', () => {
		const result = tree.find('browser', 'browser-y');
		expect(result).toBeDefined();
		expect(result.uid).toBe('browser-y');
		expect(result.type).toBe('browser');
	});

	// === BUG REGRESSION: uid matches but type does NOT ===

	it('should NOT return a folder when searching for browser with folder uid', () => {
		const result = tree.find('browser', 'folder-a');
		expect(result).toBeUndefined();
	});

	it('should NOT return a browser when searching for folder with browser uid', () => {
		const result = tree.find('folder', 'browser-z');
		expect(result).toBeUndefined();
	});

	it('should NOT return a nested folder when searching for browser with nested folder uid', () => {
		const result = tree.find('browser', 'folder-b');
		expect(result).toBeUndefined();
	});

	it('should NOT return a nested browser when searching for folder with nested browser uid', () => {
		const result = tree.find('folder', 'browser-x');
		expect(result).toBeUndefined();
	});

	it('should return undefined for nonexistent uid', () => {
		const result = tree.find('browser', 'nonexistent');
		expect(result).toBeUndefined();
	});
});
