import React, {Component} from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  FlatList,
  RefreshControl,
  TouchableOpacity,
  ScrollView,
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
import RenderHtml from 'react-native-render-html';
import {apiUrl, apiKey, apiToken, bannerAdsUnitId} from '../core/baseUrl';

class FullNewsScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      isLoading: true,
      refreshing: true,
      connection: false,
      newsId: this.props.route.params.news_id,
      newsDetail: {},
      source: {
        html: '',
      },
    };
  }

  componentDidMount() {
    this.newsBlogData();
  }

  newsBlogData = () => {
    const data = new FormData();
    data.append('news_id', this.state.newsId);
    fetch(apiUrl + '/newsDetail/' + apiToken, {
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
          newsDetail: responseJson.data,
          source: {
            html: responseJson.data.content.toString(),
          },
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
      <View style={styles.container}>
        <ScrollView>
          <View>
            <Image
              style={styles.imagePhotoStyle}
              source={{uri: this.state.newsDetail.image}}
            />
          </View>
          <View style={styles.viewTextStyle}>
            <Text style={styles.textHeadingStyle}>
              {this.state.newsDetail.title}
            </Text>
          </View>
          <View style={styles.viewTextStyle}>
            <Text style={styles.textDateStyle}>
              {this.state.newsDetail.pub_date}
            </Text>
          </View>
          <View style={styles.viewTextStyle}>
            {/* <Text style={styles.textDescriptionStyle}>
              {this.state.newsDetail.content}
            </Text> */}
            <RenderHtml
              contentWidth={wp('100%')}
              source={this.state.source}
              tagsStyles={tagsStyles}
            />
          </View>
        </ScrollView>
      </View>
    );
  }
}
export default FullNewsScreen;

const tagsStyles = {
  body: {
    whiteSpace: 'normal',
    color: 'white',
    ...Fonts.s2,
    lineHeight: 27,
  },
  a: {
    color: Colors.white,
    ...Fonts.s4,
    lineHeight: 25,
  },
  b: {
    color: Colors.white,
    ...Fonts.s4,
    lineHeight: 25,
  },
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.lightBlack, //'#FFFFFF',
  },
  imagePhotoStyle: {
    height: hp('30%'),
    width: wp('100%'),
    borderRadius: 5,
  },
  viewTextStyle: {
    padding: wp('2%'),
    width: wp('100%'),
  },
  textHeadingStyle: {
    color: Colors.white,
    ...Fonts.s4,
    lineHeight: 22,
  },
  textDateStyle: {
    ...Fonts.r1,
    color: Colors.lightGray,
  },
  textDescriptionStyle: {
    ...Fonts.s1,
    color: Colors.white,
    lineHeight: 22,
  },
});
