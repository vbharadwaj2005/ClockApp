import React, { useEffect, useState } from 'react';
import { View, Dimensions } from 'react-native';
import Svg, { Circle, Line, Text as SvgText } from 'react-native-svg';
import { clockColors } from '../styles/colors';

interface AnalogClockProps {
  size?: number;
}

const AnalogClock: React.FC<AnalogClockProps> = ({ size = 280 }) => {
  const [time, setTime] = useState(new Date());
  
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    
    return () => clearInterval(timer);
  }, []);
  
  const center = size / 2;
  const radius = size / 2 - 20;
  
  const secondAngle = (time.getSeconds() * 6) - 90;
  const minuteAngle = (time.getMinutes() * 6 + time.getSeconds() * 0.1) - 90;
  const hourAngle = ((time.getHours() % 12) * 30 + time.getMinutes() * 0.5) - 90;
  const getHandPosition = (angle: number, length: number) => {
    const radian = (angle * Math.PI) / 180;
    return {
      x: center + Math.cos(radian) * length,
      y: center + Math.sin(radian) * length,
    };
  };
  
  const hourHand = getHandPosition(hourAngle, radius * 0.5);
  const minuteHand = getHandPosition(minuteAngle, radius * 0.7);
  const secondHand = getHandPosition(secondAngle, radius * 0.8);
  

  const hourMarkers = [];
  for (let i = 1; i <= 12; i++) {
    const angle = (i * 30) - 90;
    const radian = (angle * Math.PI) / 180;
    const outerX = center + Math.cos(radian) * (radius - 10);
    const outerY = center + Math.sin(radian) * (radius - 10);
    const innerX = center + Math.cos(radian) * (radius - 25);
    const innerY = center + Math.sin(radian) * (radius - 25);
    const textX = center + Math.cos(radian) * (radius - 35);
    const textY = center + Math.sin(radian) * (radius - 35);
    
    hourMarkers.push(
      <Line
        key={`marker-${i}`}
        x1={outerX}
        y1={outerY}
        x2={innerX}
        y2={innerY}
        stroke={clockColors.outline}
        strokeWidth="3"
      />
    );
    
    hourMarkers.push(
      <SvgText
        key={`number-${i}`}
        x={textX}
        y={textY + 6}
        fontSize="18"
        fill={clockColors.textSecondary}
        textAnchor="middle"
        fontWeight="600"
      >
        {i}
      </SvgText>
    );
  }
  
  const minuteMarkers = [];
  for (let i = 0; i < 60; i++) {
    if (i % 5 !== 0) {
      const angle = (i * 6) - 90;
      const radian = (angle * Math.PI) / 180;
      const outerX = center + Math.cos(radian) * (radius - 10);
      const outerY = center + Math.sin(radian) * (radius - 10);
      const innerX = center + Math.cos(radian) * (radius - 18);
      const innerY = center + Math.sin(radian) * (radius - 18);
      
      minuteMarkers.push(
        <Line
          key={`minute-${i}`}
          x1={outerX}
          y1={outerY}
          x2={innerX}
          y2={innerY}
          stroke={clockColors.outlineVariant}
          strokeWidth="1"
        />
      );
    }
  }
  
  return (
    <View style={{ alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size}>

        <Circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={clockColors.outline}
          strokeWidth="2"
        />
        
        {hourMarkers}

        {minuteMarkers}
        <Line
          x1={center}
          y1={center}
          x2={hourHand.x}
          y2={hourHand.y}
          stroke={clockColors.clockHour}
          strokeWidth="6"
          strokeLinecap="round"
        />

        <Line
          x1={center}
          y1={center}
          x2={minuteHand.x}
          y2={minuteHand.y}
          stroke={clockColors.clockMinute}
          strokeWidth="4"
          strokeLinecap="round"
        />

        <Line
          x1={center}
          y1={center}
          x2={secondHand.x}
          y2={secondHand.y}
          stroke={clockColors.clockSecond}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <Circle
          cx={center}
          cy={center}
          r="8"
          fill={clockColors.primary}
        />
      </Svg>
    </View>
  );
};

export default AnalogClock;
