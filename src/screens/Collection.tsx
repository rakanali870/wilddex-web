import { useState } from 'react';
import { AnimalArt } from '../components/AnimalArt';
import { IdeaCard } from '../components/Ideas';
import { Bar, BigCard, Icon, niceDay, number, plate, statusName, Title } from '../components/ui';
import { animalById, animals } from '../data/animals';
import { summaryFor } from '../data/summaries';
import { animalIdeas } from '../lib/ideas';
import { go } from '../lib/router';
import { useStore } from '../lib/store';
import type { Group } from '../lib/types';

type Filter = Group | 'All' | 'Collected';
const filters: Filter[] = ['All', 'Collected', 'Mammal', 'Bird', 'Reptile', 'Amphibian', 'Fish', 'Invertebrate'];
let lastFilter: Filter = 'All'; // remembered while the app is open

/** Every animal is open to read. Collecting is a reward for finishing its lesson, never a lock. */
export function Collection() {
  const { progress: p } = useStore();
  const [filter, setFilter] = useState(lastFilter);
  const [text, setText] = useState('');
  const have = animals.filter((a) => p.collected.includes(a.id)).length;
  const query = text.trim().toLowerCase();
  const plain = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const shown = animals.filter((a) => (filter === 'All' || (filter === 'Collected' ? p.collected.includes(a.id) : a.group === filter)) &&
    (!query || plain(`${a.name} ${a.latin} ${a.group} ${a.habitat} ${a.range}`).includes(plain(query))));

  return (
    <div className="stack">
      <div><Title>Animals</Title><p className="muted">Read about any animal. Finish its lesson to collect it.</p></div>
      <p>{have} of {animals.length} collected</p>
      <Bar value={have} max={animals.length} label="Animals collected" />
      <input type="search" id="search" aria-label="Search animals" placeholder="Search by name, habitat or place" value={text} onChange={(e) => setText(e.target.value)} />
      <div className="chips" role="group" aria-label="Filter animals">
        {filters.map((f) => <button key={f} aria-pressed={f === filter} onClick={() => { lastFilter = f; setFilter(f); }}>{f === 'All' || f === 'Collected' || f === 'Fish' ? f : `${f}s`}</button>)}
      </div>
      {shown.length === 0 && <p>{filter === 'Collected' && !have ? 'Nothing collected yet. Finish any animal’s lesson to add it here.' : 'No animals match. Try another word or filter.'}</p>}
      <ul className="grid">
        {shown.map((a) => (
          <li key={a.id}><button className="mini plate" style={plate(a)} onClick={() => go('animal', a.id)}>
            <AnimalArt animal={a} decorative /><span className="small">{p.collected.includes(a.id) ? <><Icon name="check" size={14} />Collected</> : `Plate ${number(a)}`}</span><strong>{a.name}</strong></button></li>
        ))}
      </ul>
    </div>
  );
}

export const NotFound = () => (
  <div className="stack center"><Title>Animal not found</Title><p>This link doesn’t match an animal in the app.</p><button className="button" onClick={() => go('collection')}>Browse animals</button></div>
);

export function AnimalPage({ id }: { id: string }) {
  const { progress: p } = useStore();
  const a = animalById(id);
  if (!a) return <NotFound />;
  const collected = p.collected.includes(id);
  const summary = summaryFor(id);
  const seen = p.sightings.filter((s) => s.animalId === id);
  return (
    <div className="stack">
      <div className="topline"><button className="round" aria-label="Back to animals" onClick={() => go('collection')}><Icon name="back" /></button><Title quiet>{a.name}</Title></div>
      <BigCard animal={a} />
      <dl className="facts">
        {[['Status', statusName[a.iucn]], ['Habitat', a.habitat], ['Range', a.range], ['Size', a.size]].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        {seen.length > 0 && <div><dt>Spotted by you</dt><dd>{seen.length} {seen.length === 1 ? 'time' : 'times'}, last {niceDay(seen.map((s) => s.day).sort().at(-1)!)}</dd></div>}
      </dl>
      {summary && (
        <div className="stack tight">
          <button className="button" onClick={() => go('read', id)}>Read more</button>
          <p className="muted">{summary.cards.length + 1} cards, about 2 minutes</p>
        </div>
      )}
      <h2>Key ideas</h2>
      {animalIdeas(a, '').filter((i) => !i.facts).map((i) => <IdeaCard key={i.title} idea={i} />)}
      <section className="panel">
        <h2>{a.sources.length ? 'Key facts checked' : 'Not checked against sources yet'}</h2>
        {a.sources.length
          ? <ul className="links">{a.sources.map((u) => <li key={u}><a href={u} target="_blank" rel="noreferrer">{new URL(u).hostname.replace(/^www\./, '')}</a></li>)}</ul>
          : <p>These facts are a draft. Look the animal up before you repeat them.</p>}
        <p><a href={`https://www.iucnredlist.org/search?query=${encodeURIComponent(a.latin)}`} target="_blank" rel="noreferrer">Look up current status on the IUCN Red List</a></p>
      </section>
      {!collected && <p className="muted">Finish the lesson and its three questions to add the {a.name} to your collection.</p>}
      <div className="pair"><button className="button ghost" onClick={() => go('log', id)}>I saw one</button><button className="button" onClick={() => go('lesson', id)}>{collected ? 'Replay lesson' : 'Start lesson'}</button></div>
    </div>
  );
}
