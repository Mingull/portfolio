interface TreeNode {
	type?: string;
	meta?: string;
	data?: {
		hProperties?: Record<string, unknown>;
	};
	children?: TreeNode[];
}

/**
 * Extract filename and highlighted lines from code block metadata.
 */
export const remarkCodeMetadata = () => {
	return (tree: TreeNode) => {
		const walk = (node: TreeNode) => {
			if (node.type === "code" && node.meta) {
				let filename: string | null = null;

				// Format 1: filename="src/example.ts"
				const quotedMatch = node.meta.match(/filename=["']([^"']+)["']/);
				if (quotedMatch?.[1]) {
					filename = quotedMatch[1];
				} else {
					// Format 2: src/example.ts (anything that looks like a file)
					const fileMatch = node.meta.match(/^(\S+\.[a-zA-Z0-9]+)/);
					if (fileMatch?.[1]) {
						filename = fileMatch[1];
					}
				}

				const highlightMatch = node.meta.match(/(?:^|\s)highlight=(["'])(.*?)\1(?=\s|$)/);
				if (!highlightMatch && /(?:^|\s)highlight=/.test(node.meta)) {
					throw new Error("Code block highlight metadata must be a quoted list of line numbers or ranges");
				}

				if (filename || highlightMatch) {
					if (!node.data) {
						node.data = {};
					}
					if (!node.data.hProperties) {
						node.data.hProperties = {};
					}
					if (filename) node.data.hProperties["data-filename"] = filename;
					if (highlightMatch) node.data.hProperties["data-highlight"] = highlightMatch[2];
				}
			}

			node.children?.forEach(walk);
		};

		walk(tree);
	};
};

export function parseHighlightedLines(value: string, lineCount: number): Set<number> {
	const highlightedLines = new Set<number>();
	for (const part of value.split(",")) {
		const match = part.trim().match(/^([1-9]\d*)(?:-([1-9]\d*))?$/);
		if (!match) throw new Error(`Invalid code block highlight range: "${part}"`);

		const start = Number(match[1]);
		const end = Number(match[2] ?? match[1]);
		if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start > end || end > lineCount) {
			throw new Error(`Code block highlight range "${part}" is outside lines 1-${lineCount}`);
		}

		for (let line = start; line <= end; line++) highlightedLines.add(line);
	}
	return highlightedLines;
}
