/**
 * 检测 json 语法
 * @param jsonString json 字符串
 */
export function jsonLint(jsonString: string) {
	try {
		JSON.parse(jsonString);
	} catch (e) {
		const msg = (e as Error).message;

		// Node 22+ format: "... in JSON at position X (line Y column Z)"
		const lineInfoMatch = msg.match(/\(line (\d+) column (\d+)\)/);
		if (lineInfoMatch) {
			return {
				token: msg.replace(/\s*in JSON at position.*$/, ''),
				line: parseInt(lineInfoMatch[1]) - 1
			};
		}

		// Old V8 format: "Unexpected token X in JSON at position Y"
		const posMatch = msg.match(/in JSON at position (\d+)/);
		const position = parseInt(posMatch?.[1] || '0');
		let count = 0;
		let line = 0;
		for (const str of jsonString.split('\n')) {
			count += str.length + 1;

			if (count >= position) {
				return {
					token: msg.match(/Unexpected token(.*)in JSON at position/)?.[1]?.trim(),
					line
				};
			}

			line++;
		}
	}
}
