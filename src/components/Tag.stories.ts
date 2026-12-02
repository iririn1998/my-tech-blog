import { withSlots } from '../design-system/story';
import Tag from './Tag.astro';

const { meta, story } = withSlots(Tag);

export default meta;

export const Accent = story({
	args: { variant: 'accent' },
	slot: 'React',
});

export const Outline = story({
	args: { variant: 'outline' },
	slot: 'TypeScript',
});

export const Neutral = story({
	args: { variant: 'neutral' },
	slot: '特集',
});

export const AsLink = story({
	args: { variant: 'outline', href: '#tag-React', count: 1 },
	slot: 'React',
});
