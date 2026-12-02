import { fullscreen } from '../design-system/story';
import SiteNav from './SiteNav.astro';

export default {
	component: SiteNav,
};

export const Default = {
	decorators: [fullscreen],
};

export const WithContextTitle = {
	args: {
		contextTitle: 'TypeScriptの循環importを理解して直す',
	},
	decorators: [fullscreen],
};
