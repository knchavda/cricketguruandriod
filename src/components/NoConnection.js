import React from 'react';
import {Text, TouchableOpacity, View, StyleSheet} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {Colors, Fonts} from '../constants';

const NoConnection = ({
  label,
  customContainerStyle,
  customLabelStyle,
  onPress,
  ...props
}) => {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
      }}>
      <View>
        <Text style={styles.textStyle}>Hmm..</Text>
        <Text style={styles.textStyle}>Something went wrong.</Text>
        <Text style={styles.textStyle}>
          Looks like you have no internet connection.
        </Text>
        <Text style={styles.textStyle}>
          Please check your network and try again.
        </Text>
        <View
          style={{
            marginTop: hp('4%'),
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <TouchableOpacity
            style={{
              width: wp('90%'),
              justifyContent: 'center',
              alignItems: 'center',
              padding: 12,
              borderRadius: 25,
              backgroundColor: Colors.lightBlack,
              ...customContainerStyle,
            }}
            onPress={onPress}
            activeOpacity={0.5}
            {...props}>
            <Text
              style={{color: Colors.white, ...Fonts.r1, ...customLabelStyle}}>
              {label}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default NoConnection;

const styles = StyleSheet.create({
  textStyle: {
    ...Fonts.s1,
    textAlign: 'center',
    lineHeight: 22,
    color: Colors.white,
  },
});
