import React, {Component, PureComponent} from 'react';
import {
  View,
  Text,
  StyleSheet,
  RefreshControl,
  FlatList,
  Image,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {Searchbar} from 'react-native-paper';
import {ProgressBar} from '@react-native-community/progress-bar-android';
import {PlaceholderSeries} from '../components/PlaceholderSeries';
import NoConnection from '../components/NoConnection';
import EmptyList from '../components/EmptyList';
import OfflineMessage from '../components/OfflineMessage';
import {Icons, Colors, Images, Fonts} from '../constants';
import {apiUrls, apiKey} from '../core/baseUrl';
class BrowsePlayerScreen extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      userId: '',
      search: '',
      isLoading: true,
      refreshing: true,
      browsePlayer: [],
      browsePlayers: [],
      searchPlayer: [],
    };
    this.arrayholder = [];
  }

  componentDidMount() {
    this.allBrowsePlayer();
    this._unsubscribe = this.props.navigation.addListener('focus', () => {
      this.SearchFilterFunction('');
    });
  }

  componentWillUnmount() {
    this._unsubscribe();
  }

  allBrowsePlayer = () => {
    const data = new FormData();
    data.append('api_key', apiKey);
    data.append('user_id', 1);
    fetch(apiUrls + '/mobile_api_v2/browse_player.php', {
      method: 'POST',
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      body: data,
    })
      .then(response => response.json())
      .then(responseJson => {
        this.setState(
          {
            browsePlayer: responseJson.item,
            isLoading: false,
            refreshing: false,
          },
          function () {
            this.arrayholder = responseJson.item;
          },
        );
      })
      .catch(error => {
        console.log(error);
      });
  };

  allSearchPlayer = player_name => {
    const data = new FormData();
    data.append('api_key', apiKey);
    data.append('player_name', player_name);
    fetch(apiUrls + '/mobile_api_v2/search_player.php', {
      method: 'POST',
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      body: data,
    })
      .then(response => response.json())
      .then(responseJson => {
        if (responseJson.status == 300) {
          console.log('Player With this name is not available.');
        } else {
          this.setState({
            browsePlayer: responseJson.item,
          });
        }
      })
      .catch(error => {
        console.log(error);
      });
  };

  SearchFilterFunction(text) {
    this.allSearchPlayer(text);
    //passing the inserted text in textinput
    const newData = this.arrayholder.filter(function (item) {
      //applying filter for the inserted text in search bar
      const itemData = item.title ? item.title.toUpperCase() : ''.toUpperCase();
      const textData = text.toUpperCase();
      return itemData.indexOf(textData) > -1;
    });
    this.setState({
      //setting the filtered newData on datasource
      //After setting the data it will automatically re-render the view
      browsePlayer: newData,
      search: text,
    });
  }

  onEmptyList = () => {
    return <EmptyList label="No Player Available." icon={Icons.no_macch} />;
  };

  _onPressPlayer = (pId, title) => {
    this.props.navigation.navigate('PlayerDetailScreen', {
      player_id: pId,
      player_name: title,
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
          <PlaceholderSeries />
        </View>
      );
    }
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.viewSearchPlayerStyle}>
          <Searchbar
            placeholder="Search Player"
            onChangeText={text => this.SearchFilterFunction(text)}
            value={this.state.search}
            style={{backgroundColor: Colors.lightBlack}}
            iconColor={'#FFFFFF'}
            inputStyle={{color: '#FFFFFF'}}
            placeholderTextColor={Colors.white}
          />
        </View>
        <View style={{marginBottom: hp('9%')}}>
          <FlatList
            ListHeaderComponent={
              <View style={styles.viewTrendingStyle}>
                <Text style={styles.textTrendingStyle}>TRENDING SEARCH</Text>
              </View>
            }
            refreshControl={
              <RefreshControl
                refreshing={this.state.refreshing}
                onRefresh={this.allBrowsePlayer}
              />
            }
            data={this.state.browsePlayer}
            keyExtractor={item => item.pid.toString()}
            ListEmptyComponent={this.onEmptyList}
            renderItem={({item, index}) => {
              return (
                <TouchableOpacity
                  onPress={() => this._onPressPlayer(item.pid, item.title)}
                  activeOpacity={0.9}>
                  <View
                    style={{
                      backgroundColor: Colors.lightBlack,
                      marginHorizontal: wp('2%'),
                      marginBottom: hp('1%'),
                      borderRadius: 5,
                    }}>
                    <View style={{flexDirection: 'row'}}>
                      <View style={styles.viewPlayerPhotoStyle}>
                        <Image
                          style={styles.imagePlayerPhotoStyle}
                          source={{uri: item.logo_url}}
                        />
                      </View>
                      <View style={{flexDirection: 'column'}}>
                        <View style={styles.viewPlayerNameStyle}>
                          <Text style={styles.textPlayerNameStyle}>
                            {item.title}
                          </Text>
                        </View>
                        <View style={styles.viewPlayerCountryStyle}>
                          <Text style={styles.textPlayerCountryStyle}>
                            {item.nationality}
                          </Text>
                        </View>
                      </View>
                    </View>
                  </View>
                </TouchableOpacity>
              );
            }}
          />
        </View>
      </SafeAreaView>
    );
  }
}
export default BrowsePlayerScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.darkBlack,
  },
  viewSearchPlayerStyle: {
    marginTop: hp('1%'),
    marginHorizontal: wp('3%'),
  },
  viewTrendingStyle: {
    marginTop: hp('2%'),
    marginStart: wp('3%'),
    marginBottom: hp('2%'),
  },
  textTrendingStyle: {
    ...Fonts.s1,
    color: Colors.white,
  },
  viewPlayerPhotoStyle: {
    marginTop: hp('2%'),
    marginStart: wp('4%'),
    marginBottom: hp('2%'),
    height: wp('12%'),
    width: wp('12%'),
    borderWidth: 0.3,
    borderColor: Colors.lightGray, //'#66718b',
    borderRadius: wp('12/2%'),
  },
  imagePlayerPhotoStyle: {
    height: wp('12%'),
    width: wp('12%'),
    borderRadius: wp('12/2%'),
  },
  viewPlayerNameStyle: {
    marginTop: hp('2%'),
    marginStart: wp('4%'),
  },
  textPlayerNameStyle: {
    ...Fonts.s2,
    color: Colors.white,
  },
  viewPlayerCountryStyle: {
    marginStart: wp('4%'),
  },
  textPlayerCountryStyle: {
    ...Fonts.m2,
    color: Colors.lightGray,
  },
});
