import { describe, it, expect } from 'vitest';
import { StringUtils } from '../src/utils/string';

describe('StringUtils.nowrap', () => {
	it('should remove \\r\\n (Windows line ending)', () => {
		expect(StringUtils.nowrap('hello\r\nworld')).toBe('helloworld');
	});

	it('should remove \\n (Unix line ending)', () => {
		expect(StringUtils.nowrap('hello\nworld')).toBe('helloworld');
	});

	it('should remove standalone \\r', () => {
		expect(StringUtils.nowrap('hello\rworld')).toBe('helloworld');
	});

	it('should remove mixed line endings', () => {
		expect(StringUtils.nowrap('a\r\nb\nc\rd')).toBe('abcd');
	});

	it('should remove multiple consecutive \\r\\n', () => {
		expect(StringUtils.nowrap('a\r\n\r\nb')).toBe('ab');
	});

	it('should return empty string for undefined', () => {
		expect(StringUtils.nowrap(undefined)).toBe('');
	});

	it('should return empty string for empty string', () => {
		expect(StringUtils.nowrap('')).toBe('');
	});

	it('should return original string when no line breaks', () => {
		expect(StringUtils.nowrap('hello world')).toBe('hello world');
	});

	it('should work via instance method', () => {
		expect(StringUtils.of('foo\r\nbar\nbaz').nowrap().toString()).toBe('foobarbaz');
	});
});
