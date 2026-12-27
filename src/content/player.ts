import type { L } from './types';

/**
 * What Giovanni plays away from QA work, in three lines at the end of the home page. Nothing here is a
 * tested title: those are in projects.ts.
 */
export const gaming: { title: L; items: L<string[]> }[] = [
  {
    title: { en: 'Playing now', pt: 'Jogando agora' },
    items: {
      en: ['Path of Exile 2', 'The Witcher 3', 'Pokémon GO', 'Clash Royale'],
      pt: ['Path of Exile 2', 'The Witcher 3', 'Pokémon GO', 'Clash Royale'],
    },
  },
  {
    title: { en: 'Favorites', pt: 'Favoritos' },
    items: {
      en: ['Donkey Kong Country', 'Super Mario 64', 'GTA San Andreas', 'Gran Turismo 2', 'Celeste'],
      pt: ['Donkey Kong Country', 'Super Mario 64', 'GTA San Andreas', 'Gran Turismo 2', 'Celeste'],
    },
  },
  {
    title: { en: 'Platforms I have played on', pt: 'Plataformas em que já joguei' },
    items: {
      en: ['PC', 'mobile', 'PlayStation', 'Xbox 360', 'Nintendo consoles'],
      pt: ['PC', 'celular', 'PlayStation', 'Xbox 360', 'consoles Nintendo'],
    },
  },
];
