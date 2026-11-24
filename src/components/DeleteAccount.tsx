import React from 'react';
import { PATHS, SUPPORT_EMAIL } from '../constants.ts';
import { common } from '../copy/common.ts';
import { deleteAccount } from '../copy/deleteAccount.ts';
import { home } from '../copy/home.ts';
import { useI18n } from '../i18n.tsx';
import { useDocumentMeta } from '../useDocumentMeta.ts';
import { CopyButton } from './CopyButton.tsx';
import { LegalHero } from './DocPage.tsx';
import { Layout } from './Layout.tsx';

export const DeleteAccount: React.FC = () => {
  const { lang } = useI18n();
  const t = deleteAccount[lang];
  const c = common[lang];
  const h = home[lang];
  useDocumentMeta(t.documentTitle, t.description);

  return (
    <Layout>
      <LegalHero eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
      <div className="legal">
        <div className="wrap single">
          <article className="doc">
            <section className="delete-card" id="delete-account">
              <div className="del-ways">
                <div className="del-way">
                  <span className="eyebrow">{t.inAppKicker}</span>
                  <h3>{t.inAppTitle}</h3>
                  <ol>
                    {t.inAppSteps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                  <p className="muted">{t.inAppNote}</p>
                </div>
                <div className="del-way">
                  <span className="eyebrow">{t.emailKicker}</span>
                  <h3>{t.emailTitle}</h3>
                  <p>{t.emailText}</p>
                  <div className="copy-row">
                    <code>{SUPPORT_EMAIL}</code>
                    <CopyButton text={SUPPORT_EMAIL} label={h.copy} doneLabel={h.copied} />
                  </div>
                  <pre className="template">{t.template}</pre>
                  <p className="muted">{t.emailNote}</p>
                </div>
              </div>
            </section>

            <div className="two-col">
              <div className="callout">
                <h3>{t.deletedTitle}</h3>
                <ul>
                  {t.deleted.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="callout">
                <h3>{t.keptTitle}</h3>
                <ul>
                  {t.kept.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="muted">
              {t.closing} <a href={PATHS.privacy}>{c.privacy}</a>
            </p>
          </article>
        </div>
      </div>
    </Layout>
  );
};
