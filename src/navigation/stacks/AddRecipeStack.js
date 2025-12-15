import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AddRecipeScreen from '../../screens/AddRecipeScreen';

const Stack = createNativeStackNavigator();

export default function AddRecipeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="AddRecipe" 
        component={AddRecipeScreen}
        options={{
          title: 'Add Recipe',
          headerStyle: { backgroundColor: '#FF6B6B' },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      />
    </Stack.Navigator>
  );
} 