import { createNativeStackNavigator } from '@react-navigation/native-stack';
import FavoritesScreen from '../../screens/FavoritesScreen';
import RecipeDetailScreen from '../../screens/RecipeDetailScreen';

const Stack = createNativeStackNavigator();

export default function FavoritesStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="Favorites" 
        component={FavoritesScreen}
        options={{
          title: 'Favorites',
          headerStyle: { backgroundColor: '#FF6B6B' },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      />
      <Stack.Screen 
        name="RecipeDetail" 
        component={RecipeDetailScreen}
        options={({ route }) => ({ 
          title: route.params?.title || 'Recipe Details',
          headerStyle: { backgroundColor: '#FF6B6B' },
          headerTintColor: '#fff',
        })}
      />
    </Stack.Navigator>
  );
} 