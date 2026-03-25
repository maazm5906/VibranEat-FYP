import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const ProfilePage = ({ navigation }) => {
  const userInfo = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+123 456 7890',
    age: 35,
    weight: '75 kg',
    height: '5.10ft',
    allergy: 'Gluten',
    isDiabetic: 'Yes',
    diabeticRange: '90-120 mg/dL',
    profilePicture: require('../assets/male.png'), // Replace with actual image path
  };

  const handleBackPress = () => {
    navigation.goBack();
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
          <Text style={styles.headerTitle}>Profile</Text>
        </View>
      </View>

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Profile Picture Section */}
        <View style={styles.profilePictureContainer}>
          <Image
            source={userInfo.profilePicture}
            style={styles.profilePicture}
            resizeMode="cover"
          />
        </View>

        {/* User Information Section */}
        <View style={styles.infoContainer}>
          <Text style={styles.infoLabel}>Name</Text>
          <Text style={styles.infoText}>{userInfo.name}</Text>

          <Text style={styles.infoLabel}>Email</Text>
          <Text style={styles.infoText}>{userInfo.email}</Text>

          <Text style={styles.infoLabel}>Phone</Text>
          <Text style={styles.infoText}>{userInfo.phone}</Text>

          <Text style={styles.infoLabel}>Age</Text>
          <Text style={styles.infoText}>{userInfo.age}</Text>

          <Text style={styles.infoLabel}>Weight</Text>
          <Text style={styles.infoText}>{userInfo.weight}</Text>

          <Text style={styles.infoLabel}>Height</Text>
          <Text style={styles.infoText}>{userInfo.height}</Text>

          <Text style={styles.infoLabel}>Allergy</Text>
          <Text style={styles.infoText}>{userInfo.allergy}</Text>

          <Text style={styles.infoLabel}>Diabetic</Text>
          <Text style={styles.infoText}>{userInfo.isDiabetic}</Text>

          {userInfo.isDiabetic === 'Yes' && (
            <>
              <Text style={styles.infoLabel}>Diabetic Range</Text>
              <Text style={styles.infoText}>{userInfo.diabeticRange}</Text>
            </>
          )}
        </View>

        {/* Action Buttons */}
        <View style={styles.actionButtonsContainer}>
          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionButtonText}>Edit Profile</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionButtonText}>Settings</Text>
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
    padding: 16,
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
  profilePictureContainer: {
    alignItems: 'center',
    marginVertical: 24,
  },
  profilePicture: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 2,
    borderColor: '#4ADE80',
  },
  infoContainer: {
    marginVertical: 16,
    paddingHorizontal: 16,
  },
  infoLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  infoText: {
    fontSize: 16,
    color: '#666',
    marginBottom: 12,
  },
  actionButtonsContainer: {
    marginTop: 16,
    alignItems: 'center',
  },
  actionButton: {
    backgroundColor: '#4ADE80',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    marginVertical: 8,
    width: '80%',
    alignItems: 'center',
  },
  actionButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
});

export default ProfilePage;
