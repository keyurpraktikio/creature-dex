import type { Pokemon } from '../types/pokemon';

export type RootStackParamList = {
  Home: undefined;
  Details: { pokemon: Pokemon };
  Favorites: undefined;
};
