/**
 * Astrobook の仮想モジュールの型 (使う部分だけ)。
 * 型の本体は @astrobook/types にあるが、pnpm では直接参照できないためここで宣言する。
 */

declare module 'virtual:astrobook/story-modules.mjs' {
	const modules: {
		/** 例: `components/tag` */
		id: string;
		/** 例: `Tag` */
		name: string;
		/** directory オプションからの相対ディレクトリ。例: `components` */
		directory: string;
		importPath: string;
		stories: {
			/** 例: `components/tag/accent` */
			id: string;
			/** 例: `Accent` */
			name: string;
		}[];
	}[];
	export default modules;
}

declare module 'virtual:astrobook/global-config.mjs' {
	const config: {
		/** サイドバー付きのストーリーページの起点。例: `/astrobook/dashboard/` */
		dashboardBase: string;
		title: string;
	};
	export default config;
}
