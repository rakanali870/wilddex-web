import { useEffect, useMemo, useState } from 'react';
import { AnimalArt } from '../components/AnimalArt';
import { Quiz, type Result } from '../components/Quiz';
import { Bar, BigCard, Icon, Title } from '../components/ui';
import { animalById, animals } from '../data/animals';
import { completeLesson, isDoneToday, liveStreak, todaysAnimal } from '../lib/progress';
import { lessonQuiz, noteAnswers } from '../lib/questions';
import { go } from '../lib/router';
import { useStore } from '../lib/store';

const kickers = ['Meet', 'Superpower', 'Survival'];

export function Lesson({ id }: { id: string }) {
  const { progress: p, today, update } = useStore();
  const animal = animalById(id);
  // Decided once, when the lesson opens. A replay never earns XP.
  const [daily] = useState(() => !isDoneToday(p, today) && todaysAnimal(p, animals, today).id === id);
  const allowed = !!animal && (daily || p.collected.includes(id));
  const [step, setStep] = useState(0);
  const [open, setOpen] = useState(false);
  const [end, setEnd] = useState<{ gained: number; right: number; isNew: boolean; refused: boolean; streak: number } | null>(null);
  const questions = useMemo(() => (animal ? lessonQuiz(animal) : []), [animal]);

  useEffect(() => { if (!allowed) go('today'); }, [allowed]);
  useEffect(() => { setOpen(false); scrollTo(0, 0); }, [step]);
  if (!animal || !allowed) return null;

  function finish(results: Result[]) {
    const right = results.filter((r) => r.right).length;
    const noted = noteAnswers(p, results);
    const done = daily ? completeLesson(noted, id, right, results.length, today) : { progress: noted, gained: 0 };
    update(() => done.progress);
    setEnd({ gained: done.gained, right, isNew: done.progress.collected.length > p.collected.length, refused: daily && done.progress === noted, streak: liveStreak(done.progress, today) });
  }

  if (end) return (
    <div className="stack center">
      <Title>{end.refused ? 'This lesson wasn’t saved' : end.isNew ? 'New animal collected' : daily ? 'Lesson complete' : 'Review complete'}</Title>
      <div className="pop"><BigCard animal={animal} /></div>
      <dl className="tiles">
        <div><dd>+{end.gained}</dd><dt>XP</dt></div>
        <div><dd>{end.right} of {animal.quiz.length}</dd><dt>Correct</dt></div>
        <div><dd>{end.streak}</dd><dt>Day streak</dt></div>
      </dl>
      <p>{end.refused ? 'A lesson is already recorded for today or a later date. Check the date on your device, then try again tomorrow.' : !daily ? 'Reviews don’t earn XP, but they help facts stick.' : end.right < animal.quiz.length ? 'Missed questions are saved for you in Practice.' : 'A perfect score. See you tomorrow.'}</p>
      <button className="button" onClick={() => go('collection')}>See collection</button>
      <button className="button ghost" onClick={() => go('today')}>Back to Today</button>
    </div>
  );

  const total = animal.lessons.length + animal.quiz.length;
  const card = animal.lessons[step];
  return (
    <div className="stack">
      <div className="topline">
        <button className="round" aria-label="Leave lesson" onClick={() => go('today')}><Icon name="close" /></button>
        <Bar value={step} max={total} label="Lesson progress" />
      </div>
      {card ? (
        <>
          <div className="strip" style={{ background: animal.colors[0] }}><AnimalArt animal={animal} /></div>
          <p className="kicker">{kickers[step]}: {animal.name}</p>
          <Title key={step}>{card.title}</Title>
          <p className="read">{card.body}</p>
          {card.reveal && (
            <div className={`reveal ${open ? 'open' : ''}`}>
              <button aria-expanded={open} onClick={() => setOpen(!open)}><strong>{card.reveal.question}</strong>{!open && <span>Tap to reveal</span>}</button>
              {open && <div>{card.reveal.big && <b className="big">{card.reveal.big}</b>}<p>{card.reveal.answer}</p></div>}
            </div>
          )}
          <div className="dock"><div className="pair">
            {step > 0 && <button className="button ghost" onClick={() => setStep(step - 1)}>Back</button>}
            <button className="button" onClick={() => setStep(step + 1)}>{step === animal.lessons.length - 1 ? 'Start quiz' : 'Continue'}</button>
          </div></div>
        </>
      ) : (
        <Quiz questions={questions} onStep={(i) => setStep(animal.lessons.length + i)} onDone={finish} />
      )}
    </div>
  );
}
