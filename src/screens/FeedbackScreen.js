import React, {Component} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  Alert,
} from 'react-native';
import TextButton from '../components/TextButton';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Toast from 'react-native-simple-toast';
import {Colors, Fonts} from '../constants';
import {apiUrls, apiKey} from '../core/baseUrl';
class FeedbackScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      name: '',
      email: '',
      subject: '',
      feedback: '',
      words: 'India',
    };
  }

  feedbackDatas = () => {
    var lengthCount = this.state.words.split(' ').length;
    var shortName = this.state.words.toUpperCase().slice(0, 3);
    console.log(lengthCount);
    console.log(shortName);
  };

  feedbackData = () => {
    if (
      this.state.name === '' ||
      this.state.email === '' ||
      this.state.subject === '' ||
      this.state.feedback === ''
    ) {
      Alert.alert('Wrong Input!', ' Please enter all fields.', [
        {text: 'Okay'},
      ]);
      return;
    }

    const data = new FormData();
    data.append('api_key', apiKey);
    data.append('name', this.state.name);
    data.append('email', this.state.email);
    data.append('subject', this.state.subject);
    data.append('description', this.state.feedback);
    fetch(apiUrls + '/mobile_api_v2/report_problem.php', {
      method: 'POST',
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      body: data,
    })
      .then(response => response.json())
      .then(responseJson => {
        if (responseJson.status == 200) {
          this.props.navigation.navigate('MoreScreen');
          Toast.showWithGravity(responseJson.msg, Toast.LONG, Toast.CENTER);
        } else {
          this.props.navigation.navigate('FeedbackScreen');
          Toast.showWithGravity(
            'Something went wrong',
            Toast.LONG,
            Toast.CENTER,
          );
        }
      })
      .catch(error => {
        console.log(error);
      });
  };

  render() {
    return (
      <KeyboardAvoidingView style={styles.container}>
        <ScrollView>
          <View
            style={{
              marginHorizontal: wp('2%'),
              marginTop: hp('2%'),
            }}>
            <View
              style={{
                marginHorizontal: wp('2%'),
              }}>
              <TextInput
                style={{
                  borderBottomColor: Colors.white,
                  borderBottomWidth: 1,
                }}
                autoCapitalize="words"
                placeholder="Name"
                color={Colors.white}
                placeholderTextColor={Colors.white}
                onChangeText={text => this.setState({name: text})}
              />
            </View>
            <View
              style={{
                marginHorizontal: wp('2%'),
                marginTop: hp('2%'),
              }}>
              <TextInput
                style={{
                  borderBottomColor: Colors.white,
                  borderBottomWidth: 1,
                }}
                placeholder="Email"
                placeholderTextColor={Colors.white}
                color={Colors.white}
                autoCapitalize="none"
                keyboardType="email-address"
                onChangeText={text => this.setState({email: text})}
              />
            </View>
            <View
              style={{
                marginHorizontal: wp('2%'),
                marginTop: hp('2%'),
              }}>
              <TextInput
                style={{
                  borderBottomColor: Colors.white,
                  borderBottomWidth: 1,
                }}
                placeholder="Subject"
                color={Colors.white}
                placeholderTextColor={Colors.white}
                onChangeText={text => this.setState({subject: text})}
              />
            </View>
            <View
              style={{
                marginHorizontal: wp('2%'),
                marginTop: hp('2%'),
              }}>
              <TextInput
                style={{
                  borderBottomColor: Colors.white,
                  borderBottomWidth: 1,
                }}
                placeholder="Feedback"
                placeholderTextColor={Colors.white}
                color={Colors.white}
                multiline={true}
                onChangeText={text => this.setState({feedback: text})}
              />
            </View>
          </View>
          <View
            style={{
              marginTop: hp('8%'),
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <TextButton
              customContainerStyle={{
                width: wp('80%'),
              }}
              label="SEND FEEDBACK"
              onPress={() => this.feedbackData()}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    );
  }
}
export default FeedbackScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.darkBlack, //'#FFFFFF',
  },
});
