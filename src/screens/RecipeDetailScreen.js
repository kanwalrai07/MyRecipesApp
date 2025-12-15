import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function RecipeDetailScreen({ route, navigation }) {
  const { recipe } = route.params;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={{ uri: recipe.image }} style={styles.image} />
      <View style={styles.headerRow}>
        <Text style={styles.title}>{recipe.title}</Text>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={28} color="#FF6B6B" />
        </TouchableOpacity>
      </View>
      <Text style={styles.sectionTitle}>Ingredients</Text>
      {recipe.ingredients.map((item, idx) => (
        <Text key={idx} style={styles.ingredient}>• {item}</Text>
      ))}
      <Text style={styles.sectionTitle}>Instructions</Text>
      {recipe.instructions.map((step, idx) => (
        <Text key={idx} style={styles.step}>{idx + 1}. {step}</Text>
      ))}
      <View style={styles.metaRow}>
        <Text style={styles.meta}>Prep: {recipe.prepTime}</Text>
        <Text style={styles.meta}>Difficulty: {recipe.difficulty}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#fff',
  },
  image: {
    width: '100%',
    height: 220,
    borderRadius: 12,
    marginBottom: 16,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    flex: 1,
    marginRight: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 16,
    marginBottom: 8,
  },
  ingredient: {
    fontSize: 15,
    marginLeft: 8,
    marginBottom: 2,
  },
  step: {
    fontSize: 15,
    marginLeft: 8,
    marginBottom: 2,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 18,
  },
  meta: {
    fontSize: 14,
    color: '#666',
  },
}); 