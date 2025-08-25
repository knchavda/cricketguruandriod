import React, { Component } from 'react';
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
import Icon from 'react-native-vector-icons/MaterialIcons';
import Iconss from 'react-native-vector-icons/Ionicons';
import EmptyList from '../components/EmptyList';
import { ProgressBar } from '@react-native-community/progress-bar-android';
import { Icons, Colors, Images, Fonts } from '../constants';
import Tts from 'react-native-tts';
import { RadioButton } from 'react-native-paper';
import {
  Collapse,
  CollapseHeader,
  CollapseBody,
} from 'accordion-collapse-react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { apiUrl, apiKey, apiToken } from '../core/baseUrl';
import {
  InterstitialAd,
  AdEventType,
  TestIds,
} from 'react-native-google-mobile-ads';
import BannerAds from '../components/BannerAds';
import InterstitialAds from '../components/InterstitialAds';

class MatchLiveScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      isLoading: true,
      refreshing: true,
      collapsed: false,
      checked: 'English',
      matchId: this.props.route.params.match_id,
      matchStatus: this.props.route.params.match_status,
      ttsStatus: 'initiliazing',
      speechOn: true,
      commentary1: '',
      commentary2: '',
      commentaryText: '',
      matchDetail: {},
      isAds: false
    };
    this.readData();
  }

  async componentDidMount() {
    // this.setState({isAds:true})
    this.matchLiveData();
    this._unsubscribe = this.props.navigation.addListener('focus', () => {
      Tts.addEventListener('tts-start', event =>
        this.setState({ ttsStatus: 'started' }),
      );
      Tts.addEventListener('tts-finish', event =>
        this.setState({ ttsStatus: 'finished' }),
      );
      Tts.addEventListener('tts-cancel', event =>
        this.setState({ ttsStatus: 'cancelled' }),
      );
      Tts.setDefaultRate(0.5);
      Tts.setDefaultPitch(1.0);
      this.setLanguage();
      Tts.getInitStatus().then(this.initTts);
      this.matchLiveData();
      this._interval = setInterval(() => {
        if (this.state.matchStatus === 'LIVE') {
          this.matchLiveData();
        }
      }, 3000);
    });
    this._unsubscribes = this.props.navigation.addListener('blur', () => {
      clearInterval(this._interval);
    });
  }


  componentWillUnmount() {
    clearInterval(this._interval);
    Tts.removeEventListener('tts-start', event =>
      this.setState({ ttsStatus: 'started' }),
    );
    Tts.removeEventListener('tts-finish', event =>
      this.setState({ ttsStatus: 'finished' }),
    );
    Tts.removeEventListener('tts-cancel', event =>
      this.setState({ ttsStatus: 'cancelled' }),
    );
    this._unsubscribe();
    this._unsubscribes();
    // this.interstitial__();
  }

  initTts = async () => {
    this.setState({
      ttsStatus: 'initialized',
    });
  };

  stop = async () => {
    this.setState({
      speechOn: !this.state.speechOn,
    });
    Tts.stop();
  };

  renderArrowFirstTeam = () => {
    if (this.state.collapsed) {
      return <Iconss name="ios-chevron-up" size={24} color={'#66718b'} />;
    } else {
      return <Iconss name="ios-chevron-down" size={24} color={'#66718b'} />;
    }
  };

  storeEnglishData = async () => {
    try {
      await AsyncStorage.setItem('checked', 'English');
    } catch (error) {
      console.log(error);
    }
    this.readData();
  };

  storeHindiData = async () => {
    try {
      await AsyncStorage.setItem('checked', 'Hindi');
    } catch (error) {
      console.log(error);
    }
    this.readData();
  };

  readData = async () => {
    try {
      const check = await AsyncStorage.getItem('checked');
      if (check !== null) {
        this.setState({
          checked: check,
        });
      }
    } catch (e) {
      console.log(e);
    }
    this.setLanguage();
  };

  setLanguage = () => {
    if (this.state.checked === 'English') {
      Tts.setDefaultLanguage('en-IN');
      Tts.setDefaultVoice('en-IN-language');
    } else {
      Tts.setDefaultLanguage('hi-IN');
      Tts.setDefaultVoice('hi-IN-language');
    }
  };

  onPressHindi = () => {
    this.storeHindiData();
  };

  onPressEnglish = () => {
    this.storeEnglishData();
  };

  matchLiveData = () => {
    const data = new FormData();
    data.append('match_id', this.state.matchId);
    fetch(apiUrl + '/liveMatch/' + apiToken, {
      method: 'POST',
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      body: data,
    })
      .then(response => response.json())
      .then(responseJson => {
        this.setState(prevState => ({
          matchDetail: responseJson.data,
          commentary1: prevState.commentary2,
          commentary2: responseJson.data.first_circle,
          isLoading: false,
          refreshing: false,
        }));
        if (this.state.matchStatus === 'LIVE') {
          this.readText();
        }
      })
      .catch(error => {
        console.log(error);
      });
  };



  readText = async () => {
    if (this.state.speechOn) {
      if (this.state.commentary1 != this.state.commentary2) {
        if (this.state.matchDetail.first_circle === 'Ball') {
          this.setState({ isAds: false })
          // await interstitial.load();
          Tts.speak('Ball start ball');
        } else if (this.state.matchDetail.first_circle === '0') {
          Tts.speak('Dot ball dot ball');
        } else if (this.state.matchDetail.first_circle === '1') {
          Tts.speak('Single Single Single');
        } else if (this.state.matchDetail.first_circle === '2') {
          Tts.speak('Double Double Double');
        } else if (this.state.matchDetail.first_circle === '3') {
          Tts.speak('Three run');
        } else if (this.state.matchDetail.first_circle === 'Four') {
          Tts.speak('Four run');
        } else if (this.state.matchDetail.first_circle === 'Six') {
          Tts.speak('Six run');
        } else if (this.state.matchDetail.first_circle === 'Over') {
          Tts.speak('Over end');
          this.setState({ isAds: true })
          setTimeout(() => {
            this.setState({ isAds: false })
          }, 1000);
          // this.showInterstitialAd();
        } else if (this.state.matchDetail.first_circle === 'Wicket') {
          Tts.speak('Wicket Wicket Wicket.');
        } else {
          Tts.speak(this.state.matchDetail.first_circle);
        }
      } else {
        Tts.stop();
      }
    } else {
      Tts.stop();
    }
  };

  onEmptyList = () => {
    return <EmptyList label="No Match Available." icon={Icons.no_macch} />;
  };

  _onPressPlayer = (pId, title) => {
    this.props.navigation.navigate('PlayerDetailScreen', {
      player_id: pId,
      player_name: title,
    });
  };

  render() {
    console.log("aaaaaa", this.state.matchDetail, "dskdsdkjsdksjksdjksj");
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
              onRefresh={this.matchLiveData}
            />
          }>
          {this.state.matchStatus === 'UPCOMING' ? (
            <View>
              <View
                style={{
                  backgroundColor: Colors.lightBlack,
                  marginHorizontal: wp('2%'),
                  borderRadius: 5,
                  marginTop: hp('2%'),
                  marginBottom: hp('.5%'),
                  elevation: 0.5,
                  paddingVertical: hp('2%'),
                }}>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                  }}>
                  <View
                    style={{
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: wp('29%'),
                      paddingHorizontal: wp('2%'),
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
                          uri: this.state.matchDetail.team_a_img,
                        }}
                      />
                    </View>
                    <View>
                      <Text
                        style={{
                          ...Fonts.m2,
                          color: Colors.white,
                          marginTop: hp('1%'),
                          textAlign: 'center',
                        }}>
                        {this.state.matchDetail.team_a}
                      </Text>
                    </View>
                  </View>

                  <View
                    style={{
                      justifyContent: 'center',
                      width: wp('38%'),
                      // backgroundColor: 'green',
                    }}>
                    <Text
                      style={{
                        ...Fonts.b2,
                        color: Colors.yellow,
                        textAlign: 'center',
                      }}>
                      UPCOMING
                    </Text>
                  </View>

                  <View
                    style={{
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: wp('29%'),
                      // backgroundColor: 'red',
                      paddingHorizontal: wp('2%'),
                      // flexDirection: 'row',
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
                          uri: this.state.matchDetail.team_b_img,
                        }}
                      />
                    </View>
                    <View>
                      <Text
                        style={{
                          ...Fonts.m2,
                          color: Colors.white,
                          marginTop: hp('1%'),
                          textAlign: 'center',
                        }}>
                        {this.state.matchDetail.team_b}
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
              <EmptyList
                label="Match hasn't started yet. Stay Tuned!"
                customLabelStyle={{ color: Colors.lightGray }}
                icon={Icons.no_macch}
              />
            </View>
          ) : (
            <View>
              {this.state.matchStatus === 'COMPLETED' ? (
                <View>
                  <View
                    style={{
                      backgroundColor: Colors.lightBlack,
                      marginHorizontal: wp('2%'),
                      borderRadius: 5,
                      marginTop: hp('2%'),
                      marginBottom: hp('.5%'),
                      elevation: 0.5,
                      paddingVertical: hp('2%'),
                      // justifyContent: 'center',
                    }}>
                    <View
                      style={{
                        flexDirection: 'row',
                        // paddingHorizontal: wp('2%'),
                        alignItems: 'center',
                        // justifyContent: 'space-around',

                        // backgroundColor: 'red',
                      }}>
                      <View
                        style={{
                          alignItems: 'center',
                          justifyContent: 'center',
                          width: wp('29%'),
                          // backgroundColor: 'red',
                          paddingHorizontal: wp('2%'),
                          // flexDirection: 'row',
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
                              uri: this.state.matchDetail.team_a_img,
                            }}
                          />
                        </View>
                        <View>
                          <Text
                            style={{
                              ...Fonts.m2,
                              color: Colors.white,
                              marginTop: hp('1%'),
                              textAlign: 'center',
                            }}>
                            {this.state.matchDetail.team_a}
                          </Text>
                        </View>
                      </View>

                      <View
                        style={{
                          justifyContent: 'center',
                          width: wp('38%'),
                          // backgroundColor: 'green',
                        }}>
                        <Text
                          style={{
                            ...Fonts.b2,
                            color: Colors.yellow,
                            textAlign: 'center',
                          }}>
                          COMPLETED
                        </Text>
                      </View>

                      <View
                        style={{
                          alignItems: 'center',
                          justifyContent: 'center',
                          width: wp('29%'),
                          // backgroundColor: 'red',
                          paddingHorizontal: wp('2%'),
                          // flexDirection: 'row',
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
                              uri: this.state.matchDetail.team_b_img,
                            }}
                          />
                        </View>
                        <View>
                          <Text
                            style={{
                              ...Fonts.m2,
                              color: Colors.white,
                              marginTop: hp('1%'),
                              textAlign: 'center',
                            }}>
                            {this.state.matchDetail.team_b}
                          </Text>
                        </View>
                      </View>
                    </View>
                  </View>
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
                      style={{ height: 35, width: 35 }}
                      resizeMode="contain"
                    />
                    <Text
                      style={{
                        ...Fonts.r2,
                        color: Colors.yellow,
                        marginStart: wp('4%'),
                        width: wp('80%'),
                      }}>
                      {this.state.matchDetail.result}
                    </Text>
                  </View>
                </View>
              ) : (
                <View>
                  <View
                    style={{
                      backgroundColor: Colors.lightBlack,
                      marginHorizontal: wp('2%'),
                      paddingHorizontal: wp('2%'),
                      borderRadius: 5,
                      paddingVertical: hp('2%'),
                      marginTop: hp('2%'),
                    }}>
                    <View
                      style={{
                        alignItems: 'flex-end',
                        marginEnd: wp('2%'),
                      }}>
                      {this.state.speechOn ? (
                        <TouchableOpacity
                          style={{
                            width: wp('8%'),
                            height: wp('8%'),
                            // backgroundColor: 'red',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                          onPress={() => this.stop()}>
                          <View>
                            <Icon
                              name="volume-up"
                              size={26}
                              color={Colors.lightGray}
                            />
                          </View>
                        </TouchableOpacity>
                      ) : (
                        <TouchableOpacity
                          style={{
                            width: wp('8%'),
                            height: wp('8%'),
                            // backgroundColor: 'red',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                          onPress={() => this.stop()}>
                          <View>
                            <Icon
                              name="volume-off"
                              size={26}
                              color={Colors.lightGray}
                            />
                          </View>
                        </TouchableOpacity>
                      )}
                    </View>
                    <View>
                      {this.state.matchDetail.batting_team ===
                        this.state.matchDetail.team_a_id ? (
                        <View
                          style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            marginTop: hp('-1%'),
                          }}>
                          <View
                            style={{
                              height: wp('12%'),
                              width: wp('12%'),
                              borderRadius: wp('12/2%'),
                              borderColor: Colors.lightGray,
                              borderWidth: 0.5,
                            }}>
                            <TouchableOpacity>
                              <Image
                                style={{
                                  height: wp('12%'),
                                  width: wp('12%'),
                                  borderRadius: wp('12/2%'),
                                }}
                                source={{
                                  uri: this.state.matchDetail.team_a_img,
                                }}
                              />
                            </TouchableOpacity>
                          </View>
                          <View style={{ marginStart: wp('2%') }}>
                            <View>
                              <Text style={{ ...Fonts.r2, color: Colors.white }}>
                                {this.state.matchDetail.team_a_short}
                              </Text>
                            </View>
                            <View
                              style={{
                                flexDirection: 'row',
                                alignItems: 'baseline',
                                // backgroundColor: 'green',
                                width: wp('32%'),
                              }}>
                              <Text style={{ ...Fonts.b4, color: Colors.green }}>
                                {this.state.matchDetail.team_a_scores}
                              </Text>
                              <Text style={{ ...Fonts.b2, color: Colors.green }}>
                                {' '}
                                {this.state.matchDetail.team_a_over}
                              </Text>
                            </View>
                          </View>
                          <View
                            style={{
                              marginStart: wp('5%'),
                              // backgroundColor: 'red',
                              height: hp('10%'),
                              alignItems: 'center',
                              justifyContent: 'center',
                              borderStartWidth: 1,
                              borderStartColor: '#78787880',
                              // paddingStart: wp('5%'),
                              width: wp('40%'),
                            }}>
                            <Text
                              style={{
                                ...Fonts.b5,
                                color: Colors.yellow,
                                marginStart: wp('1%'),
                              }}>
                              {this.state.matchDetail.first_circle}
                            </Text>
                          </View>
                        </View>
                      ) : (
                        <View
                          style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            marginTop: hp('-1%'),
                          }}>
                          <View
                            style={{
                              height: wp('12%'),
                              width: wp('12%'),
                              borderRadius: wp('12/2%'),
                              borderColor: Colors.lightGray,
                              borderWidth: 0.5,
                            }}>
                            <Image
                              style={{
                                height: wp('12%'),
                                width: wp('12%'),
                                borderRadius: wp('12/2%'),
                              }}
                              source={{
                                uri: this.state.matchDetail.team_b_img,
                              }}
                            />
                          </View>
                          <View style={{ marginStart: wp('2%') }}>
                            <View>
                              <Text style={{ ...Fonts.r2, color: Colors.white }}>
                                {this.state.matchDetail.team_b_short}
                              </Text>
                            </View>
                            <View
                              style={{
                                flexDirection: 'row',
                                alignItems: 'baseline',
                                // backgroundColor: 'green',
                                width: wp('32%'),
                              }}>
                              <Text style={{ ...Fonts.b4, color: Colors.green }}>
                                {this.state.matchDetail.team_b_scores}
                              </Text>
                              <Text style={{ ...Fonts.b2, color: Colors.green }}>
                                {' '}
                                {this.state.matchDetail.team_b_over}
                              </Text>
                            </View>
                          </View>
                          <View
                            style={{
                              marginStart: wp('5%'),
                              // backgroundColor: 'red',
                              height: hp('10%'),
                              alignItems: 'center',
                              justifyContent: 'center',
                              borderStartWidth: 1,
                              borderStartColor: '#78787880',
                              // paddingStart: wp('5%'),
                              width: wp('40%'),
                            }}>
                            <Text
                              style={{
                                ...Fonts.b5,
                                color: Colors.yellow,
                                marginStart: wp('1%'),
                              }}>
                              {this.state.matchDetail.first_circle}
                            </Text>
                          </View>
                        </View>
                      )}
                    </View>
                  </View>
                  {this.state.matchDetail.match_type === 'Test' ? (
                    <View
                      style={{
                        backgroundColor: Colors.lightBlack,
                        marginHorizontal: wp('2%'),
                        borderRadius: 5,
                        marginTop: hp('2%'),
                      }}>
                      <View
                        style={{
                          paddingVertical: hp('1%'),
                          alignItems: 'center',
                          borderBottomWidth: 0.5,
                          borderBottomColor: Colors.lightGray,
                        }}>
                        <Text
                          style={{
                            ...Fonts.b1,
                            color: Colors.yellow,
                            marginStart: wp('1%'),
                          }}>
                          {this.state.matchDetail.trail_lead}
                        </Text>
                      </View>
                      <View
                        style={{
                          justifyContent: 'space-evenly',
                          flexDirection: 'row',
                          paddingVertical: hp('1%'),
                        }}>
                        <Text
                          style={{
                            ...Fonts.b1,
                            color: Colors.white,
                          }}>
                          CRR: {this.state.matchDetail.curr_rate}
                        </Text>
                        <Text
                          style={{
                            ...Fonts.b1,
                            color: Colors.white,
                          }}>
                          Target: {this.state.matchDetail.target}
                        </Text>
                      </View>
                    </View>
                  ) : (
                    <View>
                      {this.state.matchDetail.current_inning == 1 ? (
                        <View
                          style={{
                            backgroundColor: Colors.lightBlack,
                            marginHorizontal: wp('2%'),
                            borderRadius: 5,
                            marginTop: hp('2%'),
                          }}>
                          <View
                            style={{
                              paddingVertical: hp('1%'),
                              alignItems: 'center',
                              borderBottomWidth: 0.5,
                              borderBottomColor: Colors.lightGray,
                            }}>
                            <Text
                              style={{
                                ...Fonts.b1,
                                color: Colors.yellow,
                                marginStart: wp('1%'),
                              }}>
                              {this.state.matchDetail.toss}
                            </Text>
                          </View>
                          <View
                            style={{
                              justifyContent: 'space-evenly',
                              flexDirection: 'row',
                              paddingVertical: hp('1%'),
                            }}>
                            <Text
                              style={{
                                ...Fonts.b1,
                                color: Colors.white,
                              }}>
                              C.R.R: {this.state.matchDetail.curr_rate}
                            </Text>
                          </View>
                        </View>
                      ) : (
                        <View
                          style={{
                            backgroundColor: Colors.lightBlack,
                            marginHorizontal: wp('2%'),
                            borderRadius: 5,
                            marginTop: hp('2%'),
                          }}>
                          {/* <View
                        style={{
                          paddingVertical: hp('1%'),
                          alignItems: 'center',
                          borderBottomWidth: 0.5,
                          borderBottomColor: Colors.lightGray,
                        }}>
                        <Text
                          style={{
                            ...Fonts.b1,
                            color: Colors.yellow,
                            marginStart: wp('1%'),
                          }}>
                          {this.state.matchDetail.trail_lead}
                        </Text>
                      </View> */}
                          <View
                            style={{
                              justifyContent: 'space-evenly',
                              flexDirection: 'row',
                              paddingVertical: hp('1%'),
                              borderBottomWidth: 0.5,
                              borderBottomColor: Colors.lightGray,
                            }}>
                            <Text
                              style={{
                                ...Fonts.b1,
                                color: Colors.white,
                              }}>
                              Run Needed: {this.state.matchDetail.run_need}
                            </Text>
                            <Text
                              style={{
                                ...Fonts.b1,
                                color: Colors.white,
                              }}>
                              Ball Rem: {this.state.matchDetail.ball_rem}
                            </Text>
                          </View>
                          <View
                            style={{
                              justifyContent: 'space-evenly',
                              flexDirection: 'row',
                              paddingVertical: hp('1%'),
                            }}>
                            <Text
                              style={{
                                ...Fonts.b1,
                                color: Colors.white,
                              }}>
                              R.R.R: {this.state.matchDetail.rr_rate}
                            </Text>
                            <Text
                              style={{
                                ...Fonts.b1,
                                color: Colors.white,
                              }}>
                              C.R.R: {this.state.matchDetail.curr_rate}
                            </Text>
                            <Text
                              style={{
                                ...Fonts.b1,
                                color: Colors.white,
                              }}>
                              Target: {this.state.matchDetail.target}
                            </Text>
                          </View>
                        </View>
                      )}
                    </View>
                  )}

                  {this.state.matchDetail.match_type === 'Test' ? (
                    <View>
                      <View>
                        <View
                          style={{
                            backgroundColor: Colors.lightBlack,
                            marginHorizontal: wp('2%'),
                            paddingHorizontal: wp('2%'),
                            borderRadius: 5,
                            paddingVertical: hp('2%'),
                            marginTop: hp('2%'),
                          }}>
                          <View
                            style={{
                              flexDirection: 'row',
                              justifyContent: 'space-between',
                            }}>
                            <View style={{ alignItems: 'center' }}>
                              <View style={{ width: wp('30%') }}>
                                <Text
                                  style={{
                                    ...Fonts.m1,
                                    color: Colors.white,
                                    textAlign: 'center',
                                  }}
                                  numberOfLines={1}>
                                  {this.state.matchDetail.team_a_short}
                                </Text>
                              </View>
                              <View
                                style={{
                                  flexDirection: 'row',
                                  alignItems: 'center',
                                  marginTop: hp('1%'),
                                }}>
                                <View
                                  style={{
                                    borderRadius: 5,
                                    backgroundColor: Colors.green,
                                    padding: 7,
                                  }}>
                                  <Text
                                    style={{
                                      ...Fonts.s1,
                                      color: Colors.white,
                                    }}>
                                    {this.state.matchDetail.min_rate}
                                  </Text>
                                </View>
                                <View
                                  style={{
                                    marginStart: wp('2%'),
                                    borderRadius: 5,
                                    backgroundColor: Colors.sky,
                                    padding: 7,
                                  }}>
                                  <Text
                                    style={{
                                      ...Fonts.s1,
                                      color: Colors.white,
                                    }}>
                                    {this.state.matchDetail.max_rate}
                                  </Text>
                                </View>
                              </View>
                            </View>
                            <View style={{ alignItems: 'center' }}>
                              <View style={{ width: wp('30%') }}>
                                <Text
                                  style={{
                                    ...Fonts.m1,
                                    color: Colors.white,
                                    textAlign: 'center',
                                  }}
                                  numberOfLines={1}>
                                  {this.state.matchDetail.team_b_short}
                                </Text>
                              </View>
                              <View
                                style={{
                                  flexDirection: 'row',
                                  alignItems: 'center',
                                  marginTop: hp('1%'),
                                }}>
                                <View
                                  style={{
                                    borderRadius: 5,
                                    backgroundColor: Colors.green,
                                    padding: 7,
                                  }}>
                                  <Text
                                    style={{
                                      ...Fonts.s1,
                                      color: Colors.white,
                                    }}>
                                    {this.state.matchDetail.min_rate_1}
                                  </Text>
                                </View>
                                <View
                                  style={{
                                    marginStart: wp('2%'),
                                    borderRadius: 5,
                                    backgroundColor: Colors.sky,
                                    padding: 7,
                                  }}>
                                  <Text
                                    style={{
                                      ...Fonts.s1,
                                      color: Colors.white,
                                    }}>
                                    {this.state.matchDetail.max_rate_1}
                                  </Text>
                                </View>
                              </View>
                            </View>
                            <View style={{ alignItems: 'center' }}>
                              <View style={{ width: wp('30%') }}>
                                <Text
                                  style={{
                                    ...Fonts.m1,
                                    color: Colors.white,
                                    textAlign: 'center',
                                  }}
                                  numberOfLines={1}>
                                  The Draw
                                </Text>
                              </View>
                              <View
                                style={{
                                  flexDirection: 'row',
                                  alignItems: 'center',
                                  marginTop: hp('1%'),
                                }}>
                                <View
                                  style={{
                                    borderRadius: 5,
                                    backgroundColor: Colors.green,
                                    padding: 7,
                                  }}>
                                  <Text
                                    style={{
                                      ...Fonts.s1,
                                      color: Colors.white,
                                    }}>
                                    {this.state.matchDetail.min_rate_2}
                                  </Text>
                                </View>
                                <View
                                  style={{
                                    marginStart: wp('2%'),
                                    borderRadius: 5,
                                    backgroundColor: Colors.sky,
                                    padding: 7,
                                  }}>
                                  <Text
                                    style={{
                                      ...Fonts.s1,
                                      color: Colors.white,
                                    }}>
                                    {this.state.matchDetail.max_rate_2}
                                  </Text>
                                </View>
                              </View>
                            </View>
                          </View>
                        </View>
                      </View>
                    </View>
                  ) : (
                    <View
                      style={{
                        backgroundColor: Colors.lightBlack,
                        marginHorizontal: wp('2%'),
                        paddingHorizontal: wp('2%'),
                        borderRadius: 5,
                        paddingVertical: hp('1.5%'),
                        marginTop: hp('2%'),
                      }}>
                      <View
                        style={{
                          flexDirection: 'row',
                          justifyContent: 'space-between',
                          alignItems: 'center',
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
                              {this.state.matchDetail.fav_team}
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
                              {this.state.matchDetail.min_rate}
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
                              {this.state.matchDetail.max_rate}
                            </Text>
                          </View>
                        </View>
                      </View>
                    </View>
                  )}
                  <View
                    style={{
                      marginHorizontal: wp('2%'),
                      marginTop: hp('2%'),
                      marginBottom: hp('1.5%'),
                      flexDirection: 'row',
                    }}>
                    <View style={{ justifyContent: 'center', width: wp('24%') }}>
                      <Text
                        style={{
                          ...Fonts.s1,
                          color: Colors.white,
                        }}>
                        Last 6 Balls:
                      </Text>
                    </View>
                    <View style={{ width: wp('74%') }}>
                      <FlatList
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        data={this.state.matchDetail.last36ball}
                        // extraData={this.state.matchDetail.last36ball}
                        keyExtractor={(item, index) => index.toString()}
                        renderItem={({ item }) => {
                          return (
                            <View
                              style={{
                                flexDirection: 'row',
                              }}>
                              <View
                                style={{
                                  backgroundColor:
                                    item == 'w'
                                      ? Colors.red
                                      : item == 4
                                        ? Colors.sky
                                        : item == 6
                                          ? Colors.green
                                          : Colors.darkGray,
                                  borderWidth: 1,
                                  borderColor: Colors.darkGray,
                                  paddingTop: hp('1%'),
                                  marginStart: wp('1%'),
                                  paddingBottom: hp('1%'),
                                  paddingStart: hp('1%'),
                                  paddingEnd: hp('1%'),
                                  justifyContent: 'center',
                                  alignItems: 'center',
                                  width: wp('10%'),
                                  height: wp('10%'),
                                  borderRadius: 5,
                                }}>
                                <Text
                                  style={{
                                    ...Fonts.r1,
                                    color: Colors.white,
                                    textAlign: 'center',
                                  }}>
                                  {item}
                                </Text>
                              </View>
                            </View>
                          );
                        }}
                      />
                    </View>
                  </View>

                  <View>
                    <View
                      style={{
                        flexDirection: 'row',
                        marginTop: hp('2%'),
                        borderTopStartRadius: 10,
                        borderTopEndRadius: 10,
                        backgroundColor: Colors.darkGray,
                        marginHorizontal: wp('1%'),
                        paddingStart: wp('2%'),
                        paddingEnd: wp('2%'),
                        paddingTop: wp('2%'),
                        paddingBottom: wp('2%'),
                      }}>
                      <View style={{ width: wp('36%') }}>
                        <Text
                          style={{
                            ...Fonts.m1,
                            color: Colors.lightGray,
                          }}>
                          Batsman
                        </Text>
                      </View>
                      <View
                        style={{
                          width: wp('11%'),
                          alignItems: 'center',
                        }}>
                        <Text
                          style={{
                            ...Fonts.m1,
                            color: Colors.lightGray,
                          }}>
                          R
                        </Text>
                      </View>
                      <View
                        style={{
                          width: wp('11%'),
                          alignItems: 'center',
                        }}>
                        <Text
                          style={{
                            ...Fonts.m1,
                            color: Colors.lightGray,
                          }}>
                          B
                        </Text>
                      </View>
                      <View
                        style={{
                          width: wp('11%'),
                          alignItems: 'center',
                        }}>
                        <Text
                          style={{
                            ...Fonts.m1,
                            color: Colors.lightGray,
                          }}>
                          4s
                        </Text>
                      </View>
                      <View
                        style={{
                          width: wp('11%'),
                          alignItems: 'center',
                        }}>
                        <Text
                          style={{
                            ...Fonts.m1,
                            color: Colors.lightGray,
                          }}>
                          6s
                        </Text>
                      </View>
                      <View
                        style={{
                          width: wp('15%'),
                          alignItems: 'center',
                        }}>
                        <Text
                          style={{
                            ...Fonts.m1,
                            color: Colors.lightGray,
                          }}>
                          SR
                        </Text>
                      </View>
                    </View>
                    <View>
                      <FlatList
                        data={this.state.matchDetail.batsman}
                        listKey={item => item.name}
                        keyExtractor={item => item.name.toString()}
                        renderItem={({ item, index }) => {
                          return (
                            <View
                              style={{
                                flex: 1,
                                backgroundColor:
                                  index % 2 === 0
                                    ? Colors.darkGray
                                    : Colors.lightBlack,
                                marginHorizontal: wp('1%'),
                              }}>
                              <View
                                style={{
                                  flexDirection: 'row',
                                  marginHorizontal: wp('1%'),
                                  paddingStart: wp('1%'),
                                  paddingEnd: wp('2%'),
                                  paddingTop: wp('2%'),
                                  paddingBottom: wp('2%'),
                                }}>
                                <TouchableOpacity
                                  onPress={
                                    () => { }
                                    //this._onPressPlayer(item.batsman_id, item.name)
                                  }>
                                  <View
                                    style={{
                                      width: wp('36%'),
                                    }}>
                                    {index === 0 ? (
                                      <Text
                                        style={{
                                          ...Fonts.r1,
                                          color: Colors.white,
                                        }}>
                                        {item.name} *
                                      </Text>
                                    ) : (
                                      <Text
                                        style={{
                                          ...Fonts.r1,
                                          color: Colors.white,
                                        }}>
                                        {item.name}
                                      </Text>
                                    )}
                                  </View>
                                </TouchableOpacity>
                                <View
                                  style={{
                                    width: wp('11%'),
                                    alignItems: 'center',
                                  }}>
                                  <Text
                                    style={{
                                      ...Fonts.r1,
                                      color: Colors.white,
                                    }}>
                                    {item.run}
                                  </Text>
                                </View>
                                <View
                                  style={{
                                    width: wp('11%'),
                                    alignItems: 'center',
                                  }}>
                                  <Text
                                    style={{
                                      ...Fonts.r1,
                                      color: Colors.white,
                                    }}>
                                    {item.ball}
                                  </Text>
                                </View>
                                <View
                                  style={{
                                    width: wp('11%'),
                                    alignItems: 'center',
                                  }}>
                                  <Text
                                    style={{
                                      ...Fonts.r1,
                                      color: Colors.white,
                                    }}>
                                    {item.fours}
                                  </Text>
                                </View>
                                <View
                                  style={{
                                    width: wp('11%'),
                                    alignItems: 'center',
                                  }}>
                                  <Text
                                    style={{
                                      ...Fonts.r1,
                                      color: Colors.white,
                                    }}>
                                    {item.sixes}
                                  </Text>
                                </View>
                                <View
                                  style={{
                                    width: wp('15%'),
                                    alignItems: 'center',
                                  }}>
                                  <Text
                                    style={{
                                      ...Fonts.r1,
                                      color: Colors.white,
                                    }}>
                                    {item.strike_rate}
                                  </Text>
                                </View>
                              </View>
                            </View>
                          );
                        }}
                      />
                    </View>

                    <View
                      style={{
                        backgroundColor: Colors.lightBlack,
                        marginHorizontal: wp('1%'),
                        borderBottomStartRadius: 10,
                        borderBottomEndRadius: 10,
                        flexDirection: 'row',
                        marginBottom: hp('2%'),
                        justifyContent: 'space-between',
                        paddingHorizontal: wp('2%'),
                        paddingVertical: hp('1%'),
                      }}>
                      {this.state.matchDetail.partnership &&
                        <View>
                          <Text
                            style={{
                              ...Fonts.r1,
                              color: Colors.white,
                            }}>
                            Partnership: {this.state.matchDetail.partnership.run}{' '}
                            ({this.state.matchDetail.partnership.ball})
                          </Text>
                        </View>}
                      <View>
                        <Text
                          style={{
                            ...Fonts.r1,
                            color: Colors.white,
                          }}>
                          Next Batsman: {this.state.matchDetail.next_batsman}
                        </Text>
                      </View>
                    </View>
                  </View>
                  <View>
                    <View
                      style={{
                        flexDirection: 'row',
                        marginTop: hp('1%'),
                        borderTopStartRadius: 10,
                        borderTopEndRadius: 10,
                        backgroundColor: Colors.darkGray,
                        marginHorizontal: wp('1%'),
                        paddingStart: wp('2%'),
                        paddingEnd: wp('2%'),
                        paddingTop: wp('2%'),
                        paddingBottom: wp('2%'),
                      }}>
                      <View style={{ width: wp('36%') }}>
                        <Text
                          style={{
                            ...Fonts.m1,
                            color: Colors.lightGray,
                          }}>
                          Bowler Name
                        </Text>
                      </View>
                      <View
                        style={{
                          width: wp('11%'),
                          alignItems: 'center',
                        }}>
                        <Text
                          style={{
                            ...Fonts.m1,
                            color: Colors.lightGray,
                          }}>
                          O
                        </Text>
                      </View>
                      <View
                        style={{
                          width: wp('11%'),
                          alignItems: 'center',
                        }}>
                        <Text
                          style={{
                            ...Fonts.m1,
                            color: Colors.lightGray,
                          }}>
                          M
                        </Text>
                      </View>
                      <View
                        style={{
                          width: wp('11%'),
                          alignItems: 'center',
                        }}>
                        <Text
                          style={{
                            ...Fonts.m1,
                            color: Colors.lightGray,
                          }}>
                          R
                        </Text>
                      </View>
                      <View
                        style={{
                          width: wp('11%'),
                          alignItems: 'center',
                        }}>
                        <Text
                          style={{
                            ...Fonts.m1,
                            color: Colors.lightGray,
                          }}>
                          W
                        </Text>
                      </View>
                      <View
                        style={{
                          width: wp('15%'),
                          alignItems: 'center',
                        }}>
                        <Text
                          style={{
                            ...Fonts.m1,
                            color: Colors.lightGray,
                          }}>
                          ER
                        </Text>
                      </View>
                    </View>
                    <View
                      style={{
                        flexDirection: 'row',
                        backgroundColor: Colors.darkGray,
                        marginHorizontal: wp('1%'),
                        paddingStart: wp('2%'),
                        paddingEnd: wp('2%'),
                        paddingTop: wp('2%'),
                        paddingBottom: wp('2%'),
                      }}>
                      <View style={{ width: wp('36%') }}>
                        <Text
                          style={{
                            ...Fonts.m1,
                            color: Colors.lightGray,
                          }}>
                          {this.state.matchDetail.bolwer.name}
                        </Text>
                      </View>
                      <View
                        style={{
                          width: wp('11%'),
                          alignItems: 'center',
                        }}>
                        <Text
                          style={{
                            ...Fonts.m1,
                            color: Colors.lightGray,
                          }}>
                          {this.state.matchDetail.bolwer.over}
                        </Text>
                      </View>
                      <View
                        style={{
                          width: wp('11%'),
                          alignItems: 'center',
                        }}>
                        <Text
                          style={{
                            ...Fonts.m1,
                            color: Colors.lightGray,
                          }}>
                          {this.state.matchDetail.bolwer.maiden}
                        </Text>
                      </View>
                      <View
                        style={{
                          width: wp('11%'),
                          alignItems: 'center',
                        }}>
                        <Text
                          style={{
                            ...Fonts.m1,
                            color: Colors.lightGray,
                          }}>
                          {this.state.matchDetail.bolwer.run}
                        </Text>
                      </View>
                      <View
                        style={{
                          width: wp('11%'),
                          alignItems: 'center',
                        }}>
                        <Text
                          style={{
                            ...Fonts.m1,
                            color: Colors.lightGray,
                          }}>
                          {this.state.matchDetail.bolwer.wicket}
                        </Text>
                      </View>
                      <View
                        style={{
                          width: wp('15%'),
                          alignItems: 'center',
                        }}>
                        <Text
                          style={{
                            ...Fonts.m1,
                            color: Colors.lightGray,
                          }}>
                          {this.state.matchDetail.bolwer.economy}
                        </Text>
                      </View>
                    </View>
                    {this.state.matchDetail.lastwicket &&
                      <View
                        style={{
                          backgroundColor: Colors.lightBlack,
                          marginHorizontal: wp('1%'),
                          borderBottomStartRadius: 10,
                          borderBottomEndRadius: 10,
                          flexDirection: 'row',
                          marginBottom: hp('2%'),
                          justifyContent: 'space-between',
                          paddingHorizontal: wp('2%'),
                        }}>
                        <View
                          style={{
                            flexDirection: 'row',
                            // marginStart: wp('2%'),
                            paddingTop: hp('1%'),
                            paddingBottom: hp('1%'),
                            width: wp('70%'),
                          }}>
                          <Text
                            style={{
                              ...Fonts.r1,
                              color: Colors.white,
                            }}>
                            Last wkt:{' '}
                          </Text>
                          <Text
                            style={{
                              ...Fonts.r1,
                              color: Colors.white,
                            }}>
                            {this.state.matchDetail.lastwicket?.player}{' '}
                            {this.state.matchDetail.lastwicket.run} (
                            {this.state.matchDetail.lastwicket.ball})
                          </Text>
                        </View>
                      </View>}
                  </View>
                  <View
                    style={{
                      // marginTop: hp('1%'),
                      //   marginBottom: hp('1%'),
                      marginHorizontal: wp('2%'),
                      borderRadius: 10,
                    }}>
                    <Collapse
                      isCollapsed={this.state.collapsed}
                      onToggle={isCollapsed =>
                        this.setState({ collapsed: isCollapsed })
                      }>
                      <CollapseHeader>
                        <View
                          style={{
                            backgroundColor: Colors.darkGray,
                            flexDirection: 'row',
                            marginTop: hp('1%'),
                            paddingStart: wp('2%'),
                            paddingEnd: wp('2%'),
                            paddingTop: wp('2%'),
                            paddingBottom: wp('2%'),
                            alignItems: 'center',
                            borderRadius: 2,
                          }}>
                          <View
                            style={{
                              alignItems: 'center',
                            }}>
                            <Image
                              source={Icons.setting}
                              style={{
                                width: 30,
                                height: 30,
                                // borderRadius: wp('8/2%'),
                              }}
                              resizeMode="contain"
                            />
                          </View>
                          <View
                            style={{
                              width: wp('75%'),
                              paddingStart: wp('1%'),
                            }}>
                            <Text
                              style={{
                                ...Fonts.m1,
                                color: Colors.white,
                              }}>
                              Speech Settings (Accessibility)
                            </Text>
                          </View>
                          <View
                            style={{
                              width: wp('11%'),
                              paddingRight: wp('5%'),
                            }}>
                            <Iconss
                              name="ios-chevron-down"
                              size={24}
                              color={Colors.lightGray}
                            />
                          </View>
                        </View>
                      </CollapseHeader>
                      <CollapseBody>
                        <View
                          style={{
                            backgroundColor: Colors.lightBlack,
                            paddingVertical: hp('2%'),
                            borderBottomStartRadius: 2,
                            borderBottomEndRadius: 2,
                          }}>
                          <View>
                            <Text
                              style={{
                                ...Fonts.s1,
                                color: Colors.white,
                                marginStart: wp('3%'),
                              }}>
                              Select Language
                            </Text>
                          </View>
                          <View
                            style={{ flexDirection: 'row', marginTop: hp('1%') }}>
                            <View
                              style={{
                                flexDirection: 'row',
                                alignItems: 'center',
                                marginStart: wp('1%'),
                              }}>
                              <View>
                                <RadioButton
                                  value="English"
                                  color={Colors.yellow}
                                  uncheckedColor={Colors.lightGray}
                                  status={
                                    this.state.checked === 'English'
                                      ? 'checked'
                                      : 'unchecked'
                                  }
                                  onPress={() => this.onPressEnglish()}
                                />
                              </View>
                              <Text style={{ ...Fonts.m1, color: Colors.white }}>
                                English
                              </Text>
                            </View>
                            <View
                              style={{
                                flexDirection: 'row',
                                alignItems: 'center',
                                marginStart: wp('1%'),
                              }}>
                              <View>
                                <RadioButton
                                  value="Hindi"
                                  color={Colors.yellow}
                                  uncheckedColor={Colors.lightGray}
                                  status={
                                    this.state.checked === 'Hindi'
                                      ? 'checked'
                                      : 'unchecked'
                                  }
                                  onPress={() => this.onPressHindi()}
                                />
                              </View>
                              <Text style={{ ...Fonts.m1, color: Colors.white }}>
                                Hindi
                              </Text>
                            </View>
                          </View>
                        </View>
                      </CollapseBody>
                    </Collapse>
                  </View>
                  <View
                    style={{
                      backgroundColor: Colors.lightBlack,
                      marginHorizontal: wp('2%'),
                      paddingHorizontal: wp('2%'),
                      borderRadius: 5,
                      paddingVertical: hp('2%'),
                      marginTop: hp('2%'),
                      marginBottom: hp('1%'),
                    }}>
                    <Text
                      style={{
                        ...Fonts.b4,
                        color: Colors.white,
                        textAlign: 'center',
                      }}>
                      Session
                    </Text>
                  </View>
                  {this.state.matchDetail.session === null ? null : (
                    <View
                      style={{
                        backgroundColor: Colors.lightBlack,
                        marginHorizontal: wp('2%'),
                        paddingHorizontal: wp('2%'),
                        borderRadius: 5,
                        paddingVertical: hp('2%'),
                        marginBottom: hp('1%'),
                      }}>
                      <Text
                        style={{
                          ...Fonts.m3,
                          color: Colors.white,
                          textAlign: 'center',
                        }}>
                        {this.state.matchDetail.session.replace(
                          /<br\s*\/?>/gi,
                          '\n',
                        )}
                      </Text>
                    </View>
                  )}
                </View>
              )}
            </View>
          )}
        </ScrollView>
        <BannerAds></BannerAds>
        <InterstitialAds isAds_={this.state.isAds} />
      </View>
    );
  }
}
export default MatchLiveScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.darkBlack,
  },
});
