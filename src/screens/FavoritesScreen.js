import React, { useState } from 'react';
import { View, FlatList, StyleSheet, Text } from 'react-native';
import RecipeCard from '../components/RecipeCard';
import recipesData from '../data/recipes.json';

export default function FavoritesScreen({ navigation }) {
  // Placeholder: no real favorites logic yet
  const [favorites, setFavorites] = useState([]); // Should be loaded from AsyncStorage

  const favoriteRecipes = recipesData.recipes.filter(r => favorites.includes(r.id));

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={favoriteRecipes}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <RecipeCard
            recipe={item}
            onPress={() => navigation.navigate('RecipeDetail', { recipe: item, title: item.title })}
            isFavorite={true}
            onToggleFavorite={() => {}}
          />
        )}
        ListEmptyComponent={<Text style={styles.empty}>No favorites yet.</Text>}
        contentContainerStyle={{ paddingVertical: 8 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  empty: {
    textAlign: 'center',
    color: '#888',
    marginTop: 32,
    fontSize: 16,
  },
}); 