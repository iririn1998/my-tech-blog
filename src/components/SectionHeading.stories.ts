import { withSlots } from '../design-system/story';
import SectionHeading from './SectionHeading.astro';

const { meta, story } = withSlots(SectionHeading);

export default meta;

export const Default = story({
	args: { index: '01', id: 'featured-heading', title: '特集記事' },
});

export const WithLink = story({
	args: { index: '02', id: 'latest-heading', title: '最新の記事' },
	slot: '<a class="link-wipe" href="#">タグから探す</a>',
});
