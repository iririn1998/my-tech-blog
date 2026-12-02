/**
 * Astrobook の stories を書くためのヘルパー。
 *
 * Astrobook は Storybook の Component Story Format (CSF3) の一部 (`args` と `decorators`) だけに対応している。
 * Storybook の `parameters` や、Astro コンポーネントへのスロット渡しはないので、ここで補う。
 *
 * @example 通常のコンポーネント (ヘルパー不要)
 * ```ts
 * import SiteFooter from './SiteFooter.astro';
 * export default { component: SiteFooter };
 * export const Default = {};
 * ```
 *
 * @example スロットを渡す
 * ```ts
 * import { withSlots } from '../design-system/story';
 * import Tag from './Tag.astro';
 *
 * const { meta, story } = withSlots(Tag);
 * export default meta;
 * export const Accent = story({ args: { variant: 'accent' }, slot: 'React' });
 * ```
 *
 * @example 表示領域を変える
 * ```ts
 * import { fullscreen } from '../design-system/story';
 * export const Default = { decorators: [fullscreen] };
 * ```
 */
import type { ComponentProps } from 'astro/types';
import Canvas from './Canvas.astro';
import WithSlots from './WithSlots.astro';

// oxlint-disable-next-line typescript/no-explicit-any -- 任意の Astro コンポーネントを受け取るため
type AnyComponent = (props: any) => any;

/** コンポーネントを外側から包むデコレーター。配列の先頭が一番外側になる */
export interface Decorator {
	component: AnyComponent;
	props?: Record<string, unknown>;
}

/** Astrobook のストーリー */
export interface Story<Props = Record<string, unknown>> {
	args?: Props;
	decorators?: Decorator[];
}

/**
 * スロットを持つ Astro コンポーネントの stories を書く。
 * `meta` を default export にして、各ストーリーを `story()` で作る。
 * `slot` には既定のスロットに入れる HTML 文字列を渡す (名前付きスロットは非対応。WithSlots.astro を参照)。
 */
export function withSlots<C extends AnyComponent>(component: C) {
	return {
		meta: { component: WithSlots },
		story({
			args,
			slot,
			decorators,
		}: {
			args?: ComponentProps<C>;
			slot?: string;
			decorators?: Decorator[];
		}): Story {
			return { args: { ...args, of: component, slot }, decorators };
		},
	};
}

/** 余白なしで画面幅いっぱいに表示する (ヘッダー・ヒーローなど) */
export const fullscreen: Decorator = { component: Canvas, props: { layout: 'fullscreen' } };

/** 表示領域の中央に置く (ボタン・アイコンなど小さいもの) */
export const centered: Decorator = { component: Canvas, props: { layout: 'centered' } };

/** 最大幅を指定して表示する (例: `maxWidth('720px')` で本文幅) */
export function maxWidth(value: string): Decorator {
	return { component: Canvas, props: { maxWidth: value } };
}
