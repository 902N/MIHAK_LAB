import { useEffect, useState } from 'react';
import { Link, Navigate, NavLink, Outlet, useLocation } from 'react-router-dom';
import { backend, supabase } from '../../lib/supabase';

type Access = 'loading' | 'anonymous' | 'forbidden' | 'admin' | 'error';

const adminNav = [
  ['대시보드', '/admin'], ['메인페이지', '/admin/home'], ['브랜드 소개', '/admin/brand-story'],
  ['제품', '/admin/products'], ['연구 서비스', '/admin/lab-services'], ['연락처', '/admin/contact'],
  ['문의', '/admin/inquiries'], ['공통 설정', '/admin/settings'],
];

export default function AdminLayout() {
  const location = useLocation();
  const [access, setAccess] = useState<Access>('loading');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const login = location.pathname.replace(/\/$/, '') === '/admin/login';

  useEffect(() => {
    if (!supabase) return;
    const client = supabase;
    let active = true;
    let revision = 0;
    let userId: string | undefined;
    const { data: { subscription } } = client.auth.onAuthStateChange((_event, session) => {
      const current = ++revision;
      if (!session) {
        userId = undefined;
        setAccess('anonymous');
        return;
      }
      if (userId !== session.user.id) {
        userId = session.user.id;
        setAccess('loading');
      }
      // Run RPC after the auth callback releases its session lock.
      window.setTimeout(async () => {
        if (!active || current !== revision) return;
        try {
          const { data, error } = await client.rpc('is_admin');
          if (active && current === revision) setAccess(error ? 'error' : data ? 'admin' : 'forbidden');
        } catch {
          if (active && current === revision) setAccess('error');
        }
      }, 0);
    });
    return () => { active = false; subscription.unsubscribe(); };
  }, []);

  async function signOut() {
    setBusy(true);
    setError('');
    try {
      const { error } = await backend().auth.signOut({ scope: 'local' });
      if (error) throw error;
    } catch {
      setError('로그아웃에 실패했습니다. 다시 시도해 주세요.');
    } finally {
      setBusy(false);
    }
  }

  if (!supabase) return <AdminNotice title="관리자 기능을 연결해 주세요">
    <p>Supabase URL과 공개용 키를 설정하면 관리자 로그인을 사용할 수 있습니다.</p>
  </AdminNotice>;
  if (access === 'loading') return <AdminNotice title="로그인 확인 중"><p role="status">세션을 확인하고 있습니다.</p></AdminNotice>;
  if (access === 'anonymous' && !login) return <Navigate replace to="/admin/login" />;
  if (access === 'admin' && login) return <Navigate replace to="/admin" />;

  if (access === 'forbidden' || access === 'error') {
    return <AdminNotice title={access === 'forbidden' ? '관리자 권한이 필요합니다' : '권한을 확인할 수 없습니다'}>
      <button type="button" className="admin-button" onClick={signOut} disabled={busy}>로그아웃</button>
      {error && <p role="alert">{error}</p>}
    </AdminNotice>;
  }

  if (login) return <div className="admin-root"><Outlet /></div>;

  return (
    <div className="admin-root">
      <header className="admin-header">
        <Link to="/admin" className="wordmark">MIHAK LAB CMS</Link>
        <div><Link to="/">공개 홈페이지</Link><button type="button" onClick={signOut} disabled={busy}>로그아웃</button></div>
      </header>
      <div className="admin-shell">
        <nav aria-label="관리자 메뉴">
          {adminNav.map(([label, path]) => <NavLink key={path} to={path} end={path === '/admin'}>{label}</NavLink>)}
        </nav>
        <main className="admin-main">
          {error && <p role="alert">{error}</p>}
          <Outlet />
        </main>
      </div>
    </div>
  );
}

function AdminNotice({ title, children }: { title: string; children: React.ReactNode }) {
  return <main className="admin-root admin-login"><section><h1>{title}</h1>{children}<Link to="/">공개 홈페이지로 이동</Link></section></main>;
}
