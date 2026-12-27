import { useState, type ChangeEvent } from 'react';
import { Bar, Confirm, Icon, statusName, Title } from '../components/ui';
import { animals } from '../data/animals';
import { missions } from '../data/missions';
import { badges } from '../lib/badges';
import { level, liveStreak, newProgress, type Progress } from '../lib/progress';
import { go } from '../lib/router';
import { parseText } from '../lib/storage';
import { useStore } from '../lib/store';
import type { Iucn } from '../lib/types';

// The preview inside Claude blocks downloads, so only Copy is offered there.
const inPreview = import.meta.env.VITE_PREVIEW === '1';

export function ProgressScreen() {
  const { progress: p, today, update } = useStore();
  const [message, setMessage] = useState('');
  const [erasing, setErasing] = useState(false);
  const [backup, setBackup] = useState<Progress | null>(null); // chosen, but not restored until confirmed
  const all = badges(p, animals);
  const earned = all.filter((b) => b.have >= b.need);
  const got = animals.filter((a) => p.collected.includes(a.id));
  const codes: Iucn[] = ['CR', 'EN', 'VU', 'NT', 'LC', 'NE'];

  function download() {
    const url = URL.createObjectURL(new Blob([JSON.stringify(p, null, 2)], { type: 'application/json' }));
    const link = Object.assign(document.createElement('a'), { href: url, download: `wilddex-backup-${today}.json` });
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setMessage('Backup created. Check your downloads.');
  }
  async function copy() {
    try { await navigator.clipboard.writeText(JSON.stringify(p)); setMessage('Backup copied. Paste it somewhere safe.'); }
    catch { setMessage('This browser blocked copying. Use Download instead.'); }
  }
  async function restore(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const next = file.size < 2_000_000 ? parseText(await file.text()) : null;
    if (!next) return setMessage('That file isn’t a WildDex backup. Nothing was changed.');
    setMessage(''); setErasing(false);
    setBackup(next);
  }
  const size = (x: Progress) => {
    const finished = missions.filter((m) => x.missions[m.id]?.result).length;
    return `${x.collected.length} ${x.collected.length === 1 ? 'animal' : 'animals'}, ${finished} finished ${finished === 1 ? 'mission' : 'missions'}, ${x.xp} XP`;
  };
  return (
    <div className="stack">
      <div><Title>Progress</Title><p className="muted">Level {level(p)}</p></div>
      <dl className="tiles">
        <div><dd>{liveStreak(p, today)}</dd><dt>Day streak</dt></div>
        <div><dd>{p.xp}</dd><dt>Total XP</dt></div>
        <div><dd>{p.answered ? `${Math.round((p.correct / p.answered) * 100)}%` : 'None'}</dd><dt>{p.answered ? 'Lesson accuracy' : 'Quizzes yet'}</dt></div>
      </dl>
      <section className="panel">
        <h2>Practice</h2>
        <p>{p.missed.length ? `${p.missed.length} missed ${p.missed.length === 1 ? 'question' : 'questions'} to try again.` : 'Mix up questions from animals you’ve collected.'}</p>
        <button className="button" onClick={() => go('practice')}>Start practice</button>
      </section>
      <section className="stack tight">
        <h2>Badges ({earned.length} of {all.length})</h2>
        <ul className="badges">
          {[...all].sort((a, b) => Number(b.have >= b.need) - Number(a.have >= a.need)).map((b) => { const done = b.have >= b.need; return (
            <li key={b.id} className={done ? 'done' : ''}>
              <span className="medal"><Icon name={done ? 'check' : 'lock'} size={18} /></span>
              <div><strong>{b.name}</strong><span className="muted">{b.how}</span>{!done && b.need > 1 && <Bar value={b.have} max={b.need} label={`${b.name}: ${b.have} of ${b.need}`} />}</div>
              <span className="muted">{done ? 'Earned' : `${b.have}/${b.need}`}</span>
            </li>); })}
        </ul>
      </section>
      <section className="panel">
        <h2>Conservation status of your animals</h2>
        {got.length ? <dl className="facts">{codes.map((c) => { const n = got.filter((a) => a.iucn === c).length; return n > 0 && <div key={c}><dt><span className={`status ${c}`}>{statusName[c]}</span></dt><dd>{n}</dd></div>; })}</dl>
          : <p>Collect animals to see how they are doing in the wild.</p>}
      </section>
      <section className="panel stack tight">
        <h2>Your data</h2>
        <p>Progress is saved only in this browser. Make a backup before you clear your browser or change phones.</p>
        <div className="pair">{!inPreview && <button className="button ghost" onClick={download}>Download</button>}<button className="button ghost" onClick={copy}>Copy</button></div>
        {backup ? (
          <Confirm question={`Replace your progress (${size(p)}) with this backup (${size(backup)})?`} yes="Replace my progress"
            onNo={() => { setBackup(null); setMessage('Nothing was changed.'); }} onYes={() => { update(() => backup); setBackup(null); setMessage(`Backup restored: ${size(backup)}.`); }} />
        ) : (
          <label className="button ghost file" htmlFor="restore">Restore from a file<input id="restore" type="file" accept="application/json,.json" onChange={restore} /></label>
        )}
        {erasing ? (
          <Confirm question={`Erase all your progress (${size(p)})? This can’t be undone unless you have a backup.`} yes="Erase everything"
            onNo={() => { setErasing(false); setMessage('Nothing was erased.'); }} onYes={() => { update(newProgress); setErasing(false); setMessage('Progress erased.'); }} />
        ) : (
          <button className="button danger" onClick={() => { setMessage(''); setBackup(null); setErasing(true); }}>Erase progress</button>
        )}
        <p role="status">{message}</p>
      </section>
    </div>
  );
}
