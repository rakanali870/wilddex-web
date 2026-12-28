import { Icon, niceDay, Title } from '../components/ui';
import { missionById } from '../data/missions';
import { safetyTopics } from '../data/safety';
import { go } from '../lib/router';

/** One shared safety screen. It never touches saved progress. `id` is the mission to return to. */
export function Safety({ id }: { id: string }) {
  const mission = missionById(id);
  return (
    <div className="stack">
      <div className="topline">
        <button className="round" aria-label={mission ? 'Back to the mission' : 'Back to Today'} onClick={() => (mission ? go('mission', id) : go('today'))}><Icon name="close" /></button>
        <Title quiet>Something’s wrong</Title>
      </div>
      <p>Choose what happened. Your mission will wait for you.</p>
      {safetyTopics.map((t) => (
        <details key={t.id} name="safety" className="panel topic">
          <summary>{t.title}</summary>
          <div className="stack">
            <ol className="steps">{t.steps.map((s) => <li key={s}>{s}</li>)}</ol>
            {t.contacts.map((c) => (
              <div key={c.name} className="stack tight">
                {c.phone && <><p><strong>{c.name}</strong></p><a className="button" href={`tel:+${c.phone.replace(/-/g, '')}`}>Call {c.phone}</a></>}
                {c.url && <a className="button ghost" href={c.url} target="_blank" rel="noreferrer">{c.name}</a>}
                {c.hours && <p className="muted">{c.hours}</p>}
              </div>
            ))}
            <div>
              <ul className="links">{t.sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noreferrer">{s.title}</a></li>)}</ul>
              <p className="muted small">Last checked {niceDay(t.sources.map((s) => s.checked).sort()[0])}</p>
            </div>
          </div>
        </details>
      ))}
      <p className="muted">These steps are for Virginia and work offline. The web links need a connection.</p>
    </div>
  );
}
