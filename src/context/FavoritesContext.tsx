import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

import type { Pokemon } from '../types/pokemon';

type FavoritesContextValue = {
  favorites: Pokemon[];
  isFavorite: (pokemon: Pokemon) => boolean;
  toggleFavorite: (pokemon: Pokemon) => void;
};

const FavoritesContext = createContext<FavoritesContextValue | undefined>(undefined);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<Pokemon[]>([]);

  const value = useMemo(() => ({
    favorites,
    isFavorite: (pokemon: Pokemon) => favorites.some(item => item.url === pokemon.url),
    toggleFavorite: (pokemon: Pokemon) => {
      setFavorites(current => current.some(item => item.url === pokemon.url)
        ? current.filter(item => item.url !== pokemon.url)
        : [...current, pokemon]);
    },
  }), [favorites]);

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) throw new Error('useFavorites must be used inside FavoritesProvider');
  return context;
}
