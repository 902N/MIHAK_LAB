import { useEffect, useState } from 'react';
import { deleteContent, publishContent, readContent, removeImage, saveDraft, uploadImage } from '../../services/cms';
import { contentData, type ContentData, type ContentKind, type ContentRow, type StoredImage } from '../../types/cms';
import { editorGroups, editors } from './fields';
import { ImageField, ImagePreview, Upload } from './ImageFields';

type Saved = { rows: ContentRow[]; drafts: ContentRow[]; categories: ContentRow[] };

export default function ContentEditor({ group }: { group: keyof typeof editorGroups }) {
  const { title, kinds } = editorGroups[group];
  const [kind, setKind] = useState(kinds[0]);
  return <>
    <h1>{title}</h1>
    {kinds.length > 1 && <label>편집 항목<select value={kind} onChange={(event) => setKind(event.target.value as ContentKind)}>
      {kinds.map((item) => <option key={item} value={item}>{editors[item].label}</option>)}
    </select></label>}
    <Editor key={kind} kind={kind} />
  </>;
}

async function load(kind: ContentKind): Promise<Saved> {
  const [rows, drafts, categories] = await Promise.all([
    readContent(kind), readContent(kind, true), kind === 'product' ? readContent('category') : [],
  ]);
  return { rows, drafts, categories };
}

function Editor({ kind }: { kind: ContentKind }) {
  const definition = editors[kind];
  const [saved, setSaved] = useState<Saved>();
  const [selected, select] = useState<string>(definition.singleton ? 'main' : '');
  const [failure, setFailure] = useState('');
  const [feedback, setFeedback] = useState('');
  useEffect(() => {
    let current = true;
    void load(kind).then((value) => { if (current) setSaved(value); })
      .catch(() => { if (current) setFailure('콘텐츠를 불러오지 못했습니다.'); });
    return () => { current = false; };
  }, [kind]);

  if (!saved) return failure ? <p role="alert">{failure}</p> : <p role="status">불러오는 중…</p>;
  const { rows, drafts, categories } = saved;
  const draft = drafts.find(({ id }) => id === selected);
  const published = rows.find(({ id }) => id === selected);
  const initial = draft ?? published ?? { kind, id: selected, data: {}, sort_order: 0, is_published: true };
  const ids = [...new Set([...rows, ...drafts].map(({ id }) => id))];
  return <>
    {!definition.singleton && <label>기존 항목<select value={selected} onChange={(event) => { setFeedback(''); select(event.target.value); }}>
      <option value="">새 항목 만들기</option>
      {ids.map((id) => <option key={id} value={id}>{rows.find((row) => row.id === id)?.data.title || drafts.find((row) => row.id === id)?.data.title || id} ({id})</option>)}
    </select></label>}
    <EditorForm key={selected} initial={initial} saved={Boolean(draft || published)} hasDraft={Boolean(draft)}
      categories={categories} existingIds={ids} feedback={feedback} setFeedback={setFeedback}
      refresh={async (id) => { setSaved(await load(kind)); select(id); }} />
  </>;
}

function EditorForm({ initial, saved, hasDraft, categories, existingIds, feedback, setFeedback, refresh }: {
  initial: ContentRow; saved: boolean; hasDraft: boolean; categories: ContentRow[];
  existingIds: string[]; feedback: string; setFeedback: (message: string) => void;
  refresh: (id: string) => Promise<void>;
}) {
  const [row, setRow] = useState(initial);
  const [busy, setBusy] = useState(false);
  const [preview, setPreview] = useState(false);
  const [failure, setFailure] = useState('');
  const [detached, setDetached] = useState<StoredImage[]>([]);
  const definition = editors[row.kind];
  const { data } = row;

  function update(patch: Partial<ContentData>) {
    setRow((previous) => ({ ...previous, data: { ...previous.data, ...patch } }));
  }

  function detach(image: StoredImage) {
    setDetached((previous) => [...previous, image]);
  }

  async function run(action: () => Promise<void>, success: string) {
    setBusy(true);
    setFeedback('');
    setFailure('');
    try {
      await action();
      setFeedback(success);
    } catch (error) {
      const message = error instanceof Error ? error.message : '';
      setFailure(message || '작업에 실패했습니다. 연결과 권한을 확인해 주세요.');
    } finally {
      setBusy(false);
    }
  }

  function persist(publish: boolean) {
    return run(async () => {
      if (!/^[a-z0-9][a-z0-9-]{0,79}$/.test(row.id)) throw new Error('URL ID에는 소문자, 숫자, 하이픈을 입력해 주세요.');
      if (!saved && existingIds.includes(row.id)) throw new Error('이미 사용 중인 URL ID입니다. 기존 항목을 선택해 주세요.');
      if (publish && definition.fields.some(({ key }) => key === 'title') && !data.title?.trim()) {
        throw new Error('게시하려면 제목을 입력해 주세요.');
      }
      const parsed = contentData.safeParse(data);
      if (!parsed.success) throw new Error('콘텐츠 입력값을 확인해 주세요.');
      const next = { ...row, data: parsed.data };
      await (publish ? publishContent(next) : saveDraft(next));
      await refresh(row.id);
    }, publish ? '공개 설정에 따라 반영했습니다.' : '임시저장했습니다.');
  }

  return <form className="admin-editor" onSubmit={(event) => { event.preventDefault(); void persist(true); }}>
    {hasDraft && <p>저장된 초안을 편집 중입니다.</p>}
    <fieldset disabled={busy}>
      {!definition.singleton && <div className="admin-grid">
        <label>URL ID<input required pattern="[a-z0-9][a-z0-9\-]{0,79}" value={row.id} disabled={saved}
          onChange={(event) => setRow({ ...row, id: event.target.value })} /></label>
        <label>노출 순서<input type="number" value={row.sort_order}
          onChange={(event) => setRow({ ...row, sort_order: Number(event.target.value) })} /></label>
      </div>}
      <label className="admin-check"><input type="checkbox" checked={row.is_published}
        onChange={(event) => setRow({ ...row, is_published: event.target.checked })} /> 공개</label>
      {definition.fields.map(({ key, label, multiline, type }) => <label key={key}>{label}
        {multiline ? <textarea rows={4} value={data[key] ?? ''}
          onChange={(event) => update({ [key]: event.target.value })} /> : <input type={type === 'color' ? 'text' : type}
          placeholder={type === 'color' ? '#F8F6F0' : undefined} pattern={type === 'color' ? '#[0-9a-fA-F]{6}' : undefined}
          value={data[key] ?? ''} onChange={(event) => update({ [key]: event.target.value })} />}
      </label>)}
      {row.kind === 'product' && <>
        <label>제품 카테고리<select value={data.category ?? ''} onChange={(event) => update({ category: event.target.value })}>
          <option value="">선택 안 함</option>
          {categories.map(({ id, data }) => <option key={id} value={id}>{data.title}</option>)}
        </select></label>
        <label className="admin-check"><input type="checkbox" checked={data.featured ?? false}
          onChange={(event) => update({ featured: event.target.checked })} /> 메인페이지 대표 제품</label>
      </>}
      {definition.image && <ImageField label={row.kind === 'settings' ? '로고' : '대표 이미지'} image={data.image} disabled={busy}
        onUpload={(file) => void run(async () => update({ image: await uploadImage(file) }), '이미지를 올렸습니다. 저장해 주세요.')}
        onChange={(image) => { if (!image && data.image) detach(data.image); update({ image }); }} />}
      {definition.gallery && <fieldset className="admin-panel">
        <legend>추가 이미지</legend>
        {data.gallery?.map((image, index) => <ImageField key={image.path} label={'추가 이미지 ' + (index + 1)}
          image={image} disabled={busy} onUpload={() => undefined} onChange={(replacement) => {
            if (!replacement) detach(image);
            update({ gallery: data.gallery?.flatMap((item) => item.path === image.path ? replacement ? [replacement] : [] : [item]) });
          }} />)}
        <Upload label="추가 이미지 업로드" disabled={busy} onUpload={(file) => void run(async () => {
          const image = await uploadImage(file);
          update({ gallery: [...(data.gallery ?? []), image] });
        }, '이미지를 올렸습니다. 저장해 주세요.')} />
      </fieldset>}
    </fieldset>
    <div className="admin-actions">
      <button type="submit" className="admin-button" disabled={busy}>저장 및 게시</button>
      <button type="button" disabled={busy} onClick={() => void persist(false)}>임시저장</button>
      <button type="button" disabled={busy} aria-expanded={preview} onClick={() => setPreview(!preview)}>미리보기</button>
      {saved && !definition.singleton && <button type="button" disabled={busy} onClick={() => {
        if (window.confirm('이 항목과 연결된 초안을 삭제하시겠습니까?')) {
          void run(async () => { await deleteContent(row.kind, row.id); await refresh(''); }, '항목을 삭제했습니다.');
        }
      }}>삭제</button>}
    </div>
    {detached.map((image) => <div className="admin-actions" key={image.path}>
      <span>{image.alt || image.path}</span>
      <button type="button" disabled={busy} onClick={() => {
        if (!window.confirm('이 이미지 파일을 저장소에서 삭제하시겠습니까?')) return;
        void run(async () => {
          await removeImage(image.path);
          setDetached((items) => items.filter(({ path }) => image.path !== path));
        }, '이미지 파일을 삭제했습니다.');
      }}>파일 삭제</button>
    </div>)}
    {feedback && <p role="status">{feedback}</p>}
    {failure && <p role="alert">{failure}</p>}
    {preview && <article className="admin-panel admin-preview">
      <h2>콘텐츠 미리보기</h2>
      <h3>{data.title || data.name || definition.label}</h3>
      {data.image && <ImagePreview image={data.image} />}
      <p className="admin-multiline">{data.summary}</p>
      <p className="admin-multiline">{data.description}</p>
      <p className="admin-multiline">{data.highlights}</p>
      {data.gallery?.map((image) => <ImagePreview key={image.path} image={image} />)}
      {data.button && <span className="action">{data.button}</span>}
    </article>}
  </form>;
}
