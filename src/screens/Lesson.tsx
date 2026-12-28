import { useEffect, useMemo, useState } from 'react';
import { AnimalArt } from '../components/AnimalArt';
import { Quiz, type Result } from '../components/Quiz';
import { IdeaDeck } from '../components/Ideas';
import { BigCard, Credit, Icon, plate, statusName, Title } from '../components/ui';
import { animalById, animals } from '../data/animals';
import { photos } from '../data/photos';
import { animalIdeas } from '../lib/ideas';
import { finishLesson, isDailyLesson, liveStreak, todaysAnimal } from '../lib/progress';
import { lessonQuiz, noteAnswers } from '../lib/questions';
import { go } from '../lib/router';
import { useStore } from '../lib/store';

export function Lesson({ id }: { id: string }) {
  const { progress: p, today, update } = useStore();
  const animal = animalById(id);
  // Decided once, when the lesson opens: where the close button returns to.
  const [fromToday] = useState(() => todaysAnimal(p, animals, today).id === id && isDailyLesson(p, animals, id, today));
  const [quiz, setQuiz] = useState(false);
  const [end, setEnd] = useState<{ gained: number; right: number; isNew: boolean; daily: boolean; streak: number } | null>(null);
  const questions = useMemo(() => (animal ? lessonQuiz(animal) : []), [animal]);

  useEffect(() => { if (!animal) go('collection'); }, [animal]);
  useEffect(() => { if (end) scrollTo(0, 0); }, [end]); // start the results at the title
  if (!animal) return null;

  function finish(results: Result[]) {
    const right = results.filter((r) => r.right).length;
    const noted = noteAnswers(p, results);
    const daily = isDailyLesson(noted, animals, id, today);
    const done = finishLesson(noted, animals, id, right, results.length, today);
    update(() => done.progress);
    setEnd({ gained: done.gained, right, isNew: done.progress.collected.length > p.collected.length, daily, streak: liveStreak(done.progress, today) });
  }

  function message(result: NonNullable<typeof end>, total: number) {
    if (!result.daily && !result.isNew) return 'Reviews don’t earn XP, but they help facts stick.';
    const missed = result.right < total ? 'Missed questions are saved for you in Practice.' : 'A perfect score.';
    return result.daily ? missed : `${missed} Only the first lesson each day earns XP.`;
  }

  if (end) return (
    <div className="stack center">
      <Title>{end.isNew ? 'New animal collected' : end.daily ? 'Lesson complete' : 'Review complete'}</Title>
      <div className="pop"><BigCard animal={animal} /></div>
      <dl className="tiles">
        <div><dd>+{end.gained}</dd><dt>XP</dt></div>
        <div><dd>{end.right} of {animal.quiz.length}</dd><dt>Correct</dt></div>
        <div><dd>{end.streak}</dd><dt>Day streak</dt></div>
      </dl>
      <p>{message(end, animal.quiz.length)}</p>
      <button className="button" onClick={() => go('collection')}>Browse animals</button>
      <button className="button ghost" onClick={() => go('today')}>Back to Today</button>
    </div>
  );

  return (
    <div className="stack">
      <div className="topline">
        <button className="round" aria-label="Leave lesson" onClick={() => (fromToday ? go('today') : go('animal', id))}><Icon name="close" /></button>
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
