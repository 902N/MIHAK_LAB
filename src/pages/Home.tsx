import { useLoaderData, useRouteLoaderData } from 'react-router-dom';
import { Action, EntryGrid, Picture, StoryBlock } from '../components/Editorial';
import type { content } from '../services/content';

export default function Home() {
  const site = useRouteLoaderData<Awaited<ReturnType<typeof content.site>>>('site')!;
  const products = useLoaderData<Awaited<ReturnType<typeof content.list>>>();

  return (
    <>
      <section className="hero">
        <Picture image={site.hero.image} eager />
        <div className="shell hero-content">
          <h1 lang="en">{site.hero.title}</h1>
          <p>{site.hero.summary}</p>
          <Action to="/brand-story">Brand Story</Action>
        </div>
      </section>
      <div className="shell home-sections">
        <StoryBlock title="Brand Story" {...site.story}>
          <Action to="/brand-story">Read More</Action>
        </StoryBlock>
        <section className="product-section reveal">
          <div className="section-heading">
            <div><h2>Product</h2><p>{site.products.summary}</p></div>
            <Action to="/product">View All Products</Action>
          </div>
          <EntryGrid entries={products.filter((entry) => entry.featured)} path="/product" heading="h3" />
        </section>
        <StoryBlock title="Lab Service" {...site.lab} reverse>
          <Action to="/lab-service">Explore Services</Action>
        </StoryBlock>
      </div>
      <section className="contact-band">
        <div className="shell section-heading">
          <div><h2>Contact</h2><p>{site.contact.summary}</p></div>
          <Action to="/contact" light>Contact Us</Action>
        </div>
      </section>
    </>
  );
}
