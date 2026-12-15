import type { PokemonDetails, PokemonResponse } from '../types/pokemon';

export const POKEMON_LIMIT = 20;
export const FIRST_PAGE_URL = `https://pokeapi.co/api/v2/pokemon?limit=${POKEMON_LIMIT}`;

export const fetchPokemonPage = async (url: string) => {
  const response = await fetch(url);
  return (await response.json()) as PokemonResponse;
};

export const fetchPokemonDetails = async (url: string) => {
  const response = await fetch(url);
  if (!response.ok) throw new Error('Unable to load Pokémon details');
  return (await response.json()) as PokemonDetails;
};
