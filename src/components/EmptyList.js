import React from 'react';
import {Text, TouchableOpacity, View, StyleSheet, Image} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {Colors, Fonts, Icons} from '../constants';

const EmptyList = ({label, icon, customLabelStyle, iconStyle, onPress}) => {
  return (
    <View
      style={{
        marginVertical: hp('10%'),
        justifyContent: 'center',
        alignItems: 'center',
      }}>
      <Image
        source={icon}
        style={{width: wp('70%'), height: wp('70%'), ...iconStyle}}
        resizeMode="contain"
      />
      <Text style={{color: Colors.white, ...Fonts.s1, ...customLabelStyle}}>
        {label}
      </Text>
    </View>
  );
};

export default EmptyList;
