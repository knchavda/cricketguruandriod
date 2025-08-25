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
import {PlaceholderCommon} from '../components/PlaceholderCommon';
import EmptyList from '../components/EmptyList';
import {Icons, Colors, Images, Fonts} from '../constants';
import {apiUrl, apiKey, apiToken, bannerAdsUnitId} from '../core/baseUrl';
import InterstitialAds from '../components/InterstitialAds';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {CountContext} from '../core/context';
import BannerAds from '../components/BannerAds';
class HomeFinishedScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      isLoading: true,
      refreshing: true,
      match: [],
      count: '1',
    };
  }

  componentDidMount() {
    this.matchData();
    this._unsubscribe = this.props.navigation.addListener('focus', async () => {
      const countVal = await AsyncStorage.getItem('count');
      this.setState({count: countVal});
      this.matchData();
    });
  }

  componentWillUnmount() {
    this._unsubscribe();
  }

  matchData = () => {
    fetch(apiUrl + '/recentMatches/' + apiToken)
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

  _onPressMatch = async (matchId, series, sId) => {
    // contxt.setCount(value => value + 1);
    this.props.navigation.navigate('MatchDetailScreen', {
      screen: 'MatchLiveScreen',
      match_id: matchId,
      match_title: series,
      series_id: sId,
      match_status: 'COMPLETED',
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
          <PlaceholderCommon />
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
                          }}>
                          <View
                            style={{
                              flexDirection: 'column',
                              width: wp('60%'),
                            }}>
                            <View
                              style={{
                                flexDirection: 'row',
                                alignItems: 'center',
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
                                  alignItems: 'baseline',
                                  flexDirection: 'row',
                                  // width: wp('25%'),
                                }}>
                                <Text
                                  style={{
                                    ...Fonts.m2,
                                    color: Colors.white,
                                    marginStart: wp('1%'),
                                  }}>
                                  {item.team_a_short}
                                </Text>
                                <Text
                                  style={{
                                    ...Fonts.m2,
                                    color: Colors.white,
                                    marginStart: wp('1%'),
                                  }}>
                                  {item.team_a_scores}
                                </Text>
                                <Text
                                  style={{
                                    ...Fonts.m1,
                                    color: Colors.lightGray,
                                    marginStart: wp('1%'),
                                  }}>
                                  {item.team_a_over}
                                </Text>
                              </View>
                            </View>
                            <View
                              style={{
                                flexDirection: 'row',
                                marginTop: hp('1%'),
                                alignItems: 'center',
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
                                  alignItems: 'baseline',
                                  flexDirection: 'row',
                                }}>
                                <Text
                                  style={{
                                    ...Fonts.m2,
                                    color: Colors.white,
                                    marginStart: wp('1%'),
                                  }}>
                                  {item.team_b_short}
                                </Text>
                                <Text
                                  style={{
                                    ...Fonts.m2,
                                    color: Colors.white,
                                    marginStart: wp('1%'),
                                  }}>
                                  {item.team_b_scores}
                                </Text>
                                <Text
                                  style={{
                                    ...Fonts.m1,
                                    color: Colors.lightGray,
                                    marginStart: wp('1%'),
                                  }}>
                                  {item.team_b_over}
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
                            }}>
                            <Text
                              style={{
                                ...Fonts.s1,
                                color: Colors.white,
                                textAlign: 'center',
                              }}>
                              {item.result}
                            </Text>
                          </View>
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
export default HomeFinishedScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.darkBlack,
  },
});
