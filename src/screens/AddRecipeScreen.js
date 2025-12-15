import React from 'react';
import { View, Text, TextInput, StyleSheet, ScrollView, Button } from 'react-native';

export default function AddRecipeScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.label}>Title</Text>
      <TextInput style={styles.input} placeholder="Recipe title" />
      <Text style={styles.label}>Image URL</Text>
      <TextInput style={styles.input} placeholder="Image URL" />
      <Text style={styles.label}>Ingredients</Text>
      <TextInput style={styles.input} placeholder="Ingredients (comma separated)" multiline />
      <Text style={styles.label}>Steps</Text>
      <TextInput style={styles.input} placeholder="Steps (comma separated)" multiline />
      <Text style={styles.label}>Prep Time</Text>
      <TextInput style={styles.input} placeholder="e.g. 30 mins" />
      <Text style={styles.label}>Difficulty</Text>
      <TextInput style={styles.input} placeholder="Easy, Medium, Hard" />
      <View style={{ marginTop: 24 }}>
        <Button title="Add Recipe" color="#FF6B6B" onPress={() => {}} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#fff',
  },
  label: {
    fontWeight: 'bold',
    marginTop: 12,
    marginBottom: 4,
    fontSize: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 8,
    padding: 10,
    fontSize: 15,
    backgroundColor: '#f9f9f9',
    marginBottom: 8,
  },
}); 