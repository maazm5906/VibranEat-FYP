import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const WelcomeScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      {/* Top Section with Gradient and Quote */}
      <View style={styles.topSection}>
        <Text style={styles.quoteText}>
          "Get the personalized diet plan that everyone needs."
        </Text>
        <Text style={styles.authorText}>- Muneeb Khan, 27</Text>
        <View style={styles.pagination}>
          <View style={styles.dot} />
          <View style={styles.dotActive} />
          <View style={styles.dot} />
        </View>
      </View>

      {/* Welcome Text */}
      <Text style={styles.welcomeText}>Welcome to VibranEat!</Text>

      {/* Buttons */}
      <TouchableOpacity
        style={styles.signInButton}
        onPress={() => navigation.navigate('SignInPage')}
      >
        <Text style={styles.buttonText}>Sign In</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.signUpButton}
        onPress={() => navigation.navigate('SignUpPage')}
      >
        <Text style={styles.buttonText2}>Sign Up</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#4ADE80',
    alignItems: 'center',
  },
  topSection: {
    width: '100%',
    paddingHorizontal: 20,
    paddingVertical: 30,
    alignItems: 'center',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    backgroundColor: 'linear-gradient(to bottom, #ffffff, #4ADE80)',
  },
  quoteText: {
    color: '#000',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 10,
  },
  authorText: {
    color: '#000',
    fontSize: 14,
    fontStyle: 'italic',
    textAlign: 'center',
    marginBottom: 20,
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  dot: {
    width: 8,
    height: 8,
    backgroundColor: '#ddd',
    borderRadius: 4,
    marginHorizontal: 5,
  },
  dotActive: {
    width: 10,
    height: 10,
    backgroundColor: '#fff',
    borderRadius: 5,
    marginHorizontal: 5,
  },
  welcomeText: {
    fontSize: 24,
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 20,
    marginBottom: 70,
  },
  signInButton: {
    backgroundColor: '#fff',
    paddingVertical: 15,
    paddingHorizontal: 90,
    borderRadius: 25,
    marginBottom: 50,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    elevation: 5,
  },
  signUpButton: {
    backgroundColor: '#4ADE80',
    paddingVertical: 15,
    paddingHorizontal: 80,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: '#fff',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    elevation: 5,
  },
  buttonText: {
    color: '#4ADE80',
    fontWeight: 'bold',
    fontSize: 30,
    textAlign: 'center',
  },
  buttonText2: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 30,
    textAlign: 'center',
  },
});

export default WelcomeScreen;
