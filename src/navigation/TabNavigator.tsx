import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { clockColors } from '../styles/colors';
import { globalStyles } from '../styles/globalStyles';
import TabIcon from '../components/TabIcon';

// Import screens (we'll create these next)
import ClockScreen from '../screens/ClockScreen';
import AlarmScreen from '../screens/AlarmScreen';
import TimerScreen from '../screens/TimerScreen';
import StopwatchScreen from '../screens/StopwatchScreen';

const Tab = createBottomTabNavigator();

const TabNavigator: React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused }) => (
          <TabIcon name={route.name} focused={focused} />
        ),
        tabBarActiveTintColor: clockColors.primary,
        tabBarInactiveTintColor: clockColors.textTertiary,
        tabBarStyle: {
          ...globalStyles.tabBar,
          backgroundColor: clockColors.surface,
        },
        tabBarLabelStyle: {
          ...globalStyles.tabBarLabel,
          fontSize: 11,
          fontWeight: '500',
        },
        headerShown: false,
        tabBarHideOnKeyboard: true,
        tabBarShowLabel: true,
      })}
    >
      <Tab.Screen 
        name="Clock" 
        component={ClockScreen}
        options={{
          tabBarLabel: 'Clock',
        }}
      />
      <Tab.Screen 
        name="Alarm" 
        component={AlarmScreen}
        options={{
          tabBarLabel: 'Alarm',
        }}
      />
      <Tab.Screen 
        name="Timer" 
        component={TimerScreen}
        options={{
          tabBarLabel: 'Timer',
        }}
      />
      <Tab.Screen 
        name="Stopwatch" 
        component={StopwatchScreen}
        options={{
          tabBarLabel: 'Stopwatch',
        }}
      />
    </Tab.Navigator>
  );
};

export default TabNavigator;
