import React from 'react';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import {Colors, Fonts} from '../constants';
import TeamT20Screen from '../screens/TeamT20Screen';
import TeamODIScreen from '../screens/TeamODIScreen';
import TeamTestScreen from '../screens/TeamTestScreen';
import BatsmanT20Screen from '../screens/BatsmanT20Screen';
import BatsmanODIScreen from '../screens/BatsmanODIScreen';
import BatsmanTestScreen from '../screens/BatsmanTestScreen';
import BowlerT20Screen from '../screens/BowlerT20Screen';
import BowlerODIScreen from '../screens/BowlerODIScreen';
import BowlerTestScreen from '../screens/BowlerTestScreen';
import AllRounderT20Screen from '../screens/AllRounderT20Screen';
import AllRounderODIScreen from '../screens/AllRounderODIScreen';
import AllRounderTestScreen from '../screens/AllRounderTestScreen';
const RankingTab = createMaterialTopTabNavigator();
const rankingTeamTab = createMaterialTopTabNavigator();
const rankingBatsmanTab = createMaterialTopTabNavigator();
const rankingBowlerTab = createMaterialTopTabNavigator();
const rankingAllRounderTab = createMaterialTopTabNavigator();

const RankingTeamTabScreen = () => (
  <rankingTeamTab.Navigator
    initialRouteName="TeamT20Ranking"
    backBehavior="initialRoute"
    tabBarOptions={{
      activeTintColor: Colors.white,
      inactiveTintColor: Colors.lightGray,
      indicatorStyle: {
        backgroundColor: Colors.yellow,
        borderRadius: 2,
        height: 40,
      },
      labelStyle: {
        fontSize: 13,
        marginTop: -5,
        ...Fonts.s1,
      },
      style: {
        backgroundColor: Colors.lightBlack,
        borderRadius: 2,
        height: 40,
        marginTop: 5,
        marginBottom: 5,
        marginHorizontal: 5,
      },
    }}>
    <rankingTeamTab.Screen
      name="TeamT20Ranking"
      component={TeamT20Screen}
      options={{
        tabBarLabel: 'T20',
      }}
    />
    <rankingTeamTab.Screen
      name="TeamODIRanking"
      component={TeamODIScreen}
      options={{
        tabBarLabel: 'Odi',
      }}
    />
    <rankingTeamTab.Screen
      name="TeamTestRanking"
      component={TeamTestScreen}
      options={{
        tabBarLabel: 'Test',
      }}
    />
  </rankingTeamTab.Navigator>
);

const RankingBatsmanTabScreen = () => (
  <rankingBatsmanTab.Navigator
    initialRouteName="BatsmanT20Ranking"
    backBehavior="initialRoute"
    tabBarOptions={{
      activeTintColor: Colors.white,
      inactiveTintColor: Colors.lightGray,
      indicatorStyle: {
        backgroundColor: Colors.yellow,
        borderRadius: 2,
        height: 40,
      },
      labelStyle: {
        fontSize: 13,
        marginTop: -5,
        ...Fonts.s1,
      },
      style: {
        backgroundColor: Colors.lightBlack,
        borderRadius: 2,
        height: 40,
        marginTop: 5,
        marginBottom: 5,
        marginHorizontal: 5,
      },
    }}>
    <rankingBatsmanTab.Screen
      name="BatsmanT20Ranking"
      component={BatsmanT20Screen}
      options={{
        tabBarLabel: 'T20',
      }}
    />
    <rankingBatsmanTab.Screen
      name="BatsmanODIRanking"
      component={BatsmanODIScreen}
      options={{
        tabBarLabel: 'Odi',
      }}
    />
    <rankingBatsmanTab.Screen
      name="BatsmanTestRanking"
      component={BatsmanTestScreen}
      options={{
        tabBarLabel: 'Test',
      }}
    />
  </rankingBatsmanTab.Navigator>
);

const RankingBowlerTabScreen = () => (
  <rankingBowlerTab.Navigator
    initialRouteName="BowlerT20Ranking"
    backBehavior="initialRoute"
    tabBarOptions={{
      activeTintColor: Colors.white,
      inactiveTintColor: Colors.lightGray,
      indicatorStyle: {
        backgroundColor: Colors.yellow,
        borderRadius: 2,
        height: 40,
      },
      labelStyle: {
        fontSize: 13,
        marginTop: -5,
        ...Fonts.s1,
      },
      style: {
        backgroundColor: Colors.lightBlack,
        borderRadius: 2,
        height: 40,
        marginTop: 5,
        marginBottom: 5,
        marginHorizontal: 5,
      },
    }}>
    <rankingBowlerTab.Screen
      name="BowlerT20Ranking"
      component={BowlerT20Screen}
      options={{
        tabBarLabel: 'T20',
      }}
    />
    <rankingBowlerTab.Screen
      name="BowlerODIRanking"
      component={BowlerODIScreen}
      options={{
        tabBarLabel: 'Odi',
      }}
    />
    <rankingBowlerTab.Screen
      name="BowlerTestRanking"
      component={BowlerTestScreen}
      options={{
        tabBarLabel: 'Test',
      }}
    />
  </rankingBowlerTab.Navigator>
);

const RankingAllRounderTabScreen = () => (
  <rankingAllRounderTab.Navigator
    initialRouteName="AllRounderT20Ranking"
    backBehavior="initialRoute"
    tabBarOptions={{
      activeTintColor: Colors.white,
      inactiveTintColor: Colors.lightGray,
      indicatorStyle: {
        backgroundColor: Colors.yellow,
        borderRadius: 2,
        height: 40,
      },
      labelStyle: {
        fontSize: 13,
        marginTop: -5,
        ...Fonts.s1,
      },
      style: {
        backgroundColor: Colors.lightBlack,
        borderRadius: 2,
        height: 40,
        marginTop: 5,
        marginBottom: 5,
        marginHorizontal: 5,
      },
    }}>
    <rankingAllRounderTab.Screen
      name="AllRounderT20Ranking"
      component={AllRounderT20Screen}
      options={{
        tabBarLabel: 'T20',
      }}
    />
    <rankingAllRounderTab.Screen
      name="AllRounderODIRanking"
      component={AllRounderODIScreen}
      options={{
        tabBarLabel: 'Odi',
      }}
    />
    <rankingAllRounderTab.Screen
      name="AllRounderTestRanking"
      component={AllRounderTestScreen}
      options={{
        tabBarLabel: 'Test',
      }}
    />
  </rankingAllRounderTab.Navigator>
);

const RankingTabScreen = () => (
  <RankingTab.Navigator
    initialRouteName="TeamRanking"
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
        // height: 42,
        marginBottom: 10,
      },
      tabStyle: {width: 'auto'},
    }}>
    <RankingTab.Screen
      name="TeamRanking"
      component={RankingTeamTabScreen}
      options={{
        tabBarLabel: 'Team',
      }}
    />
    <RankingTab.Screen
      name="BatsmanRanking"
      component={RankingBatsmanTabScreen}
      options={{
        tabBarLabel: 'Batsman',
      }}
    />
    <RankingTab.Screen
      name="BowlerRanking"
      component={RankingBowlerTabScreen}
      options={{
        tabBarLabel: 'Bowler',
      }}
    />
    <RankingTab.Screen
      name="AllRounderRanking"
      component={RankingAllRounderTabScreen}
      options={{
        tabBarLabel: 'All Rounder',
      }}
    />
  </RankingTab.Navigator>
);

export default RankingTabScreen;
