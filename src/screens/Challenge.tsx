import { useState } from 'react';
import { Quiz, type Result } from '../components/Quiz';
import { Icon, Title } from '../components/ui';
import { animalById, animals } from '../data/animals';
import { CHECKPOINT_PASS, checkpointDue, passCheckpoint, XP_CHECKPOINT } from '../lib/progress';
import { checkpointQuiz, noteAnswers, practiceQuiz } from '../lib/questions';
import { go } from '../lib/router';
import { useStore } from '../lib/store';
import type { Animal } from '../lib/types';

/** Checkpoints and practice are both short mixed quizzes, so they share one screen. */
export function Challenge({ kind }: { kind: 'checkpoint' | 'practice' }) {
  const { progress: p, update } = useStore();
  const make = () => {
    if (kind === 'practice') return practiceQuiz(p, animals);
    const ids = checkpointDue(p);
    return ids ? checkpointQuiz(ids.map(animalById).filter((a): a is Animal => !!a)) : [];
  };
  const [questions, setQuestions] = useState(make);
  const [round, setRound] = useState(0);
  const [end, setEnd] = useState<{ right: number; passed: boolean } | null>(null);

  function finish(results: Result[]) {
    const right = results.filter((r) => r.right).length;
    const passed = kind === 'checkpoint' && right >= Math.min(CHECKPOINT_PASS, questions.length);
    update((old) => {
      const noted = noteAnswers(old, results);
      if (kind === 'practice') return { ...noted, practiced: noted.practiced + results.length };
      return passed ? passCheckpoint(noted) : noted;
    });
    setEnd({ right, passed });
  }
  const again = () => { setQuestions(make()); setRound(round + 1); setEnd(null); };

  if (!questions.length) return (
    <div className="stack center">
      <Title>{kind === 'practice' ? 'Nothing to practice yet' : 'No checkpoint right now'}</Title>
      <p>{kind === 'practice' ? 'Collect your first animal, then come back to test your memory.' : 'A checkpoint opens after every five animals you collect.'}</p>
      <button className="button" onClick={() => go('today')}>Go to Today</button>
    </div>
  );
  if (end) return (
    <div className="stack center">
      <Title>{kind === 'practice' ? 'Practice done' : end.passed ? 'Checkpoint cleared' : 'Almost there'}</Title>
      <p className="big">{end.right} of {questions.length}</p>
      <p>{kind === 'practice' ? (p.missed.length ? `${p.missed.length} missed ${p.missed.length === 1 ? 'question is' : 'questions are'} still on your list.` : 'Your list of missed questions is empty.')
        : end.passed ? `You earned ${XP_CHECKPOINT} XP.` : `You need ${CHECKPOINT_PASS} right to pass. Try as many times as you like.`}</p>
      {!end.passed && <button className="button" onClick={again}>{kind === 'practice' ? 'Practice again' : 'Try again'}</button>}
      <button className={`button ${end.passed ? '' : 'ghost'}`} onClick={() => go('today')}>Back to Today</button>
    </div>
  );
  return (
    <div className="stack">
      <div className="topline"><button className="round" aria-label="Leave quiz" onClick={() => go('today')}><Icon name="close" /></button><strong>{kind === 'practice' ? 'Practice' : 'Checkpoint'}</strong></div>
      <Quiz key={round} questions={questions} onDone={finish} showAnimal />
    </div>
  );
}
