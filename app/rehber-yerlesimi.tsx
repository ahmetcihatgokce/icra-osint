import type { ReactNode } from "react";
import { guideHref, home, navigation, personalHome, type GuidePage } from "./rehber-adresleri";
import ReaderTheme from "./okuma-temasi";

export function PageIntro({ section, title, children, actions }: {
  section: string; title: string; children: ReactNode; actions?: ReactNode;
}) {
  return <div className="hero"><div>
    <small>{section}</small>
    <h1>{title}{!/[.!?…]$/.test(title) && <span aria-hidden="true">.</span>}</h1>
    <p>{children}</p>
    {actions && <div className="hero-actions">{actions}</div>}
  </div></div>;
}

export function GuideLayout({ base, page, workspace = false, children }: {
  base: string; page: GuidePage; workspace?: boolean; children: ReactNode;
}) {
  const start = guideHref(base, home, workspace);
  return <main className={workspace ? "guide-site" : "guide-site field-guide"}>
    <a className="skip" href="#icerik">İçeriğe geç</a>
    <header className="site-header"><div className="site-width header-inner">
      <a className="brand" href={start} aria-label="İcraOSINT ana sayfası"><b aria-hidden="true">İ</b> İcra<span>OSINT</span></a>
      <nav className="site-nav" aria-label="İcraOSINT bölümleri">
        {navigation.map(group => <div className="nav-group" role="group" aria-label={group.title} key={group.title}>
          <span className="nav-caption">{group.title}</span>
          <ul>{group.links.map(link => <li key={link.id}>
            <a href={guideHref(base, link.id, workspace)} aria-current={page === link.id ? "page" : undefined}>{link.label}</a>
          </li>)}</ul>
        </div>)}
      </nav>
      <div className="site-actions"><a className="personal-home" href={personalHome}><span aria-hidden="true">← </span>acgokce ana sayfa</a><ReaderTheme /></div>
    </div></header>
    <div className="site-width site-content" id="icerik" tabIndex={-1}>{children}</div>
    <footer className="site-footer"><div className="site-width">
      <a href={start}>İcraOSINT ana rehberi</a>
      <a href="https://github.com/ahmetcihatgokce/icra-osint">GitHub kaynak kodu ↗</a>
    </div></footer>
  </main>;
}
