import React from 'react';
import { PATHS } from '../constants.ts';
import { common } from '../copy/common.ts';
import { home } from '../copy/home.ts';
import { useI18n } from '../i18n.tsx';
import { useDocumentMeta } from '../useDocumentMeta.ts';
import { HeroSheet } from './HeroSheet.tsx';
import { Layout, PlayBadge } from './Layout.tsx';

const CHIP_DOTS = ['dot-mint', 'dot-sky', 'dot-pink'] as const;
const STEP_TONES = ['tone-sky', 'tone-coral', 'tone-mint'] as const;
const PROMISE_TONES = ['tone-mint', 'tone-sun', 'tone-pink', 'tone-sky'] as const;
const IDEA_ART = ['cp-unicorn', 'cp-rocket', 'cp-fish', 'cp-castle'] as const;

const PromiseIcon: React.FC<{ index: number }> = ({ index }) => {
  const common = {
    width: 24,
    height: 24,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2.2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  };
  switch (index) {
    case 0:
      return (
        <svg {...common}>
          <path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z" />
          <path d="M8.5 12l2.5 2.5 4.5-5" />
        </svg>
      );
    case 1:
      return (
        <svg {...common}>
          <rect x="5" y="11" width="14" height="10" rx="3" />
          <path d="M8 11V7.5a4 4 0 018 0V11" />
        </svg>
      );
    case 2:
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M5.6 5.6l12.8 12.8" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M7 9a5 5 0 0110 0c0 3-3 4-3 7a3 3 0 01-5.5 1.6" />
          <path d="M4 4l16 16" />
        </svg>
      );
  }
};

const StepVisual: React.FC<{ index: number }> = ({ index }) => {
  if (index === 0) {
    return (
      <svg width="120" height="120" viewBox="0 0 120 120" aria-hidden="true">
        <circle cx="60" cy="60" r="46" fill="#FF6B6B" opacity=".25" />
        <circle cx="60" cy="60" r="34" fill="#FF6B6B" stroke="#fff" strokeWidth="4" />
        <rect x="52" y="40" width="16" height="26" rx="8" fill="#fff" />
        <path d="M45 58a15 15 0 0030 0M60 74v6" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg width="120" height="120" viewBox="0 0 120 120" aria-hidden="true">
        <rect x="30" y="10" width="60" height="100" rx="14" fill="#fff" stroke="#2D1B3D" strokeWidth="3" />
        <rect x="38" y="22" width="44" height="34" rx="8" fill="#fff" stroke="#2D1B3D" strokeWidth="2.5" />
        <rect x="38" y="62" width="44" height="34" rx="8" fill="#FFF6E4" stroke="#FF6B6B" strokeWidth="3" />
        <svg x="40" y="24" width="40" height="30" viewBox="0 0 200 200"><use href="#cp-unicorn" /></svg>
        <svg x="40" y="64" width="40" height="30" viewBox="0 0 200 200"><use href="#cp-fish" /></svg>
      </svg>
    );
  }
  return (
    <svg width="130" height="120" viewBox="0 0 130 120" aria-hidden="true">
      <rect x="20" y="44" width="90" height="44" rx="10" fill="#fff" stroke="#2D1B3D" strokeWidth="3" />
      <rect x="34" y="20" width="62" height="28" rx="5" fill="#fff" stroke="#2D1B3D" strokeWidth="3" />
      <rect x="32" y="78" width="66" height="36" rx="3" fill="#fff" stroke="#2D1B3D" strokeWidth="3" />
      <svg x="44" y="80" width="40" height="34" viewBox="0 0 200 200"><use href="#cp-dino" /></svg>
      <circle cx="96" cy="60" r="4" fill="#6BCB77" />
      <circle cx="86" cy="60" r="4" fill="#FFD93D" />
    </svg>
  );
};

export const Home: React.FC = () => {
  const { lang } = useI18n();
  const t = home[lang];
  const c = common[lang];
  useDocumentMeta(t.documentTitle, t.description);

  return (
    <Layout home>
      <section className="hero" id="home">
        <div className="blob blob-sun" />
        <div className="blob blob-mint" />
        <div className="wrap">
          <div className="hero-copy">
            <div className="chips">
              {t.chips.map((chip, i) => (
                <span key={chip} className="chip">
                  <span className={`dot ${CHIP_DOTS[i] ?? ''}`} />
                  {chip}
                </span>
              ))}
            </div>
            <h1>
              <span className="say">{t.heroA}</span>
              <br />
              <span className="poof">{t.heroPoof}</span>
              <br />
              {t.heroB}
            </h1>
            <p className="lede">{t.lede}</p>
            <div className="ctas" id="download">
              <PlayBadge />
              <span className="soon">{t.platformNote}</span>
            </div>
          </div>
          <HeroSheet />
        </div>
      </section>

      <section className="block" id="how">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">{t.howEyebrow}</span>
            <h2>{t.howTitle}</h2>
            <p>{t.howSub}</p>
          </div>
          <div className="steps">
            {t.steps.map((step, i) => (
              <article key={step.title} className="step">
                <div className={`vis ${STEP_TONES[i] ?? ''}-soft`}>
                  <StepVisual index={i} />
                </div>
                <div className={`num ${STEP_TONES[i] ?? ''}`}>{i + 1}</div>
                <span className="who">{step.who}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="block prompts" id="ideas">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">{t.ideasEyebrow}</span>
            <h2>{t.ideasTitle}</h2>
            <p>{t.ideasSub}</p>
          </div>
          <div className="shelf">
            {t.ideas.map((idea, i) => (
              <figure key={idea} className="page">
                <svg viewBox="0 0 200 200" aria-hidden="true">
                  <use href={`#${IDEA_ART[i] ?? 'cp-dino'}`} />
                </svg>
                <q>{idea}</q>
                <span className="meta">{t.ideaMeta}</span>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="block parents" id="parents">
        <div className="wrap">
          <div>
            <div className="sec-head flush">
              <span className="eyebrow">{t.parentsEyebrow}</span>
              <h2>{t.parentsTitle}</h2>
              <p>{t.parentsSub}</p>
            </div>
            <div className="gate">
              <h3>{t.gateTitle}</h3>
              <p>{t.gateText}</p>
              <div className="q" aria-hidden="true">
                <span>7 × 6 =</span>
                <span className="opt no">36</span>
                <span className="opt ok">42</span>
                <span className="opt">48</span>
              </div>
            </div>
          </div>
          <div className="promises">
            {t.promises.map((promise, i) => (
              <div key={promise.title} className="promise">
                <div className={`ic ${PROMISE_TONES[i] ?? ''}`}>
                  <PromiseIcon index={i} />
                </div>
                <h3>{promise.title}</h3>
                <p>{promise.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="block tokens" id="tokens">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">{t.tokensEyebrow}</span>
            <h2>{t.tokensTitle}</h2>
            <p>{t.tokensSub}</p>
          </div>
          <div className="packs">
            {t.tokens.map((token) => (
              <article key={token.title} className="pack">
                <div className="gems">
                  {token.big}
                  {token.unit && <small>{token.unit}</small>}
                </div>
                <h3>{token.title}</h3>
                <p>{token.text}</p>
              </article>
            ))}
          </div>
          <p className="fine">{t.tokensFine}</p>
        </div>
      </section>

      <section className="block faq" id="faq">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">{t.faqEyebrow}</span>
            <h2>{t.faqTitle}</h2>
            <p>{t.faqSub}</p>
          </div>
          <div className="qa">
            {t.faq.map((item, i) => (
              <details key={item.question} open={i === 0}>
                <summary>{item.question}</summary>
                <p>
                  {item.answer}
                  {item.question === t.faq[3]?.question && (
                    <>
                      {' '}
                      <a href={PATHS.privacy}>{c.privacy}</a>
                    </>
                  )}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="final">
        <div className="wrap">
          <div className="card">
            <div>
              <h2>{t.finalTitle}</h2>
              <p>{t.finalText}</p>
              <div className="ctas">
                <PlayBadge />
              </div>
            </div>
            <svg className="puff-big" viewBox="0 0 120 120" aria-hidden="true">
              <use href="#puff" />
            </svg>
          </div>
        </div>
      </section>
    </Layout>
  );
};
