import { useRouteLoaderData } from 'react-router-dom';
import { Action, StoryBlock } from '../components/Editorial';
import { supabase } from '../lib/supabase';
import type { Site } from '../types/content';

export default function BrandStory() {
  const site = useRouteLoaderData<Site>('site')!;

  return (
    <div className="brand-story">
      <section className="shell brand-opening">
        <div className="brand-opening-copy">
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
          <img className="extraction-diagram" src="/images/brand-extraction.svg" width="510" height="144"
            alt="깔때기에서 시작해 냉각관과 추출조를 거쳐 병에 모이는 저온 추출 공정" />
          <p className="brand-figure-note">안개분무 저온(20–25 °C) 추출 · 자체 구축 설비 활용</p>
        </figure>

        <figure className="brand-figure">
          <figcaption>
            <h3>영양 성분 함침 및 고정화 공정 설계</h3>
            <p>기능성 성분 내부 함침·고정화 프로세스</p>
          </figcaption>
          <div className="grain-diagram">
            <img src="/images/brand-grain-stages.svg" width="600" height="107" alt="" />
            <ol className="grain-steps">
              <li>쌀 세척 및<br />배유조직 이완</li>
              <li>기능성 액상<br />내부 함침</li>
              <li>성분 고정화<br />및 건조</li>
              <li>미학연구소<br />기능성 쌀</li>
            </ol>
          </div>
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
