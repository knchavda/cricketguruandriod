import React, {Component} from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  RefreshControl,
  FlatList,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {ProgressBar} from '@react-native-community/progress-bar-android';
import EmptyList from '../components/EmptyList';
import {Icons, Colors, Images, Fonts} from '../constants';
import {apiUrl, apiKey, apiToken, bannerAdsUnitId} from '../core/baseUrl';
import BannerAds from '../components/BannerAds';
class MatchInfoScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      isLoading: true,
      refreshing: true,
      collapsed: false,
      collapseds: false,
      matchDetails: {},
      matchId: this.props.route.params.match_id,
      matchStatus: this.props.route.params.match_status,
    };
  }

  componentDidMount() {
    this.matchInfoData();
  }

  matchInfoData = () => {
    const data = new FormData();
    data.append('match_id', this.state.matchId);
    fetch(apiUrl + '/matchInfo/' + apiToken, {
      method: 'POST',
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      body: data,
    })
      .then(response => response.json())
      .then(responseJson => {
        this.setState({
          matchDetails: responseJson.data,
          isLoading: false,
          refreshing: false,
        });
      })
      .catch(error => {
        console.log(error);
      });
  };

  onEmptyList = () => {
    return <EmptyList label="No Data Available." icon={Icons.no_macch} />;
  };

  onPressPlayingXI = () => {
    this.props.navigation.navigate('PlayingXIScreen', {
      match_id: this.state.matchId,
      match_status: this.state.matchStatus,
    });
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
      <View style={styles.container}>
        <ScrollView
          refreshControl={
            <RefreshControl
              refreshing={this.state.refreshing}
              onRefresh={this.matchInfoData}
            />
          }>
          <View
            style={{
              backgroundColor: Colors.lightBlack,
              marginHorizontal: wp('2%'),
              borderRadius: 5,
              marginTop: hp('2%'),
              marginBottom: hp('.5%'),
              elevation: 0.5,
              paddingVertical: hp('3%'),
            }}>
            <View
              style={{
                flexDirection: 'row',
                marginHorizontal: wp('2%'),
                alignItems: 'center',
                justifyContent: 'space-between',
              }}>
              <View
                style={{
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexDirection: 'row',
                }}>
                <View
                  style={{
                    borderColor: Colors.lightGray,
                    borderWidth: 0.5,
                    height: wp('10%'),
                    width: wp('10%'),
                    borderRadius: wp('10/2%'),
                  }}>
                  <Image
                    style={{
                      height: wp('10%'),
                      width: wp('10%'),
                      borderRadius: wp('10/2%'),
                    }}
                    source={{
                      uri: this.state.matchDetails.team_a_img,
                    }}
                  />
                </View>
                <View style={{width: wp('20%')}}>
                  <Text
                    style={{
                      ...Fonts.m2,
                      color: Colors.white,
                      paddingStart: wp('2%'),
                      textAlign: 'left',
                    }}>
                    {this.state.matchDetails.team_a}
                  </Text>
                </View>
              </View>

              <View
                style={{
                  backgroundColor: Colors.darkGray,
                  paddingHorizontal: hp('3%'),
                  paddingVertical: hp('1%'),
                  borderRadius: 5,
                  alignItems: 'center',
                  flexDirection: 'row',
                }}>
                <View>
                  <Text
                    style={{
                      ...Fonts.m1,
                      color: Colors.yellow,
                      // textAlign: 'center',
                    }}>
                    V/S
                  </Text>
                </View>
              </View>
              <View
                style={{
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexDirection: 'row',
                }}>
                <View style={{width: wp('20%')}}>
                  <Text
                    style={{
                      ...Fonts.m2,
                      color: Colors.white,
                      paddingEnd: wp('2%'),
                      textAlign: 'right',
                    }}>
                    {this.state.matchDetails.team_b}
                  </Text>
                </View>
                <View
                  style={{
                    borderColor: Colors.lightGray,
                    borderWidth: 0.5,
                    height: wp('10%'),
                    width: wp('10%'),
                    borderRadius: wp('10/2%'),
                  }}>
                  <Image
                    style={{
                      height: wp('10%'),
                      width: wp('10%'),
                      borderRadius: wp('10/2%'),
                    }}
                    source={{
                      uri: this.state.matchDetails.team_b_img,
                    }}
                  />
                </View>
              </View>
            </View>
          </View>
          {this.state.matchDetails.toss === '' ? null : (
            <View
              style={{
                backgroundColor: Colors.lightBlack,
                marginHorizontal: wp('2%'),
                borderRadius: 5,
                marginVertical: hp('2%'),
                paddingVertical: hp('2%'),
                paddingHorizontal: wp('2%'),
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              <Image
                source={Icons.logo_icon}
                style={{height: 35, width: 35}}
                resizeMode="contain"
              />
              <Text
                style={{
                  ...Fonts.r2,
                  color: Colors.yellow,
                  marginStart: wp('2%'),
                  width: wp('80%'),
                }}>
                {this.state.matchDetails.toss}
              </Text>
            </View>
          )}

          <View
            style={{
              backgroundColor: Colors.lightBlack,
              marginHorizontal: wp('2%'),
              borderRadius: 5,
              marginVertical: hp('2%'),
              paddingVertical: hp('2%'),
              paddingHorizontal: wp('2%'),
            }}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}>
              <View>
                <Image
                  source={Images.batsman_1}
                  style={{height: 75, width: 75}}
                  resizeMode="contain"
                />
              </View>
              <View style={{alignItems: 'center'}}>
                <Text
                  style={{
                    ...Fonts.r2,
                    color: Colors.yellow,
                  }}>
                  {this.state.matchDetails.team_a_short} vs{' '}
                  {this.state.matchDetails.team_b_short}
                </Text>
                <Text
                  style={{
                    ...Fonts.r2,
                    color: Colors.white,
                  }}>
                  {this.state.matchDetails.match_date},
                  {this.state.matchDetails.match_time}
                </Text>
              </View>
              <View>
                <Image
                  source={Images.batsman_2}
                  style={{height: 75, width: 75}}
                  resizeMode="contain"
                />
              </View>
            </View>
            <View
              style={{
                marginTop: hp('2%'),
                paddingBottom: hp('2%'),
                borderBottomWidth: 0.5,
                borderBottomColor: '#78787880',
              }}>
              <Text style={{...Fonts.m1, color: Colors.lightGray}}>Match</Text>
              <Text
                style={{...Fonts.m2, color: Colors.white, marginTop: hp('1%')}}>
                {this.state.matchDetails.team_a} vs{' '}
                {this.state.matchDetails.team_b},{' '}
                {this.state.matchDetails.matchs}
              </Text>
            </View>
            <View
              style={{
                marginTop: hp('1%'),
                paddingBottom: hp('2%'),
                borderBottomWidth: 0.5,
                borderBottomColor: '#78787880',
              }}>
              <Text style={{...Fonts.m1, color: Colors.lightGray}}>Series</Text>
              <Text
                style={{...Fonts.m2, color: Colors.white, marginTop: hp('1%')}}>
                {this.state.matchDetails.series}
              </Text>
            </View>
            <View
              style={{
                marginTop: hp('1%'),
                paddingBottom: hp('2%'),
                borderBottomWidth: 0.5,
                borderBottomColor: '#78787880',
              }}>
              <Text style={{...Fonts.m1, color: Colors.lightGray}}>
                Date & Time
              </Text>
              <Text
                style={{...Fonts.m2, color: Colors.white, marginTop: hp('1%')}}>
                {this.state.matchDetails.match_date},
                {this.state.matchDetails.match_time}
              </Text>
            </View>
            <View
              style={{
                marginTop: hp('1%'),
              }}>
              <Text style={{...Fonts.m1, color: Colors.lightGray}}>Venue</Text>
              <Text
                style={{...Fonts.m2, color: Colors.white, marginTop: hp('1%')}}>
                {this.state.matchDetails.venue}
              </Text>
            </View>
          </View>
          <TouchableOpacity onPress={() => this.onPressPlayingXI()}>
            <View
              style={{
                backgroundColor: Colors.lightBlack,
                marginHorizontal: wp('2%'),
                borderRadius: 5,
                marginBottom: hp('5%'),
                paddingVertical: hp('2%'),
                paddingHorizontal: wp('2%'),
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              {this.state.matchStatus === 'UPCOMING' ? (
                <Text
                  style={{
                    ...Fonts.b2,
                    color: Colors.white,
                    marginStart: wp('2%'),
                    width: wp('80%'),
                  }}>
                  Squads
                </Text>
              ) : (
                <Text
                  style={{
                    ...Fonts.b2,
                    color: Colors.white,
                    marginStart: wp('2%'),
                    width: wp('80%'),
                  }}>
                  Playing XI
                </Text>
              )}

              <Image
                source={Icons.right_arrow}
                style={{height: 25, width: 25}}
                resizeMode="contain"
              />
            </View>
          </TouchableOpacity>
        </ScrollView>
        <View>
          <BannerAds />
        </View>
      </View>
    );
  }
}
export default MatchInfoScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.darkBlack,
  },
});
