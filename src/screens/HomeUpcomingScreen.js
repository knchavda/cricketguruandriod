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
import EmptyList from '../components/EmptyList';
import {Icons, Colors, Images, Fonts} from '../constants';
import {apiUrl, apiKey, apiToken, bannerAdsUnitId} from '../core/baseUrl';
import {CountContext} from '../core/context';
import BannerAds from '../components/BannerAds';
class HomeUpcomingScreen extends Component {
  // static contextType = CountContext;
  constructor(props) {
    super(props);
    this.state = {
      isLoading: true,
      refreshing: true,
      matchs: [],
      matchData: {},
      count: '1',
    };
  }

  componentDidMount() {
    // console.log(this.context, 'context---- upcoming');
    this.matchData();
    this._unsubscribe = this.props.navigation.addListener('focus', async () => {
      this.matchData();
    });
  }

  componentWillUnmount() {
    this._unsubscribe();
  }

  matchData = () => {
    fetch(apiUrl + '/upcomingMatches/' + apiToken)
      .then(response => response.json())
      .then(responseJson => {
        // console.log(responseJson);
        this.setState({
          matchs: responseJson.data,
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

  _onPressMatch = async (matchId, series, sId) => {
    // contxt.setCount(value => value + 1);
    this.props.navigation.navigate('MatchDetailScreen', {
      match_id: matchId,
      match_title: series,
      series_id: sId,
      match_status: 'UPCOMING',
    });
  };

  onEmptyList = () => {
    return <EmptyList label="No Match Available." icon={Icons.no_macch} />;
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
                  onRefresh={this.matchData}
                />
              }
              data={this.state.matchs}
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
                          paddingVertical: hp('2%'),
                        }}>
                        <View
                          style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            alignItems: 'stretch',
                            paddingHorizontal: wp('2%'),
                            paddingBottom: hp('2%'),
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
                              flexDirection: 'column',
                              width: wp('60%'),
                            }}>
                            <View
                              style={{
                                flexDirection: 'row',
                                // width: wp('20%'),
                              }}>
                              <View
                                style={{
                                  alignContent: 'center',
                                  alignItems: 'center',
                                  borderColor: Colors.lightGray,
                                  borderWidth: 0.5,
                                  height: wp('10%'),
                                  width: wp('10%'),
                                  borderRadius: wp('10/2%'),
                                  // flexDirection: 'row',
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
                              <View
                                style={{
                                  marginStart: wp('1%'),
                                  alignItems: 'center',
                                  flexDirection: 'row',
                                  // width: wp('25%'),
                                }}>
                                <Text
                                  style={{
                                    ...Fonts.m2,
                                    color: Colors.white,
                                    marginStart: wp('1%'),
                                  }}>
                                  {item.team_a}
                                </Text>
                              </View>
                            </View>
                            <View
                              style={{
                                flexDirection: 'row',
                                marginTop: hp('1%'),
                              }}>
                              <View
                                style={{
                                  alignContent: 'center',
                                  alignItems: 'center',
                                  borderColor: Colors.lightGray,
                                  borderWidth: 0.5,
                                  height: wp('10%'),
                                  width: wp('10%'),
                                  borderRadius: wp('10/2%'),
                                  // flexDirection: 'row',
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
                              <View
                                style={{
                                  // width: wp('27%'),
                                  marginStart: wp('1%'),
                                  alignItems: 'center',
                                  flexDirection: 'row',
                                }}>
                                <Text
                                  style={{
                                    ...Fonts.m2,
                                    color: Colors.white,
                                    marginStart: wp('1%'),
                                  }}>
                                  {item.team_b}
                                </Text>
                              </View>
                            </View>
                          </View>
                          <View
                            style={{
                              width: wp('25%'),
                              backgroundColor: Colors.darkGray,
                              padding: 10,
                              borderRadius: 5,
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}>
                            <Text
                              style={{
                                ...Fonts.r1,
                                color: Colors.white,
                                textAlign: 'center',
                              }}>
                              {item.match_date}
                            </Text>
                            <Text
                              style={{
                                ...Fonts.s1,
                                color: Colors.yellow,
                                textAlign: 'center',
                              }}>
                              {item.match_time}
                            </Text>
                          </View>
                        </View>
                        <View>
                          {item.max_rate === '' &&
                          item.min_rate === '' ? null : (
                            <View
                              style={{
                                flexDirection: 'row',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                marginHorizontal: wp('2%'),
                                marginTop: hp('1.5%'),
                                paddingTop: hp('1.5%'),
                                borderTopWidth: 0.5,
                                borderTopColor: '#78787880',
                              }}>
                              <View>
                                <Text
                                  style={{
                                    ...Fonts.s1,
                                    color: Colors.white,
                                  }}>
                                  Favourite:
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
                      </View>
                    </TouchableOpacity>
                  </View>
                );
              }}
            />
            <View>
              <BannerAds />
            </View>
          </View>
      //   )}
      // </CountContext.Consumer>
    );
  }
}
export default HomeUpcomingScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.darkBlack,
  },
});
