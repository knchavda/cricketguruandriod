import React, {useEffect} from 'react';
import {LogBox} from 'react-native';
import SplashScreen from 'react-native-splash-screen';
import {NavigationContainer} from '@react-navigation/native';
import HomeStackScreen from './src/navigations/HomeStackScreen';

LogBox.ignoreAllLogs();

const App = () => {
  useEffect(() => {
    SplashScreen.hide();
  }, []);

  return (
    <NavigationContainer theme={{colors: {background: '#162330'}}}>
      <HomeStackScreen />
    </NavigationContainer>
  );
};

export default App;
