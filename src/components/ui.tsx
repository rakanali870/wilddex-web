import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import type { Animal, Iucn, Photo } from '../lib/types';
import { animals } from '../data/animals';
import { photos } from '../data/photos';
import { AnimalArt } from './AnimalArt';

export const statusName: Record<Iucn, string> = {
  LC: 'Least Concern', NT: 'Near Threatened', VU: 'Vulnerable', EN: 'Endangered', CR: 'Critically Endangered', NE: 'Not Evaluated',
};
export const number = (a: Animal) => String(animals.indexOf(a) + 1).padStart(3, '0');
/** The animal's own color, toned down by .plate in styles.css. */
export const plate = (a: Animal) => ({ '--plate': a.colors[0] }) as CSSProperties;
export const niceDay = (day: string) =>
  new Date(`${day}T12:00:00`).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });

const paths = {
  flame: 'M12 2s6 5 6 11a6 6 0 0 1-12 0c0-2.500 1.200-4.200 1.200-4.200S8.500 11 10.500 11C10.500 7 12 2 12 2z',
  bolt: 'M13 2 4 14h7l-1 8 9-12h-7z',
  check: 'M4 12.500l5 5L20 6.500', close: 'M6 6l12 12M18 6 6 18', back: 'M15 5l-7 7 7 7', lock: 'M7 11V8a5 5 0 0 1 10 0v3M5 11h14v9H5z',
  today: 'M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600 7 7M17 17l1.400 1.400M5.600 18.400 7 17M17 7l1.400-1.400M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z',
  collection: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  log: 'M12 21s7-6.200 7-11.500A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21zM12 7.500a2.300 2.300 0 1 0 0 4.600 2.300 2.300 0 0 0 0-4.600z',
  progress: 'M4 20V11M10 20V4M16 20v-7M3 20h18',
};
export function Icon({ name, solid = false, size = 22 }: { name: keyof typeof paths; solid?: boolean; size?: number }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" fill={solid ? 'currentColor' : 'none'}
      stroke={solid ? 'none' : 'currentColor'} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>
  );
}

export const Bar = ({ value, max, label }: { value: number; max: number; label: string }) => (
  <div className="bar" role="progressbar" aria-label={label} aria-valuenow={value} aria-valuemin={0} aria-valuemax={max}>
    <i style={{ width: `${max ? Math.min(100, (value / max) * 100) : 0}%` }} />
  </div>
);

export const Status = ({ code }: { code: Iucn }) => <span className={`status ${code}`}>{statusName[code]}</span>;

/** Who took a photo and under which license. The licenses require this wherever a photo is the main picture. */
export const Credit = ({ photo }: { photo: Photo }) => (
  <>{photo.note} Photo: <a href={photo.page} target="_blank" rel="noreferrer">{photo.credit}</a>, <a href={photo.licenseUrl} target="_blank" rel="noreferrer">{photo.license}</a>, cropped</>
);

/** The full-size animal card. */
export const BigCard = ({ animal }: { animal: Animal }) => (
  <article className="card plate" style={plate(animal)}>
    <AnimalArt animal={animal} />
    <div className="card-text">
      <span className="small">Plate {number(animal)}, {animal.group}</span>
      <h2>{animal.name}</h2>
      <em>{animal.latin}</em>
      <Status code={animal.iucn} />
      <p className="credit"><Credit photo={photos[animal.id]} /></p>
    </div>
  </article>
);

/** Asks before replacing or erasing progress. The safe choice comes first and takes focus, so a double-tap can't confirm. */
export const Confirm = ({ question, yes, onYes, onNo }: { question: string; yes: string; onYes: () => void; onNo: () => void }) => (
  <div className="stack tight" role="group" aria-label={question}>
    <p>{question}</p>
    <button className="button ghost" autoFocus onClick={onNo}>Keep my progress</button>
    <button className="button danger" onClick={onYes}>{yes}</button>
  </div>
);

/** Screen title. It takes focus when a screen opens, so screen readers announce the change. */
export function Title({ children, quiet = false }: { children: ReactNode; quiet?: boolean }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => { ref.current?.focus({ preventScroll: true }); }, []);
  return <h1 ref={ref} tabIndex={-1} className={quiet ? 'quiet' : ''}>{children}</h1>;
}
