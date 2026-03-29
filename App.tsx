import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import LoginScreen from './src/features/authentication/LoginScreen';
import WelcomeScreen from './src/features/authentication/WelcomeScreen';
import SignUpScreen from './src/features/authentication/SignUpScreen';
import VerificationScreen from './src/features/authentication/VerificationScreen';
import { RootStackParamList } from './src/core/types';
import CategorySelectionScreen from './src/features/authentication/CategorySelectionScreen';
import LocationScreen from './src/features/authentication/LocationScreen';
import SelectLocation from './src/features/authentication/SelectLocation';
import TabNavigator from './src/features/homescreens/tabNavigator/BottomTabNavigator';
import BottomTabNavigator from './src/features/homescreens/tabNavigator/BottomTabNavigator';
import CategoryTabNavigator from './src/features/homescreens/tabNavigator/CategoryTabNavigator';


const Stack = createStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="WelcomeScreen">
         <Stack.Screen name="WelcomeScreen" component={WelcomeScreen} options={{headerShown: false}} /> 
        <Stack.Screen name="LoginScreen" component={LoginScreen} options={{headerShown: false}} />
        <Stack.Screen name="SignUpScreen" component={SignUpScreen} options={{headerShown: false}}/> 
        <Stack.Screen name="VerificationScreen" component={VerificationScreen} options={{headerShown: false}} />   
        <Stack.Screen name="CategorySelectionScreen" component={CategorySelectionScreen} options={{headerShown: false}}/> 
        <Stack.Screen name="LocationScreen" component={LocationScreen} options={{headerShown: false}}/> 
        <Stack.Screen name="SelectLocation" component={SelectLocation} options={{headerShown: false}}/>
        <Stack.Screen name='BottomTabNavigator' component={BottomTabNavigator} options={{headerShown: false}}/>
        <Stack.Screen name='CategoryTabNavigator' component={CategoryTabNavigator} options={{headerShown: false}}/>
        {/* <Stack.Screen name='AislesScreen' component={AislesScreen} options={{headerShown: false}}/> */}

      </Stack.Navigator>
    </NavigationContainer>
  );
}
