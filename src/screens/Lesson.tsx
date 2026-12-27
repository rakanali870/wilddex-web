import { useEffect, useMemo, useState } from 'react';
import { AnimalArt } from '../components/AnimalArt';
import { Quiz, type Result } from '../components/Quiz';
import { IdeaDeck } from '../components/Ideas';
import { BigCard, Credit, Icon, plate, statusName, Title } from '../components/ui';
import { animalById, animals } from '../data/animals';
import { photos } from '../data/photos';
import { animalIdeas } from '../lib/ideas';
import { completeLesson, isDoneToday, liveStreak, todaysAnimal } from '../lib/progress';
import { lessonQuiz, noteAnswers } from '../lib/questions';
import { go } from '../lib/router';
import { useStore } from '../lib/store';

export function Lesson({ id }: { id: string }) {
  const { progress: p, today, update } = useStore();
  const animal = animalById(id);
  // Decided once, when the lesson opens. A replay never earns XP.
  const [daily] = useState(() => !isDoneToday(p, today) && todaysAnimal(p, animals, today).id === id);
  const allowed = !!animal && (daily || p.collected.includes(id));
  const [quiz, setQuiz] = useState(false);
  const [end, setEnd] = useState<{ gained: number; right: number; isNew: boolean; refused: boolean; streak: number } | null>(null);
  const questions = useMemo(() => (animal ? lessonQuiz(animal) : []), [animal]);

  useEffect(() => { if (!allowed) go('today'); }, [allowed]);
  useEffect(() => { if (end) scrollTo(0, 0); }, [end]); // start the results at the title
  if (!animal || !allowed) return null;

  function finish(results: Result[]) {
    const right = results.filter((r) => r.right).length;
    const noted = noteAnswers(p, results);
    const done = daily ? completeLesson(noted, id, right, results.length, today) : { progress: noted, gained: 0 };
    update(() => done.progress);
    setEnd({ gained: done.gained, right, isNew: done.progress.collected.length > p.collected.length, refused: daily && done.progress === noted, streak: liveStreak(done.progress, today) });
  }

  function message(result: NonNullable<typeof end>, total: number) {
    if (result.refused) return 'A lesson is already recorded for today or a later date. Check the date on your device, then try again tomorrow.';
    if (!daily) return 'Reviews don’t earn XP, but they help facts stick.';
    if (result.right < total) return 'Missed questions are saved for you in Practice.';
    return 'A perfect score. See you tomorrow.';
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
      <p>{message(end, animal.quiz.length)}</p>
      <button className="button" onClick={() => go('collection')}>See collection</button>
      <button className="button ghost" onClick={() => go('today')}>Back to Today</button>
    </div>
  );

  return (
    <div className="stack">
      <div className="topline">
        <button className="round" aria-label="Leave lesson" onClick={() => go('today')}><Icon name="close" /></button>
        {quiz ? <strong>{animal.name}</strong> : <Title quiet>{animal.name}</Title>}
      </div>
      {quiz ? <Quiz questions={questions} onDone={finish} /> : (
        <IdeaDeck ideas={animalIdeas(animal, statusName[animal.iucn])} end="Start quiz" onEnd={() => setQuiz(true)}>
          <figure className="photo"><div className="strip plate" style={plate(animal)}><AnimalArt animal={animal} /></div><figcaption><Credit photo={photos[animal.id]} /></figcaption></figure>
        </IdeaDeck>
      )}
    </div>
  );
}
