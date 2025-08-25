import React, {PureComponent} from 'react';
import {View, Text, Dimensions, StyleSheet} from 'react-native';
import NetInfo from '@react-native-community/netinfo';

const {width} = Dimensions.get('window');

function MiniOfflineSign() {
  return (
    <View style={{flex: 0.1}}>
      <View style={styles.offlineContainer}>
        <Text style={styles.offlineText}>No Internet Connection</Text>
      </View>
    </View>
  );
}

class OfflineMessage extends PureComponent {
  state = {
    isConnected: true,
    unsubscribe: '',
  };

  componentDidMount() {
    this.state.unsubscribe = NetInfo.addEventListener(state => {
      this.handleConnectivityChange(state.isConnected);
    });
  }

  componentWillUnmount() {
    this.state.unsubscribe();
  }

  handleConnectivityChange = isConnected => {
    this.setState({isConnected: isConnected});
  };

  render() {
    if (!this.state.isConnected) {
      return <MiniOfflineSign />;
    }
    return null;
  }
}

const styles = StyleSheet.create({
  offlineContainer: {
    backgroundColor: '#b52424',
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    width,
    position: 'absolute',
    top: 0,
    // paddingHorizontal: 20,
  },
  offlineText: {color: '#fff'},
});

export default OfflineMessage;
