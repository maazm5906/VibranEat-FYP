import React, { useEffect } from 'react';
import { StyleSheet, View, Image } from 'react-native';
import Welcomescreen from './welcomescreen';

const SplashScreen = ({ navigation }) => {
  useEffect(() => {
    // Timer to navigate to the next screen after 3 seconds
    const timer = setTimeout(() => {
      // Navigate to WelcomeScreen
      navigation.replace('WelcomeScreen'); // Updated screen name
    }, 3000);

    // Cleanup timer on unmount
    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={styles.container}>
      <Image
        source={require('../assets/logo.png')} // Corrected path to the logo file
        style={styles.logo}
        resizeMode="contain"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff', // White background
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 150, // Adjust logo size
    height: 150,
  },
});

export default SplashScreen;
