import { defineConfig } from 'oxlint';

export default defineConfig({
	env: {
		astro: true,
	},
	ignorePatterns: [
		'dist/**',
		'dist-astrobook/**',
		'.astro/**',
		'node_modules/**',
		'.pnpm-store/**',
	],
});
