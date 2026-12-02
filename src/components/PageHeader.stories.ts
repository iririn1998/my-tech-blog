import { withSlots } from '../design-system/story';
import PageHeader from './PageHeader.astro';

const { meta, story } = withSlots(PageHeader);

export default meta;

export const Default = story({
	args: { title: 'タグ別一覧' },
	slot: '<p>全2記事を6のタグで整理しています。タグを選ぶと該当の節へ移動します。</p>',
});

export const TitleOnly = story({
	args: { title: 'このサイトについて' },
});
