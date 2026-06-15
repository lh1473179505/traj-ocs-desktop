// @vitest-environment jsdom
import { describe, it, expect, vi } from 'vitest';

vi.mock('electron', () => ({ default: {} }));
vi.mock('../src/utils/node', () => ({ electron: { ipcRenderer: {} } }));
vi.mock('../src/store', () => ({ store: {} }));
vi.mock('../src/components/MarkdownText.vue', () => ({ default: {} }));
vi.mock('../src/utils/notify', () => ({ notify: vi.fn() }));
vi.mock('../src/utils/remote', () => ({ remote: {} }));
vi.mock('@ocs-desktop/common/src/api', () => ({ OCSApi: {} }));
vi.mock('@ocs-desktop/common', () => ({ Infos: {} }));

import { size } from '../src/utils/index';

describe('size', () => {
	it('should return "0B" for 0 bytes', () => {
		expect(size(0)).toBe('0B');
	});

	it('should return "1MB" for 1048576 bytes', () => {
		expect(size(1048576)).toBe('1MB');
	});

	it('should return "512B" for 512 bytes', () => {
		expect(size(512)).toBe('512B');
	});

	it('should return "1KB" for 1024 bytes', () => {
		expect(size(1024)).toBe('1KB');
	});

	it('should return "1GB" for 1073741824 bytes', () => {
		expect(size(1073741824)).toBe('1GB');
	});
});
