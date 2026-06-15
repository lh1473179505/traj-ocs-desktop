import { describe, it, expect, vi } from 'vitest';

// 隔离 user-scripts 的运行时依赖，只测试 getMetadataFromScript
vi.mock('@arco-design/web-vue', () => ({ Message: {} }));
vi.mock('../src/utils/remote', () => ({ remote: {} }));
vi.mock('../src/store', () => ({ store: { render: { scripts: [] } } }));
vi.mock('../src/utils/node', () => ({ electron: {} }));

import { getMetadataFromScript } from '../src/utils/user-scripts';

// 最小可用脚本模板（LF）
const LF_SCRIPT = `// ==UserScript==
// @name        Test Script
// @description A sample userscript
// @version     1.0.0
// @author      alice
// @license     MIT
// ==/UserScript==

console.log('hello');
`;

// 同样的脚本，但使用 CRLF 换行
const CRLF_SCRIPT = LF_SCRIPT.replace(/\n/g, '\r\n');

// 混合换行（部分 LF、部分 CRLF）
const MIXED_SCRIPT = `// ==UserScript==\r\n// @name        Mixed Script\r\n// @description Mixed line endings\n// @version     2.0.0\n// ==/UserScript==\n`;

describe('getMetadataFromScript', () => {
	it('解析 LF 脚本的 metadata', () => {
		const result = getMetadataFromScript(LF_SCRIPT);
		expect(result).toBeDefined();
		expect(result!.name).toBe('Test Script');
		expect(result!.description).toBe('A sample userscript');
		expect(result!.version).toBe('1.0.0');
		expect(result!.license).toBe('MIT');
		expect(result!.authors).toEqual([{ name: 'alice', url: '' }]);
	});

	it('解析 CRLF 脚本的 metadata，值末尾不带 \\r', () => {
		const result = getMetadataFromScript(CRLF_SCRIPT);
		expect(result).toBeDefined();
		// 核心断言：CRLF 不应在值中留下 \r
		expect(result!.name).toBe('Test Script');
		expect(result!.description).toBe('A sample userscript');
		expect(result!.version).toBe('1.0.0');
		expect(result!.license).toBe('MIT');
		expect(result!.authors).toEqual([{ name: 'alice', url: '' }]);
	});

	it('LF 与 CRLF 解析结果完全一致', () => {
		const lf = getMetadataFromScript(LF_SCRIPT);
		const crlf = getMetadataFromScript(CRLF_SCRIPT);
		expect(crlf).toEqual(lf);
	});

	it('混合换行符脚本也能正确解析', () => {
		const result = getMetadataFromScript(MIXED_SCRIPT);
		expect(result).toBeDefined();
		expect(result!.name).toBe('Mixed Script');
		expect(result!.description).toBe('Mixed line endings');
		expect(result!.version).toBe('2.0.0');
	});

	it('缺少 ==UserScript== 头时返回 undefined', () => {
		const noHeader = `// @name No Header\n// @description missing block\n`;
		expect(getMetadataFromScript(noHeader)).toBeUndefined();
	});

	it('空字符串返回 undefined', () => {
		expect(getMetadataFromScript('')).toBeUndefined();
	});

	it('description 含中文时 CRLF 不产生乱码', () => {
		const zhScript = `// ==UserScript==\r\n// @name        中文脚本\r\n// @description 这是一个中文描述\r\n// @version     1.0.0\r\n// ==/UserScript==\r\n`;
		const result = getMetadataFromScript(zhScript);
		expect(result).toBeDefined();
		expect(result!.description).toBe('这是一个中文描述');
		expect(result!.name).toBe('中文脚本');
		// 确保没有 \r 混入
		expect(result!.description).not.toContain('\r');
		expect(result!.name).not.toContain('\r');
	});
});
