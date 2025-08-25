import React from 'react';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import {Colors} from '../constants';
import HomeLiveScreen from '../screens/HomeLiveScreen';
import HomeUpcomingScreen from '../screens/HomeUpcomingScreen';
import HomeFinishedScreen from '../screens/HomeFinishedScreen';

const HomeTab = createMaterialTopTabNavigator();

const HomeTabScreen = () => (
  <HomeTab.Navigator
    initialRouteName="HomeLiveScreen"
    backBehavior="none"
    tabBarOptions={{
      activeTintColor: Colors.white,
      inactiveTintColor: Colors.lightGray,
      indicatorStyle: {
        backgroundColor: Colors.yellow,
        height: 2,
        borderTopStartRadius: 2,
        borderTopEndRadius: 2,
      },
      labelStyle: {fontSize: 12},
      style: {
        backgroundColor: Colors.darkBlack,
      },
      tabStyle: {width: 'auto'},
    }}>
    <HomeTab.Screen
      name="HomeLiveScreen"
      component={HomeLiveScreen}
      options={{
        tabBarLabel: 'Live',
      }}
    />
    <HomeTab.Screen
      name="HomeUpcomingScreen"
      component={HomeUpcomingScreen}
      options={{
        tabBarLabel: 'Upcoming',
      }}
    />
    <HomeTab.Screen
      name="HomeFinishedScreen"
      component={HomeFinishedScreen}
      options={{
        tabBarLabel: 'Finished',
      }}
    />
  </HomeTab.Navigator>
);

export default HomeTabScreen;
