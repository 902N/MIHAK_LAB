import { useRef, useState, type FormEvent } from 'react';
import { useRouteLoaderData, useSearchParams } from 'react-router-dom';
import { PageIntro } from '../components/Editorial';
import { supabase } from '../lib/supabase';
import { submitInquiry } from '../services/cms';
import type { Site } from '../types/content';

type State = 'idle' | 'loading' | 'sent' | 'demo' | 'error';

export default function Contact() {
  const site = useRouteLoaderData<Site>('site')!;
  const [searchParams] = useSearchParams();
  const subject = (searchParams.get('subject') ?? '').trim().slice(0, 160);
  const [state, setState] = useState<State>('idle');
  const pending = useRef(false);
  const { address, phone, email, hours, social, privacy } = site.contact;
  const details = [
    { label: '주소', value: address },
    { label: '전화번호', value: phone, href: 'tel:' + phone.replace(/[^+0-9]/g, '') },
    { label: '이메일', value: email, href: 'mailto:' + email },
    { label: '운영시간', value: hours },
  ].filter(({ value }) => value);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;
    const form = event.currentTarget;
    pending.current = true;
    setState('loading');
    try {
      const result = await submitInquiry(new FormData(form));
      if (result === 'sent') form.reset();
      setState(result);
    } catch {
      setState('error');
    } finally {
      pending.current = false;
    }
  }

  return (
    <>
      <PageIntro title="Contact" subtitle={site.contact.summary || '제품과 분석, 연구 협업에 관해 문의해 주세요.'} />
      <div className="shell contact-layout detail-stack">
        <section className="contact-info">
          <h2>{details.length || social.length ? '연락처' : '문의 안내'}</h2>
          <p>{site.name}</p>
          {details.length > 0
            ? <dl>{details.map(({ label, value, href }) => <div key={label}>
              <dt>{label}</dt><dd>{href ? <a href={href}>{value}</a> : value}</dd>
            </div>)}</dl>
            : <p>관심 있는 제품이나 분석 항목, 프로젝트 목적을 알려주세요.</p>}
          {social.length > 0 && <ul>{social.map(({ label, href }) => <li key={href}><a href={href}>{label}</a></li>)}</ul>}
        </section>
        <section className="contact-panel">
          <h2>프로젝트 문의</h2>
          {!supabase && <p className="contact-notice">시연용 양식입니다. 예시 값을 사용해 주세요. 입력 내용은 전송되거나 저장되지 않습니다.</p>}
          {supabase && !privacy?.trim() ? <p>온라인 문의는 준비 중입니다.</p> :
            <form className="contact-form" aria-busy={state === 'loading'} onChange={() => { if (!pending.current) setState('idle'); }} onSubmit={submit}>
              <label>이름 (필수) <input name="name" required maxLength={80} autoComplete={supabase ? 'name' : 'off'} /></label>
              <label>소속 또는 회사명 <input name="organization" maxLength={120} autoComplete={supabase ? 'organization' : 'off'} /></label>
              <label>이메일 (필수) <input name="email" required type="email" maxLength={254} autoComplete={supabase ? 'email' : 'off'} /></label>
              <label>전화번호 <input name="phone" type="tel" maxLength={30} autoComplete={supabase ? 'tel' : 'off'} /></label>
              <label className="full-field">문의 유형 (필수)
                <select name="type" required defaultValue="">
                  <option value="" disabled>선택해 주세요</option>
                  <option>비즈니스</option><option>협업</option><option>기타</option>
                </select>
              </label>
              <label className="full-field">문의 제목 (필수) <input name="subject" key={subject} defaultValue={subject} required maxLength={160} /></label>
              <label className="full-field">문의 내용 (필수) <textarea name="message" required rows={5} maxLength={3000} /></label>
              <div className="form-trap" aria-hidden="true"><label>웹사이트<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
              {privacy && <details id="privacy" className="full-field" open>
                <summary>개인정보 수집 및 이용 안내</summary><p className="contact-privacy">{privacy}</p>
              </details>}
              <label className="consent full-field"><input type="checkbox" name="consent" required />
                개인정보 수집 및 이용 동의{!supabase && ' (시연)'}</label>
              <div className="full-field">
                <button className="action" type="submit" disabled={state === 'loading' || state === 'sent' || state === 'demo'}>
                  {state === 'loading' ? '전송 중…' : supabase ? '문의 보내기' : '시연 입력 확인'} <span aria-hidden="true">↗</span>
                </button>
                {state === 'error' && <p role="alert">문의 접수에 실패했습니다. 입력을 확인한 뒤 잠시 후 다시 시도해 주세요.</p>}
                <p role="status">{state === 'sent' ? '문의가 접수되었습니다.' :
                  state === 'demo' ? '필수 입력을 확인했습니다. 문의는 전송되지 않았습니다.' : ''}</p>
              </div>
            </form>}
        </section>
      </div>
    </>
  );
}
