import { useLoaderData, useRouteLoaderData } from 'react-router-dom';
import { Action, EntryGrid, Picture, StoryBlock } from '../components/Editorial';
import type { content } from '../services/content';

export default function Home() {
  const site = useRouteLoaderData<Awaited<ReturnType<typeof content.site>>>('site')!;
  const products = useLoaderData<Awaited<ReturnType<typeof content.list>>>();

  const { hero, story, products: productSection, lab, homeContact } = site;

  const featuredProducts = products.filter((entry) => entry.featured);

  return (
    <>
      <section className="hero">
        <Picture image={{ src: '/images/mihak-landscape.webp', alt: '초록 언덕과 논 사이로 개울이 흐르는 풍경 일러스트' }} eager />
        <div className="shell hero-content">
          <div>
            <h1>{hero?.title || site.name}</h1>
            {hero?.summary && <p>{hero.summary}</p>}
          </div>
          <div className="hero-actions">
            <Action to="/brand-story">{hero?.button || '브랜드 소개'}</Action>
            {homeContact && <Action to="/contact">프로젝트 문의</Action>}
          </div>
        </div>
      </section>
      <div className="shell home-sections">
        {productSection && featuredProducts.length > 0 && <section className="product-section reveal">
          <div className="section-heading">
            <div><h2>Product</h2><p>{productSection.summary}</p></div>
            <Action to="/product">{productSection.button || '제품 전체 보기'}</Action>
          </div>
          <EntryGrid entries={featuredProducts} path="/product" heading="h3" />
        </section>}
        {story && <StoryBlock title="Brand Story" {...story}>
          <Action to="/brand-story">{story.button || '브랜드 소개'}</Action>
        </StoryBlock>}
        {lab && <StoryBlock title="Lab Service" {...lab} reverse>
          <Action to="/lab-service">{lab.button || '연구 서비스 보기'}</Action>
        </StoryBlock>}
      </div>
      {homeContact && <section className="contact-band">
        <div className="shell section-heading">
          <div><h2>Contact</h2><p>{homeContact.summary}</p></div>
          <Action to="/contact" light>{homeContact.button || '문의하기'}</Action>
        </div>
      </section>}
    </>
  );
}
