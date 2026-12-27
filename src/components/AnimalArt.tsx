import { photos } from '../data/photos';
import type { Animal } from '../lib/types';

/** The animal's photo. Pass `decorative` where its name is right beside it, so screen readers don't hear it twice. */
export const AnimalArt = ({ animal, decorative = false }: { animal: Animal; decorative?: boolean }) => (
  <img className="art" src={photos[animal.id].src} alt={decorative ? '' : photos[animal.id].alt} width={750} height={500} />
);
