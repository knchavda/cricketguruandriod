import React from 'react';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import {Colors} from '../constants';
import MatchInfoScreen from '../screens/MatchInfoScreen';
import MatchLiveScreen from '../screens/MatchLiveScreen';
import MatchScorecardScreen from '../screens/MatchScorecardScreen';
import MatchFancyScreen from '../screens/MatchFancyScreen';
import MatchStatsScreen from '../screens/MatchStatsScreen';
const MatchTab = createMaterialTopTabNavigator();

const MatchTabScreen = props => (
  <MatchTab.Navigator
    initialRouteName="MatchInfoScreen"
    backBehavior="none"
    tabBarOptions={{
      activeTintColor: Colors.white,
      inactiveTintColor: Colors.lightGray,
      scrollEnabled: true,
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
    <MatchTab.Screen
      name="MatchInfoScreen"
      component={MatchInfoScreen}
      options={{
        tabBarLabel: 'Info',
      }}
      initialParams={props.route.params}
    />

    <MatchTab.Screen
      name="MatchLiveScreen"
      component={MatchLiveScreen}
      options={{
        tabBarLabel: 'Live',
      }}
      initialParams={props.route.params}
    />
    <MatchTab.Screen
      name="MatchScorecardScreen"
      component={MatchScorecardScreen}
      options={{
        tabBarLabel: 'Scorecard',
      }}
      initialParams={props.route.params}
    />
    <MatchTab.Screen
      name="MatchFancyScreen"
      component={MatchFancyScreen}
      options={{
        tabBarLabel: 'Fancy',
      }}
      initialParams={props.route.params}
    />
    <MatchTab.Screen
      name="MatchStatsScreen"
      component={MatchStatsScreen}
      options={{
        tabBarLabel: 'Points Table',
      }}
      initialParams={props.route.params}
    />
  </MatchTab.Navigator>
);

export default MatchTabScreen;
