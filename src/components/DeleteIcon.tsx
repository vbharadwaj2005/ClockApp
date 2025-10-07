import React from 'react';
import { View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { clockColors } from '../styles/colors';

interface DeleteIconProps {
  size?: number;
  color?: string;
}

const DeleteIcon: React.FC<DeleteIconProps> = ({ 
  size = 20, 
  color = clockColors.error 
}) => {
  return (
    <View style={{ 
      alignItems: 'center', 
      justifyContent: 'center',
      width: size + 4,
      height: size + 4,
    }}>
      <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        {/* Trash can icon */}
        <Path 
          d="M3 6h18" 
          stroke={color} 
          strokeWidth="2" 
          strokeLinecap="round" 
        />
        <Path 
          d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" 
          stroke={color} 
          strokeWidth="2" 
          strokeLinecap="round" 
        />
        <Path 
          d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" 
          stroke={color} 
          strokeWidth="2" 
          strokeLinecap="round" 
        />
        <Path 
          d="M10 11v6" 
          stroke={color} 
          strokeWidth="2" 
          strokeLinecap="round" 
        />
        <Path 
          d="M14 11v6" 
          stroke={color} 
          strokeWidth="2" 
          strokeLinecap="round" 
        />
      </Svg>
    </View>
  );
};

export default DeleteIcon;
