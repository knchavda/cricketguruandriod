import React from 'react';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import {Colors} from '../constants';
import PlayerInfoScreen from '../screens/PlayerInfoScreen';
import PlayerBattingScreen from '../screens/PlayerBattingScreen';
import PlayerBowlingScreen from '../screens/PlayerBowlingScreen';
import PlayerNewsScreen from '../screens/PlayerNewsScreen';

const PlayerTab = createMaterialTopTabNavigator();

const PlayerTabScreen = props => (
  <PlayerTab.Navigator
    initialRouteName="PlayerInfoScreen"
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
    <PlayerTab.Screen
      name="PlayerInfoScreen"
      component={PlayerInfoScreen}
      options={{
        tabBarLabel: 'Info',
      }}
      initialParams={props.route.params}
    />
    <PlayerTab.Screen
      name="PlayerBattingScreen"
      component={PlayerBattingScreen}
      options={{
        tabBarLabel: 'Batting',
      }}
      initialParams={props.route.params}
    />
    <PlayerTab.Screen
      name="PlayerBowlingScreen"
      component={PlayerBowlingScreen}
      options={{
        tabBarLabel: 'Bowling',
      }}
      initialParams={props.route.params}
    />
    <PlayerTab.Screen
      name="PlayerNewsScreen"
      component={PlayerNewsScreen}
      options={{
        tabBarLabel: 'News',
      }}
      initialParams={props.route.params}
    />
  </PlayerTab.Navigator>
);

export default PlayerTabScreen;
