import { Link, useLoaderData } from 'react-router-dom';
import { Action, EntryGrid, PageIntro, Picture } from '../components/Editorial';
import LabServiceCategories from '../components/LabServiceCategories';
import { supabase } from '../lib/supabase';
import type { Collection as CollectionId } from '../services/content';
import type { Entry } from '../types/content';

const collectionLabels = { product: '제품 목록', 'lab-service': '연구 서비스 목록' };

export function Collection() {
  const entries = useLoaderData<Entry[]>();

  return (
    <>
      <PageIntro title="Lab Service" subtitle="분석을 원하는 서비스를 선택해주세요" />
      <section className="shell detail-stack" aria-label="Lab Service">
        <LabServiceCategories />
        {supabase && entries.length > 0 && (
          <section aria-labelledby="published-services">
            <h2 id="published-services" className="published-services-title">연구 서비스 상세</h2>
            <EntryGrid entries={entries} path="/lab-service" heading="h3" />
          </section>
        )}
      </section>
    </>
  );
}

export function CollectionDetail({ collection }: { collection: CollectionId }) {
  const entry = useLoaderData<Entry>();

  return (
    <>
      <PageIntro title={entry.title} subtitle={entry.category} image={entry.image}>
        <Link className="back-link" to={'/' + collection}><span aria-hidden="true">←</span> {collectionLabels[collection]}</Link>
      </PageIntro>
      <section className="shell detail-stack">
        <div className="detail-copy">
          <h2>{collection === 'product' ? '제품 소개' : '서비스 소개'}</h2>
          <p>{entry.description}</p>
          {entry.highlights.length > 0 && <>
            <h2>{collection === 'product' ? '제품 특징' : '연구 분야 및 특징'}</h2>
            <ul>{entry.highlights.map((item) => <li key={item}>{item}</li>)}</ul>
          </>}
        </div>
        {entry.gallery?.map((image) => <Picture key={image.src} image={image} />)}
        <div className="detail-actions">
          <Action to={'/contact?' + new URLSearchParams({ subject: entry.title + ' 문의' })}>문의하기</Action>
        </div>
      </section>
    </>
  );
}
