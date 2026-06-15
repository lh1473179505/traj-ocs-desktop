import { vi, describe, it, expect } from 'vitest';

vi.mock('vue', () => ({ h: vi.fn() }));
vi.mock('../src/store', () => ({ store: {} }));
vi.mock('dayjs', () => ({ default: vi.fn() }));
vi.mock('@arco-design/web-vue', () => ({ Message: {}, Modal: {} }));
vi.mock('../src/utils/remote', () => ({ remote: { methods: { call: vi.fn() }, win: { call: vi.fn() } } }));
vi.mock('../src/utils/notify', () => ({ notify: vi.fn() }));
vi.mock('../src/utils/node', () => ({ electron: { ipcRenderer: { on: vi.fn(), send: vi.fn() } } }));
vi.mock('../src/components/MarkdownText.vue', () => ({ default: {} }));
vi.mock('axios', () => ({ default: { get: vi.fn() } }));

import { size } from '../src/utils/index';

describe('size', () => {
	it('should return "0B" for 0 bytes', () => {
		expect(size(0)).toBe('0B');
	});

	it('should return "1MB" for 1048576 bytes', () => {
		expect(size(1048576)).toBe('1MB');
	});

	it('should return value with B for bytes < 1024', () => {
		expect(size(512)).toBe('512B');
	});

	it('should return value with GB for large numbers', () => {
		expect(size(1073741824)).toBe('1GB');
	});
});
