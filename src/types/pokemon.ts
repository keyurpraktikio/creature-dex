export type Pokemon = {
  name: string;
  url: string;
};

export type PokemonResponse = {
  next: string | null;
  results: Pokemon[];
};

export type PokemonDetails = {
  id: number; name: string; height: number; weight: number;
  types: Array<{ slot: number; type: { name: string } }>;
  abilities: Array<{ ability: { name: string }; is_hidden: boolean; slot: number }>;
  stats: Array<{ base_stat: number; stat: { name: string } }>;
  sprites: { front_default: string | null; other?: { 'official-artwork'?: { front_default: string | null } } };
};
