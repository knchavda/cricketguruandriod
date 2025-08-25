import React, {Component} from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  RefreshControl,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {PlaceholderLive} from '../components/PlaceholderLive';
import {Icons, Colors, Images, Fonts} from '../constants';
import messaging from '@react-native-firebase/messaging';
import {
  apiUrl,
  apiUrls,
  apiKey,
  apiToken,
  bannerAdsUnitId,
} from '../core/baseUrl';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {CountContext} from '../core/context';
import BannerAds from '../components/BannerAds';
class HomeLiveScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      isLoading: true,
      refreshing: true,
      match: [],
      count: '1',
    };
    this.getToken();
  }

  liveMatchData = () => {
    fetch(apiUrl + '/liveMatchList/' + apiToken)
      .then(response => response.json())
      .then(responseJson => {
        this.setState({
          match: responseJson.data,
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
        console.log(error);
      });
  };

  sendToken = fcmToken => {
    const data = new FormData();
    data.append('fcm_id', fcmToken);
    data.append('api_key', apiKey);
    fetch(apiUrls + '/mobile_api_v2/groundline/update_user.php', {
      method: 'POST',
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      body: data,
    })
      .then(response => response.json())
      .then(responseJson => {
        // console.log(responseJson);
        null;
      })
      .catch(error => {
        console.log(error);
      });
  };

  _onPressMatch = async (matchId, series, sId) => {
    // contxt.setCount(value => value + 1);
    this.props.navigation.navigate('MatchDetailScreen', {
      screen: 'MatchLiveScreen',
      match_id: matchId,
      match_title: series,
      series_id: sId,
      match_status: 'LIVE',
    });
  };

  componentDidMount() {
    this.liveMatchData();
    this._unsubscribe = this.props.navigation.addListener('focus', async () => {
      const countVal = await AsyncStorage.getItem('count');
      this.setState({count: countVal});
      this.liveMatchData();
      this._interval = setInterval(() => {
        if (this.state.match.length != 0) {
          this.liveMatchData();
        }
      }, 3000);
    });
    this._unsubscribes = this.props.navigation.addListener('blur', () => {
      clearInterval(this._interval);
    });
  }

  componentWillUnmount() {
    clearInterval(this._interval);
    this._unsubscribe();
    this._unsubscribes();
  }

  getToken = async () => {
    try {
      var fcmToken = await messaging().getToken();
      this.sendToken(fcmToken);
    } catch (error) {
      null;
    }
  };

  onEmptyList = () => {
    return (
      <View
        style={{
          marginVertical: hp('5%'),
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        <Image
          source={Icons.no_macch}
          style={{width: wp('70%'), height: wp('70%')}}
          resizeMode="contain"
        />
        <Text style={{color: Colors.lightGray, ...Fonts.s1}}>
          No Match is Live Currently.
        </Text>
        <TouchableOpacity
          style={{
            marginTop: hp('3%'),
            width: wp('70%'),
            justifyContent: 'center',
            alignItems: 'center',
            padding: 12,
            borderRadius: 5,
            backgroundColor: Colors.lightBlack,
          }}
          onPress={() => this.props.navigation.navigate('HomeUpcomingScreen')}
          activeOpacity={0.5}>
          <Text style={{color: Colors.white, ...Fonts.m1}}>
            Check Upcoming matches
          </Text>
        </TouchableOpacity>
      </View>
    );
  };

  render() {
    if (this.state.isLoading) {
      return (
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
          }}>
          <PlaceholderLive />
        </View>
      );
    }
    return (
      // <CountContext.Consumer>
      //   {contxt => (
          <View style={styles.container}>
            <FlatList
              ListEmptyComponent={this.onEmptyList}
              refreshControl={
                <RefreshControl
                  refreshing={this.state.refreshing}
                  onRefresh={this.liveMatchData}
                />
              }
              data={this.state.match}
              keyExtractor={(item, index) => index.toString()}
              renderItem={({item, index}) => {
                return (
                  <View style={{marginTop: hp('1%')}}>
                    <TouchableOpacity
                      onPress={() =>
                        this._onPressMatch(
                          item.match_id,
                          item.series,
                          item.series_id,
                          // contxt,
                        )
                      }
                      activeOpacity={0.8}>
                      <View
                        style={{
                          backgroundColor: Colors.lightBlack,
                          marginHorizontal: wp('2%'),
                          borderRadius: 5,
                          marginTop: hp('.5%'),
                          marginBottom: hp('.5%'),
                          elevation: 0.5,
                          paddingVertical: hp('1.5%'),
                        }}>
                        <View
                          style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            alignItems: 'stretch',
                            paddingHorizontal: wp('2%'),
                            paddingBottom: hp('1.5%'),
                          }}>
                          <View style={{width: wp('76%')}}>
                            <Text
                              style={{
                                ...Fonts.s2,
                                color: Colors.lightGray,
                              }}>
                              {item.series}
                            </Text>
                          </View>
                          <View style={{width: wp('16%')}}>
                            <Text
                              style={{
                                ...Fonts.s2,
                                color: Colors.lightGray,
                                textAlign: 'right',
                              }}>
                              {item.match_type}
                            </Text>
                          </View>
                        </View>
                        <View
                          style={{
                            flexDirection: 'row',
                            marginHorizontal: wp('2%'),
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            // paddingBottom: hp('2%'),
                            // borderBottomWidth: 0.5,
                            // borderBottomColor: '#78787880',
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
                                  uri: item.team_a_img,
                                }}
                              />
                            </View>
                            <View>
                              <Text
                                style={{
                                  ...Fonts.m2,
                                  color: Colors.white,
                                  paddingStart: wp('2%'),
                                }}>
                                {item.team_a_short}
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
                            <View
                              style={{
                                width: 10,
                                height: 10,
                                borderRadius: 10 / 2,
                                backgroundColor: Colors.red,
                                marginEnd: wp('2%'),
                              }}
                            />
                            <View>
                              <Text
                                style={{
                                  ...Fonts.r1,
                                  color: Colors.white,
                                  // textAlign: 'center',
                                }}>
                                LIVE
                              </Text>
                            </View>
                          </View>
                          <View
                            style={{
                              alignItems: 'center',
                              justifyContent: 'center',
                              flexDirection: 'row',
                            }}>
                            <View>
                              <Text
                                style={{
                                  ...Fonts.m2,
                                  color: Colors.white,
                                  paddingEnd: wp('2%'),
                                }}>
                                {item.team_b_short}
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
                                  uri: item.team_b_img,
                                }}
                              />
                            </View>
                          </View>
                        </View>
                        <View
                          style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            paddingHorizontal: wp('2%'),
                            paddingBottom: hp('1.5%'),
                            marginTop: hp('1.5%'),
                          }}>
                          <View
                            style={{
                              alignItems: 'baseline',
                              flexDirection: 'row',
                            }}>
                            {item.team_a_score === '' ? (
                              <Text
                                style={{
                                  ...Fonts.m2,
                                  color: Colors.lightGray,
                                }}>
                                Yet to bat
                              </Text>
                            ) : (
                              <View>
                                {item.team_a_score &&
                                  Object.keys(item.team_a_score).length != 0 &&
                                  Object.values(item.team_a_score).map(
                                    entry => (
                                      <View
                                        style={{
                                          alignItems: 'baseline',
                                          flexDirection: 'row',
                                        }}>
                                        <Text
                                          style={{
                                            ...Fonts.b3,
                                            color: Colors.white,
                                          }}>
                                          {entry.score}/{entry.wicket}
                                        </Text>

                                        <Text
                                          style={{
                                            ...Fonts.m2,
                                            color: Colors.lightGray,
                                            marginStart: wp('1%'),
                                          }}>
                                          {entry.over}
                                        </Text>
                                      </View>
                                    ),
                                  )}
                              </View>
                            )}
                          </View>
                          <View
                            style={{
                              alignItems: 'baseline',
                              flexDirection: 'row',
                            }}>
                            {item.team_b_score == '' ? (
                              <Text
                                style={{
                                  ...Fonts.m2,
                                  color: Colors.lightGray,
                                }}>
                                Yet to bat
                              </Text>
                            ) : (
                              <View>
                                {item.team_b_score &&
                                  Object.keys(item.team_b_score).length != 0 &&
                                  Object.values(item.team_b_score).map(
                                    entry => (
                                      <View
                                        style={{
                                          alignItems: 'baseline',
                                          flexDirection: 'row',
                                        }}>
                                        <Text
                                          style={{
                                            ...Fonts.b3,
                                            color: Colors.white,
                                          }}>
                                          {entry.score}/{entry.wicket}
                                        </Text>

                                        <Text
                                          style={{
                                            ...Fonts.m2,
                                            color: Colors.lightGray,
                                            marginStart: wp('1%'),
                                          }}>
                                          {entry.over}
                                        </Text>
                                      </View>
                                    ),
                                  )}
                              </View>
                            )}
                          </View>
                        </View>

                        {item.odds_event_key === '' ? (
                          <View
                            style={{
                              flexDirection: 'row',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              marginHorizontal: wp('2%'),
                              // marginTop: hp('2%'),
                              paddingTop: hp('1.5%'),
                              borderTopWidth: 0.5,
                              borderTopColor: '#78787880',
                            }}>
                            <View style={{width: wp('90%')}}>
                              <Text
                                style={{
                                  ...Fonts.b1,
                                  color: Colors.yellow,
                                }}>
                                {item.live}
                              </Text>
                            </View>
                          </View>
                        ) : (
                          <View>
                            {item.odds_team1 === '' &&
                            item.odds_team2 === '' ? (
                              <View
                                style={{
                                  flexDirection: 'row',
                                  justifyContent: 'space-between',
                                  alignItems: 'center',
                                  marginHorizontal: wp('2%'),
                                  // marginTop: hp('2%'),
                                  paddingTop: hp('1.5%'),
                                  borderTopWidth: 0.5,
                                  borderTopColor: '#78787880',
                                }}>
                                <View style={{width: wp('90%')}}>
                                  <Text
                                    style={{
                                      ...Fonts.b1,
                                      color: Colors.yellow,
                                    }}>
                                    {item.live}
                                  </Text>
                                </View>
                              </View>
                            ) : (
                              <View
                                style={{
                                  flexDirection: 'row',
                                  justifyContent: 'space-between',
                                  alignItems: 'center',
                                  marginHorizontal: wp('2%'),
                                  // marginTop: hp('2%'),
                                  paddingTop: hp('1.5%'),
                                  borderTopWidth: 0.5,
                                  borderTopColor: '#78787880',
                                }}>
                                <View style={{width: wp('45%')}}>
                                  <Text
                                    style={{
                                      ...Fonts.b1,
                                      color: Colors.yellow,
                                    }}>
                                    {/* {item.fav_team} */}
                                    {'Favourite:'}
                                  </Text>
                                </View>
                                <View
                                  style={{
                                    flexDirection: 'row',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                  }}>
                                  <View
                                    style={{
                                      marginStart: wp('2%'),
                                      borderRadius: 5,
                                      backgroundColor: Colors.red,
                                      padding: 8,
                                    }}>
                                    <Text
                                      style={{
                                        ...Fonts.s1,
                                        color: Colors.white,
                                      }}>
                                      {item.fav_team}
                                    </Text>
                                  </View>
                                  <View
                                    style={{
                                      marginStart: wp('2%'),
                                      borderRadius: 5,
                                      backgroundColor: Colors.green,
                                      padding: 8,
                                    }}>
                                    <Text
                                      style={{
                                        ...Fonts.s1,
                                        color: Colors.white,
                                      }}>
                                      {item.min_rate}
                                    </Text>
                                  </View>
                                  <View
                                    style={{
                                      marginStart: wp('2%'),
                                      borderRadius: 5,
                                      backgroundColor: Colors.sky,
                                      padding: 8,
                                    }}>
                                    <Text
                                      style={{
                                        ...Fonts.s1,
                                        color: Colors.white,
                                      }}>
                                      {item.max_rate}
                                    </Text>
                                  </View>
                                </View>
                              </View>
                            )}
                          </View>
                        )}
                      </View>
                    </TouchableOpacity>
                  </View>
                );
              }}
            />
              <BannerAds />
          </View>
      //   )}
      // </CountContext.Consumer>
    );
  }
}
export default HomeLiveScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.darkBlack,
  },
});
