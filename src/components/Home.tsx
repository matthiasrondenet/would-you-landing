import React, { useState } from 'react';
import { home } from '../copy/home.ts';
import { useI18n } from '../i18n.tsx';
import { useDocumentMeta } from '../useDocumentMeta.ts';
import { Layout, PlayBadge } from './Layout.tsx';
import { Phone } from './Phone.tsx';

const Avatar: React.FC<{ hue: number; letter: string }> = ({ hue, letter }) => (
  <span
    className="av"
    style={{ background: `oklch(82% 0.1 ${hue})`, color: `oklch(35% 0.08 ${hue})` }}
  >
    {letter}
  </span>
);

// Two halves joined by the same round token as the "or" on the game card.
const Duel: React.FC<{ joint: string; a: React.ReactNode; b: React.ReactNode }> = ({
  joint,
  a,
  b,
}) => (
  <div className="duel">
    <div className="side a">{a}</div>
    <span className="joint" aria-hidden="true">
      {joint}
    </span>
    <div className="side b">{b}</div>
  </div>
);

const BADGES = [
  { glyph: '🎯', tone: 'var(--left-deep)', locked: false },
  { glyph: '🔥', tone: 'var(--right-deep)', locked: false },
  { glyph: '👥', tone: 'var(--left-deep)', locked: false },
  { glyph: '🏆', tone: 'var(--right-deep)', locked: true },
];

export const Home: React.FC = () => {
  const { lang } = useI18n();
  const t = home[lang];
  const [paused, setPaused] = useState(false);
  useDocumentMeta(t.documentTitle, t.description);
  const or = lang === 'fr' ? 'ou' : 'or';
  const ticker = t.pairs.map((p) => (
    <div className="pair" key={p.a[0]}>
      <span className="x">
        {p.a[1]} {p.a[0]}
      </span>
      <em>{or}</em>
      <span className="y">
        {p.b[1]} {p.b[0]}
      </span>
    </div>
  ));
  const [swipe, split] = t.steps;

  return (
    <Layout home>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <h1>
              {t.h1Line1}
              <br />
              {t.h1Pre} <span className="hl-a">{t.h1A}</span>.<br />
              {t.h1Em} <span className="hl-b">{t.h1B}</span>.
            </h1>
            <p className="lede">{t.lede}</p>
            <div id="download">
              <PlayBadge />
            </div>
            <ul className="meta">
              {t.meta.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="stage">
            <Phone />
          </div>
        </div>

        <div className={paused ? 'ticker paused' : 'ticker'}>
          <div className="ticker-track" aria-hidden="true">
            {ticker}
            {ticker}
          </div>
          <button
            type="button"
            className="ticker-toggle"
            aria-label={paused ? t.tickerPlay : t.tickerPause}
            onClick={() => {
              setPaused((p) => !p);
            }}
          >
            {paused ? '▶' : '❚❚'}
          </button>
        </div>
      </section>

      <section className="block" id="how">
        <div className="wrap">
          <div className="sec-head">
            <h2>{t.howTitle}</h2>
            <p>{t.howLead}</p>
          </div>
          <Duel
            joint={t.then}
            a={
              <>
                <h3>{swipe.title}</h3>
                <p>{swipe.text}</p>
                <div className="mini-swipe" aria-hidden="true">
                  <div style={{ background: 'var(--left)', transform: 'rotate(-6deg)' }}>🏖️</div>
                  <div style={{ background: 'var(--right)', transform: 'rotate(6deg)' }}>🏔️</div>
                </div>
              </>
            }
            b={
              <>
                <h3>{split.title}</h3>
                <p>{split.text}</p>
                <div className="split" aria-hidden="true">
                  <div className="split-row">
                    🏖️
                    <div className="track">
                      <i style={{ width: '49%', background: 'var(--left)' }} />
                    </div>
                    49%
                  </div>
                  <div className="split-row">
                    🏔️
                    <div className="track">
                      <i style={{ width: '51%', background: 'var(--right)' }} />
                    </div>
                    51%
                  </div>
                </div>
              </>
            }
          />
        </div>
      </section>

      <section className="block flush" id="features">
        <div className="wrap">
          <div className="sec-head">
            <h2>{t.featTitle}</h2>
          </div>
          <div className="duels">
            <Duel
              joint={or}
              a={
                <>
                  <h3>{t.friendsTitle}</h3>
                  <p>{t.friendsText}</p>
                  <div className="friend-list" aria-hidden="true">
                    {[
                      ['Maya', 14, 240],
                      ['Jonas', 200, 180],
                      ['Priya', 320, 90],
                    ].map(([name, hue, xp]) => (
                      <div className="friend" key={name}>
                        <Avatar hue={Number(hue)} letter={String(name).charAt(0)} />
                        {name}
                        <span className="friend-mark">{xp} XP</span>
                      </div>
                    ))}
                  </div>
                </>
              }
              b={
                <>
                  <h3>{t.groupsTitle}</h3>
                  <p>{t.groupsText}</p>
                  <div className="code" aria-hidden="true">
                    <span>{t.groupCode}</span>
                    <b>K7QX4M2P</b>
                  </div>
                </>
              }
            />
            <Duel
              joint={t.and}
              a={
                <>
                  <h3>{t.topicsTitle}</h3>
                  <p>{t.topicsText}</p>
                  <div className="topic-grid">
                    {t.topics.map((topic) => (
                      <span className="topic" key={topic.label}>
                        <span aria-hidden="true">{topic.glyph}</span>
                        {topic.label}
                      </span>
                    ))}
                  </div>
                </>
              }
              b={
                <>
                  <h3>{t.badgesTitle}</h3>
                  <p>{t.badgesText}</p>
                  <div className="medals" aria-hidden="true">
                    {BADGES.map((b) => (
                      <div
                        className={b.locked ? 'medal locked' : 'medal'}
                        key={b.glyph}
                        style={{ '--c': b.tone } as React.CSSProperties}
                      >
                        <span>{b.glyph}</span>
                      </div>
                    ))}
                  </div>
                </>
              }
            />
          </div>
        </div>
      </section>

      <section className="final" aria-labelledby="final-title">
        <h2 id="final-title">
          {t.finalTitle} {t.finalEm}
        </h2>
        <p>{t.finalText}</p>
        <PlayBadge />
      </section>
    </Layout>
  );
};
