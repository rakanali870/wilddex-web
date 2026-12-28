import { useEffect, useRef, useState } from 'react';
import type { Asked } from '../lib/questions';
import { Icon } from './ui';

/** Missions aren't about one of the 50 animals, so `animal` is optional here. */
type Item = Omit<Asked, 'animal'> & Partial<Pick<Asked, 'animal'>>;

export const DOUBLE_TAP_MS = 600;
export interface Result { key: string; right: boolean; picked: string }

/** Shows questions one at a time. Used by lessons, checkpoints and practice. */
export function Quiz({ questions, onDone, onCheck, wrongEnd = 'Finish', showAnimal = false }: {
  questions: Item[]; onDone: (results: Result[]) => void; showAnimal?: boolean;
  onCheck?: (result: Result) => void; // called as soon as an answer is checked, so it can be saved before a reload
  wrongEnd?: string; // the last button after a wrong answer to a single question
}) {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  const [results, setResults] = useState<Result[]>([]);
  const checkedAt = useRef(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const feedback = useRef<HTMLDivElement>(null);
  useEffect(() => { heading.current?.focus({ preventScroll: true }); scrollTo(0, 0); }, [index]);
  // On a phone the explanation can sit behind the button, so bring it into view.
  useEffect(() => { if (checked) feedback.current?.scrollIntoView({ block: 'nearest' }); }, [checked]);

  const { question, options, key, animal } = questions[index];
  const right = picked === question.correct;

  function next(tappedAt: number) {
    if (!picked) return;
    if (!checked) {
      checkedAt.current = tappedAt;
      setChecked(true);
      setResults([...results, { key, right, picked }]);
      onCheck?.({ key, right, picked });
    } else if (tappedAt - checkedAt.current < DOUBLE_TAP_MS) {
      return; // the second half of a double-tap on Check must not skip the explanation. Tap times, not clock time, so a slow phone can't defeat it
    } else if (index + 1 < questions.length) {
      setIndex(index + 1); setPicked(null); setChecked(false);
    } else onDone(results);
  }
  return (
    <div className="stack">
      <p className="kicker">{showAnimal && animal ? `${animal.name}: question` : 'Question'}{questions.length > 1 && ` ${index + 1} of ${questions.length}`}</p>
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
        {checked && <div ref={feedback} className={`feedback ${right ? 'good' : 'bad'}`}><strong>{right ? 'Correct' : 'Not quite'}</strong><p>{question.explanation}</p></div>}
      </div>
      <div className="dock"><button className="button" disabled={!picked} onClick={(e) => next(e.timeStamp)}>{!checked ? 'Check' : index + 1 < questions.length ? 'Next question' : questions.length > 1 ? 'See results' : right ? 'Finish' : wrongEnd}</button></div>
    </div>
  );
}
