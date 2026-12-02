import { defineConfig } from 'oxfmt';

export default defineConfig({
	printWidth: 100,
	tabWidth: 2,
	useTabs: true,
	singleQuote: true,
	trailingComma: 'all',
	ignorePatterns: [
		'dist/**',
		'dist-astrobook/**',
		'.astro/**',
		'node_modules/**',
		'.pnpm-store/**',
	],
});
