import { useEffect, useState } from 'react';
import { Button, FlatList, StyleSheet, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import Loader from '../../components/atoms/Loader';
import PokemonCard from '../../components/organisms/PokemonCard';
import { fetchPokemonPage, FIRST_PAGE_URL } from '../../services/pokemonApi';
import type { RootStackParamList } from '../../navigation/navigation.types';
import type { Pokemon } from '../../types/pokemon';
import { useFavorites } from '../../context/FavoritesContext';

type HomeScreenProps = NativeStackScreenProps<RootStackParamList, 'Home'>;

function HomeScreen({ navigation }: HomeScreenProps) {
  const [pokemon, setPokemon] = useState<Pokemon[]>([]);
  const [nextPageUrl, setNextPageUrl] = useState<string | null>(FIRST_PAGE_URL);
  const [isLoading, setIsLoading] = useState(false);
  const { isFavorite, toggleFavorite } = useFavorites();

  // eslint-disable-next-line react/no-unstable-nested-components
  useEffect(() => { navigation.setOptions({ headerRight: () => <Button title="Favourites" onPress={() => navigation.navigate('Favorites')} /> }); }, [navigation]);

  useEffect(() => {
    const loadFirstPage = async () => {
      setIsLoading(true);
      try {
        const data = await fetchPokemonPage(FIRST_PAGE_URL);
        setPokemon(data.results);
        setNextPageUrl(data.next);
      } finally { setIsLoading(false); }
    };
    loadFirstPage();
  }, []);

  const loadNextPage = async () => {
    if (!nextPageUrl || isLoading) return;
    setIsLoading(true);
    try {
      const data = await fetchPokemonPage(nextPageUrl);
      setPokemon(currentPokemon => [...currentPokemon, ...data.results]);
      setNextPageUrl(data.next);
    } finally { setIsLoading(false); }
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={pokemon}
        numColumns={2}
        keyExtractor={item => item.url}
        renderItem={({ item }) => (
          <PokemonCard pokemon={item} onPress={() => navigation.navigate('Details', { pokemon: item })} isFavorite={isFavorite(item)} onToggleFavorite={() => toggleFavorite(item)} />
        )}
        columnWrapperStyle={styles.row}
        onEndReached={loadNextPage}
        onEndReachedThreshold={0.5}
        ListFooterComponent={nextPageUrl && isLoading ? <Loader style={styles.loader} /> : undefined}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  row: { justifyContent: 'space-between' },
  loader: { paddingVertical: 16 },
});

export default HomeScreen;
