import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SearchScreen from '../../screens/SearchScreen';
import RecipeDetailScreen from '../../screens/RecipeDetailScreen';

const Stack = createNativeStackNavigator();

export default function SearchStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="Search" 
        component={SearchScreen}
        options={{
          title: 'Search Recipes',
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