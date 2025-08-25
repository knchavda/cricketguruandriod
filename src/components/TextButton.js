import React from 'react';
import {Text, TouchableOpacity} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {Colors, Fonts} from '../constants';

const TextButton = ({
  label,
  customContainerStyle,
  customLabelStyle,
  onPress,
  ...props
}) => {
  return (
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
      <Text style={{color: Colors.white, ...Fonts.r1, ...customLabelStyle}}>
        {label}
      </Text>
    </TouchableOpacity>
  );
};

export default TextButton;
