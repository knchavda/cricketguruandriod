import React from 'react';
import {TouchableOpacity, Image, StyleSheet} from 'react-native';
import {getStatusBarHeight} from 'react-native-status-bar-height';
import {Icons} from '../constants';

export default function BackButton({goBack}) {
  return (
    <TouchableOpacity
      onPress={goBack}
      style={styles.container}
      activeOpacity={0.5}>
      <Image style={styles.image} source={Icons.back_arrow} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 10 + getStatusBarHeight(),
    left: 10,
  },
  image: {
    width: 16,
    height: 16,
  },
});
