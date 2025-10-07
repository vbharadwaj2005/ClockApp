import React, { useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import { globalStyles } from '../styles/globalStyles';

interface DigitalClockProps {
  showSeconds?: boolean;
  format24Hour?: boolean;
}

const DigitalClock: React.FC<DigitalClockProps> = ({ 
  showSeconds = true, 
  format24Hour = false 
}) => {
  const [time, setTime] = useState(new Date());
  
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    
    return () => clearInterval(timer);
  }, []);
  
  const formatTime = (date: Date) => {
    let hours = date.getHours();
    const minutes = date.getMinutes();
    const seconds = date.getSeconds();
    let ampm = '';
    
    if (!format24Hour) {
      ampm = hours >= 12 ? ' PM' : ' AM';
      hours = hours % 12;
      hours = hours ? hours : 12; // 0 should be 12
    }
    
    const hoursStr = hours.toString().padStart(2, '0');
    const minutesStr = minutes.toString().padStart(2, '0');
    const secondsStr = seconds.toString().padStart(2, '0');
    
    let timeString = `${hoursStr}:${minutesStr}`;
    if (showSeconds) {
      timeString += `:${secondsStr}`;
    }
    timeString += ampm;
    
    return timeString;
  };
  
  const formatDate = (date: Date) => {
    const options: Intl.DateTimeFormatOptions = {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    };
    return date.toLocaleDateString('en-US', options);
  };
  
  return (
    <View style={{ alignItems: 'center' }}>
      <Text style={globalStyles.digitalClock}>
        {formatTime(time)}
      </Text>
      <Text style={globalStyles.digitalDate}>
        {formatDate(time)}
      </Text>
    </View>
  );
};

export default DigitalClock;
