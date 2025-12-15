import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import HomeStack from './stacks/HomeStack';
import SearchStack from './stacks/SearchStack';
import FavoritesStack from './stacks/FavoritesStack';
import AddRecipeStack from './stacks/AddRecipeStack';

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'HomeStack') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'SearchStack') {
            iconName = focused ? 'search' : 'search-outline';
          } else if (route.name === 'FavoritesStack') {
            iconName = focused ? 'heart' : 'heart-outline';
          } else if (route.name === 'AddRecipeStack') {
            iconName = focused ? 'add-circle' : 'add-circle-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#FF6B6B',
        tabBarInactiveTintColor: 'gray',
      })}
    >
      <Tab.Screen 
        name="HomeStack" 
        component={HomeStack}
        options={{ headerShown: false, title: 'Home' }}
      />
      <Tab.Screen 
        name="SearchStack" 
        component={SearchStack}
        options={{ headerShown: false, title: 'Search' }}
      />
      <Tab.Screen 
        name="FavoritesStack" 
        component={FavoritesStack}
        options={{ headerShown: false, title: 'Favorites' }}
      />
      <Tab.Screen 
        name="AddRecipeStack" 
        component={AddRecipeStack}
        options={{ headerShown: false, title: 'Add Recipe' }}
      />
    </Tab.Navigator>
  );
} 