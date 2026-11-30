import { backend, supabase } from '../lib/supabase';
import { contentData, type ContentKind, type ContentRow, type Inquiry, type InquiryStatus, type StoredImage } from '../types/cms';

const bucket = 'site-images';

export async function readContent(kind?: ContentKind, drafts = false, publishedOnly = false, id?: string): Promise<ContentRow[]> {
  let request = backend().from(drafts ? 'content_drafts' : 'site_content').select('*')
    .order('sort_order').order('id');
  if (kind) request = request.eq('kind', kind);
  if (publishedOnly) request = request.eq('is_published', true);
  if (id) request = request.eq('id', id);
  const { data, error } = await request;
  if (error) throw error;
  return data.map((row) => ({ ...row, data: contentData.parse(row.data) }));
}

export async function saveDraft(row: ContentRow) {
  const { error } = await backend().from('content_drafts').upsert({ ...row, updated_at: new Date().toISOString() });
  if (error) throw error;
}

export async function publishContent({ kind, id, data, sort_order, is_published }: ContentRow) {
  const { error } = await backend().rpc('publish_content', {
    p_kind: kind, p_id: id, p_data: data, p_sort_order: sort_order, p_is_published: is_published,
  });
  if (error) throw error;
}

export async function deleteContent(kind: ContentKind, id: string) {
  const { error } = await backend().rpc('delete_content', { p_kind: kind, p_id: id });
  if (error) throw error;
}

export async function uploadImage(file: File): Promise<StoredImage> {
  const types = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/avif': 'avif' };
  const extension = types[file.type as keyof typeof types];
  if (!extension || file.size > 5 * 1024 * 1024) {
    throw new Error('5MB 이하의 JPEG, PNG, WebP, AVIF 이미지를 선택하세요.');
  }
  const path = crypto.randomUUID() + '.' + extension;
  const { error } = await backend().storage.from(bucket).upload(path, file, { contentType: file.type });
  if (error) throw error;
  return { path, alt: '' };
}

export async function removeImage(path: string) {
  const [published, drafts] = await Promise.all([readContent(), readContent(undefined, true)]);
  if ([...published, ...drafts].some(({ data }) =>
    data.image?.path === path || data.gallery?.some((image) => image.path === path))) {
    throw new Error('저장된 콘텐츠에서 이미지를 제거한 후 삭제해 주세요.');
  }
  const { error } = await backend().storage.from(bucket).remove([path]);
  if (error) throw error;
}

export async function resolveImages(images: StoredImage[]) {
  if (images.length === 0) return {};
  const paths = [...new Set(images.map(({ path }) => path))];
  const { data, error } = await backend().storage.from(bucket).createSignedUrls(paths, 3600);
  if (error) throw error;
  return Object.fromEntries(data.flatMap(({ path, signedUrl }) => path && signedUrl ? [[path, signedUrl]] : []));
}

export async function listInquiries(): Promise<Inquiry[]> {
  const { data, error } = await backend().from('inquiries').select('*').order('created_at', { ascending: false });
  if (error) throw error;
  return data;
}

export async function updateInquiry(id: string, status: InquiryStatus) {
  const { error } = await backend().from('inquiries').update({ status }).eq('id', id);
  if (error) throw error;
}

export async function deleteInquiry(id: string) {
  const { error } = await backend().from('inquiries').delete().eq('id', id);
  if (error) throw error;
}

export async function submitInquiry(form: FormData) {
  if (!supabase) return 'demo';
  const field = (key: string) => String(form.get(key) ?? '').trim();
  const { error } = await supabase.rpc('submit_inquiry', {
    p_name: field('name'), p_organization: field('organization'), p_email: field('email'),
    p_phone: field('phone'), p_type: field('type'), p_subject: field('subject'),
    p_message: field('message'), p_consent: form.has('consent'), p_website: field('website'),
  });
  if (error) throw error;
  return 'sent';
}
