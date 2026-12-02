/**
 * src/styles/tokens.css を読んで、デザイントークンの一覧を作る。
 *
 * トークンの定義元は tokens.css だけにして、ドキュメントはそこから自動で組み立てる。
 * tokens.css の書式:
 * - 分類名だけを書いたコメント行 (例: `/* 色: 面 *\/`) から次の分類までが 1 つの分類
 * - 各トークンの行末コメントが、そのトークンの役割
 * - `:root { ... }` がライト (既定)、`:root[data-theme='dark'] { ... }` がダークの値
 */
import tokensCss from '../../styles/tokens.css?raw';

export interface Token {
	/** カスタムプロパティ名 (例: `--color-bg`) */
	name: string;
	/** ライトテーマ (既定) の値 */
	light: string;
	/** ダークテーマの値。ライトと同じなら undefined */
	dark?: string;
	/** 行末コメントに書いた役割 */
	description?: string;
	/** 分類 (例: `色: 面`) */
	group: string;
}

interface Declaration {
	name: string;
	value: string;
	description?: string;
	group: string;
}

/** `selector {` から対応する `}` までの中身を取り出す (入れ子の波括弧は想定しない) */
function extractBlock(css: string, selector: string): string {
	const start = css.indexOf(`${selector} {`);
	if (start === -1) return '';
	const open = css.indexOf('{', start);
	const close = css.indexOf('}', open);
	return css.slice(open + 1, close);
}

function parseDeclarations(block: string): Declaration[] {
	const declarations: Declaration[] = [];
	let group = '';
	let pending = '';

	for (const rawLine of block.split('\n')) {
		const line = rawLine.trim();
		if (!line) continue;

		// 宣言の途中ではない、コメントだけの行は分類名
		if (!pending && line.startsWith('/*')) {
			group = line.replace(/^\/\*\s*/, '').replace(/\s*\*\/$/, '');
			continue;
		}

		// 値が複数行にわたる宣言は ; まで連結する
		pending = pending ? `${pending} ${line}` : line;
		if (!pending.includes(';')) continue;

		const match = pending.match(/^(--[\w-]+)\s*:\s*(.+?);\s*(?:\/\*\s*(.*?)\s*\*\/)?$/);
		pending = '';
		if (!match) continue; // color-scheme などカスタムプロパティ以外

		const [, name, value, description] = match;
		declarations.push({ name, value: value.replace(/\s+/g, ' '), description, group });
	}

	return declarations;
}

export function parseTokens(css: string): Token[] {
	const light = parseDeclarations(extractBlock(css, ':root'));
	const dark = new Map(
		parseDeclarations(extractBlock(css, ":root[data-theme='dark']")).map((d) => [d.name, d.value]),
	);

	return light.map(({ name, value, description, group }) => {
		const darkValue = dark.get(name);
		return {
			name,
			light: value,
			dark: darkValue !== undefined && darkValue !== value ? darkValue : undefined,
			description,
			group,
		};
	});
}

/** tokens.css に定義されたすべてのトークン (定義順) */
export const tokens: Token[] = parseTokens(tokensCss);

/** 名前でトークンを引く */
export function getToken(name: string): Token {
	const token = tokens.find((t) => t.name === name);
	if (!token) throw new Error(`[design-system] ${name} は tokens.css に定義されていません`);
	return token;
}

/**
 * 分類名が prefix で始まるトークンを、分類ごとにまとめる。
 * 例: `groupTokens('色')` → `[['色: 面', [...]], ['色: 文字', [...]], ...]`
 */
export function groupTokens(prefix: string): [group: string, tokens: Token[]][] {
	const groups = new Map<string, Token[]>();
	for (const token of tokens) {
		if (!token.group.startsWith(prefix)) continue;
		const list = groups.get(token.group) ?? [];
		list.push(token);
		groups.set(token.group, list);
	}
	return [...groups];
}

/** 分類名から prefix を除いた表示名 (例: `色: 面` → `面`) */
export function groupLabel(group: string): string {
	return group.replace(/^[^:]+:\s*/, '');
}
