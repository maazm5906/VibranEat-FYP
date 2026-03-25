import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  Dimensions,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { BarChart, PieChart } from 'react-native-chart-kit';
import { SafeAreaView } from 'react-native-safe-area-context';

const AnalyticsPage = ({ navigation }) => {
  const calorieIntakeData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        data: [2200, 2500, 1800, 2000, 2300, 2100, 1900],
      },
    ],
  };

  const weight = 75; // kg
  const height = 5.10; // ft
  const heightInMeters = height * 0.3048; // Convert height to meters
  const bmi = (weight / (heightInMeters ** 2)).toFixed(1);

  const bmiChartData = [
    {
      name: 'Healthy Range',
      population: bmi <= 24.9 ? bmi : 24.9,
      color: '#4ADE80',
      legendFontColor: '#333',
      legendFontSize: 12,
    },
    {
      name: 'Unhealthy Range',
      population: bmi > 24.9 ? bmi - 24.9 : 0,
      color: '#FF5733',
      legendFontColor: '#333',
      legendFontSize: 12,
    },
  ];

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
          <Text style={styles.headerTitle}>Analytics</Text>
        </View>
      </View>
      <ScrollView style={styles.container}>
        {/* Bar Chart for Calorie Intake */}
        <View style={styles.chartContainer}>
          <Text style={styles.chartTitle}>Daily Calorie Intake</Text>
          <BarChart
            data={calorieIntakeData}
            width={Dimensions.get('window').width - 40} // Screen width minus padding
            height={220}
            chartConfig={chartConfig}
            style={styles.chart}
          />
        </View>

        {/* BMI Representation */}
        <View style={styles.chartContainer}>
          <Text style={styles.chartTitle}>BMI Representation</Text>
          <Text style={styles.bmiText}>BMI: {bmi}</Text>
          <PieChart
            data={bmiChartData}
            width={Dimensions.get('window').width - 40}
            height={220}
            chartConfig={chartConfig}
            accessor={'population'}
            backgroundColor={'transparent'}
            paddingLeft={'15'}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const chartConfig = {
  backgroundColor: '#e26a00',
  backgroundGradientFrom: '#fb8c00',
  backgroundGradientTo: '#ffa726',
  decimalPlaces: 2, // optional, defaults to 2dp
  color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
  labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
  style: {
    borderRadius: 16,
  },
  propsForDots: {
    r: '6',
    strokeWidth: '2',
    stroke: '#ffa726',
  },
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
  chartContainer: {
    marginBottom: 20,
    alignItems: 'center',
  },
  chartTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
    color: '#555',
  },
  chart: {
    borderRadius: 16,
  },
  bmiText: {
    fontSize: 16,
    color: '#555',
    marginBottom: 10,
  },
});

export default AnalyticsPage;
