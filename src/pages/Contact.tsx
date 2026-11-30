import { useState } from 'react';
import { useRouteLoaderData } from 'react-router-dom';
import { PageIntro } from '../components/Editorial';
import type { content } from '../services/content';

export default function Contact() {
  const site = useRouteLoaderData<Awaited<ReturnType<typeof content.site>>>('site')!;
  const [validated, setValidated] = useState(false);
  const { address, phone, email, hours, social } = site.contact;
  const details = [['주소', address], ['전화번호', phone], ['이메일', email], ['운영시간', hours]]
    .filter(([, value]) => value);

  return (
    <>
      <PageIntro title="Contact" subtitle={site.contact.summary} />
      <div className="shell contact-layout detail-stack">
        <section>
          <h2>연락처</h2>
          <p>{site.name}</p>
          {details.length > 0
            ? <dl>{details.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
            : <p>공식 연락처는 추후 등록됩니다.</p>}
          {social.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}
        </section>
        <section>
          <h2>문의 양식</h2>
          <p id="contact-demo">시연용 양식입니다. 예시 값을 사용해 주세요. 입력 내용은 전송되거나 저장되지 않습니다.</p>
          <form className="contact-form" aria-describedby="contact-demo" onChange={() => setValidated(false)}
            onSubmit={(event) => { event.preventDefault(); setValidated(true); }}>
            <label>이름 <input required maxLength={80} autoComplete="off" /></label>
            <label>소속 또는 회사명 <input maxLength={120} autoComplete="off" /></label>
            <label>이메일 <input required type="email" maxLength={254} autoComplete="off" /></label>
            <label>전화번호 <input type="tel" maxLength={30} autoComplete="off" /></label>
            <label className="full-field">문의 유형
              <select required defaultValue="">
                <option value="" disabled>선택해 주세요</option>
                <option>비즈니스</option><option>협업</option><option>기타</option>
              </select>
            </label>
            <label className="full-field">문의 제목 <input required maxLength={160} autoComplete="off" /></label>
            <label className="full-field">문의 내용 <textarea required rows={5} maxLength={3000} /></label>
            <label className="consent full-field"><input type="checkbox" required /> 개인정보 수집 및 이용 동의 항목 (시연)</label>
            <div className="full-field">
              <button className="action" type="submit" disabled={validated}>시연 입력 확인 <span aria-hidden="true">↗</span></button>
              <p role="status">{validated ? '필수 입력을 확인했습니다. 문의는 전송되지 않았습니다.' : ''}</p>
            </div>
          </form>
        </section>
      </div>
    </>
  );
}
