import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { IdeaDeck } from '../components/Ideas';
import { DOUBLE_TAP_MS, Quiz } from '../components/Quiz';
import { Credit, Icon, Title } from '../components/ui';
import { missionById } from '../data/missions';
import { withLead } from '../lib/ideas';
import { answerMission, isQuestionClosed, markSpotted, setMissionRun, type MissionRun } from '../lib/progress';
import { shuffle } from '../lib/questions';
import { go } from '../lib/router';
import { useStore } from '../lib/store';
import type { Photo } from '../lib/types';

const Figure = ({ photo }: { photo: Photo }) => (
  <figure className="photo">
    <img src={photo.src} alt={photo.alt} />
    <figcaption><Credit photo={photo} /></figcaption>
  </figure>
);

/** Learn, find, answer. The step comes from the save, so a reload or a second tab shows the same place. */
export function Mission({ id }: { id: string }) {
  const m = missionById(id);
  const { progress, today, update } = useStore();
  const { run, result } = progress.missions[id] ?? { run: null, result: null };
  // The answer is saved on "Check", which already moves the saved step. This keeps the explanation up until the player continues.
  const [explaining, setExplaining] = useState(false);
  const step = explaining ? 'answer' : run ? run.step : result ? 'done' : 'learn';
  const closed = isQuestionClosed(progress, id, today);
  const status = useRef<HTMLParagraphElement>(null);
  const taps = useRef({ latest: 0, moved: -DOUBLE_TAP_MS });
  const [asked] = useState(() => m && [{ key: m.id, question: m.question, options: shuffle([m.question.correct, ...m.question.wrong]) }]);
  useEffect(() => { if (!m) go('today'); }, [m]);
  useEffect(() => { scrollTo(0, 0); }, [step]);
  if (!m || !asked) return null;
  // Buttons on different steps overlap, and "I saw it" can't be undone. So the second half of a
  // double-tap must not reach the next step. `taps` holds the latest tap and the one that changed the step.
  const tooSoon = (e: MouseEvent) => e.timeStamp - taps.current.moved < DOUBLE_TAP_MS;
  const guard = (e: MouseEvent) => {
    // stopPropagation holds back our buttons. The browser follows links by itself, so those need preventDefault.
    if (tooSoon(e)) { e.stopPropagation(); e.preventDefault(); } else taps.current.latest = e.timeStamp;
  };
  const guardFocus = (e: MouseEvent) => { if (tooSoon(e)) e.preventDefault(); }; // pressing a link also moves focus to it
  const moved = () => { taps.current.moved = taps.current.latest; };
  const move = (to: MissionRun['step'], seen = run?.seen ?? false) => { moved(); update((p) => setMissionRun(p, id, { step: to, seen })); };
  // The button disappears when pressed, so move focus to the status it changed.
  const spot = () => { update((p) => markSpotted(p, id)); status.current?.focus({ preventScroll: true }); };

  return (
    <div className="stack" onClickCapture={guard} onMouseDownCapture={guardFocus}>
      <div className="topline">
        <button className="round" aria-label="Leave mission" onClick={() => go('today')}><Icon name="close" /></button>
        {step === 'learn' ? <Title quiet>{m.behavior}</Title> : <strong>{m.behavior}</strong>}
      </div>

      {step === 'learn' && closed && <p className="muted">That answer wasn’t right. Read the lesson again, and the question opens tomorrow.</p>}
      {step === 'learn' && (
        <IdeaDeck ideas={m.ideas.map((i) => ({ label: m.animal, title: i.title, ...withLead(i.text) }))} end="Go find it" onEnd={() => move('find')}>
          <Figure photo={m.photo} />
        </IdeaDeck>
      )}

      {step === 'find' && (
        <>
          <Title>Now go and look</Title>
          {m.lookForPhoto && <Figure photo={m.lookForPhoto} />}
          <section className="idea">
            <h2>What to look for</h2>
            <ul className="points">{m.lookFor.map((t) => <li key={t}>{t}</li>)}</ul>
            <dl className="where"><dt>Where</dt><dd>{m.where}</dd><dt>When</dt><dd>{m.when}</dd></dl>
          </section>
          <section className="idea"><h2>Keep your distance</h2><p>{m.safety}</p></section>
          <div className="dock"><div className="pair">
            <button className="button ghost" onClick={() => move('tips')}>Didn’t see it</button>
            <button className="button" onClick={() => move('answer', true)}>I saw it</button>
          </div></div>
        </>
      )}

      {step === 'tips' && (
        <>
          <Title>Not every walk turns one up</Title>
          <p>Looking still counts. These can help next time:</p>
          <section className="idea"><ul className="points">{m.tips.map((t) => <li key={t}>{t}</li>)}</ul></section>
          <p className="muted">{closed ? 'The question opens again tomorrow.' : 'You can also finish now with a question from the lesson, and keep looking later.'}</p>
          <div className="dock stack tight">
            <button className="button" onClick={() => { move('find'); go('today'); }}>Try again later</button>
            {!closed && <button className="button ghost" onClick={() => move('answer')}>Answer and continue</button>}
          </div>
        </>
      )}

      {step === 'answer' && (explaining || !closed) && (
        <Quiz questions={asked} wrongEnd="Back to the lesson"
          onCheck={(r) => { setExplaining(true); update((p) => answerMission(p, id, r.picked, r.right, today)); }}
          onDone={() => { moved(); setExplaining(false); }} />
      )}

      {step === 'answer' && !explaining && closed && (
        <>
          <Title>The question opens again tomorrow</Title>
          <p>{run?.seen ? 'Your sighting is saved. ' : ''}Come back tomorrow to answer it and finish this mission.</p>
          <button className="button" onClick={() => go('today')}>Back to Today</button>
        </>
      )}

      {step === 'done' && result && (
        <>
          <Title>Mission complete</Title>
          <section className="idea">
            <p className="kicker">{m.animal}</p>
            <h2>{m.behavior}</h2>
            <p ref={status} tabIndex={-1}><strong>{result.spotted ? 'Spotted' : 'Still to spot'}</strong></p>
            <p className="muted">{result.right ? 'You answered correctly.' : 'You missed the question, but the explanation is what counts.'}</p>
            {!result.spotted && <button className="button ghost" onClick={spot}>I saw it now</button>}
          </section>
          <section className="panel">
            <h2>{m.review === 'checked' ? 'Sources' : 'NEEDS REVIEW'}</h2>
            <ul className="links">{m.sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noreferrer">{s.title}</a></li>)}</ul>
          </section>
          <button className="button" onClick={() => go('today')}>Back to Today</button>
          <button className="button ghost" onClick={() => move('learn')}>Do the mission again</button>
        </>
      )}
    </div>
  );
}
