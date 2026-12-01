import { useLoaderData, useRouteLoaderData } from 'react-router-dom';
import { Action, EntryGrid, Picture } from '../components/Editorial';
import type { content } from '../services/content';

export default function Home() {
  const site = useRouteLoaderData<Awaited<ReturnType<typeof content.site>>>('site')!;
  const products = useLoaderData<Awaited<ReturnType<typeof content.list>>>();
  const { hero, story, products: productSection, lab, homeContact } = site;
  const featuredProducts = products.filter((entry) => entry.featured);

  return (
    <div className="home-page">
      <section className="shell hero" aria-labelledby="home-title">
        <Picture image={{ src: '/images/mihak-landscape.webp', alt: '초록 언덕과 논 사이로 개울이 흐르는 풍경 일러스트' }} eager />
        <div className="hero-content">
          <div>
            <h1 id="home-title">{hero?.title || '쌀로 만든 커피, 매일 먹는 밥.'}</h1>
            <p>{hero?.summary || '미학연구소는 쌀의 맛과 질감을 연구해 일상에서 즐길 수 있는 제품을 만듭니다.'}</p>
          </div>
          <div className="hero-actions">
            <Action to="/product">제품 둘러보기</Action>
            <Action to="/brand-story">{hero?.button || '브랜드 소개'}</Action>
          </div>
        </div>
      </section>

      <div className="shell home-sections">
        {featuredProducts.length > 0 && (
          <section className="product-section" aria-labelledby="home-products">
            <div className="section-heading">
              <div>
                <h2 id="home-products">Products</h2>
                <p>{productSection?.summary || '쌀커피 Ricepresso와 식이섬유·단백질을 더한 Balance Mi를 만나보세요.'}</p>
              </div>
              <Action to="/product">{productSection?.button || '제품 전체 보기'}</Action>
            </div>
            <EntryGrid entries={featuredProducts} path="/product" heading="h3" />
          </section>
        )}

        <div className="home-explore">
          <section aria-labelledby="home-story">
            <h2 id="home-story">Brand Story</h2>
            <p>{story?.summary || '밥을 줄이지 않고, 밥을 바꿉니다. 미학연구소가 쌀의 가능성을 연구하는 방법을 소개합니다.'}</p>
            <Action to="/brand-story">{story?.button || '브랜드 소개'}</Action>
          </section>
          <section aria-labelledby="home-lab">
            <h2 id="home-lab">Lab Service</h2>
            <p>{lab?.summary || '성분분석, 기능성 평가, 물성평가, 이화학 분석부터 맞춤형 R&D까지 연구 서비스를 살펴보세요.'}</p>
            <Action to="/lab-service">{lab?.button || '연구 서비스 보기'}</Action>
          </section>
        </div>

        <section className="contact-band section-heading" aria-labelledby="home-contact">
          <div>
            <h2 id="home-contact">Contact</h2>
            <p>{homeContact?.summary || '제품 및 연구 협업에 관해 문의해 주세요.'}</p>
          </div>
          <Action to="/contact" light>{homeContact?.button || '문의하기'}</Action>
        </section>
      </div>
    </div>
  );
}
