import { useLayoutEffect } from 'react';
import { SeasonScene } from './components/SeasonScene';
import { Icon } from './components/ui';
import { missionById } from './data/missions';
import { liveStreak } from './lib/progress';
import { go, useRoute, type Screen } from './lib/router';
import { seasonOf, seasons, showSeason } from './lib/season';
import { devTools, StoreProvider, useStore } from './lib/store';
import { Challenge } from './screens/Challenge';
import { AnimalPage, Collection } from './screens/Collection';
import { FieldLog } from './screens/FieldLog';
import { Lesson } from './screens/Lesson';
import { Mission } from './screens/Mission';
import { ProgressScreen } from './screens/ProgressScreen';
import { ReadMore } from './screens/ReadMore';
import { Safety } from './screens/Safety';
import { Today } from './screens/Today';

const tabs: { screen: Screen; name: string }[] = [
  { screen: 'today', name: 'Today' }, { screen: 'collection', name: 'Collection' }, { screen: 'log', name: 'Field log' }, { screen: 'progress', name: 'Progress' },
];

// For testing: add ?season=fall to the address to preview a season.
const asked = devTools ? new URLSearchParams(location.search).get('season') : null;
const preview = seasons.find((s) => s === asked);

function Shell() {
  const { screen, id } = useRoute();
  const { progress, today, saved } = useStore();
  const focused = screen === 'lesson' || screen === 'checkpoint' || screen === 'practice' || screen === 'mission' || screen === 'safety' || screen === 'read'; // no tabs while learning
  const streak = liveStreak(progress, today);
  const season = preview ?? seasonOf(today);
  useLayoutEffect(() => showSeason(season), [season]); // before the first paint, so colors don't flash
  return (
    <div className={`app ${focused ? 'focused' : ''}`}>
      <SeasonScene season={season} />
      {!focused && (
        <header>
          <button className="brand" onClick={() => go('today')}>Wild<span>Dex</span></button>
          <div className="pills">
            <span className="pill flame"><Icon name="flame" solid size={17} /><b>{streak}</b><span className="hidden">day streak</span></span>
            <span className="pill bolt"><Icon name="bolt" solid size={17} /><b>{progress.xp}</b><span className="hidden">XP</span></span>
          </div>
        </header>
      )}
      {!saved && <p className="warning" role="alert">This browser is blocking storage, so progress will be lost when you close the app.</p>}
      <main>
        {screen === 'today' && <Today />}
        {screen === 'collection' && <Collection />}
        {screen === 'animal' && <AnimalPage key={id} id={id} />}
        {screen === 'read' && <ReadMore key={id} id={id} />}
        {screen === 'log' && <FieldLog key={id} id={id} />}
        {screen === 'progress' && <ProgressScreen />}
        {screen === 'safety' && <Safety id={id} />}
        {/* The mission stays in place behind the safety screen, so the player returns to the same card or answer. */}
        {(screen === 'mission' || (screen === 'safety' && missionById(id))) && <Mission key={id} id={id} away={screen === 'safety'} />}
        {screen === 'lesson' && <Lesson key={id} id={id} />}
        {(screen === 'checkpoint' || screen === 'practice') && <Challenge key={screen} kind={screen} />}
      </main>
      {!focused && (
        <nav aria-label="Main"><div>
          {tabs.map((t) => { const on = t.screen === screen || (screen === 'animal' && t.screen === 'collection'); return (
            <button key={t.screen} aria-current={on ? 'page' : undefined} onClick={() => go(t.screen)}><Icon name={t.screen as 'today'} />{t.name}</button>); })}
        </div></nav>
      )}
    </div>
  );
}
export default function App() { return <StoreProvider><Shell /></StoreProvider>; }
