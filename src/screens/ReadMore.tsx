import { IdeaDeck } from '../components/Ideas';
import { Icon, Title } from '../components/ui';
import { animalById } from '../data/animals';
import { summaryFor } from '../data/summaries';
import { summaryIdeas } from '../lib/ideas';
import { go } from '../lib/router';
import { useStore } from '../lib/store';
import { NotCollected } from './Collection';

/** The longer summary of a collected animal. It gives no XP and saves nothing. */
export function ReadMore({ id }: { id: string }) {
  const { progress: p } = useStore();
  const a = animalById(id);
  const summary = summaryFor(id);
  if (!a || !summary || !p.collected.includes(id)) return <NotCollected />;
  const leave = () => go('animal', id);
  return (
    <div className="stack">
      <div className="topline"><button className="round" aria-label={`Back to ${a.name}`} onClick={leave}><Icon name="back" /></button><Title quiet>{a.name}</Title></div>
      <IdeaDeck ideas={summaryIdeas(summary)} end="Done" onEnd={leave}>
        {summary.review === 'NEEDS REVIEW' && <p className="muted">Draft. Some of this is not checked against sources yet.</p>}
      </IdeaDeck>
    </div>
  );
}
