/**
 * @format
 */
import React, { useEffect } from 'react';
import {AppRegistry} from 'react-native';
import App from './App';
import {name as appName} from './app.json';
import messaging from '@react-native-firebase/messaging';
import inAppMessaging from '@react-native-firebase/in-app-messaging';
import crashlytics from '@react-native-firebase/crashlytics';

messaging().setBackgroundMessageHandler(async remoteMessage => {
  console.log(
    'Message handled in the background! in quit state',
    remoteMessage,
  );
});

function HeadlessCheck({isHeadless}) {
  const initFirebase = async() =>{
    await inAppMessaging().setMessagesDisplaySuppressed(true);
    await crashlytics().setCrashlyticsCollectionEnabled(true);
  }
  useEffect(() => {
    initFirebase();
  }, []);
  if (isHeadless) {
    // App has been launched in the background by iOS, ignore
    return null;
  }
  return <App />;
}

AppRegistry.registerComponent(appName, () => HeadlessCheck);
