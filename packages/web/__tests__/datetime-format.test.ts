import { describe, it, expect, vi } from 'vitest';

vi.mock('vue', () => ({ h: vi.fn() }));
vi.mock('../src/store', () => ({ store: {} }));
vi.mock('@arco-design/web-vue', () => ({ Message: {}, Modal: {} }));
vi.mock('../src/utils/remote', () => ({ remote: {} }));
vi.mock('../src/utils/notify', () => ({ notify: vi.fn() }));
vi.mock('../src/utils/node', () => ({ electron: {} }));
vi.mock('../src/components/MarkdownText.vue', () => ({ default: {} }));
vi.mock('@ocs-desktop/common/src/api', () => ({ OCSApi: {} }));
vi.mock('axios', () => ({ default: {} }));

import { datetime } from '../src/utils/index';

describe('datetime 24-hour format', () => {
	it('should display 15:30 for an afternoon timestamp', () => {
		// 2024-01-15 15:30 local time
		const ts = new Date(2024, 0, 15, 15, 30).getTime();
		expect(datetime(ts)).toBe('2024-01-15 15:30');
	});

	it('should display 00:05 for a midnight timestamp', () => {
		// 2024-01-15 00:05 local time
		const ts = new Date(2024, 0, 15, 0, 5).getTime();
		expect(datetime(ts)).toBe('2024-01-15 00:05');
	});
});
