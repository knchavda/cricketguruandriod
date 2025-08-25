import React, {Component} from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  FlatList,
  RefreshControl,
  TouchableOpacity,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {PlaceholderNews} from '../components/PlaceholderNews';
import NoConnection from '../components/NoConnection';
import EmptyList from '../components/EmptyList';
import OfflineMessage from '../components/OfflineMessage';
import {Icons, Colors, Images, Fonts} from '../constants';
import {SwiperFlatList} from 'react-native-swiper-flatlist';
import {PieChart} from 'react-native-gifted-charts';
import messaging from '@react-native-firebase/messaging';
class PollsScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      isLoading: true,
      refreshing: true,
      connection: false,
      pollSelectedId: '',
      pollMatchId: '',
      fcmId: '',
      pollData: [
        {
          id: '1',
          matchName: 'South Africa tour of India tour of India',
          date: '25 Feb, 2022 | 03:30 AM',
          place: 'Hagley Oval, Christchurch',
          team1ShortName: 'IND',
          team1Logo: Images.ind_flag,
          team2ShortName: 'SA',
          team2Logo: Images.sa_flag,
          isAnswered: true,
          pollOption: [
            {
              team_id: '1',
              name: 'India',
            },
            {
              team_id: '4',
              name: 'South Africa',
            },
            {
              team_id: '3',
              name: 'TIE',
            },
          ],
          myPoll: 'IND',
          pieData: [
            {value: 54, color: '#177AD5', text: '54%'},
            {value: 40, color: '#79D2DE', text: '30%'},
            {value: 20, color: '#ED6665', text: '26%'},
          ],
        },
        {
          id: '2',
          matchName: 'South Africa tour of India',
          date: '25 Feb, 2022 | 03:30 AM',
          place: 'Hagley Oval, Christchurch',
          team1ShortName: 'IND',
          team1Logo: Images.ind_flag,
          team2ShortName: 'SA',
          team2Logo: Images.sa_flag,
          pollOption: [
            {
              team_id: '5',
              name: 'India',
            },
            {
              team_id: '8',
              name: 'South Africa',
            },
            {
              team_id: '9',
              name: 'TIE',
            },
          ],
        },
        {
          id: '3',
          matchName: 'South Africa tour of India',
          date: '25 Feb, 2022 | 03:30 AM',
          place: 'Hagley Oval, Christchurch',
          team1ShortName: 'IND',
          team1Logo: Images.ind_flag,
          team2ShortName: 'SA',
          team2Logo: Images.sa_flag,
          pollOption: [
            {
              team_id: '11',
              name: 'India',
            },
            {
              team_id: '12',
              name: 'South Africa',
            },
            {
              team_id: '13',
              name: 'TIE',
            },
          ],
        },
      ],
      apiPollData: [],
    };
  }

  getToken = async () => {
    try {
      var fcmToken = await messaging().getToken();
      this.setState({
        fcmId: fcmToken,
      });
      this.pollData(fcmToken);
    } catch (error) {
      null;
    }
  };

  componentDidMount() {
    this.getToken();
  }

  pollData = fcmToken => {
    const data = new FormData();
    data.append('user_id', fcmToken);
    fetch('https://crickguru.co.in/webapi/get_polls_match_list.php', {
      method: 'POST',
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      body: data,
    })
      .then(response => response.json())
      .then(responseJson => {
        // console.log(JSON.stringify(responseJson));
        this.setState({
          apiPollData: responseJson.list,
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

  refreshPollData = () => {
    const data = new FormData();
    data.append('user_id', this.state.fcmId);
    fetch('https://crickguru.co.in/webapi/get_polls_match_list.php', {
      method: 'POST',
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      body: data,
    })
      .then(response => response.json())
      .then(responseJson => {
        // console.log(JSON.stringify(responseJson));
        this.setState({
          apiPollData: responseJson.list,
        });
      })
      .catch(error => {
        console.log(error);
      });
  };

  sendPollData = () => {
    const data = new FormData();
    data.append('match_id', this.state.pollMatchId);
    data.append('team_id', this.state.pollSelectedId);
    data.append('user_id', this.state.fcmId);
    fetch('https://crickguru.co.in/webapi/my_match_poll.php', {
      method: 'POST',
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      body: data,
    })
      .then(response => response.json())
      .then(responseJson => {
        console.log(responseJson);
        this.refreshPollData();
      })
      .catch(error => {
        console.log(error);
      });
  };

  onEmptyList = () => {
    return <EmptyList label="No News Available." icon={Icons.no_macch} />;
  };

  onPressPollOption = (id, matchId) => {
    this.setState({
      pollSelectedId: id,
      pollMatchId: matchId,
    });
  };

  renderLegend = (text, color) => {
    return (
      <View style={{flexDirection: 'row', alignItems: 'center'}}>
        <View
          style={{
            height: 18,
            width: 18,
            marginRight: 10,
            borderRadius: 4,
            backgroundColor: color || 'white',
          }}
        />
        <Text style={{color: 'white', fontSize: 16}}>{text || ''}</Text>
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
          <PlaceholderNews />
        </View>
      );
    }
    if (this.state.connection) {
      return (
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
          }}>
          <OfflineMessage />
          <NoConnection
            label="Try Again"
            onPress={() => this.refreshPollData()}
          />
        </View>
      );
    }
    return (
      <View style={styles.container}>
        <View style={{alignItems: 'center'}}>
          <SwiperFlatList
            data={this.state.apiPollData}
            index={0}
            showPagination
            // paginationDefaultColor={Colors.darkGray}
            paginationActiveColor={Colors.green}
            paginationStyleItem={{width: 8, height: 8, marginTop: hp('5%')}}
            keyExtractor={item => item.match_id}
            renderItem={({item, index}) => {
              return (
                <View
                  style={{
                    marginTop: hp('2%'),
                    marginBottom: hp('.5%'),
                    height: hp('73%'),
                    borderRadius: 10,
                    width: wp('96%'),
                    marginHorizontal: wp('2%'),
                    paddingHorizontal: wp('3%'),
                    backgroundColor: Colors.lightBlack,
                    elevation: 0.5,
                  }}>
                  <View
                    style={{
                      alignItems: 'flex-start',
                      justifyContent: 'space-between',
                      flexDirection: 'row',
                      paddingVertical: hp('2%'),
                    }}>
                    <Text
                      style={{
                        ...Fonts.m1,
                        color: Colors.white,
                        width: wp('45%'),
                      }}>
                      {item.series}
                    </Text>
                    <Text
                      style={{
                        ...Fonts.r1,
                        color: Colors.lightGray,
                        width: wp('40%'),
                        textAlign: 'right',
                      }}>
                      {item.match_date} | {item.match_time}
                    </Text>
                  </View>
                  <View
                    style={{
                      alignItems: 'center',
                      flexDirection: 'row',
                    }}>
                    <Image
                      style={{
                        height: 16,
                        width: 16,
                        borderRadius: 8,
                        tintColor: Colors.lightGray,
                      }}
                      source={Icons.location_pin}
                    />
                    <Text
                      style={{
                        ...Fonts.r1,
                        color: Colors.lightGray,
                        width: wp('70%'),
                        marginStart: wp('2%'),
                      }}>
                      {item.venue}
                    </Text>
                  </View>
                  <View style={{marginVertical: hp('2%')}}>
                    {item.is_poll_submit ? (
                      <Text
                        style={{
                          ...Fonts.s4,
                          color: Colors.white,
                          textAlign: 'center',
                        }}>
                        Predictions
                      </Text>
                    ) : (
                      <Text
                        style={{
                          ...Fonts.s4,
                          color: Colors.white,
                          textAlign: 'center',
                        }}>
                        Who will win ?
                      </Text>
                    )}
                  </View>
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginHorizontal: wp('5%'),
                    }}>
                    <View style={{alignItems: 'center'}}>
                      <Image
                        style={{
                          height: 60,
                          width: 60,
                          borderRadius: 30,
                        }}
                        source={{uri: item.team_a_img}}
                      />
                      <Text
                        style={{
                          ...Fonts.m2,
                          color: Colors.white,
                        }}>
                        {item.team_a_short}
                      </Text>
                    </View>
                    <View>
                      <Image
                        style={{
                          height: 25,
                          width: 25,
                          tintColor: Colors.sky,
                        }}
                        source={Icons.exchange}
                      />
                    </View>
                    <View style={{alignItems: 'center'}}>
                      <Image
                        style={{
                          height: 60,
                          width: 60,
                          borderRadius: 30,
                        }}
                        source={{uri: item.team_b_img}}
                      />
                      <Text
                        style={{
                          ...Fonts.m2,
                          color: Colors.white,
                        }}>
                        {item.team_b_short}
                      </Text>
                    </View>
                  </View>
                  {item.is_poll_submit ? (
                    <View
                      style={{
                        alignItems: 'center',
                      }}>
                      <View
                        style={{alignItems: 'center', marginStart: wp('5%')}}>
                        <PieChart
                          donut
                          showText
                          textColor="white"
                          radius={115}
                          textSize={18}
                          innerRadius={50}
                          innerCircleColor={Colors.darkBlack}
                          showTextBackground={false}
                          data={item.pieData}
                          centerLabelComponent={() => {
                            return (
                              <View style={{alignItems: 'center'}}>
                                <Text
                                  style={{...Fonts.m1, color: Colors.white}}>
                                  Total Votes
                                </Text>
                                <Text
                                  style={{...Fonts.b1, color: Colors.white}}>
                                  {item.pollVotes}
                                </Text>
                              </View>
                            );
                          }}
                        />
                      </View>
                      <View
                        style={{
                          width: wp('60%'),
                          // backgroundColor: 'red',
                          flexDirection: 'row',
                          justifyContent: 'space-evenly',
                          // alignItems: 'center',
                          // marginTop: hp('1%'),
                        }}>
                        {/* {this.renderLegend(item.team_a_short, '#177AD5')}
                        {this.renderLegend(item.team_b_short, '#79D2DE')}
                        {this.renderLegend(item.poll_Tie, '#ED6665')} */}
                        {this.renderLegend(
                          item.team_a_short,
                          item.pieData[0].color,
                        )}
                        {this.renderLegend(
                          item.team_b_short,
                          item.pieData[1].color,
                        )}
                        {this.renderLegend(
                          item.poll_Tie,
                          item.pieData[2].color,
                        )}
                      </View>
                      <View
                        style={{
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexDirection: 'row',
                          marginVertical: hp('1%'),
                        }}>
                        <Text style={{...Fonts.m2, color: Colors.green}}>
                          My Poll :-{' '}
                        </Text>
                        <Text style={{...Fonts.m2, color: Colors.white}}>
                          {item.my_poll}
                        </Text>
                      </View>
                    </View>
                  ) : (
                    <View>
                      <View
                        style={{
                          marginHorizontal: wp('10%'),
                          marginTop: hp('3%'),
                        }}>
                        <View
                          style={{
                            marginVertical: hp('2%'),
                          }}>
                          <TouchableOpacity
                            activeOpacity={0.8}
                            onPress={() =>
                              this.onPressPollOption(
                                item.team_a_id,
                                item.match_id,
                              )
                            }>
                            <View
                              style={{
                                alignItems: 'center',
                                flexDirection: 'row',
                              }}>
                              {this.state.pollSelectedId === item.team_a_id &&
                              this.state.pollMatchId === item.match_id ? (
                                <Image
                                  style={{
                                    height: 25,
                                    width: 25,
                                    borderRadius: 10,
                                    tintColor: Colors.lightGray,
                                  }}
                                  source={Icons.radio_btn_active}
                                />
                              ) : (
                                <Image
                                  style={{
                                    height: 25,
                                    width: 25,
                                    borderRadius: 10,
                                    tintColor: Colors.lightGray,
                                  }}
                                  source={Icons.radio_btn}
                                />
                              )}
                              <Text
                                style={{
                                  ...Fonts.m3,
                                  color: Colors.white,
                                  marginStart: wp('10%'),
                                }}>
                                {item.team_a}
                              </Text>
                            </View>
                          </TouchableOpacity>
                        </View>
                        <View
                          style={{
                            marginVertical: hp('2%'),
                          }}>
                          <TouchableOpacity
                            activeOpacity={0.8}
                            onPress={() =>
                              this.onPressPollOption(
                                item.team_b_id,
                                item.match_id,
                              )
                            }>
                            <View
                              style={{
                                alignItems: 'center',
                                flexDirection: 'row',
                              }}>
                              {this.state.pollSelectedId === item.team_b_id &&
                              this.state.pollMatchId === item.match_id ? (
                                <Image
                                  style={{
                                    height: 25,
                                    width: 25,
                                    borderRadius: 10,
                                    tintColor: Colors.lightGray,
                                  }}
                                  source={Icons.radio_btn_active}
                                />
                              ) : (
                                <Image
                                  style={{
                                    height: 25,
                                    width: 25,
                                    borderRadius: 10,
                                    tintColor: Colors.lightGray,
                                  }}
                                  source={Icons.radio_btn}
                                />
                              )}
                              <Text
                                style={{
                                  ...Fonts.m3,
                                  color: Colors.white,
                                  marginStart: wp('10%'),
                                }}>
                                {item.team_b}
                              </Text>
                            </View>
                          </TouchableOpacity>
                        </View>
                        <View
                          style={{
                            marginVertical: hp('2%'),
                          }}>
                          <TouchableOpacity
                            activeOpacity={0.8}
                            onPress={() =>
                              this.onPressPollOption(
                                item.poll_Tie_id,
                                item.match_id,
                              )
                            }>
                            <View
                              style={{
                                alignItems: 'center',
                                flexDirection: 'row',
                              }}>
                              {this.state.pollSelectedId === item.poll_Tie_id &&
                              this.state.pollMatchId === item.match_id ? (
                                <Image
                                  style={{
                                    height: 25,
                                    width: 25,
                                    borderRadius: 10,
                                    tintColor: Colors.lightGray,
                                  }}
                                  source={Icons.radio_btn_active}
                                />
                              ) : (
                                <Image
                                  style={{
                                    height: 25,
                                    width: 25,
                                    borderRadius: 10,
                                    tintColor: Colors.lightGray,
                                  }}
                                  source={Icons.radio_btn}
                                />
                              )}
                              <Text
                                style={{
                                  ...Fonts.m3,
                                  color: Colors.white,
                                  marginStart: wp('10%'),
                                }}>
                                {item.poll_Tie}
                              </Text>
                            </View>
                          </TouchableOpacity>
                        </View>
                      </View>
                      <View style={{alignItems: 'center', marginTop: hp('3%')}}>
                        <TouchableOpacity
                          style={{
                            width: wp('80%'),
                            height: 45,
                            alignItems: 'center',
                            backgroundColor:
                              this.state.pollMatchId === item.match_id
                                ? Colors.lightBlue
                                : 'transparent',
                            borderColor: Colors.lightGray,
                            borderWidth: 1,
                            borderRadius: 10,
                            justifyContent: 'center',
                          }}
                          disabled={
                            this.state.pollMatchId === item.match_id
                              ? false
                              : true
                          }
                          activeOpacity={0.8}
                          onPress={() => this.sendPollData()}>
                          <Text
                            style={{
                              ...Fonts.m2,
                              color: Colors.white,
                            }}>
                            Submit
                          </Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  )}
                </View>
              );
            }}
          />
        </View>
      </View>
    );
  }
}
export default PollsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.darkBlack,
  },
  textTitleStyle: {
    ...Fonts.s1,
    color: Colors.white,
  },
  textDateStyle: {
    fontSize: 13,
    color: Colors.lightGray,
    ...Fonts.r1,
  },
});
