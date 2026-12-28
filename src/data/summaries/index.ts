import { birds } from './birds';
import { firstSeven } from './firstSeven';
import { fish } from './fish';
import { invertebrates } from './invertebrates';
import { mammals } from './mammals';
import { reptilesAmphibians } from './reptilesAmphibians';

/** Kept as separate sets so a test can find an id that appears in two files. */
export const summarySets = [firstSeven, mammals, birds, reptilesAmphibians, fish, invertebrates];

const byId = new Map(summarySets.flatMap((set) => Object.entries(set)));
export const summaryFor = (id: string) => byId.get(id);
