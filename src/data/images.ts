import type { ImageMetadata } from 'astro';
import type { Photo } from './pages.ts';

const people = import.meta.glob<ImageMetadata>('../assets/people/*.png', { eager: true, import: 'default' });
const places = import.meta.glob<ImageMetadata>('../assets/photos/*.webp', { eager: true, import: 'default' });

const pick = (files: Record<string, ImageMetadata>, path: string): ImageMetadata => {
  const file = files[path];
  if (!file) throw new Error(`Missing picture ${path}`);
  return file;
};

/** Portrait of a doctor or psychologist, by its name in src/config/doctors.ts. */
export const portrait = (name: string): ImageMetadata => pick(people, `../assets/people/${name}.png`);

/** Real photo of the LB Nagar hospital. */
export const place = (name: Photo): ImageMetadata => pick(places, `../assets/photos/${name}.webp`);

export const placeAlt: Record<Photo, string> = {
  'waiting-hall': 'Reception and waiting hall at Bharosa, LB Nagar',
  'consultation-room': 'Consultation room at Bharosa, LB Nagar',
  ward: 'Inpatient ward at Bharosa, LB Nagar',
};
