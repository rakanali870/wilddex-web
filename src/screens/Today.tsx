import { AnimalArt } from '../components/AnimalArt';
import { Bar, Icon, niceDay, plate, Title } from '../components/ui';
import { missions } from '../data/missions';
import { animalById, animals } from '../data/animals';
import { CHECKPOINT_EVERY, checkpointDue, daysBetween, dayKey, earlierMissions, isClockBehind, isDoneToday, level, liveStreak, todaysAnimal, todaysMission, XP_PER_LEVEL } from '../lib/progress';
import { go } from '../lib/router';
import { devTools, useStore } from '../lib/store';

export function Today() {
  const { progress: p, today, skipDay } = useStore();
  const animal = todaysAnimal(p, animals, today);
  const done = isDoneToday(p, today);
  const mission = todaysMission(missions, today);
  const earlier = earlierMissions(p, missions, mission.id);
  const { run, result } = p.missions[mission.id] ?? { run: null, result: null };
  const missionOpen = run !== null || !result; // it leads until it is finished, then the daily animal does
  const behind = isClockBehind(p, today);
  const due = checkpointDue(p);
  const streak = liveStreak(p, today);
  const missedDay = p.lastDay !== null && streak === 0 && daysBetween(p.lastDay, today) > 1;
  const into = p.xp % XP_PER_LEVEL;
  const toCheckpoint = CHECKPOINT_EVERY - (p.collected.length % CHECKPOINT_EVERY);

  const week = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(`${today}T12:00:00`);
    d.setDate(d.getDate() - 6 + i);
    return { key: dayKey(d), letter: d.toLocaleDateString(undefined, { weekday: 'narrow' }), name: d.toLocaleDateString(undefined, { weekday: 'long' }) };
  });

  return (
    <div className="stack">
      <Title quiet>Today</Title>
      <section className="panel teaser">
        <img src={mission.photo.src} alt={mission.photo.alt} />
        <div>
          <p className="kicker">Outdoor mission: {mission.animal}</p>
          <h2>{mission.asks}</h2>
          {result && <p><strong>{result.spotted ? 'Spotted' : 'Still to spot'}</strong></p>}
          {result && !run && missions.length > 1 && <p>A new mission arrives tomorrow.</p>}
          {run ? <p>Pick up where you left off.</p> : !result && <p>A two-minute lesson, then go outside and look for it.</p>}
          <button className={missionOpen ? 'button' : 'button ghost'} onClick={() => go('mission', mission.id)}>{run ? 'Continue mission' : !result ? 'Start mission' : result.spotted ? 'View mission' : 'Update sighting'}</button>
        </div>
      </section>
      <section className="panel">
        <div className="daily">
          <span className="thumb plate" style={plate(animal)}><AnimalArt animal={animal} /></span>
          <div>
            <p className="kicker">{behind ? 'Your latest animal' : done ? 'Collected today' : p.collected.length ? 'Today’s animal' : 'Your first animal'}</p>
            <h2>{animal.name}</h2>
          </div>
        </div>
        {done ? (
          <>
            <p>{behind ? `Your device’s date is earlier than your last lesson (${niceDay(p.lastDay!)}). Your progress is safe. A new animal arrives the day after that date.` : `The ${animal.name} is in your collection. Read about any other animal in Animals, or meet a new one here tomorrow.`}</p>
            <div className="pair">
              <button className="button ghost" onClick={() => go('animal', animal.id)}>View card</button>
              <button className="button ghost" onClick={() => go('practice')}>Practice</button>
            </div>
          </>
        ) : (
          <>
            <p>{missedDay ? 'Welcome back. Start a new streak with a short set of ideas and three questions.' : 'A few short ideas, three questions, about three minutes.'}</p>
            <button className={missionOpen ? 'button ghost' : 'button'} onClick={() => go('lesson', animal.id)}>Start lesson</button>
          </>
        )}
      </section>

      {earlier.length > 0 && (
        <section className="panel">
          <h2>Earlier missions</h2>
          {earlier.map((m) => (
            <div key={m.id} className="stack tight">
              <p>{m.asks} <span className="muted">{p.missions[m.id].run ? 'Not finished yet.' : 'Still to spot.'}</span></p>
              <button className="button ghost" onClick={() => go('mission', m.id)}>{p.missions[m.id].run ? 'Continue' : 'Update sighting'}: {m.animal}</button>
            </div>
          ))}
        </section>
      )}

      {due && (
        <section className="panel due">
          <h2>Checkpoint ready</h2>
          <p>Five questions on your last five animals. Get four right to earn 50 XP.</p>
          <div className="minis">{due.map((id) => { const a = animalById(id); return a && <span key={id} className="plate" style={plate(a)}><AnimalArt animal={a} /></span>; })}</div>
          <button className="button" onClick={() => go('checkpoint')}>Start checkpoint</button>
        </section>
      )}

      <section className="panel">
        <div className="between"><h2>{streak} day streak</h2><span className="muted">Best {p.bestStreak}</span></div>
        <ol className="week">
          {week.map((d) => { const on = p.days.includes(d.key); return (
            <li key={d.key} className={`${on ? 'on' : ''} ${d.key === today ? 'now' : ''}`}>
              <span aria-hidden="true">{d.letter}</span><i>{on && <Icon name="flame" solid size={16} />}</i>
              <span className="hidden">{d.name}: {on ? 'lesson done' : 'no lesson'}</span>
            </li>); })}
        </ol>
      </section>

      <section className="panel">
        <div className="between"><h2>Level {level(p)}</h2><span className="muted">{XP_PER_LEVEL - into} XP to go</span></div>
        <Bar value={into} max={XP_PER_LEVEL} label="Progress to next level" />
        {!due && p.collected.length < animals.length && <p className="muted">Next checkpoint in {toCheckpoint} {toCheckpoint === 1 ? 'animal' : 'animals'}.</p>}
      </section>

      {devTools && <button className="test-tool" onClick={skipDay}>Test tool: jump to tomorrow</button>}
    </div>
  );
}
