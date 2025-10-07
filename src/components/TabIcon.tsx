import React from 'react';
import { View } from 'react-native';
import Svg, { Path, Circle } from 'react-native-svg';
import { clockColors } from '../styles/colors';

interface TabIconProps {
  name: string;
  focused: boolean;
  size?: number;
}

const TabIcon: React.FC<TabIconProps> = ({ name, focused, size = 24 }) => {
  const iconColor = focused ? clockColors.primary : clockColors.textTertiary;

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Clock':
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
            <Circle cx="12" cy="12" r="10" stroke={iconColor} strokeWidth="1.5"/>
            <Path d="M12 6v6l4 2" stroke={iconColor} strokeWidth="1.5" strokeLinecap="round"/>
          </Svg>
        );
      case 'Alarm':
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
            <Circle cx="12" cy="13" r="9" stroke={iconColor} strokeWidth="1.5"/>
            <Path d="M12 7v6l2 2" stroke={iconColor} strokeWidth="1.5" strokeLinecap="round"/>
            <Path d="M5 3l-2 2" stroke={iconColor} strokeWidth="1.5" strokeLinecap="round"/>
            <Path d="M19 3l2 2" stroke={iconColor} strokeWidth="1.5" strokeLinecap="round"/>
          </Svg>
        );
      case 'Timer':
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
            <Circle cx="12" cy="12" r="10" stroke={iconColor} strokeWidth="1.5"/>
            <Path d="M12 6v6" stroke={iconColor} strokeWidth="1.5" strokeLinecap="round"/>
            <Path d="M8 2h8" stroke={iconColor} strokeWidth="1.5" strokeLinecap="round"/>
          </Svg>
        );
      case 'Stopwatch':
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
            <Circle cx="12" cy="13" r="9" stroke={iconColor} strokeWidth="1.5"/>
            <Path d="M12 8v5l3 3" stroke={iconColor} strokeWidth="1.5" strokeLinecap="round"/>
            <Circle cx="12" cy="4" r="2" stroke={iconColor} strokeWidth="1.5"/>
          </Svg>
        );
      default:
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
            <Circle cx="12" cy="12" r="10" stroke={iconColor} strokeWidth="1.5"/>
            <Path d="M12 6v6l4 2" stroke={iconColor} strokeWidth="1.5" strokeLinecap="round"/>
          </Svg>
        );
    }
  };

  return (
    <View style={{
      alignItems: 'center',
      justifyContent: 'center',
      paddingTop: 6, // Move icons higher
      paddingBottom: 4,
      minHeight: 32,
    }}>
      {getIcon(name)}
    </View>
  );
};

export default TabIcon;
