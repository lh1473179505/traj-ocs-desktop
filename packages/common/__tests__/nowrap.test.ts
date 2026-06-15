import { describe, it, expect } from 'vitest';
import { StringUtils } from '../src/utils/string';

describe('StringUtils.nowrap', () => {
	it('应删除 \\r\\n（Windows 换行）', () => {
		expect(StringUtils.nowrap('line1\r\nline2')).toBe('line1line2');
	});

	it('应删除单独的 \\n（Unix 换行）', () => {
		expect(StringUtils.nowrap('line1\nline2')).toBe('line1line2');
	});

	it('应删除单独的 \\r（旧 Mac 换行）', () => {
		expect(StringUtils.nowrap('line1\rline2')).toBe('line1line2');
	});

	it('应删除混合换行符 \\r\\n\\r\\n', () => {
		expect(StringUtils.nowrap('a\r\nb\r\nc')).toBe('abc');
	});

	it('应删除连续混合换行 \\r\\n 和单独 \\r', () => {
		expect(StringUtils.nowrap('a\r\nb\rc')).toBe('abc');
	});

	it('应删除连续混合换行 \\r\\n 和单独 \\n', () => {
		expect(StringUtils.nowrap('a\r\nb\nc')).toBe('abc');
	});

	it('undefined 应返回空串', () => {
		expect(StringUtils.nowrap(undefined)).toBe('');
	});

	it('无换行符的字符串保持不变', () => {
		expect(StringUtils.nowrap('hello world')).toBe('hello world');
	});

	it('空串保持不变', () => {
		expect(StringUtils.nowrap('')).toBe('');
	});

	it('实例方法 nowrap 也应正确处理 \\r\\n', () => {
		expect(StringUtils.of('a\r\nb').nowrap().toString()).toBe('ab');
	});
});
