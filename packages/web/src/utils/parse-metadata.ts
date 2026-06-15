/**
 * 从脚本文本中解析 UserScript 元数据
 */
export function getMetadataFromScript(text: string) {
	text = text.replace(/\r/g, '');
	const metadata = text.match(/\/\/\s+==UserScript==([\s\S]+)\/\/\s+==\/UserScript==/)?.[1] || '';

	if (metadata === '') {
		return undefined;
	} else {
		const metadataList = (metadata.match(/\/\/\s+@(.+?)\s+(.*?)(?:\n|$)/g) || []).map((line) => {
			const words = line.match(/[\S]+/g) || [];
			return {
				key: (words[1] || '').replace('@', ''),
				value: words.slice(2).join(' ')
			};
		});

		// 解析函数
		const getMetadata = (key: string) => {
			return metadataList.filter((l) => l.key === key).map((l) => l.value);
		};

		return {
			authors: getMetadata('author').map((a) => ({ name: a, url: '' })) || [],
			description: getMetadata('description')[0],
			license: getMetadata('license')[0],
			name: getMetadata('name')[0],
			version: getMetadata('version')[0]
		};
	}
}
