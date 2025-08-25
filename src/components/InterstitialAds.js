
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {useEffect} from 'react';
import {Button} from 'react-native';
import {
  InterstitialAd,
  AdEventType,
  TestIds,
  useInterstitialAd,
} from 'react-native-google-mobile-ads';

const adUnitId = __DEV__ ? TestIds.INTERSTITIAL : 'ca-app-pub-6509568253369402/1611181444'; 

// const adUnitId = TestIds.INTERSTITIAL;


// const interstitial = InterstitialAd.createForAdRequest(adUnitId, {
//   requestNonPersonalizedAdsOnly: true,
// });

export default function InterstitialAds({isAds_}) {
  // alert(isAds_);
  const { isLoaded, isClosed, load, show } = useInterstitialAd(adUnitId, {
    requestNonPersonalizedAdsOnly: true,
  });
  useEffect(() => {
    // if(!isLoaded){
      load();
    // }
  }, [load]);
  // useEffect(() => {
  //   const unsubscribe = interstitial.addAdEventListener(AdEventType.LOADED, () => {
  //     interstitial.show();
  //   });
    
  //   const unsubscribeError = interstitial.addAdEventListener(
  //     AdEventType.ERROR,
  //     () => {
  //       interstitial.load();
  //     },
  //   );
    

  //   // Unsubscribe from events on unmount
  //   return () => {
  //     unsubscribe();
  //     unsubscribeError();
  //   };
  // }, []);

  useEffect(() => {
    if (isAds_ && isLoaded) {
      show();
      AsyncStorage.setItem('isAdShow', "true");
    }
   
  }, [isAds_,show,isLoaded]);
  useEffect(()=>{
    if(isClosed){
      AsyncStorage.setItem('isAdShow', "false");
    }
  },[isClosed])
  return <></>;
}
