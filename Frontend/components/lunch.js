import React from 'react';
import { StyleSheet, View, Text, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons'; // Ensure you have @expo/vector-icons installed
import { useNavigation } from '@react-navigation/native';

const LunchPage = () => {
  const navigation = useNavigation();
  
  const lunchItems = [
    { id: '1', name: 'Grilled Chicken Salad', calories: '350 kcal' },
    { id: '2', name: 'Quinoa & Roasted Veggies', calories: '400 kcal' },
    { id: '3', name: 'Turkey Sandwich', calories: '300 kcal' },
    { id: '4', name: 'Brown Rice & Stir-Fry', calories: '450 kcal' },
    { id: '5', name: 'Soup & Whole-Grain Bread', calories: '320 kcal' },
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
      <Text style={styles.headerTitle}>Lunch</Text>

      {/* Meal Suggestions */}
      <FlatList
        data={lunchItems}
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

export default LunchPage;
