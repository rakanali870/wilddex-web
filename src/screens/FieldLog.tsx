import { useState, type FormEvent } from 'react';
import { AnimalArt } from '../components/AnimalArt';
import { niceDay, plate, Title } from '../components/ui';
import { animalById, animals } from '../data/animals';
import { useStore } from '../lib/store';

const byName = [...animals].sort((a, b) => a.name.localeCompare(b.name));

export function FieldLog({ id }: { id: string }) {
  const { progress: p, today, update } = useStore();
  const [animalId, setAnimalId] = useState(animalById(id) ? id : '');
  const [day, setDay] = useState(today);
  const [note, setNote] = useState('');
  const [message, setMessage] = useState('');
  const [asking, setAsking] = useState<string | null>(null);
  const list = [...p.sightings].sort((a, b) => b.day.localeCompare(a.day) || b.id.localeCompare(a.id));
  const options = (near: boolean) => byName.filter((a) => !!a.nearby === near).map((a) => <option key={a.id} value={a.id}>{a.name}</option>);

  function add(e: FormEvent) {
    e.preventDefault();
    const animal = animalById(animalId);
    if (!animal) return setMessage('Choose the animal you saw.');
    if (!day || day > today) return setMessage('Choose today or an earlier day.');
    update((old) => ({ ...old, sightings: [...old.sightings, { id: `${Date.now()}`, animalId, day, note: note.trim() }] }));
    setMessage(`${animal.name} added to your log.`);
    setAnimalId(''); setNote('');
  }
  return (
    <div className="stack">
      <div><Title>Field log</Title><p className="muted">Look, don’t touch. Write down what you see.</p></div>
      <form className="panel stack tight" onSubmit={add} noValidate>
        <label htmlFor="animal">Animal</label>
        <select id="animal" value={animalId} onChange={(e) => setAnimalId(e.target.value)}>
          <option value="">Choose an animal</option>
          <optgroup label="Found in the eastern US">{options(true)}</optgroup>
          <optgroup label="Everywhere else, zoos and aquariums">{options(false)}</optgroup>
        </select>
        <label htmlFor="day">Day</label>
        <input id="day" type="date" max={today} value={day} onChange={(e) => setDay(e.target.value)} />
        <label htmlFor="note">Note (optional)</label>
        <textarea id="note" rows={2} maxLength={280} placeholder="What was it doing?" value={note} onChange={(e) => setNote(e.target.value)} />
        <button className="button">Add sighting</button>
        <p role="status">{message}</p>
      </form>
      <h2>{list.length ? `Your sightings (${list.length})` : 'No sightings yet'}</h2>
      {!list.length && <p>Ravens, ospreys, box turtles and even tardigrades live around the eastern US. Start there.</p>}
      <ul className="sightings">
        {list.map((s) => { const a = animalById(s.animalId); if (!a) return null; return (
          <li key={s.id}>
            <span className="thumb plate" style={plate(a)}><AnimalArt animal={a} decorative /></span>
            <div><strong>{a.name}</strong><span className="muted">{niceDay(s.day)}</span>{s.note && <p>{s.note}</p>}</div>
            <button className="text" onBlur={() => setAsking(null)} onClick={() => {
              if (asking !== s.id) return setAsking(s.id);
              update((old) => ({ ...old, sightings: old.sightings.filter((x) => x.id !== s.id) })); setMessage('Sighting deleted.');
            }}>{asking === s.id ? 'Confirm' : 'Delete'}<span className="hidden"> {a.name} sighting</span></button>
          </li>); })}
      </ul>
      <p className="muted small">Your log stays on this device. WildDex never asks for your location.</p>
    </div>
  );
}
