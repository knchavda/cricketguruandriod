import React from 'react';
import {Image} from 'react-native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {Colors, Icons} from '../constants';
import NewsScreen from '../screens/NewsScreen';
import PollsScreen from '../screens/PollsScreen';
import MoreScreen from '../screens/MoreScreen';
import HomeTabScreen from './HomeTabScreen';
import FixtureDaysTabScreen from './FixtureDaysTabScreen';

const Tab = createBottomTabNavigator();

const MainTabScreen = () => {
  return (
    <Tab.Navigator
      initialRouteName="HomeTabScreen"
      backBehavior="initialRoute"
      tabBarOptions={{
        activeTintColor: Colors.yellow,
        inactiveTintColor: Colors.lightGray,
        labelStyle: {fontSize: 14, paddingBottom: 5},
        style: {
          height: 60,
          backgroundColor: Colors.lightBlack,
          borderTopColor: Colors.lightBlack,
        },
        safeAreaInsets: {
          top: 0,
          bottom: 0,
          left: 0,
          right: 0,
        },
        keyboardHidesTabBar: true,
      }}
      lazy={false}>
      <Tab.Screen
        name="HomeTabScreen"
        component={HomeTabScreen}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({focused}) => (
            <Image
              source={focused ? Icons.home_icon_active : Icons.home_icon}
              style={{
                width: 24,
                height: 24,
              }}
            />
          ),
        }}
      />
      <Tab.Screen
        name="FixtureTabScreen"
        component={FixtureDaysTabScreen}
        options={{
          tabBarLabel: 'Fixture',
          tabBarIcon: ({focused}) => (
            <Image
              source={focused ? Icons.fixture_icon_active : Icons.fixture_icon}
              style={{
                width: 24,
                height: 24,
              }}
            />
          ),
        }}
      />
      <Tab.Screen
        name="PollsScreen"
        component={PollsScreen}
        options={{
          tabBarLabel: 'Polls',
          tabBarIcon: ({focused}) => (
            <Image
              source={focused ? Icons.poll_active : Icons.poll}
              style={{
                width: 24,
                height: 24,
              }}
            />
          ),
        }}
      />
      <Tab.Screen
        name="NewsScreen"
        component={NewsScreen}
        options={{
          tabBarLabel: 'News',
          tabBarIcon: ({focused}) => (
            <Image
              source={focused ? Icons.news_icon_active : Icons.news_icon}
              style={{
                width: 24,
                height: 24,
              }}
            />
          ),
        }}
      />

      <Tab.Screen
        name="MoreScreen"
        component={MoreScreen}
        options={{
          tabBarLabel: 'More',
          tabBarIcon: ({focused}) => (
            <Image
              source={focused ? Icons.more_icon_active : Icons.more_icon}
              style={{
                width: 24,
                height: 24,
              }}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default MainTabScreen;
