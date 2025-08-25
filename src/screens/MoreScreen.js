import React, {Component} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Linking,
  Share,
  Image,
  RefreshControl,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {Colors, Fonts, Icons, Images} from '../constants';
import {ProgressBar} from '@react-native-community/progress-bar-android';
import {apiUrls, apiKey} from '../core/baseUrl';
class MoreScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      isLoading: true,
      refreshing: true,
      connection: false,
      appData: {},
    };
  }

  componentDidMount() {
    this.settingsData();
  }

  settingsData = () => {
    const data = new FormData();
    data.append('api_key', apiKey);
    fetch('https://crickguru.co.in/webapi/getAppInfo.php', {
      method: 'POST',
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      body: data,
    })
      .then(response => response.json())
      .then(responseJson => {
        this.setState({
          appData: responseJson.getAppInfo,
          isLoading: false,
          refreshing: false,
          connection: false,
        });
      })
      .catch(error => {
        this.setState({
          isLoading: false,
          refreshing: false,
          connection: true,
        });
      });
  };

  onPressBrowsePlayer = () => {
    this.props.navigation.navigate('BrowsePlayerScreen');
  };
  onPressBrowseTeam = () => {
    this.props.navigation.navigate('BrowseTeamScreen');
  };
  onPressBrowseRanking = () => {
    this.props.navigation.navigate('RankingDetailScreen');
  };

  onPressBrowseSeries = () => {
    this.props.navigation.navigate('BrowseSeriesScreen');
  };

  onPressPrivacy = () => {
    this.props.navigation.navigate('PrivacyPolicyScreen');
    // console.log('Hello');
  };
  onPressTermsofUse = () => {
    this.props.navigation.navigate('TermsofUseScreen');
    // console.log('Hello');
  };

  onPressFeedback = () => {
    this.props.navigation.navigate('FeedbackScreen');
  };

  onShare = async () => {
    try {
      const result = await Share.share({
        title: 'App link',
        message: 'Hello this is my app',
      });

      if (result.action === Share.sharedAction) {
        if (result.activityType) {
          // shared with activity type of result.activityType
        } else {
          // shared
        }
      } else if (result.action === Share.dismissedAction) {
        // dismissed
      }
    } catch (error) {
      alert(error.message);
    }
  };

  onRateUpdateUs = () => {
    Linking.openURL(this.state.appData.androidAppLink);
  };

  render() {
    if (this.state.isLoading) {
      return (
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <ProgressBar />
        </View>
      );
    }
    return (
      <ScrollView
        style={styles.container}
        refreshControl={
          <RefreshControl
            refreshing={this.state.refreshing}
            onRefresh={this.settingsData}
          />
        }>
        <TouchableOpacity
          onPress={() => this.onPressBrowseSeries()}
          activeOpacity={0.8}>
          <View
            style={[
              styles.viewMainStyle,
              {
                borderTopLeftRadius: 10,
                borderTopRightRadius: 10,
              },
            ]}>
            <Image
              source={Icons.series_icon}
              style={styles.iconStyle}
              resizeMode="contain"
            />
            <View style={styles.textViewStyle}>
              <Text style={styles.textStyle}>Browse Series</Text>
              <Image source={Icons.right_arrow} style={styles.iconsStyle} />
            </View>
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => this.onPressBrowsePlayer()}
          activeOpacity={0.8}>
          <View style={styles.viewMainStyle}>
            <Image
              source={Icons.player_icon}
              style={styles.iconStyle}
              resizeMode="contain"
            />
            <View style={styles.textViewStyle}>
              <Text style={styles.textStyle}>Browse Player</Text>
              <Image source={Icons.right_arrow} style={styles.iconsStyle} />
            </View>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => this.onPressBrowseRanking()}
          activeOpacity={0.8}>
          <View
            style={[
              styles.viewMainStyle,
              {
                borderBottomLeftRadius: 10,
                borderBottomRightRadius: 10,
              },
            ]}>
            <Image
              source={Icons.ranking}
              style={styles.iconStyle}
              resizeMode="contain"
            />
            <View style={styles.textViewStyle}>
              <Text style={styles.textStyle}>Ranking</Text>
              <Image source={Icons.right_arrow} style={styles.iconsStyle} />
            </View>
          </View>
        </TouchableOpacity>
        {/* <TouchableOpacity
          onPress={() => this.onPressBrowseTeam()}
          activeOpacity={0.8}>
          <View
            style={[
              styles.viewMainStyle,
              {
                borderBottomLeftRadius: 10,
                borderBottomRightRadius: 10,
              },
            ]}>
            <Image
              source={Icons.group_team}
              style={styles.iconStyle}
              resizeMode="contain"
            />
            <View style={styles.textViewStyle}>
              <Text style={styles.textStyle}>Browse Team</Text>
              <Image source={Icons.right_arrow} style={styles.iconsStyle} />
            </View>
          </View>
        </TouchableOpacity> */}
        <TouchableOpacity
          onPress={() => Linking.openURL(this.state.appData.facebook)}
          activeOpacity={0.8}>
          <View
            style={[
              styles.viewMainStyle,
              {
                marginTop: hp('2%'),
                borderTopLeftRadius: 10,
                borderTopRightRadius: 10,
              },
            ]}>
            <Image
              source={Icons.facebook_icon}
              style={styles.iconStyle}
              resizeMode="contain"
            />
            <View style={styles.textViewStyle}>
              <Text style={styles.textStyle}>Facebook</Text>
              <Image source={Icons.right_arrow} style={styles.iconsStyle} />
            </View>
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => Linking.openURL(this.state.appData.instagram)}
          activeOpacity={0.8}>
          <View style={[styles.viewMainStyle]}>
            <Image
              source={Icons.instagram_icon}
              style={styles.iconStyle}
              resizeMode="contain"
            />
            <View style={styles.textViewStyle}>
              <Text style={styles.textStyle}>Instagram</Text>
              <Image source={Icons.right_arrow} style={styles.iconsStyle} />
            </View>
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => this.onRateUpdateUs()}
          activeOpacity={0.8}>
          <View style={[styles.viewMainStyle]}>
            <Image
              source={Icons.favorite}
              style={styles.iconStyle}
              resizeMode="contain"
            />
            <View style={styles.textViewStyle}>
              <Text style={styles.textStyle}>Rate Us</Text>
              <Image source={Icons.right_arrow} style={styles.iconsStyle} />
            </View>
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => this.onPressFeedback()}
          activeOpacity={0.8}>
          <View
            style={[
              styles.viewMainStyle,
              {
                borderBottomLeftRadius: 10,
                borderBottomRightRadius: 10,
              },
            ]}>
            <Image
              source={Icons.good_review}
              style={styles.iconStyle}
              resizeMode="contain"
            />
            <View style={styles.textViewStyle}>
              <Text style={styles.textStyle}>Feedback</Text>
              <Image source={Icons.right_arrow} style={styles.iconsStyle} />
            </View>
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => this.onPressTermsofUse()}
          activeOpacity={0.8}>
          <View
            style={[
              styles.viewMainStyle,
              {
                marginTop: hp('2%'),
                borderTopLeftRadius: 10,
                borderTopRightRadius: 10,
              },
            ]}>
            <Image
              source={Icons.ranking}
              style={styles.iconStyle}
              resizeMode="contain"
            />
            <View style={styles.textViewStyle}>
              <Text style={styles.textStyle}>Term of Use</Text>
              <Image source={Icons.right_arrow} style={styles.iconsStyle} />
            </View>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => this.onPressPrivacy()}
          activeOpacity={0.8}>
          <View
            style={[
              styles.viewMainStyle,
              {
                borderBottomLeftRadius: 10,
                borderBottomRightRadius: 10,
              },
            ]}>
            <Image
              source={Icons.lock}
              style={styles.iconStyle}
              resizeMode="contain"
            />
            <View style={styles.textViewStyle}>
              <Text style={styles.textStyle}>Privacy Policy</Text>
              <Image source={Icons.right_arrow} style={styles.iconsStyle} />
            </View>
          </View>
        </TouchableOpacity>

        <View
          style={{
            marginStart: wp('3%'),
            marginTop: hp('2%'),
            marginBottom: hp('2%'),
          }}>
          <Text style={{...Fonts.r1, color: Colors.lightGray}}>
            Version : 1.0
          </Text>
        </View>
      </ScrollView>
    );
  }
}
export default MoreScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.darkBlack,
  },
  viewMainStyle: {
    backgroundColor: Colors.lightBlack,
    padding: hp('2%'),
    marginHorizontal: wp('2%'),
    flexDirection: 'row',
    alignItems: 'center',
  },
  textViewStyle: {
    paddingStart: wp('3%'),
    flexDirection: 'row',
    paddingEnd: wp('3%'),
    alignItems: 'center',
  },
  textStyle: {...Fonts.m1, color: Colors.white, width: wp('70%')},
  iconStyle: {
    width: 30,
    height: 30,
  },
  iconsStyle: {
    width: 25,
    height: 25,
  },
});
