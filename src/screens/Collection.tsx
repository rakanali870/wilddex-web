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

const groups: (Group | 'All')[] = ['All', 'Mammal', 'Bird', 'Reptile', 'Amphibian', 'Fish', 'Invertebrate'];
let lastGroup: Group | 'All' = 'All'; // remembered while the app is open

export function Collection() {
  const { progress: p } = useStore();
  const [group, setGroup] = useState(lastGroup);
  const [text, setText] = useState('');
  const have = animals.filter((a) => p.collected.includes(a.id)).length;
  const query = text.trim().toLowerCase();
  const plain = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  // Searching only looks at collected animals, so it can't give away a locked one.
  const shown = animals.filter((a) => (group === 'All' || a.group === group) &&
    (!query || (p.collected.includes(a.id) && plain(`${a.name} ${a.latin} ${a.habitat} ${a.range}`).includes(plain(query)))));

  return (
    <div className="stack">
      <div><Title>Collection</Title><p className="muted">{have} of {animals.length} animals</p></div>
      <Bar value={have} max={animals.length} label="Animals collected" />
      <input type="search" id="search" aria-label="Search your animals" placeholder="Search your animals" value={text} onChange={(e) => setText(e.target.value)} />
      <div className="chips" role="group" aria-label="Filter by group">
        {groups.map((g) => <button key={g} aria-pressed={g === group} onClick={() => { lastGroup = g; setGroup(g); }}>{g === 'All' ? 'All' : g === 'Fish' ? 'Fish' : `${g}s`}</button>)}
      </div>
      {shown.length === 0 && <p>No collected animals match. Try another word or group.</p>}
      <ul className="grid">
        {shown.map((a) => p.collected.includes(a.id) ? (
          <li key={a.id}><button className="mini plate" style={plate(a)} onClick={() => go('animal', a.id)}>
            <AnimalArt animal={a} decorative /><span className="small">Plate {number(a)}</span><strong>{a.name}</strong></button></li>
        ) : (
          <li key={a.id} className="mini locked"><span className="art unseen"><Icon name="lock" size={24} /></span><span className="small">Plate {number(a)}</span><strong>{a.group}</strong></li>
        ))}
      </ul>
    </div>
  );
}

export const NotCollected = () => (
  <div className="stack center"><Title>Not in your collection yet</Title><p>Finish daily lessons to discover more animals.</p><button className="button" onClick={() => go('collection')}>Back to collection</button></div>
);

export function AnimalPage({ id }: { id: string }) {
  const { progress: p } = useStore();
  const a = animalById(id);
  if (!a || !p.collected.includes(id)) return <NotCollected />;
  const summary = summaryFor(id);
  const seen = p.sightings.filter((s) => s.animalId === id);
  return (
    <div className="stack">
      <div className="topline"><button className="round" aria-label="Back to collection" onClick={() => go('collection')}><Icon name="back" /></button><Title quiet>{a.name}</Title></div>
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
      <div className="pair"><button className="button ghost" onClick={() => go('log', id)}>I saw one</button><button className="button" onClick={() => go('lesson', id)}>Replay lesson</button></div>
    </div>
  );
}
