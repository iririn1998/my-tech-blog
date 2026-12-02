/**
 * サイトのソースコードを読んで、トークンの使用箇所やスタイルの値を集める。
 * ドキュメントを手で更新しなくても、コンポーネントの変更がそのまま一覧に反映されるようにする。
 *
 * 対象はブログ本体のソース (src 以下の .astro / .css / .ts / .mjs) で、
 * デザインシステム自身 (src/design-system) と stories は含めない。
 */

const files = import.meta.glob<string>(
	[
		'/src/**/*.{astro,css,ts,mjs}',
		'!/src/design-system/**',
		'!/src/**/*.stories.ts',
		'!/src/content/**',
	],
	{ query: '?raw', import: 'default', eager: true },
);

/** `/src/components/Tag.astro` → `components/Tag.astro` */
const sources: [path: string, code: string][] = Object.entries(files).map(([path, code]) => [
	path.replace(/^\/src\//, ''),
	code,
]);

function escapeRegExp(value: string): string {
	return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** `var(--name)` で参照しているファイル (tokens.css 内でほかのトークンから参照している場合も含む) */
export function findTokenUsages(name: string): string[] {
	const pattern = new RegExp(`var\\(\\s*${escapeRegExp(name)}\\s*[,)]`);
	return sources.filter(([, code]) => pattern.test(code)).map(([path]) => path);
}

export interface ValueUsage {
	/** CSS の値 (例: `0.875rem`) */
	value: string;
	/** px に換算した大きさ。em や % など相対値は undefined */
	px?: number;
	/** 使っているファイルと、そのファイル内の件数 */
	files: { path: string; count: number }[];
	/** 全体の件数 */
	count: number;
}

/** rem / px を px に換算する。clamp() は最大値で代表させる */
function toPx(value: string): number | undefined {
	const clamp = value.match(/^clamp\(.+,\s*([^,]+)\)$/);
	if (clamp) return toPx(clamp[1].trim());
	const length = value.match(/^([\d.]+)(rem|px)$/);
	if (!length) return undefined;
	const size = Number(length[1]);
	return length[2] === 'rem' ? size * 16 : size;
}

function toUsages(usages: Map<string, Map<string, number>>): ValueUsage[] {
	return [...usages].map(([value, files]) => {
		const list = [...files].map(([path, count]) => ({ path, count }));
		return {
			value,
			px: toPx(value),
			files: list,
			count: list.reduce((sum, file) => sum + file.count, 0),
		};
	});
}

function createCollector() {
	const usages = new Map<string, Map<string, number>>();
	return {
		usages,
		add(value: string, path: string) {
			const files = usages.get(value) ?? new Map<string, number>();
			files.set(path, (files.get(path) ?? 0) + 1);
			usages.set(value, files);
		},
	};
}

/**
 * メディアクエリのブレークポイント (`min-width` / `max-width`) ごとに使用箇所を集める。
 * CSS のカスタムプロパティはメディアクエリに使えないため、ブレークポイントはトークンにできない。
 * 値がばらつかないよう、この一覧で確認する。
 */
export function collectBreakpoints(): ValueUsage[] {
	const { usages, add } = createCollector();
	for (const [path, code] of sources) {
		for (const [, query] of code.matchAll(/@media\s+([^{]+)\{/g)) {
			for (const [, feature] of query.matchAll(/\(((?:min|max)-width:\s*[\d.]+(?:px|rem|em))\)/g)) {
				add(feature.replace(/\s+/g, ' '), path);
			}
		}
	}
	return toUsages(usages).sort(
		(a, b) =>
			Number(a.value.match(/[\d.]+/)?.[0]) - Number(b.value.match(/[\d.]+/)?.[0]) ||
			a.value.localeCompare(b.value),
	);
}

/**
 * font-size の値ごとに使用箇所を集める。`font` ショートハンドの大きさも含める。
 * var() で指定しているものは除く (トークン化済みのため)。
 */
export function collectFontSizes(): ValueUsage[] {
	const { usages, add } = createCollector();

	for (const [path, code] of sources) {
		for (const [, value] of code.matchAll(/(?:^|[\s;{])font-size:\s*([^;}]+?)\s*[;}]/g)) {
			if (!value.startsWith('var(')) add(value, path);
		}
		// font: [style] [weight] size[/line-height] family
		for (const [, value] of code.matchAll(
			/(?:^|[\s;{])font:\s*(?:[a-z]+\s+)?(?:\d{3}\s+)?([\d.]+(?:rem|px|em))/g,
		)) {
			add(value, path);
		}
	}

	return toUsages(usages).sort(
		(a, b) => (b.px ?? -1) - (a.px ?? -1) || a.value.localeCompare(b.value),
	);
}
