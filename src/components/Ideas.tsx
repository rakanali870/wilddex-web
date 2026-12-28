import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { Idea } from '../lib/ideas';
import { DOUBLE_TAP_MS } from './Quiz';
import { niceDay } from './ui';

/** `away` marks a card that is off screen in a deck. The Tab key skips its controls, because focusing it would drag the deck there. */
export function IdeaCard({ idea, place, away = false }: { idea: Idea; place?: string; away?: boolean }) {
  const [open, setOpen] = useState(false);
  const answer = useRef<HTMLDivElement>(null);
  const tab = away ? -1 : undefined;
  // The button disappears when pressed, so move focus to the answer it revealed.
  useEffect(() => { if (open) answer.current?.focus({ preventScroll: true }); }, [open]);
  return (
    <article className="idea">
      <p className="kicker between"><span>{idea.label}</span>{place && <span>{place}</span>}</p>
      <h2 tabIndex={-1}>{idea.title}</h2>
      {idea.lead && <p className="lead">{idea.lead}</p>}
      {idea.body && <p>{idea.body}</p>}
      {idea.facts && <dl className="facts">{idea.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
      {idea.points && <ul className="points">{idea.points.map((t) => <li key={t}>{t}</li>)}</ul>}
      {idea.sources && (
        <details>
          <summary tabIndex={tab}>Sources ({idea.sources.length})</summary>
          <ul className="links">{idea.sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noreferrer" tabIndex={tab}>{s.title}</a></li>)}</ul>
          <p className="muted small">Sources checked {niceDay(idea.sources.map((s) => s.checked).sort().at(-1)!)}</p>
        </details>
      )}
      {idea.answer && (open
        ? <div ref={answer} tabIndex={-1} className="answer">{idea.answer.big && <b className="big">{idea.answer.big}</b>}<p className="lead">{idea.answer.text}</p></div>
        : <button className="button ghost" tabIndex={tab} onClick={() => setOpen(true)}>Show answer</button>)}
    </article>
  );
}

/** A row of idea cards, read by swiping or with the buttons. */
export function IdeaDeck({ ideas, end, onEnd, children }: { ideas: Idea[]; end: string; onEnd: () => void; children?: ReactNode }) {
  const row = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  const last = at === ideas.length - 1;
  const movedAt = useRef(-DOUBLE_TAP_MS);

  // On a long card the page may be scrolled down. Bring the top of the next card back into view.
  useEffect(() => {
    const top = row.current!.getBoundingClientRect().top;
    if (row.current!.children[at].querySelector('h2')!.getBoundingClientRect().top < 0) scrollBy({ top: top - 12, behavior: 'instant' });
  }, [at]);

  /** Ignores the second half of a double-tap. It would land while the cards are still sliding and skip one. */
  function once(tappedAt: number, action: () => void) {
    if (tappedAt - movedAt.current < DOUBLE_TAP_MS) return;
    movedAt.current = tappedAt;
    action();
  }

  function show(i: number) {
    const card = row.current!.children[i] as HTMLElement;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    row.current!.scrollTo({ left: card.offsetLeft - (row.current!.children[0] as HTMLElement).offsetLeft, behavior: calm ? 'auto' : 'smooth' });
    card.querySelector('h2')?.focus({ preventScroll: true }); // so screen readers read the new card
  }
  function scrolled() {
    const el = row.current!;
    const first = el.children[0] as HTMLElement;
    const second = el.children[1] as HTMLElement | undefined;
    const step = second ? second.offsetLeft - first.offsetLeft : 1; // distance from one card to the next
    // The last card can't scroll all the way to the left edge, so check for the end first.
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    setAt(atEnd ? ideas.length - 1 : Math.round(el.scrollLeft / Math.max(1, step)));
  }
  return (
    <>
      <div className="ticks" aria-hidden="true">{ideas.map((_, i) => <i key={i} className={i <= at ? 'on' : ''} />)}</div>
      {children}
      <div className="deck" ref={row} onScroll={scrolled}>
        {ideas.map((idea, i) => <IdeaCard key={i} idea={idea} place={`${i + 1} of ${ideas.length}`} away={i !== at} />)}
      </div>
      <div className="dock"><div className="pair">
        {at > 0 && <button className="button ghost" onClick={(e) => once(e.timeStamp, () => show(at - 1))}>Back</button>}
        <button className="button" onClick={(e) => once(e.timeStamp, () => (last ? onEnd() : show(at + 1)))}>{last ? end : 'Next idea'}</button>
      </div></div>
    </>
  );
}
