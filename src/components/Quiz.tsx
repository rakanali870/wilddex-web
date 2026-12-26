import { useEffect, useRef, useState } from 'react';
import type { Asked } from '../lib/questions';
import { Icon } from './ui';

const DOUBLE_TAP_MS = 600;
export interface Result { key: string; right: boolean }

/** Shows questions one at a time. Used by lessons, checkpoints and practice. */
export function Quiz({ questions, onStep, onDone, showAnimal = false }: {
  questions: Asked[]; onStep?: (index: number) => void; onDone: (results: Result[]) => void; showAnimal?: boolean;
}) {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  const [results, setResults] = useState<Result[]>([]);
  const checkedAt = useRef(0);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => { heading.current?.focus({ preventScroll: true }); scrollTo(0, 0); }, [index]);

  const { question, options, key, animal } = questions[index];
  const right = picked === question.correct;

  function next() {
    if (!checked) {
      checkedAt.current = performance.now();
      setChecked(true);
      setResults([...results, { key, right }]);
    } else if (performance.now() - checkedAt.current < DOUBLE_TAP_MS) {
      return; // the second half of a double-tap on Check must not skip the explanation
    } else if (index + 1 < questions.length) {
      setIndex(index + 1); setPicked(null); setChecked(false); onStep?.(index + 1);
    } else onDone(results);
  }
  return (
    <div className="stack">
      <p className="kicker">{showAnimal ? `${animal.name}: question` : 'Question'} {index + 1} of {questions.length}</p>
      <h1 ref={heading} tabIndex={-1} id="question">{question.prompt}</h1>
      <div className="stack tight" role="group" aria-labelledby="question">
        {options.map((o) => {
          const state = !checked ? (o === picked ? 'picked' : '') : o === question.correct ? 'right' : o === picked ? 'wrong' : '';
          return (
            <button key={o} className={`option ${state}`} aria-pressed={o === picked} aria-disabled={checked} onClick={() => !checked && setPicked(o)}>
              <span>{o}</span>
              {state === 'right' && <span className="mark"><Icon name="check" size={18} /> Correct answer</span>}
              {state === 'wrong' && <span className="mark"><Icon name="close" size={18} /> Your answer</span>}
            </button>
          );
        })}
      </div>
      <div aria-live="polite">
        {checked && <div className={`feedback ${right ? 'good' : 'bad'}`}><strong>{right ? 'Correct!' : 'Not quite'}</strong><p>{question.explanation}</p></div>}
      </div>
      <div className="dock"><button className="button" disabled={!picked} onClick={next}>{!checked ? 'Check' : index + 1 < questions.length ? 'Next question' : 'See results'}</button></div>
    </div>
  );
}
