import { useLoaderData } from 'react-router-dom';
import { Action, EntryGrid, PageIntro, Picture } from '../components/Editorial';
import LabServiceCategories from '../components/LabServiceCategories';
import type { Collection as CollectionId } from '../services/content';
import type { Entry } from '../types/content';

const titles = { product: 'Product', 'lab-service': 'Lab Service' };

export function Collection() {
  const entries = useLoaderData<Entry[]>();

  return (
    <>
      <PageIntro title="Lab Service" subtitle="분석을 원하는 서비스를 선택해주세요" />
      <section className="shell detail-stack" aria-label="Lab Service">
        <LabServiceCategories />
        {entries.length > 0 && <EntryGrid entries={entries} path="/lab-service" />}
      </section>
    </>
  );
}

export function CollectionDetail({ collection }: { collection: CollectionId }) {
  const entry = useLoaderData<Entry>();

  return (
    <>
      <PageIntro title={entry.title} subtitle={entry.category} image={entry.image} />
      <section className="shell detail-stack">
        <div className="detail-copy">
          <h2>{collection === 'product' ? '제품 소개' : '서비스 소개'}</h2>
          <p>{entry.description}</p>
          <h2>{collection === 'product' ? '제품 특징' : '연구 분야 및 특징'}</h2>
          <ul>{entry.highlights.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
        {entry.gallery?.map((image) => <Picture key={image.src} image={image} />)}
        <div className="detail-actions">
          <Action to={'/' + collection}>{titles[collection]}</Action>
          {collection === 'lab-service' && <Action to="/contact">Contact Us</Action>}
        </div>
      </section>
    </>
  );
}
