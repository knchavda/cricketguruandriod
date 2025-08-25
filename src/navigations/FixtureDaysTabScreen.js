import React from 'react';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import {Colors} from '../constants';
import FixtureDaysAllScreen from '../screens/FixtureDaysAllScreen';
import FixtureDaysT10Screen from '../screens/FixtureDaysT10Screen';
import FixtureDaysODIScreen from '../screens/FixtureDaysODIScreen';
import FixtureDaysT20Screen from '../screens/FixtureDaysT20Screen';
import FixtureDaysTestScreen from '../screens/FixtureDaysTestScreen';

const fixtureDaysTab = createMaterialTopTabNavigator();

const FixtureDaysTabScreen = () => (
  <fixtureDaysTab.Navigator
    initialRouteName="FixtureDaysAllScreen"
    backBehavior="initialRoute"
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
        marginBottom: 10,
      },
      tabStyle: {width: 'auto'},
    }}>
    <fixtureDaysTab.Screen
      name="FixtureDaysAllScreen"
      component={FixtureDaysAllScreen}
      options={{
        tabBarLabel: 'All',
      }}
    />
    <fixtureDaysTab.Screen
      name="FixtureDaysT10Screen"
      component={FixtureDaysT10Screen}
      options={{
        tabBarLabel: 'T10',
      }}
    />
    <fixtureDaysTab.Screen
      name="FixtureDaysT20Screen"
      component={FixtureDaysT20Screen}
      options={{
        tabBarLabel: 'T20',
      }}
    />
    <fixtureDaysTab.Screen
      name="FixtureDaysODIScreen"
      component={FixtureDaysODIScreen}
      options={{
        tabBarLabel: 'ODI',
      }}
    />
    <fixtureDaysTab.Screen
      name="FixtureDaysTestScreen"
      component={FixtureDaysTestScreen}
      options={{
        tabBarLabel: 'Test',
      }}
    />
  </fixtureDaysTab.Navigator>
);

export default FixtureDaysTabScreen;
