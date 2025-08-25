import * as React from 'react';
import {Text, View, StyleSheet, ActivityIndicator} from 'react-native';
import {WebView} from 'react-native-webview';
import {Colors} from '../constants';

export default class PrivacyPolicyScreen extends React.Component {
  LoadingIndicatorView() {
    return (
      <View
        style={{
          flex: 1,
          left: 0,
          right: 0,
          top: 0,
          bottom: 0,
          position: 'absolute',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <ActivityIndicator color="#009b88" size="large" />
      </View>
    );
  }
  render() {
    return (
      <WebView
        originWhitelist={['*']}
        source={{uri: 'https://crickguru.co.in/privacy_policy.html'}}
        renderLoading={this.LoadingIndicatorView}
        startInLoadingState={true}
        style={{
          backgroundColor: Colors.darkBlack,
        }}
      />
    );
  }
}
