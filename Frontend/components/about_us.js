import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  Linking,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const AboutUsPage = ({ navigation }) => {
  const contactInfo = {
    phone: '021-1987-022116',
    email: 'admin@xyz.com',
    address:
      'FAST National University Karachi Campus, St-4 Sector 17-D On National Highway Karachi, Pakistan',
  };

  const handleBackPress = () => {
    navigation.goBack();
  };

  const handleContactPress = async (type) => {
    try {
      switch (type) {
        case 'phone':
          await Linking.openURL(`tel:${contactInfo.phone.replace(/-/g, '')}`);
          break;
        case 'email':
          await Linking.openURL(`mailto:${contactInfo.email}`);
          break;
        case 'address':
          // Opens in maps app
          const encodedAddress = encodeURIComponent(contactInfo.address);
          const mapsUrl = Platform.select({
            ios: `maps:0,0?q=${encodedAddress}`,
            android: `geo:0,0?q=${encodedAddress}`,
          });
          await Linking.openURL(mapsUrl);
          break;
      }
    } catch (error) {
      console.error('Error opening link:', error);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header Section */}
      <View style={styles.headerContainer}>
        <TouchableOpacity
          onPress={handleBackPress}
          style={styles.backButton}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
          <Text style={styles.backButtonText}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>About Us</Text>
        </View>
      </View>

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Logo Section */}
        <View style={styles.logoContainer}>
          <Image
            source={require('../assets/logo.png')}
            style={styles.logo}
            resizeMode="contain"
            accessibilityLabel="Company Logo"
          />
        </View>

        {/* Contact Information */}
        <View style={styles.contentContainer}>
          <Text style={styles.sectionHeader}>Contact Customer Service</Text>

          <TouchableOpacity
            onPress={() => handleContactPress('phone')}
            style={styles.contactItem}>
            <Text style={styles.contactLabel}>Phone:</Text>
            <Text style={styles.contactText}>{contactInfo.phone}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => handleContactPress('email')}
            style={styles.contactItem}>
            <Text style={styles.contactLabel}>Email:</Text>
            <Text style={styles.contactText}>{contactInfo.email}</Text>
          </TouchableOpacity>

          <Text style={styles.sectionHeader}>Location</Text>
          <TouchableOpacity
            onPress={() => handleContactPress('address')}
            style={styles.mapContainer}>
            <Image
              source={require('../assets/map.jpeg')}
              style={styles.mapImage}
              resizeMode="cover"
            />
            <Text style={styles.addressText}>{contactInfo.address}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  headerTitleContainer: {
    flex: 1,
    backgroundColor: '#4ADE80',
    padding: 12,
    borderRadius: 8,
    marginLeft: 2,
  },
  backButton: {
    padding: 8,
  },
  backButtonText: {
    fontSize: 24,
    color: '#4ADE80',
    fontWeight: 'bold',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
  },
  logoContainer: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  logo: {
    width: 180,
    height: 180,
  },
  contentContainer: {
    alignItems: 'center', // Center align all child elements
    padding: 16,
  },
  sectionHeader: {
    fontSize: 20,
    fontWeight: '600',
    marginTop: 16,
    marginBottom: 12,
    color: '#333',
    textAlign: 'center', // Center-align section headers
  },
  contactItem: {
    alignItems: 'center', // Center-align phone and email items
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    width: '100%', // Ensure the items span the width for consistent alignment
  },
  contactLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#666',
  },
  contactText: {
    fontSize: 16,
    color: '#4ADE80',
    textAlign: 'center', // Center-align text
    marginTop: 4, // Add spacing between label and text
  },
  mapContainer: {
    marginTop: 16,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#f8f8f8',
    alignItems: 'center', // Center-align map content
  },
  mapImage: {
    width: '100%',
    height: 180,
    borderRadius: 12,
  },
  addressText: {
    fontSize: 15,
    color: '#666',
    padding: 12,
    lineHeight: 22,
    textAlign: 'center', // Center-align address text
  },
});

export default AboutUsPage;
