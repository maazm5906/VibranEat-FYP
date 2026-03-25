import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Image,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Circle } from 'react-native-svg';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { MessageCircle } from 'lucide-react-native';

const HomePage = () => {
  const navigation = useNavigation();
  const radius = 70;
  const strokeWidth = 15;
  const circumference = 2 * Math.PI * radius;
  const progress = 0.7; // Example: 70% progress

  return (
    <SafeAreaView style={styles.container}>
      {/* Sticky Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate('Drawer')}>
          <Image
            source={require('../assets/male.png')}
            style={{ width: 40, height: 40, resizeMode: 'contain' }}
          />
        </TouchableOpacity>

        <Text style={styles.appName}>
          Vibran<Text style={styles.appNameHighlight}>Eat</Text>
        </Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => navigation.navigate('ChatBot')}>
          <MessageCircle size={20} color="#FFF" style={styles.iconRight} />
        </TouchableOpacity>
      </View>

      {/* Scrollable Content */}
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Welcome Section */}
        <Text style={styles.greeting}>Good Morning ☀️</Text>
        <Text style={styles.subGreeting}>
          You’ve gained <Text style={styles.highlight}>2kg</Text> yesterday,
          keep it up!
        </Text>

        {/* Progress Section */}
        <View style={styles.progressContainer}>
          <Svg height="200" width="200" viewBox="0 0 200 200">
            <Circle
              cx="100"
              cy="100"
              r={radius}
              stroke="#E5E7EB"
              strokeWidth={strokeWidth}
              fill="none"
            />
            <Circle
              cx="100"
              cy="100"
              r={radius}
              stroke="#22C55E"
              strokeWidth={strokeWidth}
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={circumference - progress * circumference}
              strokeLinecap="round"
            />
          </Svg>
          <View style={styles.caloriesTextContainer}>
            <Text style={styles.caloriesText}>1740</Text>
            <Text style={styles.caloriesSubText}>of 2500 kcal</Text>
          </View>
        </View>

        {/* Macros Section */}
        <View style={styles.macrosContainer}>
          <View style={styles.macroItem}>
            <Text style={styles.macroValue}>134g</Text>
            <Text style={styles.macroLabel}>Total carbs</Text>
          </View>
          <View style={styles.macroItem}>
            <Text style={styles.macroValue}>94g</Text>
            <Text style={styles.macroLabel}>Total fat</Text>
          </View>
        </View>

        {/* Today's Meal */}
        <View style={styles.mealContainer}>
          <Text style={styles.mealTitle}>Today's Meal</Text>
          <TouchableOpacity style={styles.moreButton}>
            <Ionicons name="ellipsis-horizontal" size={20} color="#4B5563" />
          </TouchableOpacity>
        </View>

        {/* Breakfast, Lunch, and Dinner Section */}
        <View style={styles.boxContainer}>
          {/* Breakfast */}
          <TouchableOpacity
            onPress={() => navigation.navigate('BreakfastPage')}>
            <LinearGradient
              colors={['#FFFBCC', '#FFD580']}
              style={[styles.mealBox, styles.breakfastBox]}>
              <Text style={styles.boxTitle}>Breakfast</Text>
              <Text style={styles.boxContent}>500 kcal</Text>
            </LinearGradient>
          </TouchableOpacity>

          {/* Lunch */}
          <TouchableOpacity onPress={() => navigation.navigate('LunchPage')}>
            <LinearGradient
              colors={['#FFD580', '#FF9E44']}
              style={[styles.mealBox, styles.lunchBox]}>
              <Text style={styles.boxTitle}>Lunch</Text>
              <Text style={styles.boxContent}>700 kcal</Text>
            </LinearGradient>
          </TouchableOpacity>

          {/* Dinner */}
          <TouchableOpacity onPress={() => navigation.navigate('DinnerPage')}>
            <LinearGradient
              colors={['#C7DFFF', '#6373D6']}
              style={[styles.mealBox, styles.dinnerBox]}>
              <Text style={styles.boxTitle}>Dinner</Text>
              <Text style={styles.boxContent}>600 kcal</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity>
          <Ionicons name="home" size={28} color="#10B981" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('AnalyticsPage')}>
          <Ionicons name="stats-chart" size={28} color="#9CA3AF" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('ProfilePage')}>
          <Ionicons name="person" size={28} color="#9CA3AF" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 10,
    /*backgroundColor: '#fff',*/
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
    zIndex: 10, // Keeps the header above ScrollView content
  },
  appName: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#111827',
  },
  appNameHighlight: {
    color: '#10B981',
  },
  addButton: {
    backgroundColor: '#10B981',
    padding: 10,
    borderRadius: 20,
  },
  scrollContent: {
    paddingBottom: 100, // Prevent content from overlapping with bottom navigation
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 20,
    color: '#111827',
    paddingHorizontal: 20,
  },
  subGreeting: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 5,
    paddingHorizontal: 20,
  },
  highlight: {
    color: '#22C55E',
    fontWeight: 'bold',
  },
  progressContainer: {
    alignItems: 'center',
    marginTop: 30,
  },
  caloriesTextContainer: {
    position: 'absolute',
    alignItems: 'center',
    marginTop: 60,
  },
  caloriesText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#111827',
  },
  caloriesSubText: {
    fontSize: 14,
    color: '#6B7280',
  },
  macrosContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    paddingHorizontal: 20,
  },
  macroItem: {
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    flex: 1,
    marginHorizontal: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  mealContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 30,
    paddingHorizontal: 20,
  },
  mealTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
  },
  moreButton: {
    padding: 8,
  },
  boxContainer: {
    marginTop: 20,
    paddingHorizontal: 20,
  },
  mealBox: {
    padding: 20,
    borderRadius: 15,
    marginVertical: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  breakfastBox: {
    backgroundColor: '#FFFBCC', // Morning Yellow
    height: 120,
  },
  lunchBox: {
    backgroundColor: '#FFD580', // Midday Orange
    height: 100,
  },
  dinnerBox: {
    backgroundColor: '#C7DFFF', // Evening Blue
    height: 80,
  },
  boxTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
  },
  boxContent: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 5,
  },
  bottomNav: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
});

export default HomePage;
