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
import {apiUrl, apiKey, apiToken, bannerAdsUnitId} from '../core/baseUrl';
import {CountContext} from '../core/context';
import BannerAds from '../components/BannerAds';
class NewsScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      isLoading: true,
      refreshing: true,
      connection: false,
      newsData: [],
      newsDatas: [],
      count: '1',
    };
  }

  componentDidMount() {
    this.newsBlogData();
  }

  newsBlogData = () => {
    fetch(apiUrl + '/news/' + apiToken)
      .then(response => response.json())
      .then(responseJson => {
        // console.log(responseJson);
        this.setState({
          newsData: responseJson.data,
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

  onEmptyList = () => {
    return <EmptyList label="No News Available." icon={Icons.no_macch} />;
  };

  onPressNews = (id) => {
    // contxt.setCount(value => value + 1);
    this.props.navigation.navigate('FullNewsScreen', {
      news_id: id,
    });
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
          <NoConnection label="Try Again" onPress={() => this.newsBlogData()} />
        </View>
      );
    }
    return (
      // <CountContext.Consumer>
      //   {contxt => (
          <View style={styles.container}>
            <FlatList
              data={this.state.newsData}
              refreshControl={
                <RefreshControl
                  refreshing={this.state.refreshing}
                  onRefresh={this.newsBlogData}
                />
              }
              ListEmptyComponent={this.onEmptyList}
              keyExtractor={item => item.id}
              renderItem={({item, index}) => {
                return (
                  <View
                    style={{
                      marginTop: hp('.5%'),
                      marginBottom: hp('.5%'),
                      borderRadius: 10,
                      marginHorizontal: wp('2%'),
                      backgroundColor: Colors.lightBlack,
                      elevation: 0.5,
                    }}>
                    <TouchableOpacity
                      onPress={() => this.onPressNews(item.news_id,)}
                      activeOpacity={0.8}>
                      <View style={{flexDirection: 'column'}}>
                        <View
                          style={{
                            backgroundColor: Colors.darkGray,
                            marginBottom: wp('2%'),
                            marginTop: hp('1%'),
                            borderRadius: wp('2%'),
                            marginHorizontal: wp('2%'),
                            backgroundColor: Colors.darkGray,
                          }}>
                          <Image
                            style={{
                              height: hp('25%'),
                              borderRadius: 10,
                            }}
                            source={{
                              uri: item.image,
                            }}
                          />
                        </View>
                        <View style={{marginHorizontal: wp('2%')}}>
                          <Text
                            style={[styles.textTitleStyle, {fontSize: 16}]}
                            numberOfLines={2}>
                            {item.title}
                          </Text>
                        </View>
                        <View
                          style={{
                            marginStart: wp('2%'),
                            paddingBottom: hp('1%'),
                            paddingTop: hp('1%'),
                          }}>
                          <Text style={styles.textDateStyle}>
                            {item.pub_date}
                          </Text>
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
export default NewsScreen;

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
