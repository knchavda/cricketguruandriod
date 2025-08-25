import React from 'react';
import {Image} from 'react-native';
import {createStackNavigator, TransitionPresets} from '@react-navigation/stack';
import NotificationScreen from '../screens/NotificationScreen';
import BrowseSeriesScreen from '../screens/BrowseSeriesScreen';
import BrowsePlayerScreen from '../screens/BrowsePlayerScreen';
import FullNewsScreen from '../screens/FullNewsScreen';
import FeedbackScreen from '../screens/FeedbackScreen';
import MainTabScreen from './MainTabScreen';
import PlayerTabScreen from './PlayerTabScreen';
import RankingTabScreen from './RankingTabScreen';
import MatchTabScreen from './MatchTabScreen';
import {Colors, Fonts, Icons} from '../constants';
import PrivacyPolicyScreen from '../screens/PrivacyPolicyScreen';
import TermsofUseScreen from '../screens/TermsofUseScreen';
import PlayingXIScreen from '../screens/PlayingXIScreen';
import BrowseSeriesMatchesScreen from '../screens/BrowseSeriesMatchesScreen';
const HomeStack = createStackNavigator();

function LogoTitle() {
  return (
    <Image
      style={{width: 100, height: 40}}
      source={Icons.logo_text}
      resizeMode="center"
    />
  );
}

const HomeStackScreen = ({navigation}) => {
  return (
    <HomeStack.Navigator
      screenOptions={{
        gestureEnabled: true,
        gestureDirection: 'horizontal',
        cardOverlayEnabled: true,
        ...TransitionPresets.SlideFromRightIOS,
        // animationEnabled: false,
        headerTitleAlign: 'left',
        headerStyle: {
          backgroundColor: Colors.darkBlack,
        },
        headerTintColor: Colors.white,
        headerTitleStyle: {
          ...Fonts.s2,
        },
        safeAreaInsets: {
          top: 0,
          bottom: 0,
          left: 0,
          right: 0,
        },
        headerBackImage: () => (
          <Image
            style={{width: 18, height: 18}}
            source={Icons.back_arrow}
            resizeMode="center"
          />
        ),
      }}>
      <HomeStack.Screen
        name="MainTabScreen"
        component={MainTabScreen}
        options={{
          headerTitle: props => <LogoTitle {...props} />,
        }}
      />
      <HomeStack.Screen
        name="BrowseSeriesMatchesScreen"
        component={BrowseSeriesMatchesScreen}
        options={({route}) => ({
          title: route.params.series_name,
        })}
      />
      <HomeStack.Screen
        name="PlayerDetailScreen"
        component={PlayerTabScreen}
        options={({route}) => ({
          title: route.params.player_name,
        })}
      />
      <HomeStack.Screen
        name="RankingDetailScreen"
        component={RankingTabScreen}
        options={{
          title: 'Ranking',
        }}
      />
      <HomeStack.Screen
        name="MatchDetailScreen"
        component={MatchTabScreen}
        options={({route}) => ({
          title: route.params.match_title,
        })}
      />
      <HomeStack.Screen
        name="PlayingXIScreen"
        component={PlayingXIScreen}
        options={{
          title: 'Playing XI',
        }}
      />

      <HomeStack.Screen
        name="NotificationScreen"
        component={NotificationScreen}
      />
      <HomeStack.Screen
        name="BrowseSeriesScreen"
        component={BrowseSeriesScreen}
        options={{
          title: 'Browse Series',
        }}
      />
      <HomeStack.Screen
        name="PrivacyPolicyScreen"
        component={PrivacyPolicyScreen}
        options={{
          title: 'Privacy Policy',
        }}
      />
      <HomeStack.Screen
        name="TermsofUseScreen"
        component={TermsofUseScreen}
        options={{
          title: 'Terms Of Use',
        }}
      />
      <HomeStack.Screen
        name="BrowsePlayerScreen"
        component={BrowsePlayerScreen}
        options={{
          title: 'Browse Player',
        }}
      />
      <HomeStack.Screen
        name="FeedbackScreen"
        component={FeedbackScreen}
        options={{
          title: 'Feedback Screen',
        }}
      />
      <HomeStack.Screen
        name="FullNewsScreen"
        component={FullNewsScreen}
        options={{
          title: 'News',
        }}
      />
    </HomeStack.Navigator>
  );
};

export default HomeStackScreen;
