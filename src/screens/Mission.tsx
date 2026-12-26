import { useEffect, useState } from 'react';
import { IdeaDeck } from '../components/Ideas';
import { Quiz } from '../components/Quiz';
import { Icon, Title } from '../components/ui';
import { missionById } from '../data/missions';
import type { Photo } from '../data/missions/types';
import { withLead } from '../lib/ideas';
import { shuffle } from '../lib/questions';
import { go } from '../lib/router';

const Figure = ({ photo }: { photo: Photo }) => (
  <figure className="photo">
    <img src={photo.src} alt={photo.alt} />
    <figcaption>Photo: <a href={photo.page} target="_blank" rel="noreferrer">{photo.credit}</a>, <a href={photo.licenseUrl} target="_blank" rel="noreferrer">{photo.license}</a>, cropped</figcaption>
  </figure>
);

type Step = 'learn' | 'find' | 'tips' | 'answer' | 'done';

/** Learn, find, answer. Progress isn't saved yet: that is the next build step. */
export function Mission({ id }: { id: string }) {
  const m = missionById(id);
  const [step, setStep] = useState<Step>('learn');
  const [saw, setSaw] = useState(false);
  const [right, setRight] = useState(false);
  const [asked] = useState(() => m && [{ key: m.id, question: m.question, options: shuffle([m.question.correct, ...m.question.wrong]) }]);
  useEffect(() => { if (!m) go('today'); }, [m]);
  useEffect(() => { scrollTo(0, 0); }, [step]);
  if (!m || !asked) return null;
  const answer = (seen: boolean) => { setSaw(seen); setStep('answer'); };

  return (
    <div className="stack">
      <div className="topline">
        <button className="round" aria-label="Leave mission" onClick={() => go('today')}><Icon name="close" /></button>
        {step === 'learn' ? <Title quiet>{m.behavior}</Title> : <strong>{m.behavior}</strong>}
      </div>

      {step === 'learn' && (
        <IdeaDeck ideas={m.ideas.map((i) => ({ label: m.animal, title: i.title, ...withLead(i.text) }))} end="Go find it" onEnd={() => setStep('find')}>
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
            <button className="button ghost" onClick={() => setStep('tips')}>Didn’t see it</button>
            <button className="button" onClick={() => answer(true)}>I saw it</button>
          </div></div>
        </>
      )}

      {step === 'tips' && (
        <>
          <Title>Not every walk turns one up</Title>
          <p>Looking still counts. These can help next time:</p>
          <section className="idea"><ul className="points">{m.tips.map((t) => <li key={t}>{t}</li>)}</ul></section>
          <p className="muted">You can also finish now with a question from the lesson, and keep looking later.</p>
          <div className="dock stack tight">
            <button className="button" onClick={() => setStep('find')}>Try again later</button>
            <button className="button ghost" onClick={() => answer(false)}>Answer and continue</button>
          </div>
        </>
      )}

      {step === 'answer' && <Quiz questions={asked} onDone={([r]) => { setRight(r.right); setStep('done'); }} />}

      {step === 'done' && (
        <>
          <Title>Mission complete</Title>
          <section className="idea">
            <p className="kicker">{m.animal}</p>
            <h2>{m.behavior}</h2>
            <p><strong>{saw ? 'Spotted' : 'Still to spot'}</strong></p>
            <p className="muted">{right ? 'You answered correctly.' : 'You missed the question, but the explanation is what counts.'}</p>
          </section>
          <section className="panel">
            <h2>{m.review === 'checked' ? 'Sources' : 'NEEDS REVIEW'}</h2>
            <ul className="links">{m.sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noreferrer">{s.title}</a></li>)}</ul>
          </section>
          <p className="muted small">Missions aren’t saved on your device yet.</p>
          <button className="button" onClick={() => go('today')}>Back to Today</button>
        </>
      )}
    </div>
  );
}
