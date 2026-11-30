import { useState } from 'react';
import { Link, NavLink, Outlet, ScrollRestoration, useLocation, useRouteLoaderData } from 'react-router-dom';
import type { content } from '../services/content';

const navigation = [
  ['Brand Story', '/brand-story'],
  ['Product', '/product'],
  ['Lab Service', '/lab-service'],
  ['Contact', '/contact'],
];

export default function Layout() {
  const site = useRouteLoaderData<Awaited<ReturnType<typeof content.site>>>('site')!;
  const location = useLocation();

  return (
    <>
      <a className="skip-link" href="#content">본문 바로가기</a>
      <Header key={location.key} name={site.englishName} />
      <main id="content" tabIndex={-1}><Outlet /></main>
      <footer className="site-footer">
        <div className="shell footer-inner">
          <div>
            <Link className="wordmark" to="/">{site.englishName}<span>.</span></Link>
            <p>{site.name}</p>
          </div>
          <div>
            <p>{site.notice}</p>
            <small>© {new Date().getFullYear()} {site.englishName}</small>
          </div>
        </div>
      </footer>
      <ScrollRestoration />
    </>
  );
}

function Header({ name }: { name: string }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === 'Escape' && open) {
        setOpen(false);
        event.currentTarget.querySelector('button')?.focus();
      }
    }}>
      <div className="shell nav-inner">
        <Link className="wordmark" to="/" aria-label={name + ' 홈'}>{name}<span>.</span></Link>
        <button className="nav-toggle" type="button" aria-expanded={open} aria-controls="site-navigation"
          aria-label={open ? '메뉴 닫기' : '메뉴 열기'} onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
        <nav id="site-navigation" aria-label="주 메뉴" className={open ? 'nav-links is-open' : 'nav-links'}>
          {navigation.map(([label, path]) => <NavLink key={path} to={path}>{label}</NavLink>)}
        </nav>
      </div>
    </header>
  );
}
