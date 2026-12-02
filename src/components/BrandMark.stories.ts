import { centered } from '../design-system/story';
import BrandMark from './BrandMark.astro';

export default {
	component: BrandMark,
};

export const Default = {
	decorators: [centered],
};

export const Large = {
	args: { size: 96 },
	decorators: [centered],
};
