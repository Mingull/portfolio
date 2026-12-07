import assert from "node:assert/strict";
import { test } from "node:test";
import { parseHighlightedLines, remarkCodeMetadata } from "./remark-code-metadata";

test("extracts filename and highlight metadata from code fences", () => {
	const code = { type: "code", meta: 'filename="example.ts" highlight="2,4-5"', data: { hProperties: { existing: true } } };
	remarkCodeMetadata()({ children: [code] });
	assert.deepEqual(code.data.hProperties, { existing: true, "data-filename": "example.ts", "data-highlight": "2,4-5" });
});

test("parses single lines and inclusive ranges", () => {
	assert.deepEqual([...parseHighlightedLines("2, 4-5, 2", 5)], [2, 4, 5]);
});

test("rejects malformed, reversed and out-of-bounds ranges", () => {
	for (const value of ["", "0", "2,", "5-3", "1-6", "1-999999999999999999"]) {
		assert.throws(() => parseHighlightedLines(value, 5), /code block highlight/i);
	}
	assert.throws(() => remarkCodeMetadata()({ children: [{ type: "code", meta: "highlight=2" }] }), /highlight metadata/);
});
