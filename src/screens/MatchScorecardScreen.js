import React, {Component} from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  FlatList,
  SafeAreaView,
  ScrollView,
  RefreshControl,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Icon from 'react-native-vector-icons/Ionicons';
import {ProgressBar} from '@react-native-community/progress-bar-android';
import {AccordionList} from 'accordion-collapse-react-native';
import EmptyList from '../components/EmptyList';
import {Icons, Colors, Images, Fonts} from '../constants';
import {
  apiUrl,
  apiUrls,
  apiToken,
  apiKey,
  bannerAdsUnitId,
} from '../core/baseUrl';
import BannerAds from '../components/BannerAds';
class MatchScorecardScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      matchId: this.props.route.params.match_id,
      matchStatus: this.props.route.params.match_status,
      isLoading: true,
      refreshing: true,
      inningsResult: '',
      inningsData: [],
    };
  }

  componentDidMount() {
    this.getMatchScore();
    this._unsubscribe = this.props.navigation.addListener('focus', () => {
      this.getMatchScore();
    });
  }

  componentWillUnmount() {
    this._unsubscribe();
  }

  getMatchScore = () => {
    const data = new FormData();
    data.append('match_id', this.state.matchId);
    fetch(apiUrl + '/scorecardByMatchId/' + apiToken, {
      method: 'POST',
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      body: data,
    })
      .then(response => response.json())
      .then(responseJson => {
        if (responseJson.status == true) {
          var myData = Object.keys(responseJson.data.scorecard).map(key => {
            return responseJson.data.scorecard[key];
          });
          this.setState({
            inningsData: myData,
            isLoading: false,
            refreshing: false,
          });
        } else {
          this.setState({
            inningsData: responseJson.data,
            isLoading: false,
            refreshing: false,
          });
        }
      })
      .catch(error => {
        console.log(error);
      });
  };

  onEmptyList = () => {
    return (
      <EmptyList
        label="Match hasn't started yet, Stay Tuned."
        icon={Icons.no_macch}
      />
    );
  };

  _onPressPlayer = (pId, title) => {
    console.log('hello');
  };

  _head(item, index, isExpanded) {
    return (
      <View style={{marginTop: hp('2%')}}>
        <View
          style={{
            flex: 1,
            backgroundColor: Colors.lightBlack,
            flexDirection: 'row',
            marginHorizontal: wp('1%'),
            paddingStart: wp('2%'),
            paddingEnd: wp('2%'),
            paddingTop: wp('3%'),
            paddingBottom: wp('3%'),
            borderRadius: 10,
          }}>
          <View
            style={{
              width: wp('40%'),
              paddingStart: wp('2%'),
            }}>
            <Text
              style={{
                ...Fonts.s1,
                color: Colors.white,
              }}>
              {item.team.name}
            </Text>
          </View>
          <View
            style={{
              width: wp('40%'),
              marginStart: wp('5%'),
            }}>
            <Text
              style={{
                alignSelf: 'center',
                ...Fonts.s2,
                color: Colors.white,
              }}>
              {item.team.score}-{item.team.wicket}({item.team.over})
            </Text>
          </View>
          {isExpanded ? (
            <View
              style={{
                width: wp('15%'),
                paddingRight: wp('5%'),
              }}>
              <Icon name="ios-chevron-up" size={22} color={Colors.lightGray} />
            </View>
          ) : (
            <View
              style={{
                width: wp('15%'),
                paddingRight: wp('5%'),
              }}>
              <Icon
                name="ios-chevron-down"
                size={22}
                color={Colors.lightGray}
              />
            </View>
          )}
        </View>
      </View>
    );
  }

  _body = item => {
    return (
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
            paddingTop: wp('3%'),
            paddingBottom: wp('3%'),
          }}>
          <View style={{width: wp('36%')}}>
            <Text
              style={{
                ...Fonts.m1,
                color: Colors.white,
              }}>
              Batsman Name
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
                color: Colors.white,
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
                color: Colors.white,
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
                color: Colors.white,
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
                color: Colors.white,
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
                color: Colors.white,
              }}>
              SR
            </Text>
          </View>
        </View>
        <View>
          <FlatList
            data={item.batsman}
            listKey={(item, index) => index.toString()}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({item, index}) => {
              return (
                <View
                  style={{
                    flex: 1,
                    backgroundColor:
                      index % 2 === 0 ? Colors.darkGray : Colors.lightBlack,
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
                    <View
                      style={{
                        width: wp('36%'),
                      }}>
                      <TouchableOpacity>
                        <Text
                          style={{
                            ...Fonts.r1,
                            color: Colors.white,
                          }}>
                          {item.name}
                        </Text>
                      </TouchableOpacity>
                      <Text
                        style={{
                          ...Fonts.r1,
                          color: Colors.lightGray,
                        }}>
                        {item.out_by}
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
            flexDirection: 'row',
            marginTop: hp('3%'),
            backgroundColor: Colors.darkGray,
            borderRadius: 5,
            marginHorizontal: wp('1%'),
            paddingStart: wp('2%'),
            paddingEnd: wp('2%'),
            paddingTop: hp('2%'),
            paddingBottom: hp('2%'),
          }}>
          <View
            style={{
              width: wp('75%'),
              justifyContent: 'center',
            }}>
            <Text
              style={{
                ...Fonts.r1,
                color: Colors.white,
              }}>
              Extras : {item.team.extras}
            </Text>
          </View>
          <View
            style={{
              paddingStart: wp('1%'),
              width: wp('20%'),
            }}>
            <Text
              style={{
                ...Fonts.r1,
                color: Colors.white,
              }}>
              Total: {item.team.score}
            </Text>
          </View>
        </View>

        <View
          style={{
            marginTop: hp('1%'),
            marginHorizontal: wp('1%'),
            paddingStart: wp('2%'),
            paddingEnd: wp('2%'),
            paddingTop: wp('2%'),
            paddingBottom: wp('2%'),
            flexDirection: 'row',
            alignItems: 'center',
          }}>
          <View
            style={{
              paddingEnd: wp('2%'),
              justifyContent: 'center',
              paddingTop: hp('.5%'),
            }}>
            <Image
              source={Icons.ball}
              style={{
                width: 26,
                height: 26,
              }}
            />
          </View>
          <View
            style={{
              paddingEnd: wp('2%'),
              justifyContent: 'center',
            }}>
            <Text
              style={{
                ...Fonts.s2,
                color: Colors.white,
              }}>
              Bowler
            </Text>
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
              paddingTop: wp('3%'),
              paddingBottom: wp('3%'),
            }}>
            <View style={{width: wp('36%')}}>
              <Text
                style={{
                  ...Fonts.m1,
                  color: Colors.white,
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
                  color: Colors.white,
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
                  color: Colors.white,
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
                  color: Colors.white,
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
                  color: Colors.white,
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
                  color: Colors.white,
                }}>
                ER
              </Text>
            </View>
          </View>
          <View>
            <FlatList
              data={item.bolwer}
              listKey={(item, index) => index.toString()}
              keyExtractor={(item, index) => index.toString()}
              renderItem={({item, index}) => {
                return (
                  <View
                    style={{
                      flex: 1,
                      backgroundColor:
                        index % 2 === 0 ? Colors.darkGray : Colors.lightBlack,
                      marginHorizontal: wp('1%'),
                    }}>
                    <View
                      style={{
                        flexDirection: 'row',
                        marginHorizontal: wp('1%'),
                        paddingStart: wp('1%'),
                        paddingEnd: wp('2%'),
                        paddingTop: wp('4%'),
                        paddingBottom: wp('4%'),
                      }}>
                      <View
                        style={{
                          width: wp('36%'),
                        }}>
                        <TouchableOpacity>
                          <Text
                            style={{
                              ...Fonts.r1,
                              color: Colors.white,
                            }}>
                            {item.name}
                          </Text>
                        </TouchableOpacity>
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
                          {item.over}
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
                          {item.maiden}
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
                          {item.wicket}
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
                          {item.economy}
                        </Text>
                      </View>
                    </View>
                  </View>
                );
              }}
            />
          </View>
        </View>
        <View
          style={{
            marginTop: hp('1%'),
            marginHorizontal: wp('1%'),
            paddingStart: wp('2%'),
            paddingEnd: wp('2%'),
            paddingTop: wp('2%'),
            paddingBottom: wp('2%'),
            flexDirection: 'row',
            alignItems: 'center',
          }}>
          <View
            style={{
              paddingEnd: wp('2%'),
              justifyContent: 'center',
              paddingTop: hp('.5%'),
            }}>
            <Image
              source={Icons.bat}
              style={{
                width: 26,
                height: 26,
              }}
            />
          </View>
          <View
            style={{
              paddingEnd: wp('2%'),
              justifyContent: 'center',
            }}>
            <Text
              style={{
                ...Fonts.s2,
                color: Colors.white,
              }}>
              Fall of Wickets
            </Text>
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
              paddingTop: wp('3%'),
              paddingBottom: wp('3%'),
            }}>
            <View style={{width: wp('40%')}}>
              <Text
                style={{
                  ...Fonts.m1,
                  color: Colors.white,
                }}>
                Batsman Name
              </Text>
            </View>
            <View
              style={{
                width: wp('30%'),
                alignItems: 'center',
              }}>
              <Text
                style={{
                  ...Fonts.m1,
                  color: Colors.white,
                }}>
                SCORE
              </Text>
            </View>
            <View
              style={{
                width: wp('25%'),
                alignItems: 'center',
              }}>
              <Text
                style={{
                  ...Fonts.m1,
                  color: Colors.white,
                }}>
                OVER
              </Text>
            </View>
          </View>
        </View>
        <View>
          <FlatList
            data={item.fallwicket}
            listKey={(item, index) => index.toString()}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({item, index}) => {
              return (
                <View
                  style={{
                    flex: 1,
                    backgroundColor:
                      index % 2 === 0 ? Colors.darkGray : Colors.lightBlack,
                    marginHorizontal: wp('1%'),
                  }}>
                  <View
                    style={{
                      flexDirection: 'row',
                      marginHorizontal: wp('1%'),
                      paddingStart: wp('1%'),
                      paddingEnd: wp('2%'),
                      paddingTop: wp('4%'),
                      paddingBottom: wp('4%'),
                    }}>
                    <View
                      style={{
                        width: wp('40%'),
                      }}>
                      <TouchableOpacity>
                        <Text
                          style={{
                            ...Fonts.r1,
                            color: Colors.white,
                          }}>
                          {item.player}
                        </Text>
                      </TouchableOpacity>
                    </View>
                    <View
                      style={{
                        width: wp('30%'),
                        alignItems: 'center',
                      }}>
                      <Text
                        style={{
                          ...Fonts.r1,
                          color: Colors.white,
                        }}>
                        {item.score}-{item.wicket}
                      </Text>
                    </View>
                    <View
                      style={{
                        width: wp('25%'),
                        alignItems: 'center',
                      }}>
                      <Text
                        style={{
                          ...Fonts.r1,
                          color: Colors.white,
                        }}>
                        {item.over}
                      </Text>
                    </View>
                  </View>
                </View>
              );
            }}
          />
        </View>
      </View>
    );
  };

  render() {
    if (this.state.isLoading) {
      return (
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
          <ProgressBar />
        </View>
      );
    }
    return (
      <SafeAreaView style={styles.container}>
        <ScrollView
          refreshControl={
            <RefreshControl
              refreshing={this.state.refreshing}
              onRefresh={this.getScore}
            />
          }>
          {this.state.inningsResult == '' ? null : (
            <View
              style={{
                marginTop: hp('2%'),
                justifyContent: 'center',
                marginHorizontal: wp('2%'),
                alignItems: 'center',
              }}>
              <Text
                style={{
                  ...Fonts.s1,
                  color: Colors.green,
                  textAlign: 'center',
                }}>
                {this.state.inningsResult}
              </Text>
            </View>
          )}
          <View>
            <AccordionList
              list={this.state.inningsData}
              header={this._head}
              body={this._body}
              keyExtractor={(item, index) => index.toString()}
              expandedIndex={this.state.inningsData.length - 1}
              // expandedIndex={1}
              ListEmptyComponent={this.onEmptyList()}
            />
          </View>
        </ScrollView>
        <View>
          <BannerAds />
        </View>
      </SafeAreaView>
    );
  }
}
export default MatchScorecardScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.darkBlack,
  },
});
