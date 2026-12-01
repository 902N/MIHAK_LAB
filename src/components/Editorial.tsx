import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';
import type { EditorialImage, Entry } from '../types/content';

export function Action({ to, children, light = false }: { to: string; children: ReactNode; light?: boolean }) {
  return <Link className={light ? 'action action-light' : 'action'} to={to}>{children}<span aria-hidden="true">↗</span></Link>;
}

export function Picture({ image, eager = false }: { image: EditorialImage; eager?: boolean }) {
  return (
    <div className="image-frame">
      <img src={image.src} alt={image.alt} decoding="async" loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : undefined} />
    </div>
  );
}

export function PageIntro({ title, subtitle, image, children }: {
  title: string; subtitle?: string; image?: EditorialImage; children?: ReactNode;
}) {
  return (
    <header className="shell page-intro">
      <div className="page-intro-panel">
        <div>
          <h1>{title}</h1>
          {subtitle && <p>{subtitle}</p>}
        </div>
        {children}
      </div>
      {image && <Picture image={image} eager />}
    </header>
  );
}

export function EntryGrid({ entries, path, heading: Heading = 'h2' }: {
  entries: Entry[]; path: string; heading?: 'h2' | 'h3';
}) {
  if (!entries.length) return <p>등록된 콘텐츠가 없습니다.</p>;

  return (
    <div className="entry-grid">
      {entries.map((entry) => (
        <Link className="entry-card" key={entry.id} to={path + '/' + entry.id}>
          <Picture image={entry.image} />
          <div className="card-title"><Heading>{entry.title}</Heading><span aria-hidden="true">↗</span></div>
          {entry.category && <p className="category">{entry.category}</p>}
          {entry.summary && <p>{entry.summary}</p>}
        </Link>
      ))}
    </div>
  );
}

export function StoryBlock({ title, summary, image, children, reverse = false }: {
  title: string; summary: string; image: EditorialImage; children?: ReactNode; reverse?: boolean;
}) {
  return (
    <section className={'story-block reveal' + (reverse ? ' story-reverse' : '')}>
      <Picture image={image} />
      <div className="story-copy">
        <h2>{title}</h2>
        <p>{summary}</p>
        {children}
      </div>
    </section>
  );
}
