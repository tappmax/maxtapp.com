import { sitePath } from '../lib/paths';

export function SiteHeader({ pathname }: { pathname: string }) {
  const links = [
    { path: '/projects/', label: 'Projects' },
    { path: '/journal/', label: 'Journal' },
  ];

  return (
    <header className="site-header">
      <nav className="wrap header-nav" aria-label="Main navigation">
        <a className="brand" href={sitePath('/')} aria-current={pathname === sitePath('/') ? 'page' : undefined}>maxtapp.com</a>
        <div className="inline-links">
          {links.map(({ path, label }) => {
            const href = sitePath(path);
            return <a key={href} href={href} aria-current={pathname === href ? 'page' : pathname.startsWith(href) ? 'location' : undefined}>{label}</a>;
          })}
        </div>
      </nav>
    </header>
  );
}
