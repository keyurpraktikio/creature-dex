import { useEffect, useState } from 'react';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import AppImage from '../../components/atoms/AppImage';
import AppText from '../../components/atoms/AppText';
import { fetchPokemonDetails } from '../../services/pokemonApi';
import type { RootStackParamList } from '../../navigation/navigation.types';
import type { PokemonDetails } from '../../types/pokemon';
import { useFavorites } from '../../context/FavoritesContext';

type DetailsScreenProps = NativeStackScreenProps<RootStackParamList, 'Details'>;

function DetailsScreen({ navigation, route }: DetailsScreenProps) {
  const { pokemon } = route.params;
  const { isFavorite, toggleFavorite } = useFavorites();
  const [details, setDetails] = useState<PokemonDetails | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const loadDetails = async () => {
      setIsLoading(true);
      setHasError(false);
      try {
        setDetails(await fetchPokemonDetails(pokemon.url));
      } catch {
        setHasError(true);
      } finally {
        setIsLoading(false);
      }
    };
    loadDetails();
  }, [pokemon.url]);

  useEffect(() => {
    const favorite = isFavorite(pokemon);
    navigation.setOptions({
      // eslint-disable-next-line react/no-unstable-nested-components
      headerRight: () => (
        <Pressable
          onPress={() => toggleFavorite(pokemon)}
          accessibilityRole="button"
          accessibilityLabel={`${favorite ? 'Remove' : 'Add'} ${pokemon.name} ${favorite ? 'from' : 'to'} favourites`}>
          <AppText style={styles.favoriteIcon}>{favorite ? '♥' : '♡'}</AppText>
        </Pressable>
      ),
    });
  }, [isFavorite, navigation, pokemon, toggleFavorite]);

  if (isLoading) return <ActivityIndicator style={styles.loader} />;
  if (hasError || !details)
    return (
      <View style={styles.centered}>
        <AppText>Unable to load Pokémon details.</AppText>
      </View>
    );

  const artwork =
    details.sprites.other?.['official-artwork']?.front_default ??
    details.sprites.front_default;
  const importantStats = ['hp', 'attack', 'defense', 'speed', 'special-attack'];
  const stats = details.stats.filter(item =>
    importantStats.includes(item.stat.name),
  );
  const displayName = (value: string) => value.replace('-', ' ');

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <AppImage
        source={{ uri: artwork ?? undefined }}
        style={styles.artwork}
        resizeMode="contain"
      />
      <AppText style={styles.name}>{details.name}</AppText>
      <AppText style={styles.id}>ID: #{details.id}</AppText>
      <View style={styles.section}>
        <AppText style={styles.sectionTitle}>Types</AppText>
        <AppText style={styles.value}>
          {details.types.map(item => item.type.name).join('  •  ')}
        </AppText>
      </View>
      <View style={styles.section}>
        <AppText style={styles.sectionTitle}>Stats</AppText>
        {stats.map(item => (
          <View style={styles.row} key={item.stat.name}>
            <AppText style={styles.label}>
              {displayName(item.stat.name)}
            </AppText>
            <AppText style={styles.value}>{item.base_stat}</AppText>
          </View>
        ))}
      </View>
      <View style={styles.section}>
        <AppText style={styles.sectionTitle}>Abilities</AppText>
        <AppText style={styles.value}>
          {details.abilities
            .map(item => displayName(item.ability.name))
            .join('  •  ')}
        </AppText>
      </View>
      <View style={styles.section}>
        <AppText style={styles.sectionTitle}>Measurements</AppText>
        <View style={styles.row}>
          <AppText style={styles.label}>Height</AppText>
          <AppText style={styles.value}>
            {(details.height / 10).toFixed(1)} m
          </AppText>
        </View>
        <View style={styles.row}>
          <AppText style={styles.label}>Weight</AppText>
          <AppText style={styles.value}>
            {(details.weight / 10).toFixed(1)} kg
          </AppText>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24 },
  centered: { alignItems: 'center', flex: 1, justifyContent: 'center' },
  loader: { flex: 1 },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 8,
    textAlign: 'center',
  },
  artwork: { alignSelf: 'center', height: 280, width: 280 },
  name: {
    fontSize: 26,
    fontWeight: '700',
    marginTop: 8,
    textAlign: 'center',
    textTransform: 'capitalize',
  },
  id: { color: '#6b7280', fontSize: 16, marginTop: 4, textAlign: 'center' },
  section: {
    borderTopColor: '#e5e7eb',
    borderTopWidth: 1,
    marginTop: 24,
    paddingTop: 16,
  },
  sectionTitle: { fontSize: 18, fontWeight: '700', marginBottom: 10 },
  favoriteIcon: { color: '#dc2626', fontSize: 28, paddingHorizontal: 8 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  label: { color: '#4b5563', fontSize: 16, textTransform: 'capitalize' },
  value: { fontSize: 16, fontWeight: '600', textTransform: 'capitalize' },
});

export default DetailsScreen;
