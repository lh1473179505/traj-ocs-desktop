import { describe, it, expect, beforeEach } from 'vitest';
import { Folder } from '../src/fs/folder';

/** Helper: build a plain tree that the Folder constructor can hydrate */
function buildTree() {
	return {
		type: 'root' as const,
		uid: 'root',
		name: 'root',
		createTime: 0,
		renaming: false,
		parent: undefined,
		children: {
			'folder-A': {
				type: 'folder' as const,
				uid: 'folder-A',
				name: 'Folder A',
				createTime: 1,
				renaming: false,
				parent: 'root',
				children: {
					'browser-1': {
						type: 'browser' as const,
						uid: 'browser-1',
						name: 'Browser 1',
						createTime: 2,
						renaming: false,
						parent: 'folder-A',
						tags: [],
						notes: '',
						checked: false,
						cachePath: '',
						histories: [],
						playwrightScripts: []
					},
					'folder-B': {
						type: 'folder' as const,
						uid: 'folder-B',
						name: 'Folder B',
						createTime: 3,
						renaming: false,
						parent: 'folder-A',
						children: {
							'browser-2': {
								type: 'browser' as const,
								uid: 'browser-2',
								name: 'Browser 2',
								createTime: 4,
								renaming: false,
								parent: 'folder-B',
								tags: [],
								notes: '',
								checked: false,
								cachePath: '',
								histories: [],
								playwrightScripts: []
							}
						}
					}
				}
			}
		}
	};
}

describe('Folder.find', () => {
	let rootFolder: Folder;

	beforeEach(() => {
		rootFolder = new Folder(buildTree() as any);
	});

	it('returns the correct entity when uid and type both match', () => {
		const result = rootFolder.find('browser', 'browser-1');
		expect(result).toBeDefined();
		expect(result!.uid).toBe('browser-1');
		expect(result!.type).toBe('browser');
	});

	it('finds deeply nested entities', () => {
		const result = rootFolder.find('browser', 'browser-2');
		expect(result).toBeDefined();
		expect(result!.uid).toBe('browser-2');
		expect(result!.type).toBe('browser');
	});

	it('finds folder by uid and type', () => {
		const result = rootFolder.find('folder', 'folder-B');
		expect(result).toBeDefined();
		expect(result!.uid).toBe('folder-B');
		expect(result!.type).toBe('folder');
	});

	it('returns undefined when uid matches but type is wrong (browser uid, folder type)', () => {
		// browser-1 exists as type 'browser', asking for type 'folder' must NOT return it
		const result = rootFolder.find('folder', 'browser-1');
		expect(result).toBeUndefined();
	});

	it('returns undefined when uid matches but type is wrong (folder uid, browser type)', () => {
		// folder-A exists as type 'folder', asking for type 'browser' must NOT return it
		const result = rootFolder.find('browser', 'folder-A');
		expect(result).toBeUndefined();
	});

	it('returns undefined for nested folder uid with wrong type', () => {
		// folder-B is nested inside folder-A; asking as 'browser' must return undefined
		const result = rootFolder.find('browser', 'folder-B');
		expect(result).toBeUndefined();
	});

	it('returns undefined when uid does not exist at all', () => {
		const result = rootFolder.find('browser', 'nonexistent');
		expect(result).toBeUndefined();
	});

	it('does not return a browser entity when searching for folder with browser uid in nested tree', () => {
		const tree = {
			type: 'root' as const,
			uid: 'root',
			name: 'root',
			createTime: 0,
			renaming: false,
			parent: undefined,
			children: {
				'shared-id': {
					type: 'browser' as const,
					uid: 'shared-id',
					name: 'Browser',
					createTime: 1,
					renaming: false,
					parent: 'root',
					tags: [],
					notes: '',
					checked: false,
					cachePath: '',
					histories: [],
					playwrightScripts: []
				}
			}
		};
		const f = new Folder(tree as any);
		// uid exists as browser, but we ask for folder -> must be undefined
		const result = f.find('folder', 'shared-id');
		expect(result).toBeUndefined();
	});
});
