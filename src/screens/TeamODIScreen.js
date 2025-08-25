import React, {Component} from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  RefreshControl,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {ProgressBar} from '@react-native-community/progress-bar-android';
import EmptyList from '../components/EmptyList';
import {Icons, Colors, Images, Fonts} from '../constants';
import {apiUrls, apiKey} from '../core/baseUrl';
class TeamODIScreen extends React.PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      isLoading: true,
      refreshing: true,
      teamRanking: [],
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
        // console.log(responseJson.teams.odis);
        this.setState({
          teamRanking: responseJson.teams.odis,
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
    return <EmptyList label="No Team Available." icon={Icons.no_macch} />;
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
          <View style={styles.viewTeamStyle}>
            <Text style={styles.textTeamStyle}>Team</Text>
          </View>
          <View style={styles.viewRatingsStyle}>
            <Text style={styles.textRatingsStyle}>Ratings</Text>
          </View>
          <View style={styles.viewPointsStyle}>
            <Text style={styles.textPointsStyle}>Points</Text>
          </View>
        </View>
        <View style={{marginBottom: hp('8%')}}>
          <FlatList
            data={this.state.teamRanking}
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
                  <View style={{flexDirection: 'row'}}>
                    <View style={styles.viewTeamRankStyle}>
                      <Text style={styles.textTeamRankStyle}>{item.rank}</Text>
                    </View>

                    <View style={styles.viewTeamNameStyle}>
                      <Text style={styles.textTeamNameStyle}>{item.team}</Text>
                    </View>
                    <View style={styles.viewTeamRatingsStyle}>
                      <Text style={styles.textTeamRatingsStyle}>
                        {item.rating}
                      </Text>
                    </View>
                    <View style={styles.viewTeamPointsStyle}>
                      <Text style={styles.textTeamPointsStyle}>
                        {item.points}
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
export default TeamODIScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.darkBlack,
  },
  viewRankStyle: {
    width: wp('15%'),
    paddingStart: wp('3%'),
    marginTop: hp('1%'),
    marginBottom: hp('1%'),
  },
  textRankStyle: {
    ...Fonts.m1,
    color: Colors.white,
  },
  viewTeamStyle: {
    paddingStart: wp('6%'),
    width: wp('35%'),
    marginTop: hp('1%'),
    marginBottom: hp('1%'),
  },
  textTeamStyle: {
    ...Fonts.m1,
    color: Colors.white,
  },
  viewRatingsStyle: {
    paddingStart: wp('2%'),
    width: wp('25%'),
    marginTop: hp('1%'),
    marginBottom: hp('1%'),
  },
  textRatingsStyle: {
    ...Fonts.m1,
    color: Colors.white,
  },
  viewPointsStyle: {
    paddingStart: wp('5%'),
    width: wp('20%'),
    marginTop: hp('1%'),
    marginBottom: hp('1'),
  },
  textPointsStyle: {
    ...Fonts.m1,
    color: Colors.white,
  },
  viewTeamRankStyle: {
    paddingStart: wp('4%'),
    width: wp('15%'),
    marginTop: hp('2%'),
    marginBottom: hp('2%'),
    // borderBottomWidth: 1,
    // borderBottomColor: Colors.lightBlack,
  },
  textTeamRankStyle: {
    ...Fonts.m1,
    color: Colors.white,
  },
  viewTeamNameStyle: {
    paddingStart: wp('6%'),
    width: wp('40%'),
    marginTop: hp('2%'),
    marginBottom: hp('2%'),
  },
  textTeamNameStyle: {
    ...Fonts.m1,
    color: Colors.white,
  },
  viewTeamRatingsStyle: {
    paddingStart: wp('2%'),
    width: wp('25%'),
    marginTop: hp('2%'),
    marginBottom: hp('2%'),
  },
  textTeamRatingsStyle: {
    ...Fonts.m1,
    color: Colors.white,
  },
  viewTeamPointsStyle: {
    paddingStart: wp('2%'),
    paddingEnd: wp('2%'),
    width: wp('25%'),
    marginTop: hp('2%'),
    marginBottom: hp('2%'),
  },
  textTeamPointsStyle: {
    ...Fonts.m1,
    color: Colors.white,
  },
});
