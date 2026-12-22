import React, { useEffect, useRef, useState } from 'react';
import { DEVELOPER, PATHS, PLAY_URL, SUPPORT_EMAIL } from '../constants.ts';
import { common } from '../copy/common.ts';
import { home } from '../copy/home.ts';
import { useI18n } from '../i18n.tsx';
import { CopyButton } from './CopyButton.tsx';
import { Puff } from './Puff.tsx';
import { Sprite } from './Sprite.tsx';

export const Logo: React.FC = () => (
  <>
    <Puff />
    Poof<i>!</i>
  </>
);

export const PlayBadge: React.FC = () => {
  const { lang } = useI18n();
  const t = home[lang];
  const inner = (
    <>
      <svg width="30" height="30" aria-hidden="true">
        <use href="#playmark" />
      </svg>
      <span>
        <small>{t.playSmall}</small>
        <b>{t.playBig}</b>
      </span>
    </>
  );
  return PLAY_URL ? (
    <a className="play" href={PLAY_URL} target="_blank" rel="noopener noreferrer">
      {inner}
    </a>
  ) : (
    <span className="play play-soon">{inner}</span>
  );
};

// Until the Play listing exists, visitors can ask to be told by email.
// eslint-disable-next-line react-refresh/only-export-components
export const mailto = (subject?: string) =>
  subject
    ? `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}`
    : `mailto:${SUPPORT_EMAIL}`;

interface LayoutProps {
  children: React.ReactNode;
  home?: boolean;
}

export const Layout: React.FC<LayoutProps> = ({ children, home: isHome = false }) => {
  const { lang, setLang } = useI18n();
  const c = common[lang];
  const t = home[lang];
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLButtonElement>(null);
  const anchor = (hash: string) => (isHome ? hash : `${PATHS.home}${hash}`);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setMenuOpen(false);
      menuRef.current?.focus();
    };
    const onPointer = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <Sprite />
      <a className="skip-link" href="#main">
        {c.skip}
      </a>
      <header ref={headerRef} className={scrolled ? 'top scrolled' : 'top'}>
        <div className="wrap">
          <a className="logo" href={PATHS.home} aria-label={c.homeLabel}>
            <Logo />
          </a>
          <nav className="nav" aria-label={c.mainNav}>
            <a href={anchor('#how')}>{c.navHow}</a>
            <a href={anchor('#parents')}>{c.navSafety}</a>
            <a href={anchor('#faq')}>{c.navFaq}</a>
          </nav>
          <div className="lang" role="group" aria-label={c.langGroup}>
            <button
              type="button"
              aria-pressed={lang === 'en'}
              onClick={() => {
                setLang('en');
              }}
            >
              EN
            </button>
            <button
              type="button"
              aria-pressed={lang === 'fr'}
              onClick={() => {
                setLang('fr');
              }}
            >
              FR
            </button>
          </div>
          <a className="btn sm" href={PLAY_URL ? anchor('#download') : mailto(t.notifySubject)}>
            {PLAY_URL ? c.getApp : c.notify}
          </a>
          <button
            ref={menuRef}
            type="button"
            className="menu-btn"
            aria-expanded={menuOpen}
            aria-controls="drawer"
            aria-label={t.menu}
            onClick={() => {
              setMenuOpen((open) => !open);
            }}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
        <div className={menuOpen ? 'wrap drawer open' : 'wrap drawer'} id="drawer">
          <a href={anchor('#how')} onClick={closeMenu}>
            {c.navHow}
          </a>
          <a href={anchor('#parents')} onClick={closeMenu}>
            {c.navSafety}
          </a>
          <a href={anchor('#faq')} onClick={closeMenu}>
            {c.navFaq}
          </a>
          <a href={PATHS.privacy}>{c.privacy}</a>
          <div className="lang drawer-lang" role="group" aria-label={c.langGroup}>
            <button
              type="button"
              aria-pressed={lang === 'en'}
              onClick={() => {
                setLang('en');
              }}
            >
              EN
            </button>
            <button
              type="button"
              aria-pressed={lang === 'fr'}
              onClick={() => {
                setLang('fr');
              }}
            >
              FR
            </button>
          </div>
        </div>
      </header>
      <main id="main">{children}</main>
      <footer>
        <div className="wrap">
          <div className="brand">
            <a className="logo" href={PATHS.home}>
              <Logo />
            </a>
            <p className="small">{t.footTagline}</p>
          </div>
          <div>
            <h4>{t.footApp}</h4>
            <ul>
              <li>
                <a href={anchor('#how')}>{c.navHow}</a>
              </li>
              <li>
                <a href={anchor('#faq')}>{c.navFaq}</a>
              </li>
              <li>
                <a href={anchor('#download')}>{t.playBig}</a>
              </li>
            </ul>
          </div>
          <div>
            <h4>{t.footLegal}</h4>
            <ul>
              <li>
                <a href={PATHS.privacy}>{c.privacy}</a>
              </li>
              <li>
                <a href={PATHS.terms}>{c.terms}</a>
              </li>
              <li>
                <a href={PATHS.deleteAccount}>{c.deleteAccount}</a>
              </li>
            </ul>
          </div>
          <div>
            <h4>{t.footContact}</h4>
            <div className="copy-row">
              <code>{SUPPORT_EMAIL}</code>
              <CopyButton text={SUPPORT_EMAIL} label={t.copy} doneLabel={t.copied} />
            </div>
            <p className="small">
              © {new Date().getFullYear()} {DEVELOPER}
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};
