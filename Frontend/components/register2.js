import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Image,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const GoalSelectionPage = ({ navigation }) => {
  const [selectedGoal, setSelectedGoal] = useState(null);
  const [hasAllergies, setHasAllergies] = useState(false);
  const [selectedAllergies, setSelectedAllergies] = useState([]);

  const handleGoalSelection = (goal) => {
    setSelectedGoal(goal);
  };

  const toggleAllergy = (allergy) => {
    setSelectedAllergies((prevAllergies) =>
      prevAllergies.includes(allergy)
        ? prevAllergies.filter((item) => item !== allergy)
        : [...prevAllergies, allergy]
    );
  };

  const handleNextPress = () => {
    navigation.navigate('DiabetesSelectionPage');
  };

  const goals = [
    { id: 1, title: 'Lose weight', icon: require('../assets/banana.png') },
    { id: 2, title: 'Gain weight', icon: require('../assets/dumbbell.png') },
    { id: 3, title: 'Stay healthy', icon: require('../assets/trophy.png') },
  ];

  const allergies = ['Gluten', 'Lactose', 'Nuts'];

  const handleBackPress = () => {
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Navigation Section */}
      <View style={styles.headerContainer}>
        <TouchableOpacity style={styles.navButton1} onPress={handleBackPress}>
          <Text style={styles.navButtonText1}>←</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navButton}>
          <Text style={styles.navButtonText}>Skip</Text>
        </TouchableOpacity>
      </View>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Question Section */}
        <View style={styles.questionContainer}>
          <Text style={styles.stepText}>2 / 3</Text>
          <Text style={styles.questionText}>
            What is your <Text style={styles.highlight}>goal?</Text>
          </Text>
          <Text style={styles.subtitle}>
            We will use this data to give you a better diet type for you
          </Text>
        </View>

        {/* Goal Options */}
        <View style={styles.goalsContainer}>
          {goals.map((goal) => (
            <TouchableOpacity
              key={goal.id}
              style={[
                styles.goalItem,
                selectedGoal === goal.id && styles.selectedGoal,
              ]}
              onPress={() => handleGoalSelection(goal.id)}>
              <Text style={styles.goalText}>{goal.title}</Text>
              <Image source={goal.icon} style={styles.goalIcon} />
            </TouchableOpacity>
          ))}
        </View>

        {/* Allergies Question */}
        <View style={styles.allergiesContainer}>
          <Text style={styles.questionText}>Do you have any allergies?</Text>
          <View style={styles.allergiesButtonsContainer}>
            <TouchableOpacity
              style={[
                styles.allergyOption,
                hasAllergies === true && styles.selectedAllergyOption,
              ]}
              onPress={() => setHasAllergies(true)}>
              <Text
                style={[
                  styles.allergyOptionText,
                  hasAllergies === true && styles.selectedAllergyOptionText,
                ]}>
                Yes
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.allergyOption,
                hasAllergies === false && styles.selectedAllergyOption,
              ]}
              onPress={() => {
                setHasAllergies(false);
                setSelectedAllergies([]);
              }}>
              <Text
                style={[
                  styles.allergyOptionText,
                  hasAllergies === false && styles.selectedAllergyOptionText,
                ]}>
                No
              </Text>
            </TouchableOpacity>
          </View>

          {hasAllergies && (
            <View style={styles.allergiesList}>
              {allergies.map((allergy) => (
                <TouchableOpacity
                  key={allergy}
                  style={[
                    styles.allergyItem,
                    selectedAllergies.includes(allergy) &&
                      styles.selectedAllergyItem,
                  ]}
                  onPress={() => toggleAllergy(allergy)}>
                  <Text
                    style={[
                      styles.allergyText,
                      selectedAllergies.includes(allergy) &&
                        styles.selectedAllergyText,
                    ]}>
                    {allergy}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>
      </ScrollView>
      {/* Next Button */}
      <TouchableOpacity style={styles.nextButton} onPress={handleNextPress}>
        <Text style={styles.nextButtonText}>{'>'}</Text>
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
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  navButton: {
    padding: 10,
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
  },
  navButton1: {
    padding: 1,
    backgroundColor: '#f9f9f9',
    borderRadius: 50,
    width: 60,
    height: 60,
    alignItems: 'center',
  },
  navButtonText: {
    fontSize: 16,
    color: '#888',
    fontWeight: 'bold',
  },
  navButtonText1: {
    fontSize: 30,
    color: '#888',
    fontWeight: 'bold',
  },
  questionContainer: {
    marginTop: 20,
    alignItems: 'center',
  },
  stepText: {
    fontSize: 16,
    color: '#888',
    marginBottom: 5,
  },
  questionText: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  highlight: {
    color: '#4ADE80',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginTop: 8,
  },
  goalsContainer: {
    marginTop: 20,
  },
  goalItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    marginBottom: 10,
    backgroundColor: '#f9f9f9',
  },
  selectedGoal: {
    backgroundColor: '#E8F5FF',
    borderColor: '#007AFF',
  },
  goalIcon: {
    width: 40,
    height: 40,
    marginLeft: 190,
  },
  goalText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
  },
  allergiesContainer: {
    marginTop: 20,
  },
  allergiesButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  allergyOption: {
    flex: 1,
    padding: 15,
    marginHorizontal: 5,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    alignItems: 'center',
    backgroundColor: '#f9f9f9',
  },
  selectedAllergyOption: {
    borderColor: '#4ADE80',
    backgroundColor: '#e8fce8',
  },
  allergyOptionText: {
    fontSize: 16,
    color: '#666',
  },
  selectedAllergyOptionText: {
    color: '#4ADE80',
    fontWeight: 'bold',
  },
  allergiesList: {
    marginTop: 10,
  },
  allergyItem: {
    padding: 15,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    marginBottom: 10,
    backgroundColor: '#f9f9f9',
  },
  selectedAllergyItem: {
    backgroundColor: '#FFE8E8',
    borderColor: '#FF6B6B',
  },
  allergyText: {
    fontSize: 16,
    color: '#333',
  },
  selectedAllergyText: {
    color: '#FF6B6B',
    fontWeight: 'bold',
  },
  nextButton: {
    position: 'absolute',
    bottom: 30,
    alignSelf: 'center',
    backgroundColor: '#4ADE80',
    borderRadius: 50,
    width: 60,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
  },
  nextButtonText: {
    fontSize: 24,
    color: '#fff',
    fontWeight: 'bold',
  },
  scrollContent: {
    paddingBottom: 100, // Prevent content from overlapping with bottom navigation
  },
});

export default GoalSelectionPage;
