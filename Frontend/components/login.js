import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';

const SignInPage = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSignIn = () => {
    // Validation logic
    if (email === 'admin@xyz.com' && password === '123') {
      Alert.alert('Success', 'You have signed in successfully!');
      navigation.navigate('HomePage');
    } else {
      setErrorMessage('Invalid email or password.');
    }
  };

  const handleSignUpPress = () => {
    navigation.navigate('SignUpPage');
  };

  return (
    <View style={styles.container}>
      {/* Top Section with Image */}
      <Image
        source={require('../assets/vegis.jpg')} // Ensure the image is in the same directory
        style={styles.topImage}
        resizeMode="cover"
      />

      {/* Sign In Form */}
      <View style={styles.formContainer}>
        <Text style={styles.signInTitle}>Sign In</Text>

        <Text style={styles.label}>Email</Text>
        <TextInput
          placeholder="Email"
          style={styles.input}
          keyboardType="email-address"
          value={email}
          onChangeText={(text) => setEmail(text)}
        />

        <Text style={styles.label}>Password</Text>
        <TextInput
          placeholder="Password"
          style={styles.input}
          secureTextEntry
          value={password}
          onChangeText={(text) => setPassword(text)}
        />

        {/* Error Message */}
        {errorMessage ? (
          <Text style={styles.errorText}>{errorMessage}</Text>
        ) : null}

        <TouchableOpacity style={styles.signInButton} onPress={handleSignIn}>
          <Text style={styles.buttonText}>Sign In</Text>
        </TouchableOpacity>

        <Text style={styles.footerText}>
          Don't have an account? <TouchableOpacity onPress={handleSignUpPress}><Text style={styles.signUpLink}>Sign Up</Text></TouchableOpacity>
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  topImage: {
    width: '100%',
    height: 200,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  formContainer: {
    flex: 1,
    padding: 30,
  },
  signInTitle: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 30,
  },
  label: {
    fontSize: 16,
    marginBottom: 20,
    fontWeight: '500',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    padding: 10,
    marginBottom: 20,
    fontSize: 16,
  },
  signInButton: {
    backgroundColor: '#4ADE80',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  errorText: {
    color: 'red',
    fontSize: 14,
    marginBottom: 10,
    textAlign: 'center',
  },
  footerText: {
    fontSize: 14,
    textAlign: 'center',
    color: '#555',
  },
  signUpLink: {
    color: '#4ADE80',
    fontWeight: '600',
  },
});

export default SignInPage;
