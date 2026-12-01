import { useRouteLoaderData } from 'react-router-dom';
import { Action, StoryBlock } from '../components/Editorial';
import { supabase } from '../lib/supabase';
import type { Site } from '../types/content';

const grainSteps = [
  ['쌀 세척 및 수분 조절', 'prepare'],
  ['기능성 액상 내부 함침', 'infuse'],
  ['성분 고정화 및 건조', 'dry'],
  ['미학연구소 기능성 쌀', 'finish'],
];

export default function BrandStory() {
  const site = useRouteLoaderData<Site>('site')!;

  return (
    <div className="brand-story">
      <section className="brand-opening">
        <div className="shell">
          <h1>밥을 줄이지 않고, 밥을 바꿉니다.</h1>
          <p>식단 관리의 실패는 의지 부족이 아닌 맛과 포만감의 부재 때문입니다.</p>
          <p>매일 먹는 백미의 즐거움은 그대로 지키고,</p>
          <p>식이섬유와 단백질을 쌀 내부에 채워 혈당·체중·저속노화를 함께 케어합니다.</p>
        </div>
      </section>

      <section className="shell brand-process" aria-labelledby="brand-process-title">
        <h2 id="brand-process-title">자체 구축한 <em>저온 추출 및 쌀 내부 고정화 기술</em>을 활용한 다양한 <em>맞춤형 기능성 쌀 라인업</em>으로 확장</h2>

        <figure className="brand-figure">
          <figcaption>
            <h3>천연물 기반 기능성 추출물 제조</h3>
            <p>영양성분 비파괴 저온 추출 프로세스</p>
          </figcaption>
          <div className="extraction-diagram" aria-hidden="true">
            <svg viewBox="0 0 440 108" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 19h70L67 45v22H48V45z M27 25h60 M57 67v9h15l9-11 10 11 10-11 10 11 10-11 10 11h16" />
              <rect x="147" y="44" width="99" height="47" rx="11" />
              <path d="M154 71c17-13 29 12 49-1s33 0 36 0M246 68h31l11-13 12 13 12-13 12 13 12-13 12 13h20" />
              <rect x="368" y="25" width="51" height="66" rx="6" />
              <path d="M377 48h33m-33 28h33m-26-18v9m10-9v9m10-9v9" />
              <circle cx="394" cy="36" r="3" />
            </svg>
          </div>
          <p className="brand-figure-note">안개분무 저온(20–25 °C) 추출 · 자체 구축 설비 활용</p>
        </figure>

        <figure className="brand-figure">
          <figcaption>
            <h3>영양 성분 함침 및 고정화 공정 설계</h3>
            <p>기능성 성분 내부 함침·고정화 프로세스</p>
          </figcaption>
          <ol className="grain-steps">
            {grainSteps.map(([label, stage]) => (
              <li key={stage}>
                <span className={'grain grain-' + stage} aria-hidden="true" />
                <span>{label}</span>
              </li>
            ))}
          </ol>
        </figure>

        <div className="brand-figure brand-ingredients">
          <table>
            <caption>주요 적용 원료</caption>
            <thead><tr><th scope="col">구분</th><th scope="col">주요 적용 원료</th></tr></thead>
            <tbody>
              <tr><th scope="row">자체 추출 천연물</th><td>상황버섯, 은행잎, 인삼·홍삼, 돼지감자 등</td></tr>
              <tr><th scope="row">기능성 배합 원료</th><td>난소화성 말토덱스트린, 식물성 단백 소재, 프로·프리·포스트바이오틱스</td></tr>
            </tbody>
          </table>
        </div>
        <Action to="/product#balance-mi">Balance Mi 제품 보기</Action>
      </section>

      {supabase && site.storySections.length > 0 && (
        <div className="shell detail-stack">
          {site.storySections.map((section, index) => (
            <StoryBlock key={section.id} {...section} reverse={index % 2 === 1} />
          ))}
        </div>
      )}
    </div>
  );
}
