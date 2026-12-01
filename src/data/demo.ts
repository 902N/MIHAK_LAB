import type { Entry, Site } from '../types/content';

const hero = { src: '/images/ceramic-bowl.webp', alt: '햇빛이 비치는 석재 받침 위의 원형 도자기' };
const paper = { src: '/images/folded-paper.webp', alt: '빛과 그림자가 교차하는 종이와 석고 표면' };
const stone = { src: '/images/stone-study.webp', alt: '밝은 석재와 곡선형 도자기 소재' };
const olive = { src: '/images/material-studio.webp', alt: '어두운 올리브색 공간에 놓인 나뭇가지와 소재' };

export const demoSite: Site = {
  name: '미학연구소',
  englishName: 'MIHAK LAB',
  notice: '시연용 콘텐츠 · 공식 정보는 추후 등록됩니다.',
  hero: { title: '쌀로 만든 커피, 매일 먹는 밥.', summary: '미학연구소는 쌀의 맛과 질감을 연구해 일상에서 즐길 수 있는 제품을 만듭니다.', image: hero },
  story: { summary: '밥을 줄이지 않고, 밥을 바꿉니다. 미학연구소가 쌀의 가능성을 연구하는 방법을 소개합니다.', image: paper },
  products: { summary: '쌀을 로스팅해 만든 Ricepresso와 매일 먹는 밥을 위한 Balance Mi를 만나보세요.' },
  lab: { summary: '성분분석, 기능성 평가, 물성평가, 이화학 분석부터 맞춤형 R&D까지 연구 서비스를 살펴보세요.', image: olive },
  homeContact: { summary: '프로젝트의 소재, 형태, 협업 방향에 관해 문의할 수 있습니다.' },
  contact: {
    summary: '프로젝트의 소재, 형태, 협업 방향에 관해 문의할 수 있습니다.',
    address: '',
    phone: '',
    email: '',
    hours: '',
    social: [] as { label: string; href: string }[],
  },
  storySections: [
    { id: 'form-material', title: 'Form & Material', summary: '종이의 접힌 모서리와 도자기의 둥근 표면은 빛을 서로 다른 방식으로 받아들입니다. 한 장면 안에 놓인 소재를 관찰하며 형태와 표면의 관계를 살펴봅니다.', image: paper },
    { id: 'vision-values', title: 'Light & Surface', summary: '부드러운 빛 아래에서는 곡선이 드러나고, 비스듬한 빛 아래에서는 표면의 결이 선명해집니다. 빛의 방향에 따라 달라지는 질감을 비교합니다.', image: stone },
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
    description: '연구 주제를 설명하는 예시입니다. 실제 프로젝트 범위는 협의가 필요합니다.',
    highlights: ['소재 비교', '표면과 빛'],
  },
  {
    id: 'form-study', title: 'Form Study', category: '형태 연구', image: paper,
    summary: '형태와 구성에 관한 연구 분야를 보여주는 예시입니다.',
    description: '연구 주제를 설명하는 예시입니다. 실제 프로젝트 범위는 협의가 필요합니다.',
    highlights: ['형태 탐색', '시각적 구성'],
  },
];
