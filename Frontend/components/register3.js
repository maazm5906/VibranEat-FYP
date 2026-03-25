import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const DiabetesSelectionPage = ({ navigation }) => {
  const [isDiabetic, setIsDiabetic] = useState(null);
  const [diabeticRange, setDiabeticRange] = useState('');

  const handleDiabetesSelection = (diabeticStatus) => {
    setIsDiabetic(diabeticStatus);
    if (!diabeticStatus) {
      setDiabeticRange('');
    }
  };

  const handleBackPress = () => {
    navigation.goBack();
  };

  const handleNextPress = () => {
    navigation.navigate('SignInPage');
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

      {/* Question Section */}
      <View style={styles.questionContainer}>
        <Text style={styles.stepText}>3 / 3</Text>
        <Text style={styles.questionText}>Are you <Text style={styles.highlight}>diabetic?</Text></Text>
      </View>

      {/* Diabetes Selection Buttons */}
      <View style={styles.diabetesButtonsContainer}>
        <TouchableOpacity
          style={[
            styles.diabetesOption,
            isDiabetic === true && styles.selectedDiabetesOption,
          ]}
          onPress={() => handleDiabetesSelection(true)}
        >
          <Text
            style={[
              styles.diabetesOptionText,
              isDiabetic === true && styles.selectedDiabetesOptionText,
            ]}
          >
            Yes
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.diabetesOption,
            isDiabetic === false && styles.selectedDiabetesOption,
          ]}
          onPress={() => handleDiabetesSelection(false)}
        >
          <Text
            style={[
              styles.diabetesOptionText,
              isDiabetic === false && styles.selectedDiabetesOptionText,
            ]}
          >
            No
          </Text>
        </TouchableOpacity>
      </View>

      {/* Diabetic Range Input */}
      {isDiabetic && (
        <View style={styles.diabeticRangeContainer}>
          <Text style={styles.rangeQuestionText}>What is your normal diabetic range?</Text>
          <TextInput
            style={styles.rangeInput}
            placeholder="Enter your range (e.g., 70-130 mg/dL)"
            value={diabeticRange}
            onChangeText={setDiabeticRange}
          />
        </View>
      )}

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
  diabetesButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  diabetesOption: {
    flex: 1,
    padding: 15,
    marginHorizontal: 5,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    alignItems: 'center',
    backgroundColor: '#f9f9f9',
  },
  selectedDiabetesOption: {
    borderColor: '#4ADE80',
    backgroundColor: '#e8fce8',
  },
  diabetesOptionText: {
    fontSize: 16,
    color: '#666',
  },
  selectedDiabetesOptionText: {
    color: '#4ADE80',
    fontWeight: 'bold',
  },
  diabeticRangeContainer: {
    marginTop: 20,
  },
  rangeQuestionText: {
    fontSize: 16,
    color: '#333',
    marginBottom: 10,
  },
  rangeInput: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    padding: 10,
    backgroundColor: '#f9f9f9',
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
});

export default DiabetesSelectionPage;
