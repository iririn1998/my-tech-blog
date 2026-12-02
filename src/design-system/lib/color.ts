/**
 * 色のコントラスト比 (WCAG 2.x) の計算。
 * https://www.w3.org/TR/WCAG22/#dfn-contrast-ratio
 */

type Rgb = [r: number, g: number, b: number];

/** `#rgb` / `#rrggbb` を [r, g, b] (0–255) にする。それ以外の書式は undefined */
export function parseHex(value: string): Rgb | undefined {
	const hex = value.trim().match(/^#([\da-f]{3}|[\da-f]{6})$/i)?.[1];
	if (!hex) return undefined;
	const full =
		hex.length === 3
			? hex
					.split('')
					.map((c) => c + c)
					.join('')
			: hex;
	return [0, 2, 4].map((i) => Number.parseInt(full.slice(i, i + 2), 16)) as Rgb;
}

function relativeLuminance([r, g, b]: Rgb): number {
	const [lr, lg, lb] = [r, g, b].map((channel) => {
		const c = channel / 255;
		return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
	});
	return 0.2126 * lr + 0.7152 * lg + 0.0722 * lb;
}

/** 2 色のコントラスト比 (1–21)。どちらかが 16 進数の色でなければ undefined */
export function contrastRatio(foreground: string, background: string): number | undefined {
	const fg = parseHex(foreground);
	const bg = parseHex(background);
	if (!fg || !bg) return undefined;
	const [lighter, darker] = [relativeLuminance(fg), relativeLuminance(bg)].sort((a, b) => b - a);
	return (lighter + 0.05) / (darker + 0.05);
}

export type ContrastLevel = 'AAA' | 'AA' | 'AA Large' | 'NG';

/**
 * 本文の文字として満たす達成基準。
 * - AAA: 7:1 以上 / AA: 4.5:1 以上 / AA Large: 3:1 以上 (18pt または 14pt 太字以上の大きな文字のみ)
 */
export function contrastLevel(ratio: number): ContrastLevel {
	if (ratio >= 7) return 'AAA';
	if (ratio >= 4.5) return 'AA';
	if (ratio >= 3) return 'AA Large';
	return 'NG';
}
