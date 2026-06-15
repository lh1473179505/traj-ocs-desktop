import { describe, it, expect } from 'vitest';
import { getMetadataFromScript } from '../src/utils/parse-metadata';

const SCRIPT_LF =
	'// ==UserScript==\n' +
	'// @name        Test Script\n' +
	'// @namespace   http://example.com\n' +
	'// @version     1.0.0\n' +
	'// @author      tester\n' +
	'// @description A test user script\n' +
	'// @license     MIT\n' +
	'// ==/UserScript==\n' +
	'console.log("hello");\n';

const SCRIPT_CRLF =
	'// ==UserScript==\r\n' +
	'// @name        Test Script\r\n' +
	'// @namespace   http://example.com\r\n' +
	'// @version     1.0.0\r\n' +
	'// @author      tester\r\n' +
	'// @description A test user script\r\n' +
	'// @license     MIT\r\n' +
	'// ==/UserScript==\r\n' +
	'console.log("hello");\r\n';

const SCRIPT_NO_HEADER = '// This is just a regular JS file\nconsole.log("no metadata");\n';

describe('getMetadataFromScript', () => {
	it('parses LF script correctly', () => {
		const result = getMetadataFromScript(SCRIPT_LF);
		expect(result).toBeDefined();
		expect(result!.name).toBe('Test Script');
		expect(result!.description).toBe('A test user script');
		expect(result!.version).toBe('1.0.0');
		expect(result!.license).toBe('MIT');
		expect(result!.authors).toEqual([{ name: 'tester', url: '' }]);
	});

	it('parses CRLF script identically to LF', () => {
		const lf = getMetadataFromScript(SCRIPT_LF);
		const crlf = getMetadataFromScript(SCRIPT_CRLF);
		expect(crlf).toEqual(lf);
	});

	it('CRLF values contain no \\r', () => {
		const result = getMetadataFromScript(SCRIPT_CRLF);
		expect(result).toBeDefined();
		expect(result!.name).not.toContain('\r');
		expect(result!.description).not.toContain('\r');
		expect(result!.version).not.toContain('\r');
		expect(result!.license).not.toContain('\r');
		expect(result!.authors[0].name).not.toContain('\r');
	});

	it('returns undefined when ==UserScript== header is missing', () => {
		const result = getMetadataFromScript(SCRIPT_NO_HEADER);
		expect(result).toBeUndefined();
	});
});
