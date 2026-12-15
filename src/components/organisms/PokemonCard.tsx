import { Pressable, StyleSheet, View } from 'react-native';

import AppImage from '../atoms/AppImage';
import AppText from '../atoms/AppText';
import { getArtworkUrl } from '../../utils/imageHelpers';
import type { Pokemon } from '../../types/pokemon';

type PokemonCardProps = {
  pokemon: Pokemon;
  onPress: () => void;
  isFavorite?: boolean;
  onToggleFavorite?: () => void;
};

function PokemonCard({ pokemon, onPress, isFavorite = false, onToggleFavorite }: PokemonCardProps) {
  return (
    <Pressable
      style={styles.item}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`View details for ${pokemon.name}`}>
      <View style={styles.artworkContainer}>
        <AppImage source={{ uri: getArtworkUrl(pokemon.url) }} style={styles.artwork} resizeMode="contain" />
        {onToggleFavorite && <Pressable style={styles.favorite} onPress={onToggleFavorite} accessibilityRole="button" accessibilityLabel={`${isFavorite ? 'Remove' : 'Add'} ${pokemon.name} ${isFavorite ? 'from' : 'to'} favourites`}><AppText style={styles.favoriteText}>{isFavorite ? '♥' : '♡'}</AppText></Pressable>}
      </View>
      <AppText style={styles.name}>{pokemon.name}</AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  item: {
    borderColor: '#d1d5db', borderRadius: 8, borderWidth: 1, flex: 1,
    marginHorizontal: 6, marginVertical: 6, overflow: 'hidden', aspectRatio: 1,
  },
  artwork: { height: '100%', width: '100%' },
  artworkContainer: { flex: 1 },
  name: {
    backgroundColor: 'rgba(0, 0, 0, 0.6)', bottom: 0, color: '#ffffff',
    fontSize: 18, left: 0, padding: 10, position: 'absolute', right: 0,
  },
  favorite: { backgroundColor: 'rgba(255, 255, 255, 0.9)', borderRadius: 18, padding: 4, position: 'absolute', right: 8, top: 8 },
  favoriteText: { color: '#dc2626', fontSize: 24, lineHeight: 26 },
});

export default PokemonCard;
