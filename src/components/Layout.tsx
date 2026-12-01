import { useEffect, useState, type CSSProperties } from 'react';
import { Link, NavLink, Outlet, ScrollRestoration, useLocation, useRouteLoaderData } from 'react-router-dom';
import type { EditorialImage, Site } from '../types/content';

const navigation = [
  ['Brand Story', '/brand-story'],
  ['Product', '/product'],
  ['Lab Service', '/lab-service'],
  ['Contact', '/contact'],
];

export default function Layout() {
  const site = useRouteLoaderData<Site>('site')!;
  const location = useLocation();

  useEffect(() => {
    const originalTitle = document.title;
    const metadata = [
      ['meta[name="description"]', site.seoDescription],
      ['meta[property="og:title"]', site.seoTitle],
      ['meta[property="og:description"]', site.seoDescription],
    ] as const;
    const previousMetadata = metadata.map(([selector, value]) => {
      const node = document.querySelector(selector);
      const before = node?.getAttribute('content');
      if (value) node?.setAttribute('content', value);
      return { node, before };
    });
    const additional: HTMLElement[] = [];
    if (site.favicon) {
      const icon = document.createElement('link');
      icon.rel = 'icon';
      icon.href = site.favicon;
      additional.push(icon);
    }
    if (site.shareImage) {
      const share = document.createElement('meta');
      share.setAttribute('property', 'og:image');
      share.content = site.shareImage;
      additional.push(share);
    }
    document.title = site.seoTitle || site.name + ' | ' + site.englishName;
    document.head.append(...additional);
    return () => {
      document.title = originalTitle;
      previousMetadata.forEach(({ node, before }) => { if (before != null) node?.setAttribute('content', before); });
      additional.forEach((node) => node.remove());
    };
  }, [site]);

  const theme = {
    '--color-paper': site.primary || undefined,
    '--color-stone': site.secondary || undefined,
    '--color-accent': site.accent || undefined,
  } as CSSProperties;


  return (
    <div className="public-site" style={theme}>
      <a className="skip-link" href="#content">본문 바로가기</a>
      <Header key={location.key} name={site.englishName} logo={site.logo} />
      <main id="content" tabIndex={-1}><Outlet /></main>
      <footer className="site-footer">
        <div className="shell footer-inner">
          <div>
            <Wordmark name={site.englishName} logo={site.logo} />
            <p>{site.name}</p>
            {site.representative && <p>대표 {site.representative}</p>}
            {site.registration && <p>사업자등록번호 {site.registration}</p>}
            {site.contact.address && <p>{site.contact.address}</p>}
            {site.contact.phone && <p>{site.contact.phone}</p>}
            {site.contact.email && <p>{site.contact.email}</p>}
          </div>
          <div>
            <nav className="footer-links" aria-label="하단 메뉴">
              {navigation.map(([label, path]) => <Link key={path} to={path}>{label}</Link>)}
            </nav>
            {site.notice && <p>{site.notice}</p>}
            {site.contact.social.map(({ label, href }) => <p key={href}><a href={href}>{label}</a></p>)}
            {site.contact.privacy?.trim() && <p><Link to="/contact#privacy">개인정보 수집 및 이용 안내</Link></p>}
            <small>© {new Date().getFullYear()} {site.englishName}</small>
          </div>
        </div>
      </footer>
      <ScrollRestoration />
    </div>
  );
}

function Wordmark({ name, logo }: { name: string; logo?: EditorialImage }) {
  return <Link className="wordmark" to="/" aria-label={name + ' 홈'}>
    {logo ? <img src={logo.src} alt={logo.alt || name} /> : <>{name}<span>.</span></>}
  </Link>;
}

function Header({ name, logo }: { name: string; logo?: EditorialImage }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === 'Escape' && open) {
        setOpen(false);
        event.currentTarget.querySelector('button')?.focus();
      }
    }}>
      <div className="shell nav-inner">
        <Wordmark name={name} logo={logo} />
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
