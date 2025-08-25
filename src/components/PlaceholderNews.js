import * as React from 'react';
import {View, ScrollView, StyleSheet} from 'react-native';
import {
  Placeholder,
  PlaceholderMedia,
  PlaceholderLine,
  Shine,
  Loader,
} from 'rn-placeholder';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {Colors, Fonts} from '../constants';
export const PlaceholderNews = () => (
  <ScrollView>
    <View style={styles.container}>
      <Placeholder
        Animation={props => (
          <Shine {...props} style={styles.ShineStyle} duration={1000} />
        )}>
        <View style={styles.firstView}>
          <PlaceholderMedia style={[styles.media1]} />
          <PlaceholderLine style={styles.firstLine} />
        </View>
        <View>
          <PlaceholderLine style={styles.secondLine} />
        </View>
      </Placeholder>
    </View>
    <View style={styles.container}>
      <Placeholder
        Animation={props => (
          <Shine {...props} style={styles.ShineStyle} duration={1000} />
        )}>
        <View style={styles.firstView}>
          <PlaceholderMedia style={[styles.media1]} />
          <PlaceholderLine style={styles.firstLine} />
        </View>
        <View>
          <PlaceholderLine style={styles.secondLine} />
        </View>
      </Placeholder>
    </View>
    <View style={styles.container}>
      <Placeholder
        Animation={props => (
          <Shine {...props} style={styles.ShineStyle} duration={1000} />
        )}>
        <View style={styles.firstView}>
          <PlaceholderMedia style={[styles.media1]} />
          <PlaceholderLine style={styles.firstLine} />
        </View>
        <View>
          <PlaceholderLine style={styles.secondLine} />
        </View>
      </Placeholder>
    </View>
    <View style={styles.container}>
      <Placeholder
        Animation={props => (
          <Shine {...props} style={styles.ShineStyle} duration={1000} />
        )}>
        <View style={styles.firstView}>
          <PlaceholderMedia style={[styles.media1]} />
          <PlaceholderLine style={styles.firstLine} />
        </View>
        <View>
          <PlaceholderLine style={styles.secondLine} />
        </View>
      </Placeholder>
    </View>
    <View style={styles.container}>
      <Placeholder
        Animation={props => (
          <Shine {...props} style={styles.ShineStyle} duration={1000} />
        )}>
        <View style={styles.firstView}>
          <PlaceholderMedia style={[styles.media1]} />
          <PlaceholderLine style={styles.firstLine} />
        </View>
        <View>
          <PlaceholderLine style={styles.secondLine} />
        </View>
      </Placeholder>
    </View>
  </ScrollView>
);

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.darkBlack, //'white',
    marginHorizontal: wp('2%'),
    borderRadius: 20,
    marginTop: hp('.5%'),
    marginBottom: hp('.5%'),
  },
  ShineStyle: {backgroundColor: Colors.darkBlack},
  firstView: {
    marginTop: hp('1%'),
    alignItems: 'center',
    justifyContent: 'center',
  },
  media1: {
    backgroundColor: Colors.lightBlack,
    height: hp('20%'),
    width: wp('90%'),
    borderRadius: wp('2%'),
  },
  secondView: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  thirdView: {
    flexDirection: 'row',
    marginTop: hp('2%'),
  },
  firstLine: {
    marginTop: hp('2%'),
    backgroundColor: Colors.lightBlack,
    borderRadius: 20,
    width: wp('90%'),
  },
  secondLine: {
    marginStart: wp('3%'),
    backgroundColor: Colors.lightBlack,
    borderRadius: 20,
    width: wp('40%'),
  },
});
