// Polyfill browser globals for source modules that access them at module level
if (typeof window === 'undefined') {
	(globalThis as any).window = globalThis;
}
if (typeof document === 'undefined') {
	(globalThis as any).document = {
		documentElement: { clientHeight: 800, clientWidth: 1200 },
		createElement: () => ({ style: {}, setAttribute: () => {}, appendChild: () => {}, removeChild: () => {} }),
		createTextNode: () => ({}),
		createComment: () => ({}),
		createDocumentFragment: () => ({ appendChild: () => {} }),
		querySelector: () => null,
		querySelectorAll: () => [],
		addEventListener: () => {},
		removeEventListener: () => {}
	};
}
if (typeof navigator === 'undefined') {
	(globalThis as any).navigator = { userAgent: 'node' };
}

// Intercept CJS require for 'electron' since it isn't properly installed
const Module = require('module');
const originalResolveFilename = (Module as any)._resolveFilename;
(Module as any)._resolveFilename = function (request: string, ...args: any[]) {
	if (request === 'electron') {
		return require.resolve('./__mocks__/electron-cjs.js');
	}
	return originalResolveFilename.call(this, request, ...args);
};
