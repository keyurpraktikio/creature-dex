import { createNativeStackNavigator } from '@react-navigation/native-stack';

import DetailsScreen from '../screens/Details/DetailsScreen';
import HomeScreen from '../screens/Home/HomeScreen';
import FavoritesScreen from '../screens/Favorites/FavoritesScreen';
import type { RootStackParamList } from './navigation.types';

const Stack = createNativeStackNavigator<RootStackParamList>();

function RootNavigator() {
  return (
    <Stack.Navigator initialRouteName="Home">
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Details" component={DetailsScreen} />
      <Stack.Screen name="Favorites" component={FavoritesScreen} options={{ title: 'Favourites' }} />
    </Stack.Navigator>
  );
}

export default RootNavigator;
