export const getArtworkUrl = (pokemonUrl: string) => {
  const idFromUrl = pokemonUrl.split('/').filter(Boolean).pop();

  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${idFromUrl}.png`;
};
