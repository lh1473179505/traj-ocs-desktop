import { describe, it, expect, vi } from 'vitest';

// Mock heavy dependencies so jsonLint can be imported in isolation
vi.mock('../src/utils/node', () => ({
	inBrowser: true,
	electron: { ipcRenderer: { sendSync: () => {}, send: () => {}, on: () => {}, once: () => {} } },
	child_process: {}
}));
vi.mock('../src/utils/notify', () => ({ notify: () => {} }));
vi.mock('../src/utils/remote', () => ({ remote: { methods: { call: () => {} }, win: { call: () => {} } } }));
vi.mock('../src/store', () => ({ store: { render: { langs: {}, notifies: [], state: {} }, window: {} } }));
vi.mock('../src/components/MarkdownText.vue', () => ({}));
vi.mock('@ocs-desktop/common/src/api', () => ({ OCSApi: {} }));
vi.mock('@ocs-desktop/common', () => ({}));
vi.mock('@arco-design/web-vue', () => ({ Message: {}, Modal: {} }));
vi.mock('axios', () => ({ default: {} }));

import { jsonLint } from '../src/utils/index';

describe('jsonLint', () => {
	it('returns undefined for valid JSON', () => {
		expect(jsonLint('{"a": 1}')).toBeUndefined();
		expect(jsonLint('[1, 2, 3]')).toBeUndefined();
		expect(jsonLint('"hello"')).toBeUndefined();
		expect(jsonLint('null')).toBeUndefined();
	});

	it('detects line for missing colon (Node 22 "Expected" format)', () => {
		// {"a" 1} → Expected ':' after property name in JSON at position 5
		const result = jsonLint('{"a" 1}');
		expect(result).toBeDefined();
		expect(result!.line).toBe(0);
	});

	it('detects line for missing comma between properties', () => {
		// {\n"a": 1\n"b": 2\n} → Expected ',' or '}' after property value in JSON at position 9
		// position 9 falls on the '\n' after "a": 1 → line index 1 (0-based)
		const result = jsonLint('{\n"a": 1\n"b": 2\n}');
		expect(result).toBeDefined();
		expect(result!.line).toBe(1);
	});

	it('detects correct line for multi-line JSON error', () => {
		// {\n\n\n"a" 1} → Expected ':' after property name in JSON at position 8 (line 4)
		// position 8 falls on line index 3 (0-based)
		const result = jsonLint('{\n\n\n"a" 1}');
		expect(result).toBeDefined();
		expect(result!.line).toBe(3);
	});

	it('detects line for unquoted property name', () => {
		// {a: 1} → Expected property name or '}' in JSON at position 1
		const result = jsonLint('{a: 1}');
		expect(result).toBeDefined();
		expect(result!.line).toBe(0);
	});

	it('detects line for trailing comma with expected property name', () => {
		// {"a": 1,} → Expected double-quoted property name in JSON at position 8
		const result = jsonLint('{"a": 1,}');
		expect(result).toBeDefined();
		expect(result!.line).toBe(0);
	});
});
