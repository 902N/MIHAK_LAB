import { useRouteLoaderData } from 'react-router-dom';
import { PageIntro, StoryBlock } from '../components/Editorial';
import type { content } from '../services/content';

export default function BrandStory() {
  const site = useRouteLoaderData<Awaited<ReturnType<typeof content.site>>>('site')!;

  return (
    <>
      <PageIntro title="Brand Story" subtitle={site.story?.summary} />
      <div className="shell detail-stack">
        {site.storySections.length === 0 && <p>등록된 브랜드 소개가 없습니다.</p>}
        {site.storySections.map((section, index) => (
          <StoryBlock key={section.id} {...section} reverse={index % 2 === 1} />
        ))}
      </div>
    </>
  );
}
