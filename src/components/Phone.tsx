import React, { useEffect, useRef, useState } from 'react';
import { PLAY_URL } from '../constants.ts';
import { home } from '../copy/home.ts';
import { useI18n } from '../i18n.tsx';

type Side = 'a' | 'b';
type Phase = 'idle' | 'revealed' | 'leaving';

// Horizontal travel, in pixels, before a press counts as a drag, then as a choice.
const DRAG_START = 8;
const DRAG_PICK = 70;
// Picks before the demo stops to point at the app.
const DEMO_LENGTH = 3;

// Playable demo of the swipe card: pick a side, the split is revealed, the card flies away.
export const Phone: React.FC = () => {
  const { lang } = useI18n();
  const t = home[lang];
  const pairs = t.pairs;
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>('idle');
  const [side, setSide] = useState<Side>('a');
  const [dx, setDx] = useState(0);
  const [keepPlaying, setKeepPlaying] = useState(false);
  const timers = useRef<number[]>([]);
  const dragFrom = useRef<number | null>(null);
  const dragged = useRef(false);

  useEffect(
    () => () => {
      timers.current.forEach((id) => {
        window.clearTimeout(id);
      });
    },
    []
  );

  const current = pairs[index % pairs.length];
  const pctA = current.p;
  const done = index === DEMO_LENGTH && !keepPlaying;

  const pick = (chosen: Side) => {
    if (phase !== 'idle' || done) return;
    setSide(chosen);
    setPhase('revealed');
    timers.current.push(
      window.setTimeout(() => {
        setPhase('leaving');
        timers.current.push(
          window.setTimeout(() => {
            setIndex((i) => i + 1);
            setPhase('idle');
          }, 420)
        );
      }, 1600)
    );
  };

  const onPointerDown = (e: React.PointerEvent) => {
    dragged.current = false;
    if (phase === 'idle' && !done) dragFrom.current = e.clientX;
  };
  // Reads the release position itself: `dx` may not have re-rendered yet on a quick flick.
  const endDrag = (releasedAt: number | null) => {
    const from = dragFrom.current;
    if (from !== null && releasedAt !== null && Math.abs(releasedAt - from) >= DRAG_PICK)
      pick(releasedAt < from ? 'a' : 'b');
    dragFrom.current = null;
    setDx(0);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (dragFrom.current === null) return;
    // The button was released outside the card: forget the press.
    if (e.buttons === 0) {
      endDrag(null);
      return;
    }
    const travel = e.clientX - dragFrom.current;
    if (!dragged.current && Math.abs(travel) < DRAG_START) return;
    dragged.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDx(travel);
  };

  const mine = side === 'a' ? pctA : 100 - pctA;
  const hint = phase === 'idle' ? t.phoneHint : mine >= 50 ? t.phoneWith(mine) : t.phoneOdd(mine);
  const aim: Side | null = dx <= -DRAG_PICK ? 'a' : dx >= DRAG_PICK ? 'b' : null;

  const card = (offset: number, cls: string) => {
    const pair = pairs[(index + offset) % pairs.length];
    const top = offset === 0;
    const shown = top && phase !== 'idle';
    const fly = top && phase === 'leaving' ? (side === 'a' ? ' fly-a' : ' fly-b') : '';
    const style =
      top && dx !== 0
        ? { transform: `translateX(${dx}px) rotate(${dx / 18}deg)`, transition: 'none' }
        : undefined;
    return (
      <div
        key={`${index + offset}`}
        className={`card ${cls}${shown ? ' revealed' : ''}${fly}`}
        style={style}
        inert={!top || done}
        onPointerDown={top ? onPointerDown : undefined}
        onPointerMove={top ? onPointerMove : undefined}
        onPointerUp={(e) => {
          if (top) endDrag(e.clientX);
        }}
        onPointerCancel={() => {
          if (top) endDrag(null);
        }}
      >
        <div className="q">{t.phoneQuestion}</div>
        {(['a', 'b'] as const).map((s) => {
          const share = s === 'a' ? pair.p : 100 - pair.p;
          const [label, glyph] = pair[s];
          return (
            <React.Fragment key={s}>
              <button
                type="button"
                className={`opt ${s}${top && aim === s ? ' aim' : ''}`}
                onClick={(e) => {
                  // A drag also ends in a click; keyboard clicks have detail 0.
                  if (dragged.current && e.detail !== 0) return;
                  if (top) pick(s);
                }}
              >
                <i className="fill" style={{ width: shown ? `${share}%` : 0 }} />
                <span className="g" aria-hidden="true">
                  {glyph}
                </span>
                <span className="l">{label}</span>
                {shown && <span className="pct">{share}%</span>}
              </button>
              {s === 'a' && (
                <div className="or" aria-hidden="true">
                  <span>{lang === 'fr' ? 'ou' : 'or'}</span>
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    );
  };

  return (
    <div className="phone">
      <div className="screen">
        <div className="sb" aria-hidden="true">
          <span>9:41</span>
          <div className="cam" />
          <span>▾ ▴ ▮</span>
        </div>
        <div className="app-h" aria-hidden="true">
          <div className="wordmark">
            would you<b>?</b>
          </div>
          <div className="streak">⭐ XP</div>
        </div>
        <div className="chips" aria-hidden="true">
          <span className="chip on">🎲 {t.phoneAll}</span>
          <span className="chip">
            {t.topics[1]?.glyph} {t.topics[1]?.label}
          </span>
          <span className="chip">
            {t.topics[4]?.glyph} {t.topics[4]?.label}
          </span>
        </div>
        <div className="deck">
          {card(2, 'back2')}
          {card(1, 'back')}
          {card(0, 'front')}
          {done && (
            <div className="done">
              <strong>{t.doneTitle}</strong>
              {PLAY_URL ? (
                <a className="btn" href={PLAY_URL} target="_blank" rel="noopener noreferrer">
                  {t.doneGet}
                </a>
              ) : (
                <p>{t.doneSoon}</p>
              )}
              <button
                type="button"
                className="more"
                onClick={() => {
                  setKeepPlaying(true);
                }}
              >
                {t.doneMore}
              </button>
            </div>
          )}
        </div>
        <div className="hint" aria-live="polite">
          {done ? '' : hint}
        </div>
        <div className="tabs" aria-hidden="true">
          {t.phoneTabs.map((label, i) => (
            <div key={label} className={i === 0 ? 'on' : undefined}>
              <i>{['▶', '🎪', '👥', '🙂'][i]}</i>
              {label}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
