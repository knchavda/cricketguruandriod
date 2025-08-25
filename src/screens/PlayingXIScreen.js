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
import {
  Collapse,
  CollapseHeader,
  CollapseBody,
} from 'accordion-collapse-react-native';
import EmptyList from '../components/EmptyList';
import {Icons, Colors, Images, Fonts} from '../constants';
import {apiUrl, apiKey, apiToken} from '../core/baseUrl';
class PlayingXIScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      matchId: this.props.route.params.match_id,
      matchStatus: this.props.route.params.match_status,
      isLoading: true,
      refreshing: true,
      collapsed: false,
      collapseds: false,
      playerData: {},
    };
  }

  componentDidMount() {
    if (this.state.matchStatus === 'UPCOMING') {
      this.getPlayerData();
    } else {
      this.getData();
    }
  }

  getData = () => {
    const data = new FormData();
    data.append('match_id', this.state.matchId);
    fetch(apiUrl + '/squadByMatchId/' + apiToken, {
      method: 'POST',
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      body: data,
    })
      .then(response => response.json())
      .then(responseJson => {
        console.log(JSON.stringify(responseJson.data));
        this.setState({
          playerData: responseJson,
          isLoading: false,
        });
      })
      .catch(error => {
        console.log(error);
      });
  };

  getPlayerData = () => {
    const data = new FormData();
    data.append('match_id', this.state.matchId);
    fetch(apiUrl + '/playersByMatchId/' + apiToken, {
      method: 'POST',
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      body: data,
    })
      .then(response => response.json())
      .then(responseJson => {
        this.setState({
          playerData: responseJson,
          isLoading: false,
        });
      })
      .catch(error => {
        console.log(error);
      });
  };

  onEmptyList = () => {
    return <EmptyList label="No player data available" icon={Icons.no_macch} />;
  };

  renderArrowFirstTeam = () => {
    if (this.state.collapsed) {
      return <Icon name="ios-chevron-up" size={24} color={'#FFFFFF'} />;
    } else {
      return <Icon name="ios-chevron-down" size={24} color={'#FFFFFF'} />;
    }
  };

  renderArrowSecondTeam = () => {
    if (this.state.collapseds) {
      return <Icon name="ios-chevron-up" size={24} color={'#FFFFFF'} />;
    } else {
      return <Icon name="ios-chevron-down" size={24} color={'#FFFFFF'} />;
    }
  };

  render() {
    if (this.state.isLoading) {
      return (
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
          <ActivityIndicator />
        </View>
      );
    }
    return (
      <ScrollView style={styles.container}>
        {this.state.playerData.msg === 'No Data Found.' ? (
          this.onEmptyList()
        ) : (
          <View>
            <View style={{marginTop: hp('1%')}}>
              <Collapse
                isCollapsed={this.state.collapsed}
                onToggle={isCollapsed =>
                  this.setState({collapsed: isCollapsed})
                }>
                <CollapseHeader>
                  <View
                    style={{
                      backgroundColor: Colors.darkGray,
                      flexDirection: 'row',
                      marginTop: hp('1%'),
                      paddingStart: wp('2%'),
                      paddingEnd: wp('2%'),
                      paddingTop: wp('3%'),
                      marginHorizontal: wp('2%'),
                      paddingBottom: wp('3%'),
                      alignItems: 'center',
                      borderRadius: 2,
                    }}>
                    <View
                      style={{
                        width: wp('8%'),
                        height: wp('8%'),
                        borderRadius: wp('8/2%'),
                        backgroundColor: Colors.lightGray,
                      }}>
                      <Image
                        source={{
                          uri: this.state.playerData.data.team_a.flag,
                        }}
                        style={{
                          width: wp('8%'),
                          height: wp('8%'),
                          borderRadius: wp('8/2%'),
                        }}
                      />
                    </View>
                    <View
                      style={{
                        width: wp('75%'),
                        paddingStart: wp('3%'),
                      }}>
                      <Text
                        style={{
                          ...Fonts.m1,
                          color: Colors.white,
                        }}>
                        {this.state.playerData.data.team_a.name}
                      </Text>
                    </View>
                    <View
                      style={{
                        width: wp('11%'),
                        paddingRight: wp('5%'),
                      }}>
                      {this.renderArrowFirstTeam()}
                    </View>
                  </View>
                </CollapseHeader>
                <CollapseBody>
                  <View
                    style={{
                      // marginTop: hp('2%'),
                      backgroundColor: Colors.lightBlack,
                      marginHorizontal: wp('2%'),
                      borderBottomLeftRadius: 2,
                      borderBottomRightRadius: 2,
                    }}>
                    <FlatList
                      data={this.state.playerData.data.team_a.player}
                      ListEmptyComponent={this.onEmptyList}
                      keyExtractor={item => item.player_id.toString()}
                      renderItem={({item, index}) => {
                        return (
                          <TouchableOpacity activeOpacity={0.8}>
                            <View
                              style={{
                                paddingHorizontal: wp('2%'),
                                flexDirection: 'row',
                                alignItems: 'center',
                                paddingVertical: hp('1.5%'),
                                backgroundColor:
                                  index % 2 === 0
                                    ? Colors.lightBlack
                                    : Colors.darkGray,
                              }}>
                              <View
                                style={{
                                  width: wp('10%'),
                                  height: wp('10%'),
                                  borderRadius: wp('10/2%'),
                                  borderWidth: 1,
                                  borderColor: Colors.lightGray,
                                }}>
                                <Image
                                  source={{
                                    uri: item.image,
                                  }}
                                  style={{
                                    width: wp('10%'),
                                    height: wp('10%'),
                                    borderRadius: wp('10/2%'),
                                  }}
                                />
                              </View>
                              <View style={{marginStart: wp('2%')}}>
                                <Text
                                  style={{
                                    ...Fonts.m3,
                                    color: Colors.white,
                                  }}>
                                  {item.name}
                                </Text>
                                <Text
                                  style={{
                                    ...Fonts.m1,
                                    color: Colors.lightGray,
                                  }}>
                                  {item.play_role}
                                </Text>
                              </View>
                            </View>
                          </TouchableOpacity>
                        );
                      }}
                    />
                  </View>
                </CollapseBody>
              </Collapse>
            </View>
            <View style={{marginTop: hp('1%')}}>
              <Collapse
                isCollapsed={this.state.collapseds}
                onToggle={isCollapsed =>
                  this.setState({collapseds: isCollapsed})
                }>
                <CollapseHeader>
                  <View
                    style={{
                      backgroundColor: Colors.darkGray,
                      flexDirection: 'row',
                      marginTop: hp('1%'),
                      paddingStart: wp('2%'),
                      paddingEnd: wp('2%'),
                      paddingTop: wp('3%'),
                      marginHorizontal: wp('2%'),
                      paddingBottom: wp('3%'),
                      alignItems: 'center',
                      borderRadius: 2,
                    }}>
                    <View
                      style={{
                        width: wp('8%'),
                        height: wp('8%'),
                        borderRadius: wp('8/2%'),
                        backgroundColor: Colors.lightGray,
                      }}>
                      <Image
                        source={{
                          uri: this.state.playerData.data.team_b.flag,
                        }}
                        style={{
                          width: wp('8%'),
                          height: wp('8%'),
                          borderRadius: wp('8/2%'),
                        }}
                      />
                    </View>
                    <View
                      style={{
                        width: wp('75%'),
                        paddingStart: wp('3%'),
                      }}>
                      <Text
                        style={{
                          ...Fonts.m1,
                          color: Colors.white,
                        }}>
                        {this.state.playerData.data.team_b.name}
                      </Text>
                    </View>
                    <View
                      style={{
                        width: wp('11%'),
                        paddingRight: wp('5%'),
                      }}>
                      {this.renderArrowSecondTeam()}
                    </View>
                  </View>
                </CollapseHeader>
                <CollapseBody>
                  <View
                    style={{
                      // marginTop: hp('2%'),
                      backgroundColor: Colors.lightBlack,
                      marginHorizontal: wp('2%'),
                      borderBottomLeftRadius: 2,
                      borderBottomRightRadius: 2,
                    }}>
                    <FlatList
                      data={this.state.playerData.data.team_b.player}
                      ListEmptyComponent={this.onEmptyList}
                      keyExtractor={item => item.player_id.toString()}
                      renderItem={({item, index}) => {
                        return (
                          <TouchableOpacity activeOpacity={0.8}>
                            <View
                              style={{
                                paddingHorizontal: wp('2%'),
                                flexDirection: 'row',
                                alignItems: 'center',
                                paddingVertical: hp('1.5%'),
                                backgroundColor:
                                  index % 2 === 0
                                    ? Colors.lightBlack
                                    : Colors.darkGray,
                              }}>
                              <View
                                style={{
                                  width: wp('10%'),
                                  height: wp('10%'),
                                  borderRadius: wp('10/2%'),
                                  borderWidth: 1,
                                  borderColor: Colors.lightGray,
                                }}>
                                <Image
                                  source={{
                                    uri: item.image,
                                  }}
                                  style={{
                                    width: wp('10%'),
                                    height: wp('10%'),
                                    borderRadius: wp('10/2%'),
                                  }}
                                />
                              </View>
                              <View style={{marginStart: wp('2%')}}>
                                <Text
                                  style={{
                                    ...Fonts.m3,
                                    color: Colors.white,
                                  }}>
                                  {item.name}
                                </Text>
                                <Text
                                  style={{
                                    ...Fonts.m1,
                                    color: Colors.lightGray,
                                  }}>
                                  {item.play_role}
                                </Text>
                              </View>
                            </View>
                          </TouchableOpacity>
                        );
                      }}
                    />
                  </View>
                </CollapseBody>
              </Collapse>
            </View>
          </View>
        )}
      </ScrollView>
    );
  }
}
export default PlayingXIScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.darkBlack,
  },
});
