import type { Entry, Site } from '../types/content';

const hero = { src: '/images/ceramic-bowl.webp', alt: '햇빛이 비치는 석재 받침 위의 원형 도자기' };
const paper = { src: '/images/folded-paper.webp', alt: '빛과 그림자가 교차하는 종이와 석고 표면' };
const stone = { src: '/images/stone-study.webp', alt: '밝은 석재와 곡선형 도자기 소재' };
const olive = { src: '/images/material-studio.webp', alt: '어두운 올리브색 공간에 놓인 나뭇가지와 소재' };

export const demoSite: Site = {
  name: '미학연구소',
  englishName: 'MIHAK LAB',
  notice: '시연용 콘텐츠 · 공식 정보는 추후 등록됩니다.',
  hero: { title: 'A Study in\nQuiet Forms.', summary: '형태와 소재, 그리고 그 사이의 여백.', image: hero },
  story: { summary: '브랜드가 지향하는 가치와 이야기를 소개하는 공간입니다.', image: paper },
  products: { summary: '형태와 질감을 중심으로 구성한 시연용 제품 컬렉션입니다.' },
  lab: { summary: '연구 분야와 프로젝트를 소개하는 공간입니다.', image: olive },
  homeContact: { summary: '비즈니스 및 협업 문의를 위한 공간입니다.' },
  contact: {
    summary: '비즈니스 및 협업 문의를 위한 공간입니다.',
    address: '',
    phone: '',
    email: '',
    hours: '',
    social: [] as { label: string; href: string }[],
  },
  storySections: [
    { id: 'form-material', title: 'Form & Material', summary: '기업 소개와 브랜드 철학이 등록될 자리입니다.', image: paper },
    { id: 'vision-values', title: 'Vision & Values', summary: '브랜드의 비전과 핵심 가치가 등록될 자리입니다.', image: stone },
  ],
};

export const demoProducts: Entry[] = [
  {
    id: 'form-01', title: 'Form 01', category: 'Ceramic', image: hero, gallery: [stone], featured: true,
    summary: '간결한 곡선을 담은 도자기 이미지.',
    description: '곡선과 빛의 관계를 보여주는 시연용 제품입니다. 실제 제품의 상세 정보는 추후 등록됩니다.',
    highlights: ['도자기 소재를 표현한 시연 이미지', '곡선 형태'],
  },
  {
    id: 'surface-01', title: 'Surface 01', category: 'Paper', image: paper, featured: true,
    summary: '겹쳐진 면과 빛의 변화를 담은 이미지.',
    description: '접힌 면에서 달라지는 명암을 소개하는 시연용 제품입니다.',
    highlights: ['종이 질감', '겹쳐진 표면'],
  },
  {
    id: 'object-01', title: 'Object 01', category: 'Stone', image: stone, featured: true,
    summary: '석재와 유기적인 형태를 담은 이미지.',
    description: '서로 다른 두 소재의 질감을 보여주는 시연용 제품입니다.',
    highlights: ['석재 질감', '유기적인 형태'],
  },
];

export const demoServices: Entry[] = [
  {
    id: 'material-study', title: 'Material Study', category: '소재 연구', image: olive, gallery: [paper],
    summary: '소재와 표면에 관한 연구 분야를 보여주는 예시입니다.',
    description: '실제 서비스 범위와 연구 분야는 추후 등록됩니다.',
    highlights: ['소재 비교', '표면과 빛'],
  },
  {
    id: 'form-study', title: 'Form Study', category: '형태 연구', image: paper,
    summary: '형태와 구성에 관한 연구 분야를 보여주는 예시입니다.',
    description: '실제 서비스 범위와 연구 분야는 추후 등록됩니다.',
    highlights: ['형태 탐색', '시각적 구성'],
  },
];
