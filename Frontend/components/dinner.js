import React from 'react';
import { StyleSheet, View, Text, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons'; // Ensure you have @expo/vector-icons installed
import { useNavigation } from '@react-navigation/native';

const DinnerPage = () => {
  const navigation = useNavigation();

  const dinnerItems = [
    { id: '1', name: 'Grilled Salmon & Asparagus', calories: '450 kcal' },
    { id: '2', name: 'Lentil Soup & Salad', calories: '300 kcal' },
    { id: '3', name: 'Beef Stir-Fry & Rice', calories: '500 kcal' },
    { id: '4', name: 'Pasta with Marinara Sauce', calories: '400 kcal' },
    { id: '5', name: 'Vegetable Curry & Naan', calories: '480 kcal' },
  ];

  const renderItem = ({ item }) => (
    <View style={styles.mealItem}>
      <Text style={styles.mealName}>{item.name}</Text>
      <Text style={styles.mealCalories}>{item.calories}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <Text style={styles.headerTitle}>Dinner</Text>

      {/* Meal Suggestions */}
      <FlatList
        data={dinnerItems}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />

      {/* Home Button */}
      <TouchableOpacity
        style={styles.homeButton}
        onPress={() => navigation.navigate('HomePage')}
      >
        <Ionicons name="home" size={28} color="#fff" />
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginTop: 20,
    marginBottom: 20,
  },
  listContainer: {
    paddingBottom: 100,
  },
  mealItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 25,
    marginBottom: 15,
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  mealName: {
    fontSize: 18,
    fontWeight: '500',
    color: '#333',
  },
  mealCalories: {
    fontSize: 16,
    color: '#888',
  },
  homeButton: {
    position: 'absolute',
    bottom: 30,
    alignSelf: 'center',
    backgroundColor: '#4ADE80',
    borderRadius: 50,
    width: 60,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
});

export default DinnerPage;
