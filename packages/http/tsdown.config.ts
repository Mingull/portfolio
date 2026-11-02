import { defineConfig } from "tsdown";

export default defineConfig({
	clean: true,
	dts: true,
	entry: ["./src/index.ts", "./src/next/index.ts"],
	sourcemap: false,
	minify: false,
	target: "esnext",
	outDir: "dist",
	treeshake: true,
	shims: true,
	unbundle: true,
	deps: {
		neverBundle: true,
	},
	exports: {
		devExports: "@mingull/http",
	},
});
