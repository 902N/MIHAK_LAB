import type { ContentData, ContentKind } from '../../types/cms';

type TextKey = {
  [K in keyof ContentData]-?: NonNullable<ContentData[K]> extends string ? K : never;
}[keyof ContentData];

type Field = { key: TextKey; label: string; multiline?: boolean; type?: 'email' | 'url' | 'color' };
const title = { key: 'title', label: '제목' } as const;
const summary = { key: 'summary', label: '요약 문구', multiline: true } as const;
const description = { key: 'description', label: '상세 설명', multiline: true } as const;
const button = { key: 'button', label: '버튼 문구' } as const;
const highlights = { key: 'highlights', label: '특징 (줄당 하나)', multiline: true } as const;

export const editorGroups: Record<string, { title: string; kinds: ContentKind[] }> = {
  home: { title: '메인페이지 관리', kinds: ['hero', 'home-story', 'home-product', 'home-lab', 'home-contact'] },
  'brand-story': { title: '브랜드 소개 관리', kinds: ['story'] },
  products: { title: '제품 관리', kinds: ['product', 'category'] },
  'lab-services': { title: '연구 서비스 관리', kinds: ['service'] },
  contact: { title: '연락처 관리', kinds: ['contact'] },
  settings: { title: '홈페이지 공통 설정', kinds: ['settings'] },
};

export const editors: Record<ContentKind, { label: string; fields: Field[]; singleton?: boolean; image?: boolean; gallery?: boolean }> = {
  settings: { label: '공통 설정', singleton: true, image: true, fields: [
    { key: 'name', label: '국문 회사명' }, { key: 'englishName', label: '영문 회사명' },
    { key: 'representative', label: '대표자명' }, { key: 'registration', label: '사업자등록번호' },
    { key: 'primary', label: '기본 색상', type: 'color' }, { key: 'secondary', label: '보조 색상', type: 'color' },
    { key: 'accent', label: '포인트 색상', type: 'color' },
    { key: 'favicon', label: '파비콘 HTTPS 주소', type: 'url' },
    { key: 'seoTitle', label: 'SEO 제목' }, { key: 'seoDescription', label: 'SEO 설명', multiline: true },
    { key: 'shareImage', label: 'SNS 공유 이미지 HTTPS 주소', type: 'url' },
  ] },
  hero: { label: '대표 배너', singleton: true, image: true, fields: [{ ...title, label: '슬로건', multiline: true }, summary, button] },
  'home-story': { label: '브랜드 요약', singleton: true, image: true, fields: [summary, button] },
  'home-product': { label: '제품 요약', singleton: true, fields: [summary, button] },
  'home-lab': { label: '연구 서비스 요약', singleton: true, image: true, fields: [summary, button] },
  'home-contact': { label: '문의 요약', singleton: true, fields: [summary, button] },
  story: { label: '브랜드 섹션', image: true, fields: [title, description] },
  category: { label: '제품 카테고리', fields: [title] },
  product: { label: '제품', image: true, gallery: true, fields: [title, summary, description, highlights] },
  service: { label: '연구 서비스', image: true, gallery: true, fields: [title, { key: 'category', label: '연구 분야' }, summary, description, highlights] },
  contact: { label: '연락처', singleton: true, fields: [
    { key: 'summary', label: '문의 안내', multiline: true }, { key: 'address', label: '주소' },
    { key: 'phone', label: '전화번호' }, { key: 'email', label: '이메일', type: 'email' },
    { key: 'hours', label: '운영시간' },
    { key: 'social', label: 'SNS 링크 (줄당 이름 | https://주소)', multiline: true },
    { key: 'privacy', label: '개인정보 수집 및 이용 안내', multiline: true },
  ] },
};
