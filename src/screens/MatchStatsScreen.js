import React, {Component} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  FlatList,
  RefreshControl,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {ProgressBar} from '@react-native-community/progress-bar-android';
import EmptyList from '../components/EmptyList';
import {apiUrl, apiKey, apiToken} from '../core/baseUrl';
import {Icons, Colors, Images, Fonts} from '../constants';

class MatchStatsScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      isLoading: true,
      refreshing: true,
      seriesId: this.props.route.params.series_id,
      seriesTable: [],
      matchData: {},
    };
  }

  componentDidMount() {
    this.seriesPointTable();
  }

  seriesPointTable = () => {
    console.log(this.state.seriesId);
    const data = new FormData();
    data.append('series_id', this.state.seriesId);
    fetch(apiUrl + '/pointsTable/' + apiToken, {
      method: 'POST',
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      body: data,
    })
      .then(response => response.json())
      .then(responseJson => {
        // console.log(responseJson);
        this.setState({
          seriesTable: responseJson.data,
          isLoading: false,
          refreshing: false,
        });
      })
      .catch(error => {
        console.log(error);
      });
  };

  onEmptyList = () => {
    return <EmptyList label="Data is not Available." icon={Icons.no_macch} />;
  };

  renderHeader = () => {
    return (
      <View>
        {this.state.seriesTable.length == 0 ? null : (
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
              <View
                style={{
                  width: wp('30%'),
                  marginTop: hp('1.5%'),
                  marginBottom: hp('1.5%'),
                  marginStart: wp('2%'),
                  alignItems: 'flex-start',
                }}>
                <Text style={styles.textHeadingStyle}>Team Name</Text>
              </View>
              <View
                style={{
                  alignItems: 'flex-start',
                  width: wp('8%'),
                  marginTop: hp('1.5%'),
                  marginBottom: hp('1.5%'),
                  paddingStart: wp('1%'),
                }}>
                <Text style={styles.textHeadingStyle}>P</Text>
              </View>
              <View
                style={{
                  alignItems: 'center',
                  width: wp('8%'),
                  marginTop: hp('1.5%'),
                  marginBottom: hp('1.5%'),
                }}>
                <Text style={styles.textHeadingStyle}>W</Text>
              </View>
              <View
                style={{
                  alignItems: 'center',
                  width: wp('9%'),
                  marginTop: hp('1.5%'),
                  marginBottom: hp('1.5%'),
                }}>
                <Text style={styles.textHeadingStyle}>L</Text>
              </View>
              <View
                style={{
                  alignItems: 'center',
                  width: wp('8%'),
                  marginTop: hp('1.5%'),
                  marginBottom: hp('1.5%'),
                }}>
                <Text style={styles.textHeadingStyle}>NR</Text>
              </View>

              <View
                style={{
                  alignItems: 'center',
                  // backgroundColor: 'red',
                  width: wp('15%'),
                  marginTop: hp('1.5%'),
                  marginBottom: hp('1.5%'),
                  // paddingStart: wp('5%'),
                  // backgroundColor: 'red',
                }}>
                <Text style={styles.textHeadingStyle}>NRR</Text>
              </View>
              <View
                style={{
                  alignItems: 'center',
                  // backgroundColor: 'green',
                  width: wp('15%'),
                  marginTop: hp('1.5%'),
                  marginBottom: hp('1.5%'),
                  // paddingStart: wp('5%'),
                  // backgroundColor: 'red',
                }}>
                <Text style={styles.textHeadingStyle}>PTS</Text>
              </View>
            </View>
          </View>
        )}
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
            alignItems: 'center',
          }}>
          <ProgressBar />
        </View>
      );
    }
    return (
      <View style={styles.container}>
        <View style={{marginTop: hp('1.5%')}}>
          <FlatList
            data={this.state.seriesTable}
            refreshControl={
              <RefreshControl
                refreshing={this.state.refreshing}
                onRefresh={this.seriesPointTable}
              />
            }
            ListEmptyComponent={this.onEmptyList}
            ListHeaderComponent={this.renderHeader}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({item, index}) => {
              return (
                <View
                  style={{
                    marginHorizontal: wp('2%'),
                    backgroundColor:
                      index % 2 === 0 ? Colors.darkGray : Colors.lightBlack,
                  }}>
                  <View
                    style={{
                      flexDirection: 'row',
                      paddingTop: hp('1.5%'),
                      paddingBottom: hp('1.5%'),
                      alignItems: 'center',
                    }}>
                    <View
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        width: wp('30%'),
                      }}>
                      <View
                        style={{
                          paddingStart: wp('2%'),
                        }}>
                        <Text
                          style={{
                            ...Fonts.m1,
                            color: Colors.white,
                          }}>
                          {item.teams}
                        </Text>
                      </View>
                    </View>
                    <View
                      style={{
                        width: wp('9%'),
                        alignItems: 'center',
                      }}>
                      <Text
                        style={{
                          ...Fonts.m1,
                          color: Colors.white,
                        }}>
                        {item.P}
                      </Text>
                    </View>
                    <View
                      style={{
                        width: wp('9%'),
                        alignItems: 'center',
                      }}>
                      <Text
                        style={{
                          ...Fonts.m1,
                          color: Colors.white,
                        }}>
                        {item.W}
                      </Text>
                    </View>
                    <View
                      style={{
                        width: wp('9%'),
                        alignItems: 'center',
                      }}>
                      <Text
                        style={{
                          ...Fonts.m1,
                          color: Colors.white,
                        }}>
                        {item.L}
                      </Text>
                    </View>
                    <View
                      style={{
                        width: wp('9%'),
                        alignItems: 'center',
                      }}>
                      <Text
                        style={{
                          ...Fonts.m1,
                          color: Colors.white,
                        }}>
                        {item.NR}
                      </Text>
                    </View>

                    <View
                      style={{
                        width: wp('14%'),
                        alignItems: 'center',
                      }}>
                      <Text
                        style={{
                          ...Fonts.m1,
                          color: Colors.white,
                        }}>
                        {item.NRR}
                      </Text>
                    </View>
                    <View
                      style={{
                        width: wp('11%'),
                        backgroundColor: Colors.lightGray, //'#a9c6d3',
                        alignItems: 'center',
                        marginStart: wp('1%'),
                        justifyContent: 'center',
                        height: wp('10%'),
                        borderRadius: wp('10/2%'),
                      }}>
                      <Text
                        style={{
                          ...Fonts.m1,
                          color: Colors.white,
                        }}>
                        {item.Pts}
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
  }
}
export default MatchStatsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.darkBlack,
  },
  textHeadingStyle: {
    ...Fonts.m1,
    color: Colors.white,
  },
});
