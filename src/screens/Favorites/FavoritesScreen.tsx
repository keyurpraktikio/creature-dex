import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import AppText from '../../components/atoms/AppText';
import PokemonCard from '../../components/organisms/PokemonCard';
import { fetchPokemonDetails } from '../../services/pokemonApi';
import type { RootStackParamList } from '../../navigation/navigation.types';
import { useFavorites } from '../../context/FavoritesContext';
import type { PokemonDetails } from '../../types/pokemon';

type Props = NativeStackScreenProps<RootStackParamList, 'Favorites'>;

function FavoritesScreen({ navigation }: Props) {
  const { favorites, isFavorite, toggleFavorite } = useFavorites();
  const [details, setDetails] = useState<Record<string, PokemonDetails>>({});

  useEffect(() => {
    let active = true;
    Promise.all(favorites.map(async pokemon => [pokemon.url, await fetchPokemonDetails(pokemon.url)] as const))
      .then(items => { if (active) setDetails(Object.fromEntries(items)); })
      .catch(() => undefined);
    return () => { active = false; };
  }, [favorites]);

  if (!favorites.length) return <View style={styles.empty}><AppText style={styles.title}>No favourites yet</AppText><AppText>Add Pokémon from the Pokédex to see them here.</AppText></View>;

  return <FlatList contentContainerStyle={styles.list} data={favorites} numColumns={2} keyExtractor={item => item.url} columnWrapperStyle={styles.row} renderItem={({ item }) => {
    const info = details[item.url];
    return <View style={styles.card}><PokemonCard pokemon={item} onPress={() => navigation.navigate('Details', { pokemon: item })} isFavorite={isFavorite(item)} onToggleFavorite={() => toggleFavorite(item)} /><AppText style={styles.meta}>{info ? `#${info.id} • ${info.types.map(type => type.type.name).join(' / ')}` : 'Loading details…'}</AppText></View>;
  }} ListEmptyComponent={<ActivityIndicator />} />;
}

const styles = StyleSheet.create({ empty: { alignItems: 'center', flex: 1, justifyContent: 'center', padding: 24 }, title: { fontSize: 22, fontWeight: '700', marginBottom: 8 }, list: { padding: 10 }, row: { justifyContent: 'space-between' }, card: { flex: 1, marginHorizontal: 6, marginVertical: 6 }, meta: { color: '#4b5563', fontSize: 13, marginTop: 4, textAlign: 'center', textTransform: 'capitalize' }, });

export default FavoritesScreen;
