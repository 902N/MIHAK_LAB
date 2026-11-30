import { useEffect, useState } from 'react';
import { deleteInquiry, listInquiries, readContent, updateInquiry } from '../../services/cms';
import { inquiryStatuses, type Inquiry, type InquiryStatus } from '../../types/cms';

export function Dashboard() {
  const [counts, setCounts] = useState<number[]>();
  const [recent, setRecent] = useState<Inquiry[]>([]);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let current = true;
    void Promise.all([readContent('product'), readContent('service'), listInquiries()])
      .then(([products, services, inquiries]) => {
        if (!current) return;
        setCounts([products.length, services.length, inquiries.length, inquiries.filter(({ status }) => status === 'new').length]);
        setRecent(inquiries.slice(0, 5));
      }).catch(() => { if (current) setFailed(true); });
    return () => { current = false; };
  }, []);
  return <>
    <h1>대시보드</h1>
    {failed ? <p role="alert">대시보드를 불러오지 못했습니다.</p> : !counts ? <p role="status">불러오는 중…</p> : <>
      <dl className="admin-metrics">
        {['등록 제품', '등록 서비스', '전체 문의', '미확인 문의'].map((label, index) =>
          <div key={label}><dt>{label}</dt><dd>{counts[index]}</dd></div>)}
      </dl>
      <h2>최근 문의</h2>
      {recent.length ? <ul>{recent.map(({ id, subject, status }) => <li key={id}>{subject} · {inquiryStatuses[status]}</li>)}</ul> : <p>문의가 없습니다.</p>}
    </>}
  </>;
}

export function Inquiries() {
  const [items, setItems] = useState<Inquiry[]>();
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState('');
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let current = true;
    void listInquiries().then((data) => { if (current) setItems(data); })
      .catch(() => { if (current) setFailed(true); });
    return () => { current = false; };
  }, []);

  const active = items?.find(({ id }) => id === selected);
  const needle = query.trim().toLowerCase();
  const matches = items?.filter((item) => [item.subject, item.name, item.email, item.organization, item.message]
    .some((value) => value.toLowerCase().includes(needle)));

  async function change(item: Inquiry, status?: InquiryStatus) {
    if (status === undefined && !window.confirm('이 문의를 삭제하시겠습니까?')) return;
    setBusy(true);
    setFailed(false);
    setFeedback('');
    try {
      if (status) {
        await updateInquiry(item.id, status);
        setItems((previous) => previous?.map((entry) => entry.id === item.id ? { ...entry, status } : entry));
      } else {
        await deleteInquiry(item.id);
        setItems((previous) => previous?.filter(({ id }) => id !== item.id));
        setSelected('');
      }
      setFeedback(status ? '상태를 변경했습니다.' : '문의를 삭제했습니다.');
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  }

  return <>
    <h1>문의 관리</h1>
    <label>문의 검색<input type="search" value={query} onChange={(event) => setQuery(event.target.value)} /></label>
    {failed && <p role="alert">문의 작업에 실패했습니다. 다시 시도해 주세요.</p>}
    {feedback && <p role="status">{feedback}</p>}
    {!matches && !failed && <p role="status">불러오는 중…</p>}
    {matches?.length === 0 && <p>표시할 문의가 없습니다.</p>}
    <div className="admin-split">
      {Boolean(matches?.length) && <ul className="admin-list">
        {matches?.map(({ id, subject, status }) => <li key={id}><button type="button" aria-pressed={id === selected}
          disabled={busy} onClick={() => setSelected(id)}>{subject} · {inquiryStatuses[status]}</button></li>)}
      </ul>}
      {active && <article className="admin-panel">
        <h2>{active.subject}</h2>
        <dl>
          <dt>이름 및 소속</dt><dd>{active.name} {active.organization}</dd>
          <dt>이메일 및 전화번호</dt><dd>{active.email} {active.phone}</dd>
          <dt>유형</dt><dd>{active.type}</dd>
          <dt>접수 일시</dt><dd>{new Date(active.created_at).toLocaleString('ko-KR')}</dd>
          <dt>수집 동의 일시</dt><dd>{new Date(active.consent_at).toLocaleString('ko-KR')}</dd>
        </dl>
        <p className="admin-multiline">{active.message}</p>
        <label>문의 상태<select value={active.status} disabled={busy}
          onChange={(event) => void change(active, event.target.value as InquiryStatus)}>
          {Object.entries(inquiryStatuses).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select></label>
        <button type="button" disabled={busy} onClick={() => void change(active)}>문의 삭제</button>
      </article>}
    </div>
  </>;
}
