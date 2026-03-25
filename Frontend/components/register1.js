import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const InputDetailsPage = ({ navigation }) => {
  const [form, setForm] = useState({
    name: '',
    age: '',
    height: '',
    weight: '',
    gender: '',
  });

  const handleInputChange = (field, value) => {
    setForm({ ...form, [field]: value });
  };

  const handleBackPress = () => {
    navigation.goBack();
  };

  const handleNextPress = () => {
    navigation.navigate('GoalSelectionPage');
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
        <Text style={styles.stepText}>1 / 3</Text>
        <Text style={styles.questionText}>
          Tell us about <Text style={styles.highlight}>yourself</Text>
        </Text>
        <Text style={styles.subtitle}>
          Fill in the details below to help us create a personalized plan for
          you
        </Text>
      </View>

      {/* Input Fields */}
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your name"
          value={form.name}
          onChangeText={(value) => handleInputChange('name', value)}
        />

        <Text style={styles.label}>Age</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your age"
          keyboardType="numeric"
          value={form.age}
          onChangeText={(value) => handleInputChange('age', value)}
        />

        <Text style={styles.label}>Height (cm)</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your height"
          keyboardType="numeric"
          value={form.height}
          onChangeText={(value) => handleInputChange('height', value)}
        />

        <Text style={styles.label}>Weight (kg)</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your weight"
          keyboardType="numeric"
          value={form.weight}
          onChangeText={(value) => handleInputChange('weight', value)}
        />

        <Text style={styles.label}>Gender</Text>
        <View style={styles.genderContainer}>
          <TouchableOpacity
            style={[
              styles.genderButton,
              form.gender === 'Male' && styles.selectedGenderButton,
            ]}
            onPress={() => handleInputChange('gender', 'Male')}
          >
            <Text
              style={[
                styles.genderText,
                form.gender === 'Male' && styles.selectedGenderText,
              ]}
            >
              Male
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.genderButton,
              form.gender === 'Female' && styles.selectedGenderButton,
            ]}
            onPress={() => handleInputChange('gender', 'Female')}
          >
            <Text
              style={[
                styles.genderText,
                form.gender === 'Female' && styles.selectedGenderText,
              ]}
            >
              Female
            </Text>
          </TouchableOpacity>
        </View>
      </View>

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
    justifyContent: 'center',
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
    marginTop: 5,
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
  inputContainer: {
    marginTop: 20,
  },
  label: {
    fontSize: 16,
    color: '#666',
    fontWeight: 'bold',
    marginBottom: 10,
  },
  input: {
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 10,
    marginBottom: 20,
    backgroundColor: '#f9f9f9',
    fontSize: 16,
  },
  genderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  genderButton: {
    flex: 1,
    padding: 15,
    marginHorizontal: 5,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    alignItems: 'center',
    backgroundColor: '#f9f9f9',
  },
  selectedGenderButton: {
    borderColor: '#4ADE80',
    backgroundColor: '#e8fce8',
  },
  genderText: {
    fontSize: 16,
    color: '#666',
  },
  selectedGenderText: {
    color: '#4ADE80',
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
});

export default InputDetailsPage;
