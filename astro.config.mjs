// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import astrobook from 'astrobook';
import { codeBlockTransformer } from './src/markdown/code-block-transformer.mjs';
import webRanchTheme from './src/markdown/web-ranch-theme.mjs';

const site = process.env.SITE_URL ?? 'https://iririn.com';

// Astrobook (デザインシステム) は開発サーバーでだけ有効にし、本番のブログには含めない。
// `astro dev` は設定の読み込み前に NODE_ENV=development を設定する。
// 静的な Astrobook を書き出すときは ASTROBOOK=true を付けてビルドする (pnpm astrobook:build)。
const enableAstrobook = process.env.NODE_ENV === 'development' || process.env.ASTROBOOK === 'true';

// https://astro.build/config
export default defineConfig({
	site,
	trailingSlash: 'always',
	integrations: [
		sitemap({
			filter: (page) => !new URL(page).pathname.startsWith('/astrobook/'),
		}),
		enableAstrobook &&
			astrobook({
				title: 'web牧場 Design System',
				subpath: '/astrobook',
				directory: 'src',
				head: './src/design-system/astrobook/Head.astro',
				home: './src/design-system/astrobook/Home.astro',
				css: ['./src/styles/global.css', './src/design-system/astrobook/astrobook.css'],
			}),
	],
	markdown: {
		shikiConfig: {
			// 暗い背景で全トークンのコントラスト比が 5:1 以上になる独自テーマ
			theme: webRanchTheme,
			transformers: [codeBlockTransformer()],
		},
	},
});
