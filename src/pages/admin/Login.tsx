import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { backend } from '../../lib/supabase';

export default function Login() {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setMessage('');
    try {
      const { error } = await backend().auth.signInWithPassword({
        email: String(form.get('email')).trim(), password: String(form.get('password')),
      });
      if (error) throw error;
    } catch {
      setMessage('로그인하지 못했습니다. 이메일과 비밀번호를 확인해 주세요.');
    } finally {
      setBusy(false);
    }
  }

  return <main className="admin-login">
    <section>
      <Link to="/">MIHAK LAB</Link>
      <h1>관리자 로그인</h1>
      <form onSubmit={submit}>
        <label>이메일<input required name="email" type="email" autoComplete="username" /></label>
        <label>비밀번호<input required name="password" type="password" autoComplete="current-password" /></label>
        <button className="admin-button" disabled={busy} type="submit">{busy ? '확인 중…' : '로그인'}</button>
      </form>
      {message && <p role="alert">{message}</p>}
    </section>
  </main>;
}
