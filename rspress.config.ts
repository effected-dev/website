import { defineConfig } from "@rspress/core";

export default defineConfig({
	root: "docs",
	title: "effected",
	description: "Effect v4 libraries for the plumbing every tool needs",
	outDir: "dist",
	route: {
		cleanUrls: true,
	},
});
