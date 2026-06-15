import { describe, it, expect } from 'vitest';
import dayjs from 'dayjs';
import { datetime } from '../src/utils/datetime';

describe('datetime', () => {
	it('should format afternoon time in 24-hour HH:mm (e.g. 15:30)', () => {
		const ts = dayjs().hour(15).minute(30).second(0).millisecond(0).valueOf();
		const result = datetime(ts);
		expect(result).toMatch(/15:30$/);
	});

	it('should format midnight-edge time as 00:05', () => {
		const ts = dayjs().hour(0).minute(5).second(0).millisecond(0).valueOf();
		const result = datetime(ts);
		expect(result).toMatch(/00:05$/);
	});
});
