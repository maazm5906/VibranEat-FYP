import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createDrawerNavigator, DrawerNavigationProp } from '@react-navigation/drawer';
import SplashScreen from './components/splashscreen';
import WelcomeScreen from './components/welcomescreen';
import SignInPage from './components/login';
import SignUpPage from './components/signup';
import HomePage from './components/home';
import BreakfastPage from './components/breakfast';
import LunchPage from './components/lunch';
import DinnerPage from './components/dinner';
import ChatBot from './components/chatbot';
import ProfilePage from './components/profile';
import AnalyticsPage from './components/analytics';
import SettingsPage from './components/settings';
import AboutUsPage from './components/about_us';
import InputDetailsPage from './components/register1';
import GoalSelectionPage from './components/register2';
import DiabetesSelectionPage from './components/register3';

const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();

function DrawerNavigator() {
  return (
    <Drawer.Navigator initialRouteName="Home">
      <Drawer.Screen name="Home" component={HomePage} /> 
      <Drawer.Screen name="Profile" component={ProfilePage} />
      <Drawer.Screen name="Analytics" component={AnalyticsPage} />
      <Drawer.Screen name="Settings" component={SettingsPage} />
      <Drawer.Screen name="About Us" component={AboutUsPage} />
      <Drawer.Screen name="Logout" component={SignInPage} />
    </Drawer.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="SplashScreen" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="SplashScreen" component={SplashScreen} />
        <Stack.Screen name="WelcomeScreen" component={WelcomeScreen} />
        <Stack.Screen name="SignInPage" component={SignInPage} />
        <Stack.Screen name="SignUpPage" component={SignUpPage} />
        <Stack.Screen name="Drawer" component={DrawerNavigator} />
        <Stack.Screen name="HomePage" component={HomePage} />
        <Stack.Screen name="BreakfastPage" component={BreakfastPage} />
        <Stack.Screen name="LunchPage" component={LunchPage} />
        <Stack.Screen name="DinnerPage" component={DinnerPage} />
        <Stack.Screen name="ChatBot" component={ChatBot} />
        <Stack.Screen name="InputDetailsPage" component={InputDetailsPage} />
        <Stack.Screen name="GoalSelectionPage" component={GoalSelectionPage} />
        <Stack.Screen name="DiabetesSelectionPage" component={DiabetesSelectionPage} />
        <Stack.Screen name="ProfilePage" component={ProfilePage} />
        <Stack.Screen name="AnalyticsPage" component={AnalyticsPage} />
        <Stack.Screen name="SettingsPage" component={SettingsPage} />
        <Stack.Screen name="AboutUsPage" component={AboutUsPage} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
