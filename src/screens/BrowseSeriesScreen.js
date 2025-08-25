import React, {Component} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  SafeAreaView,
  RefreshControl,
  TouchableOpacity,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {PlaceholderSeries} from '../components/PlaceholderSeries';
import EmptyList from '../components/EmptyList';
import {Icons, Colors, Fonts} from '../constants';

import {apiUrl, apiToken} from '../core/baseUrl';

class BrowseSeriesScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      isLoading: true,
      refreshing: true,
      browseSeries: [],
    };
  }

  componentDidMount() {
    this.browseSeriesData();
  }

  browseSeriesData = () => {
    fetch(apiUrl + '/seriesList/' + apiToken)
      .then(response => response.json())
      .then(responseJson => {
        this.setState({
          browseSeries: responseJson.data,
          refreshing: false,
          isLoading: false,
        });
      })
      .catch(error => {
        console.log(error);
      });
  };

  onEmptyList = () => {
    return <EmptyList label="No Series Available." icon={Icons.no_macch} />;
  };

  onPressSeries = (id, title) => {
    this.props.navigation.navigate('BrowseSeriesMatchesScreen', {
      series_id: id,
      series_name: title,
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
        <View>
          <FlatList
            data={this.state.browseSeries}
            refreshControl={
              <RefreshControl
                refreshing={this.state.refreshing}
                onRefresh={this.browseSeriesData}
              />
            }
            ListEmptyComponent={this.onEmptyList}
            keyExtractor={item => item.series_id.toString()}
            renderItem={({item}) => {
              return (
                <View style={styles.viewAllBrowseSeriesBackgroundStyle}>
                  <TouchableOpacity
                    onPress={() =>
                      this.onPressSeries(item.series_id, item.series)
                    }
                    activeOpacity={0.8}>
                    <View
                      style={{
                        flexDirection: 'row',
                      }}>
                      <View
                        style={{
                          paddingStart: wp('2%'),
                          paddingTop: hp('1%'),
                          paddingBottom: hp('2%'),
                          width: wp('80%'),
                        }}>
                        <Text
                          style={{
                            ...Fonts.b1,
                            color: Colors.white,
                          }}>
                          {item.series}
                        </Text>
                        <Text
                          style={{
                            ...Fonts.r1,
                            color: Colors.lightGray,
                          }}>
                          {item.total_matches} Matches, {item.series_date}
                        </Text>
                      </View>
                      <View
                        style={{
                          width: wp('10%'),
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}>
                        <Image
                          source={Icons.right_arrow}
                          style={{
                            width: 22,
                            height: 22,
                          }}
                        />
                      </View>
                    </View>
                  </TouchableOpacity>
                </View>
              );
            }}
          />
        </View>
      </SafeAreaView>
    );
  }
}
export default BrowseSeriesScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.darkBlack,
  },
  viewAllBrowseSeriesBackgroundStyle: {
    backgroundColor: Colors.lightBlack, //'#FFFFFF',
    borderRadius: 10,
    marginHorizontal: wp('2%'),
    marginVertical: hp('1%'),
  },
});
