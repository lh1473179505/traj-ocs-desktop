class MockBrowser {
	type: string;
	uid: string;
	name: string;
	createTime: number;
	renaming: boolean;
	parent: string;
	tags: any[];
	notes: string;
	checked: boolean;
	cachePath: string;
	histories: any[];
	playwrightScripts: any[];
	constructor(opts: any) {
		this.type = 'browser';
		this.uid = opts.uid;
		this.name = opts.name;
		this.createTime = opts.createTime;
		this.renaming = opts.renaming;
		this.parent = opts.parent;
		this.tags = opts.tags || [];
		this.notes = opts.notes || '';
		this.checked = opts.checked || false;
		this.cachePath = opts.cachePath || '';
		this.histories = opts.histories || [];
		this.playwrightScripts = opts.playwrightScripts || [];
	}
	static from() { return undefined; }
	location() {}
	select() {}
	remove() {}
	rename() {}
}
export { MockBrowser as Browser };
