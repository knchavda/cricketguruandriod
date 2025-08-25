import React, {Component} from 'react';
import {
  View,
  Text,
  Button,
  StyleSheet,
  Dimensions,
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
class PlayerBattingScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      isLoading: true,
      refreshing: true,
      playerId: this.props.route.params.player_id,
      playerBatting: {},
      playerBattingT20: {},
      playerBattingTest: {},
      playerBattingOdi: {},
    };
  }

  componentDidMount() {
    this.allPlayerBatting();
  }

  allPlayerBatting = () => {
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
          playerBatting: responseJson.batting,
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
        {this.state.playerBatting == null ? (
          <EmptyList label="No Data Available." icon={Icons.no_macch} />
        ) : (
          <View>
            <View
              style={{
                flexDirection: 'row',
                backgroundColor: Colors.lightBlack,
                marginHorizontal: wp('2%'),
                marginTop: hp('1%'),
                borderTopStartRadius: 10,
                borderTopEndRadius: 10,
              }}>
              <View style={styles.viewBattingStyle}>
                <Text style={styles.textHeadingStyle}>BATTING</Text>
              </View>
              <View style={styles.viewT20Style}>
                <Text style={styles.textHeadingStyle}>T20</Text>
              </View>
              <View style={styles.viewODIStyle}>
                <Text style={styles.textHeadingStyle}>ODI</Text>
              </View>
              <View style={styles.viewTestStyle}>
                <Text style={styles.textHeadingStyle}>TEST</Text>
              </View>
            </View>
            <ScrollView>
              <View style={{marginBottom: hp('10%')}}>
                <View style={styles.viewPlayerBattingBackgroundStyle}>
                  <View style={{flexDirection: 'row'}}>
                    <View style={styles.viewBattingTextStyle}>
                      <Text style={styles.textDataStyle}>Matches</Text>
                    </View>
                    <View style={styles.viewT20TextStyle}>
                      <Text style={styles.textDataStyle}>
                        {this.state.playerBatting.t20.matches}
                      </Text>
                    </View>
                    <View style={styles.viewODITextStyle}>
                      <Text style={styles.textDataStyle}>
                        {this.state.playerBatting.odi.matches}
                      </Text>
                    </View>
                    <View style={styles.viewTestTextStyle}>
                      <Text style={styles.textDataStyle}>
                        {this.state.playerBatting.test.matches}
                      </Text>
                    </View>
                  </View>
                </View>
                <View style={styles.viewPlayerBattingsBackgroundStyle}>
                  <View style={{flexDirection: 'row'}}>
                    <View style={styles.viewBattingTextStyle}>
                      <Text style={styles.textDataStyle}>Innings</Text>
                    </View>

                    <View style={styles.viewT20TextStyle}>
                      <Text style={styles.textDataStyle}>
                        {this.state.playerBatting.t20.innings}
                      </Text>
                    </View>
                    <View style={styles.viewODITextStyle}>
                      <Text style={styles.textDataStyle}>
                        {this.state.playerBatting.odi.innings}
                      </Text>
                    </View>
                    <View style={styles.viewTestTextStyle}>
                      <Text style={styles.textDataStyle}>
                        {this.state.playerBatting.test.innings}
                      </Text>
                    </View>
                  </View>
                </View>
                <View style={styles.viewPlayerBattingBackgroundStyle}>
                  <View style={{flexDirection: 'row'}}>
                    <View style={styles.viewBattingTextStyle}>
                      <Text style={styles.textDataStyle}>Runs</Text>
                    </View>

                    <View style={styles.viewT20TextStyle}>
                      <Text style={styles.textDataStyle}>
                        {this.state.playerBatting.t20.runs}
                      </Text>
                    </View>
                    <View style={styles.viewODITextStyle}>
                      <Text style={styles.textDataStyle}>
                        {this.state.playerBatting.odi.runs}
                      </Text>
                    </View>
                    <View style={styles.viewTestTextStyle}>
                      <Text style={styles.textDataStyle}>
                        {this.state.playerBatting.test.runs}
                      </Text>
                    </View>
                  </View>
                </View>
                <View style={styles.viewPlayerBattingsBackgroundStyle}>
                  <View style={{flexDirection: 'row'}}>
                    <View style={styles.viewBattingTextStyle}>
                      <Text style={styles.textDataStyle}>Average</Text>
                    </View>
                    <View style={styles.viewT20TextStyle}>
                      <Text style={styles.textDataStyle}>
                        {this.state.playerBatting.t20.average}
                      </Text>
                    </View>
                    <View style={styles.viewODITextStyle}>
                      <Text style={styles.textDataStyle}>
                        {this.state.playerBatting.odi.average}
                      </Text>
                    </View>
                    <View style={styles.viewTestTextStyle}>
                      <Text style={styles.textDataStyle}>
                        {this.state.playerBatting.test.average}
                      </Text>
                    </View>
                  </View>
                </View>
                <View style={styles.viewPlayerBattingBackgroundStyle}>
                  <View style={{flexDirection: 'row'}}>
                    <View style={styles.viewBattingTextStyle}>
                      <Text style={styles.textDataStyle}>Balls</Text>
                    </View>
                    <View style={styles.viewT20TextStyle}>
                      <Text style={styles.textDataStyle}>
                        {this.state.playerBatting.t20.balls}
                      </Text>
                    </View>
                    <View style={styles.viewODITextStyle}>
                      <Text style={styles.textDataStyle}>
                        {this.state.playerBatting.odi.balls}
                      </Text>
                    </View>
                    <View style={styles.viewTestTextStyle}>
                      <Text style={styles.textDataStyle}>
                        {this.state.playerBatting.test.balls}
                      </Text>
                    </View>
                  </View>
                </View>
                <View style={styles.viewPlayerBattingsBackgroundStyle}>
                  <View style={{flexDirection: 'row'}}>
                    <View style={styles.viewBattingTextStyle}>
                      <Text style={styles.textDataStyle}>Fifties</Text>
                    </View>
                    <View style={styles.viewT20TextStyle}>
                      <Text style={styles.textDataStyle}>
                        {this.state.playerBatting.t20.fifties}
                      </Text>
                    </View>
                    <View style={styles.viewODITextStyle}>
                      <Text style={styles.textDataStyle}>
                        {this.state.playerBatting.odi.fifties}
                      </Text>
                    </View>
                    <View style={styles.viewTestTextStyle}>
                      <Text style={styles.textDataStyle}>
                        {this.state.playerBatting.test.fifties}
                      </Text>
                    </View>
                  </View>
                </View>
                <View style={styles.viewPlayerBattingBackgroundStyle}>
                  <View style={{flexDirection: 'row'}}>
                    <View style={styles.viewBattingTextStyle}>
                      <Text style={styles.textDataStyle}>Hundreds</Text>
                    </View>
                    <View style={styles.viewT20TextStyle}>
                      <Text style={styles.textDataStyle}>
                        {this.state.playerBatting.t20.hundreds}
                      </Text>
                    </View>
                    <View style={styles.viewODITextStyle}>
                      <Text style={styles.textDataStyle}>
                        {this.state.playerBatting.odi.hundreds}
                      </Text>
                    </View>
                    <View style={styles.viewTestTextStyle}>
                      <Text style={styles.textDataStyle}>
                        {this.state.playerBatting.test.hundreds}
                      </Text>
                    </View>
                  </View>
                </View>
                <View style={styles.viewPlayerBattingsBackgroundStyle}>
                  <View style={{flexDirection: 'row'}}>
                    <View style={styles.viewBattingTextStyle}>
                      <Text style={styles.textDataStyle}>High Score</Text>
                    </View>
                    <View style={styles.viewT20TextStyle}>
                      <Text style={styles.textDataStyle}>
                        {this.state.playerBatting.t20.highest}
                      </Text>
                    </View>
                    <View style={styles.viewODITextStyle}>
                      <Text style={styles.textDataStyle}>
                        {this.state.playerBatting.odi.highest}
                      </Text>
                    </View>
                    <View style={styles.viewTestTextStyle}>
                      <Text style={styles.textDataStyle}>
                        {this.state.playerBatting.test.highest}
                      </Text>
                    </View>
                  </View>
                </View>
                <View style={styles.viewPlayerBattingBackgroundStyle}>
                  <View style={{flexDirection: 'row'}}>
                    <View style={styles.viewBattingTextStyle}>
                      <Text style={styles.textDataStyle}>Not Out</Text>
                    </View>
                    <View style={styles.viewT20TextStyle}>
                      <Text style={styles.textDataStyle}>
                        {this.state.playerBatting.t20.notout}
                      </Text>
                    </View>
                    <View style={styles.viewODITextStyle}>
                      <Text style={styles.textDataStyle}>
                        {this.state.playerBatting.odi.notout}
                      </Text>
                    </View>
                    <View style={styles.viewTestTextStyle}>
                      <Text style={styles.textDataStyle}>
                        {this.state.playerBatting.test.notout}
                      </Text>
                    </View>
                  </View>
                </View>
                <View style={styles.viewPlayerBattingsBackgroundStyle}>
                  <View style={{flexDirection: 'row'}}>
                    <View style={styles.viewBattingTextStyle}>
                      <Text style={styles.textDataStyle}>Fours</Text>
                    </View>

                    <View style={styles.viewT20TextStyle}>
                      <Text style={styles.textDataStyle}>
                        {this.state.playerBatting.t20.fours}
                      </Text>
                    </View>
                    <View style={styles.viewODITextStyle}>
                      <Text style={styles.textDataStyle}>
                        {this.state.playerBatting.odi.fours}
                      </Text>
                    </View>
                    <View style={styles.viewTestTextStyle}>
                      <Text style={styles.textDataStyle}>
                        {this.state.playerBatting.test.fours}
                      </Text>
                    </View>
                  </View>
                </View>
                <View style={styles.viewPlayerBattingBackgroundStyle}>
                  <View style={{flexDirection: 'row'}}>
                    <View style={styles.viewBattingTextStyle}>
                      <Text style={styles.textDataStyle}>Six</Text>
                    </View>
                    <View style={styles.viewT20TextStyle}>
                      <Text style={styles.textDataStyle}>
                        {this.state.playerBatting.t20.sixs}
                      </Text>
                    </View>
                    <View style={styles.viewODITextStyle}>
                      <Text style={styles.textDataStyle}>
                        {this.state.playerBatting.odi.sixs}
                      </Text>
                    </View>
                    <View style={styles.viewTestTextStyle}>
                      <Text style={styles.textDataStyle}>
                        {this.state.playerBatting.test.sixs}
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
            </ScrollView>
          </View>
        )}
      </View>
    );
  }
}
export default PlayerBattingScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.darkBlack,
  },
  viewBattingStyle: {
    paddingStart: wp('3%'),
    marginBottom: hp('1.5%'),
    marginTop: hp('1.5%'),
    width: wp('25%'),
  },
  viewTestStyle: {
    paddingStart: wp('6%'),
    marginBottom: hp('1.5%'),
    marginTop: hp('1.5%'),
    width: wp('25%'),
  },
  viewT20Style: {
    width: wp('25%'),
    paddingStart: wp('6%'),
    marginBottom: hp('1.5%'),
    marginTop: hp('1.5%'),
  },
  viewODIStyle: {
    width: wp('25%'),
    paddingStart: wp('6%'),
    marginBottom: hp('1.5%'),
    marginTop: hp('1.5%'),
  },
  textHeadingStyle: {
    ...Fonts.m1,
    color: Colors.white,
  },
  viewPlayerBattingBackgroundStyle: {
    backgroundColor: Colors.darkGray,
    marginHorizontal: wp('2%'),
  },
  viewPlayerBattingsBackgroundStyle: {
    marginHorizontal: wp('2%'),
    backgroundColor: Colors.lightBlack,
  },
  viewBattingTextStyle: {
    width: wp('25%'),
    paddingStart: wp('3%'),
    paddingTop: hp('1.5%'),
    paddingBottom: hp('1.5%'),
  },
  viewTestTextStyle: {
    width: wp('25%'),
    paddingStart: wp('7%'),
    paddingTop: hp('1.5%'),
    paddingBottom: hp('1.5%'),
  },
  viewODITextStyle: {
    width: wp('25%'),
    paddingStart: wp('7%'),
    paddingTop: hp('1.5%'),
    paddingBottom: hp('1.5%'),
  },
  viewT20TextStyle: {
    width: wp('25%'),
    paddingStart: wp('7%'),
    paddingTop: hp('1.5%'),
    paddingBottom: hp('1.5%'),
  },
  textDataStyle: {
    ...Fonts.r1,
    color: Colors.white,
  },
});
