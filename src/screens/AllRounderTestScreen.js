import React, {Component} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  RefreshControl,
  SafeAreaView,
} from 'react-native';
import {ProgressBar} from '@react-native-community/progress-bar-android';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import EmptyList from '../components/EmptyList';
import {Icons, Colors, Images, Fonts} from '../constants';
import {apiUrls, apiKey} from '../core/baseUrl';
class AllRounderTestScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      isLoading: true,
      refreshing: true,
      ranking: [],
    };
  }

  componentDidMount() {
    this.allRanking();
  }

  allRanking = () => {
    const allRank = new FormData();
    allRank.append('api_key', apiKey);
    allRank.append('user_id', 1);
    fetch(apiUrls + '/mobile_api_v2/team_ranking.php', {
      method: 'POST',
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      body: allRank,
    })
      .then(response => response.json())
      .then(responseJson => {
        // console.log(responseJson.allrounders.tests);
        this.setState({
          ranking: responseJson.allrounders.tests,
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
    return <EmptyList label="No Batsman Available." icon={Icons.no_macch} />;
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
      <SafeAreaView style={styles.container}>
        <View
          style={{
            flexDirection: 'row',
            backgroundColor: Colors.lightBlack,
            marginHorizontal: wp('2%'),
            marginTop: hp('1%'),
            borderTopStartRadius: 10,
            borderTopEndRadius: 10,
          }}>
          <View style={styles.viewRankStyle}>
            <Text style={styles.textRankStyle}>Rank</Text>
          </View>
          <View style={styles.viewPlayerStyle}>
            <Text style={styles.textPlayerStyle}>Player</Text>
          </View>
          <View style={styles.viewPointsStyle}>
            <Text style={styles.textPointsStyle}>Ratings</Text>
          </View>
        </View>
        <View style={{marginBottom: 50}}>
          <FlatList
            data={this.state.ranking}
            refreshControl={
              <RefreshControl
                refreshing={this.state.refreshing}
                onRefresh={this.allRanking}
              />
            }
            ListEmptyComponent={this.onEmptyList}
            keyExtractor={item => item.rank}
            renderItem={({item, index}) => {
              return (
                <View
                  style={{
                    marginHorizontal: wp('2%'),
                    backgroundColor:
                      index % 2 === 0 ? Colors.darkGray : Colors.lightBlack,
                  }}>
                  <View style={{flexDirection: 'row', alignItems: 'center'}}>
                    <View style={styles.viewBatsmanRankStyle}>
                      <Text style={styles.textBatsmanRankStyle}>
                        {item.rank}
                      </Text>
                    </View>
                    <View style={styles.viewBatsmanNameStyle}>
                      <Text style={styles.textBatsmanNameStyle}>
                        {item.player}
                      </Text>
                      <Text style={styles.textBatsmanCountryStyle}>
                        {item.team}
                      </Text>
                    </View>
                    <View style={styles.viewBatsmanPointsStyle}>
                      <Text style={styles.textBatsmanPointsStyle}>
                        {item.rating}
                      </Text>
                    </View>
                  </View>
                </View>
              );
            }}
          />
        </View>
      </SafeAreaView>
    );
  }
}
export default AllRounderTestScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.darkBlack,
  },
  viewRankStyle: {
    width: wp('20%'),
    paddingStart: wp('3%'),
    marginTop: hp('1%'),
    marginBottom: hp('1%'),
  },
  textRankStyle: {
    ...Fonts.m1,
    color: Colors.white,
  },
  viewPlayerStyle: {
    width: wp('50%'),
    paddingStart: wp('12%'),
    marginTop: hp('1%'),
    marginBottom: hp('1%'),
  },
  textPlayerStyle: {
    ...Fonts.m1,
    color: Colors.white,
  },
  viewPointsStyle: {
    width: wp('20%'),
    // marginEnd: wp('6%'),
    marginTop: hp('1%'),
    marginBottom: hp('1%'),
  },
  textPointsStyle: {
    ...Fonts.m1,
    color: Colors.white,
    textAlign: 'right',
  },
  viewBatsmanT20BackgroundStyle: {
    backgroundColor: '#352E4D',
    marginTop: 1,
    marginBottom: 1,
  },
  viewBatsmanRankStyle: {
    width: wp('20%'),
    paddingStart: wp('4%'),
    marginTop: hp('1.5%'),
    marginBottom: hp('1.5%'),
  },
  textBatsmanRankStyle: {
    ...Fonts.m1,
    color: Colors.white,
  },

  viewBatsmanNameStyle: {
    width: wp('50%'),
    paddingStart: wp('8%'),
    marginTop: hp('1.5%'),
    marginBottom: hp('1.5%'),
  },
  textBatsmanNameStyle: {
    ...Fonts.m1,
    color: Colors.white,
  },
  textBatsmanCountryStyle: {
    ...Fonts.m1,
    color: Colors.white,
  },
  viewBatsmanPointsStyle: {
    width: wp('30%'),
    paddingStart: wp('10%'),
    marginTop: hp('1.5%'),
    marginBottom: hp('1.5%'),
  },
  textBatsmanPointsStyle: {
    ...Fonts.m1,
    color: Colors.white,
  },
});
