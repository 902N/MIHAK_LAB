import type { Entry } from '../types/content';

export const products = [
  {
    id: 'ricepresso',
    title: 'Ricepresso',
    category: '제로 카페인 쌀커피',
    summary: '국내산 쌀을 로스팅해 만든 카페인 0% 쌀커피',
    description: '숭늉에서 착안해 국내산 쌀로 만든 커피 스타일 음료입니다. 발효 및 효소 적용, 3단 로스팅, 저온 콜드브루 추출을 거쳐 쌀의 구수한 맛과 향을 살렸습니다.',
    image: { src: '/images/ricepresso.webp', alt: 'Ricepresso 병과 얼음을 넣은 쌀커피 연출 이미지' },
    highlights: ['국내산 쌀 100% 사용', '카페인·첨가물 0%', '3단 로스팅과 저온 콜드브루 추출'],
    featured: true,
  },
  {
    id: 'balance-mi',
    title: 'Balance Mi',
    category: '식이섬유·단백질 강화 쌀',
    summary: '매일 먹는 밥에 식이섬유와 단백질을 더한 쌀 라인업',
    description: '매일 먹는 흰쌀밥에 가까운 식감을 목표로 만든 쌀 라인업입니다. 전기밥솥으로 평소처럼 지을 수 있고, 슬로우 미·프로틴 미·에너지 미·바로 현미로 구성됩니다.',
    image: { src: '/images/balance-mi.webp', alt: 'Balance Mi 패키지와 흰쌀밥을 담은 그릇 연출 이미지' },
    highlights: ['식이섬유·단백질을 더한 쌀', '백미에 가까운 식감', '전기밥솥으로 취사 가능'],
    featured: true,
  },
] satisfies Entry[];

export const balanceMiLineup = [
  { name: '슬로우 미', description: '식이섬유를 더한 쌀' },
  { name: '프로틴 미', description: '식물성 단백질을 더한 쌀' },
  { name: '에너지 미', description: '천연 추출물을 더한 쌀' },
  { name: '바로 현미', description: '불림 없이 취사할 수 있는 현미' },
];
