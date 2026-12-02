import { centered } from '../design-system/story';
import ThemeToggleComponent from './ThemeToggle.astro';

export default {
	component: ThemeToggleComponent,
};

// ストーリーがファイル名と同じ名前 1 つだけなので、サイドバーでは ThemeToggle として表示される。
// 押すとテーマが切り替わり、Astrobook のサイドバーも追従する。
export const ThemeToggle = {
	decorators: [centered],
};
