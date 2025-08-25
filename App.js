import React, { createContext, useEffect, useState,useRef } from 'react';
import { AppState, LogBox } from 'react-native';
import SplashScreen from 'react-native-splash-screen';
import { NavigationContainer } from '@react-navigation/native';
import HomeStackScreen from './src/navigations/HomeStackScreen';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppOpenAd, TestIds, AdEventType, useAppOpenAd,  } from 'react-native-google-mobile-ads';
import InterstitialAds from './src/components/InterstitialAds';


const adUnitId = __DEV__ ? TestIds.APP_OPEN : 'ca-app-pub-9345071007018719/7501095503';


LogBox.ignoreAllLogs();

const App = () => {
  const appState = useRef(AppState.currentState);
  const [isCheckAds, setisCheckAds] = useState(true)
  const { isLoaded, isClosed, load, show } = useAppOpenAd(adUnitId, {
    requestNonPersonalizedAdsOnly: true,
  });
  useEffect(() => {
    if(!isLoaded){
      load();
    }
    }, [load,isLoaded]);
 useEffect(()=>{
  SplashScreen.hide();

  const subscription = AppState.addEventListener("change", async(nextAppState) => {
    console.log(appState.current,nextAppState,isLoaded,"isLoaded");
   const abc = await AsyncStorage.getItem("isAdShow");
   console.log(abc,"abcbcbcbcbc");
    if (appState.current.match(/inactive|background/) && nextAppState === "active" && (abc == null || abc == "true")) {
      if(isLoaded){
        // alert(appState.current)
        show()
      }
    }else{
      AsyncStorage.setItem('isAdShow', "true");  
    }
    appState.current = nextAppState;
  });
  
  return () => {
    subscription.remove();
  };
 },[isLoaded])
  
  return (
    <NavigationContainer theme={{ colors: { background: '#162330' } }}>
      {/* <CountContext.Provider value={{ count, setCount }}> */}
        <HomeStackScreen />
      {/* </CountContext.Provider> */}
    </NavigationContainer>
  );
};

export default App;
