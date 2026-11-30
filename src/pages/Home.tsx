import { useLoaderData, useRouteLoaderData } from 'react-router-dom';
import { Action, EntryGrid, PageIntro, Picture, StoryBlock } from '../components/Editorial';
import type { content } from '../services/content';

export default function Home() {
  const site = useRouteLoaderData<Awaited<ReturnType<typeof content.site>>>('site')!;
  const products = useLoaderData<Awaited<ReturnType<typeof content.list>>>();

  const { hero, story, products: productSection, lab, homeContact } = site;

  return (
    <>
      {hero ? <section className="hero">
        <Picture image={hero.image} eager />
        <div className="shell hero-content">
          <h1 lang="en">{hero.title}</h1>
          <p>{hero.summary}</p>
          <Action to="/brand-story">{hero.button || 'Brand Story'}</Action>
        </div>
      </section> : <PageIntro title={site.englishName} />}
      <div className="shell home-sections">
        {story && <StoryBlock title="Brand Story" {...story}>
          <Action to="/brand-story">{story.button || 'Read More'}</Action>
        </StoryBlock>}
        {productSection && <section className="product-section reveal">
          <div className="section-heading">
            <div><h2>Product</h2><p>{productSection.summary}</p></div>
            <Action to="/product">{productSection.button || 'View All Products'}</Action>
          </div>
          <EntryGrid entries={products.filter((entry) => entry.featured)} path="/product" heading="h3" />
        </section>}
        {lab && <StoryBlock title="Lab Service" {...lab} reverse>
          <Action to="/lab-service">{lab.button || 'Explore Services'}</Action>
        </StoryBlock>}
      </div>
      {homeContact && <section className="contact-band">
        <div className="shell section-heading">
          <div><h2>Contact</h2><p>{homeContact.summary}</p></div>
          <Action to="/contact" light>{homeContact.button || 'Contact Us'}</Action>
        </div>
      </section>}
    </>
  );
}
