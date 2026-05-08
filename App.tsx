import React, { useEffect } from 'react';
import TrackPlayer from 'react-native-track-player';
import { View, Text } from 'react-native';
import HomeScreen from './src/screens/home_screen';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import DetailScreen from './src/screens/detail_screen';

const Stack = createStackNavigator();

const App = () => {
  useEffect(() => {
    TrackPlayer.setupPlayer();
  }, []);
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name={'Home'} component={HomeScreen} />
        <Stack.Screen name={'Detail'} component={DetailScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App; 