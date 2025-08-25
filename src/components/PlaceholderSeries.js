import * as React from 'react';
import {View, ScrollView, StyleSheet} from 'react-native';
import {
  Placeholder,
  PlaceholderMedia,
  PlaceholderLine,
  Shine,
  Fade,
  Loader,
} from 'rn-placeholder';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {Colors, Fonts} from '../constants';

export const PlaceholderSeries = () => (
  <ScrollView>
    <View style={styles.container}>
      <Placeholder
        Animation={props => (
          <Shine {...props} style={styles.fadeStyle} duration={1000} />
        )}>
        <View style={styles.firstView}>
          <PlaceholderMedia style={[styles.media1]} />
        </View>
      </Placeholder>
    </View>
    <View style={styles.container}>
      <Placeholder
        Animation={props => (
          <Shine {...props} style={styles.fadeStyle} duration={1000} />
        )}>
        <View style={styles.firstView}>
          <PlaceholderMedia style={[styles.media1]} />
        </View>
      </Placeholder>
    </View>
    <View style={styles.container}>
      <Placeholder
        Animation={props => (
          <Shine {...props} style={styles.fadeStyle} duration={1000} />
        )}>
        <View style={styles.firstView}>
          <PlaceholderMedia style={[styles.media1]} />
        </View>
      </Placeholder>
    </View>
    <View style={styles.container}>
      <Placeholder
        Animation={props => (
          <Shine {...props} style={styles.fadeStyle} duration={1000} />
        )}>
        <View style={styles.firstView}>
          <PlaceholderMedia style={[styles.media1]} />
        </View>
      </Placeholder>
    </View>
    <View style={styles.container}>
      <Placeholder
        Animation={props => (
          <Shine {...props} style={styles.fadeStyle} duration={1000} />
        )}>
        <View style={styles.firstView}>
          <PlaceholderMedia style={[styles.media1]} />
        </View>
      </Placeholder>
    </View>
    <View style={styles.container}>
      <Placeholder
        Animation={props => (
          <Shine {...props} style={styles.fadeStyle} duration={1000} />
        )}>
        <View style={styles.firstView}>
          <PlaceholderMedia style={[styles.media1]} />
        </View>
      </Placeholder>
    </View>
    <View style={styles.container}>
      <Placeholder
        Animation={props => (
          <Shine {...props} style={styles.fadeStyle} duration={1000} />
        )}>
        <View style={styles.firstView}>
          <PlaceholderMedia style={[styles.media1]} />
        </View>
      </Placeholder>
    </View>
    <View style={styles.container}>
      <Placeholder
        Animation={props => (
          <Shine {...props} style={styles.fadeStyle} duration={1000} />
        )}>
        <View style={styles.firstView}>
          <PlaceholderMedia style={[styles.media1]} />
        </View>
      </Placeholder>
    </View>
  </ScrollView>
);

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.darkBlack, //'white',
    marginHorizontal: wp('2%'),
    borderRadius: wp('2%'),
    marginTop: hp('1%'),
    // marginBottom: hp('1%'),
  },
  fadeStyle: {backgroundColor: Colors.darkBlack},
  firstView: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  media1: {
    backgroundColor: Colors.lightBlack,
    height: hp('10%'),
    width: wp('96%'),
    borderRadius: wp('2%'),
  },
});
