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
import {apiUrl, apiKey, apiToken} from '../core/baseUrl';
class BrowseSeriesMatchesScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      seriesId: this.props.route.params.series_id,
      isLoading: true,
      refreshing: true,
      seriesMatch: [],
    };
  }

  componentDidMount() {
    this.seriesMatchData();
  }

  seriesMatchData = () => {
    const data = new FormData();
    data.append('series_id', this.state.seriesId);
    fetch(apiUrl + '/matchesBySeriesId/' + apiToken, {
      method: 'POST',
      headers: {
        'Content-Type': 'multipart/form-∂data',
      },
      body: data,
    })
      .then(response => response.json())
      .then(responseJson => {
        // console.log(responseJson);
        this.setState({
          seriesMatch: responseJson.data,
          isLoading: false,
          refreshing: false,
        });
      })
      .catch(error => {
        console.log(error);
      });
  };

  _onPressMatch = (matchId, teamashort, teambshort, sId) => {
    this.props.navigation.navigate('MatchDetailScreen', {
      match_id: matchId,
      match_title: teamashort + ' Vs ' + teambshort,
      match_status: 'UPCOMING',
      series_id: sId,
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
      <View style={styles.container}>
        <View>
          <FlatList
            ListEmptyComponent={this.onEmptyList}
            refreshControl={
              <RefreshControl
                refreshing={this.state.refreshing}
                onRefresh={this.seriesMatchData}
              />
            }
            data={this.state.seriesMatch}
            keyExtractor={item => item.match_id.toString()}
            renderItem={({item, index}) => {
              return (
                <View style={{marginTop: hp('1%')}}>
                  <TouchableOpacity
                    onPress={() =>
                      this._onPressMatch(
                        item.match_id,
                        item.team_a_short,
                        item.team_b_short,
                        item.series_id,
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
                          // alignItems: 'center',
                          paddingHorizontal: wp('2%'),
                          paddingBottom: hp('2%'),
                        }}>
                        <View style={{width: wp('70%')}}>
                          <Text
                            style={{
                              ...Fonts.s2,
                              color: Colors.white,
                            }}>
                            {item.venue}
                          </Text>
                          <Text
                            style={{
                              ...Fonts.r1,
                              color: Colors.lightGray,
                            }}>
                            {item.date_wise}
                          </Text>
                        </View>
                        <View style={{width: wp('20%')}}>
                          <Text
                            style={{
                              ...Fonts.s2,
                              color: Colors.white,
                              textAlign: 'right',
                            }}>
                            {item.matchs}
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
                          style={{flexDirection: 'column', width: wp('60%')}}>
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
                    </View>
                  </TouchableOpacity>
                </View>
              );
            }}
          />
        </View>
      </View>
    );
  }
}
export default BrowseSeriesMatchesScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.darkBlack,
  },
});
