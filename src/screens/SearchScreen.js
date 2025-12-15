import React, { useState } from 'react';
import { View, TextInput, FlatList, StyleSheet, Text } from 'react-native';
import recipesData from '../data/recipes.json';
import RecipeCard from '../components/RecipeCard';

export default function SearchScreen({ navigation }) {
  const [search, setSearch] = useState('');
  const [favorites, setFavorites] = useState([]);

  const filtered = recipesData.recipes.filter(r =>
    r.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={{ flex: 1 }}>
      <TextInput
        style={styles.input}
        placeholder="Search recipes..."
        value={search}
        onChangeText={setSearch}
      />
      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <RecipeCard
            recipe={item}
            onPress={() => navigation.navigate('RecipeDetail', { recipe: item, title: item.title })}
            isFavorite={favorites.includes(item.id)}
            onToggleFavorite={() => {}}
          />
        )}
        ListEmptyComponent={<Text style={styles.empty}>No recipes found.</Text>}
        contentContainerStyle={{ paddingVertical: 8 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    margin: 16,
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#f2f2f2',
    fontSize: 16,
  },
  empty: {
    textAlign: 'center',
    color: '#888',
    marginTop: 32,
    fontSize: 16,
  },
}); 