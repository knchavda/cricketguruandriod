import React, {Component} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  FlatList,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import EmptyList from '../components/EmptyList';
import {Icons, Colors, Images, Fonts} from '../constants';
import {apiUrl, apiKey, apiToken, bannerAdsUnitId} from '../core/baseUrl';
import BannerAds from '../components/BannerAds';
class MatchFancyScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      isLoading: true,
      refreshing: true,
      matchId: this.props.route.params.match_id,
      fancyData: {},
    };
  }

  componentDidMount() {
    this.getData();
  }

  getData = () => {
    const data = new FormData();
    data.append('match_id', this.state.matchId);
    fetch(apiUrl + '/matchFancy/' + apiToken, {
      method: 'POST',
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      body: data,
    })
      .then(response => response.json())
      .then(responseJson => {
        this.setState({
          fancyData: responseJson,
          isLoading: false,
          refreshing: false,
        });
      })
      .catch(error => {
        console.log(error);
        this.setState({
          isLoading: false,
          refreshing: false,
        });
      });
  };

  onEmptyList = () => {
    return (
      <EmptyList label="Fancy Data is not Available." icon={Icons.no_macch} />
    );
  };

  renderHeader = () => {
    return (
      <View>
        {this.state.fancyData.data.length == 0 ? null : (
          <View
            style={{
              flexDirection: 'row',
              backgroundColor: Colors.lightBlack,
              marginHorizontal: wp('2%'),
              paddingHorizontal: wp('2%'),
              borderTopStartRadius: 10,
              borderTopEndRadius: 10,
              marginTop: hp('2%'),
            }}>
            <View
              style={{
                width: wp('55%'),
                marginTop: hp('1.5%'),
                marginBottom: hp('1.5%'),
              }}>
              <Text style={styles.textHeadingStyle}>Fancy</Text>
            </View>
            <View
              style={{
                alignItems: 'center',
                width: wp('19%'),
                marginTop: hp('1.5%'),
                marginBottom: hp('1.5%'),
              }}>
              <Text style={styles.textHeadingStyle}>No</Text>
            </View>
            <View
              style={{
                alignItems: 'center',
                width: wp('19%'),
                marginTop: hp('1.5%'),
                marginBottom: hp('1.5%'),
              }}>
              <Text style={styles.textHeadingStyle}>Yes</Text>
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
          <ActivityIndicator />
        </View>
      );
    }
    return (
      <View style={styles.container}>
        <FlatList
          data={this.state.fancyData.data}
          refreshControl={
            <RefreshControl
              refreshing={this.state.refreshing}
              onRefresh={this.seriesPointTable}
            />
          }
          ListEmptyComponent={this.onEmptyList}
          ListHeaderComponent={this.renderHeader}
          keyExtractor={item => item.cid}
          renderItem={({item, index}) => {
            return (
              <View
                style={{
                  marginHorizontal: wp('2%'),
                  paddingHorizontal: wp('2%'),
                  backgroundColor:
                    index % 2 === 0 ? Colors.darkGray : Colors.lightBlack,
                }}>
                <View
                  style={{
                    flexDirection: 'row',
                    paddingTop: hp('1%'),
                    paddingBottom: hp('1%'),
                    alignItems: 'center',
                  }}>
                  <View
                    style={{
                      width: wp('55%'),
                    }}>
                    <Text
                      style={{
                        ...Fonts.m2,
                        color: Colors.white,
                      }}>
                      {item.fancy}
                    </Text>
                    <Text
                      style={{
                        ...Fonts.r1,
                        color: Colors.yellow,
                      }}>
                      {item.created}
                    </Text>
                  </View>
                  <View
                    style={{
                      width: wp('19%'),
                      alignItems: 'center',
                    }}>
                    <Text
                      style={{
                        ...Fonts.m1,
                        color: Colors.white,
                      }}>
                      {item.lay_price}
                    </Text>
                    <Text
                      style={{
                        ...Fonts.m1,
                        color: Colors.red,
                      }}>
                      {item.lay_size}
                    </Text>
                  </View>
                  <View
                    style={{
                      width: wp('19%'),
                      alignItems: 'center',
                    }}>
                    <Text
                      style={{
                        ...Fonts.m1,
                        color: Colors.white,
                      }}>
                      {item.back_price}
                    </Text>
                    <Text
                      style={{
                        ...Fonts.m1,
                        color: Colors.green,
                      }}>
                      {item.back_size}
                    </Text>
                  </View>
                </View>
              </View>
            );
          }}
        />
        <View>
          <BannerAds />
        </View>
      </View>
    );
  }
}
export default MatchFancyScreen;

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
