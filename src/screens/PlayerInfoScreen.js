import React, {Component, PureComponent} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  FlatList,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {ProgressBar} from '@react-native-community/progress-bar-android';
import EmptyList from '../components/EmptyList';
import {Icons, Colors, Images, Fonts} from '../constants';
import {apiUrls, apiKey} from '../core/baseUrl';
class PlayerInfoScreen extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      playerId: this.props.route.params.player_id,
      isLoading: true,
      refreshing: true,
      playerInfo: {},
    };
  }

  componentDidMount() {
    this.allPlayerInfo();
  }

  allPlayerInfo = () => {
    const data = new FormData();
    data.append('api_key', apiKey);
    data.append('player_id', this.state.playerId);
    fetch(apiUrls + '/mobile_api_v2/player_details.php', {
      method: 'POST',
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      body: data,
    })
      .then(response => response.json())
      .then(responseJson => {
        this.setState({
          playerInfo: responseJson.player,
          isLoading: false,
          refreshing: false,
        });
      })
      .catch(error => {
        console.log(error);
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
        {this.state.playerInfo == null ? (
          <EmptyList label="Data not Available." icon={Icons.no_macch} />
        ) : (
          <ScrollView>
            <View
              style={{
                flexDirection: 'row',
                marginHorizontal: wp('2%'),
                alignItems: 'center',
              }}>
              <View style={styles.viewPlayerPhotoStyle}>
                <Image
                  style={styles.imagePlayerPhotoStyle}
                  source={Images.batsman_2}
                  resizeMode="contain"
                />
              </View>
              <View style={{marginStart: wp('5%')}}>
                <Text style={{...Fonts.s5, color: Colors.white}}>
                  {this.state.playerInfo.title}
                </Text>
                {/* <Text style={{...Fonts.s3, color: Colors.white}}>ICC {this.state.playerInfo.rating}</Text> */}
                <Text style={{...Fonts.s4, color: Colors.white}}>
                  {this.state.playerInfo.playing_role}
                </Text>
                <Text style={{...Fonts.s3, color: Colors.white}}>
                  {this.state.playerInfo.team}
                </Text>
              </View>
            </View>
            <View
              style={{
                marginTop: hp('2%'),
                backgroundColor: Colors.lightBlack,
                paddingHorizontal: wp('2%'),
                flex: 2,
                borderTopLeftRadius: 10,
                borderTopRightRadius: 10,
              }}>
              <View style={{marginTop: hp('2%')}}>
                <Text style={{...Fonts.r2, color: Colors.white}}>
                  Born: {this.state.playerInfo.birthdate},{' '}
                  {this.state.playerInfo.nationality}
                </Text>
              </View>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginTop: hp('1%'),
                }}>
                <Image
                  style={{width: 20, height: 20}}
                  source={Icons.bat_icon}
                  resizeMode="contain"
                />
                <Text
                  style={{
                    ...Fonts.r2,
                    color: Colors.white,
                    marginStart: wp('2%'),
                  }}>
                  {this.state.playerInfo.batting_style}
                </Text>
              </View>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginTop: hp('1%'),
                  paddingBottom: hp('2%'),
                  borderBottomWidth: 0.5,
                  borderBottomColor: '#78787880', //Colors.darkBlack
                }}>
                <Image
                  style={{width: 20, height: 20}}
                  source={Icons.ball}
                  resizeMode="contain"
                />
                <Text
                  style={{
                    ...Fonts.r2,
                    color: Colors.white,
                    marginStart: wp('2%'),
                  }}>
                  {this.state.playerInfo.bowling_style}
                </Text>
              </View>
              <View>
                <View style={{paddingVertical: hp('1%')}}>
                  <Text style={{...Fonts.m3, color: Colors.white}}>
                    Recent Form
                  </Text>
                </View>
                <FlatList
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  keyExtractor={item => item.id}
                  data={this.state.playerInfo.recent_match}
                  renderItem={({item}) => {
                    return (
                      <View>
                        <View
                          style={{
                            marginTop: hp('1%'),
                            marginBottom: hp('1%'),
                            marginEnd: wp('2%'),
                            padding: 20,
                            borderRadius: 5,
                            alignContent: 'center',
                            alignItems: 'center',
                            justifyContent: 'center',
                            backgroundColor: Colors.darkGray,
                            borderColor: '#78787880',
                            borderWidth: 1,
                          }}>
                          <Text style={{...Fonts.s1, color: '#e1c7a0'}}>
                            {item.runScore}{' '}
                          </Text>
                          <Text
                            style={{
                              ...Fonts.r1,
                              color: Colors.white,
                              marginTop: 2,
                            }}>
                            vs {item.team}
                          </Text>
                          <Text
                            style={{
                              ...Fonts.r1,
                              color: Colors.white,
                              marginTop: 2,
                            }}>
                            {item.matchType}
                          </Text>
                        </View>
                      </View>
                    );
                  }}
                />
              </View>
              <View style={{paddingVertical: hp('1%')}}>
                <Text style={{...Fonts.m3, color: Colors.white}}>
                  Team Played For
                </Text>
                <Text
                  style={{
                    ...Fonts.r1,
                    color: Colors.lightGray,
                    marginTop: hp('1%'),
                  }}>
                  {this.state.playerInfo.teamPlayerFor}
                </Text>
              </View>
              <View style={{paddingVertical: hp('2%')}}>
                <Text style={{...Fonts.m3, color: Colors.white}}>
                  About Him
                </Text>
                <Text
                  style={{
                    ...Fonts.r1,
                    color: Colors.lightGray,
                    marginTop: hp('1%'),
                  }}>
                  {this.state.playerInfo.profile}
                </Text>
              </View>
            </View>
          </ScrollView>
        )}
      </View>
    );
  }
}
export default PlayerInfoScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.darkBlack,
  },
  viewPlayerPhotoStyle: {
    marginTop: hp('2%'),
  },
  imagePlayerPhotoStyle: {
    height: wp('30%'),
    width: wp('30%'),
    // borderRadius: wp('30/2%'),
  },
});
