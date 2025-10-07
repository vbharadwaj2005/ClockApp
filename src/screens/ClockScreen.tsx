import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { globalStyles } from '../styles/globalStyles';
import { clockColors } from '../styles/colors';
import AnalogClock from '../components/AnalogClock';
import DigitalClock from '../components/DigitalClock';

const ClockScreen: React.FC = () => {
  const [viewMode, setViewMode] = useState<'analog' | 'digital'>('digital');
  const [format24Hour, setFormat24Hour] = useState(false);
  
  const worldClocks = [
    { city: 'New York', timezone: 'America/New_York', offset: -5 },
    { city: 'Los Angeles', timezone: 'America/Los_Angeles', offset: -8 },
    { city: 'London', timezone: 'Europe/London', offset: 0 },
    { city: 'Paris', timezone: 'Europe/Paris', offset: 1 },
    { city: 'Berlin', timezone: 'Europe/Berlin', offset: 1 },
    { city: 'Moscow', timezone: 'Europe/Moscow', offset: 3 },
    { city: 'Dubai', timezone: 'Asia/Dubai', offset: 4 },
    { city: 'Mumbai', timezone: 'Asia/Kolkata', offset: 5.5 },
    { city: 'Beijing', timezone: 'Asia/Shanghai', offset: 8 },
    { city: 'Tokyo', timezone: 'Asia/Tokyo', offset: 9 },
    { city: 'Sydney', timezone: 'Australia/Sydney', offset: 11 },
    { city: 'Auckland', timezone: 'Pacific/Auckland', offset: 13 },
  ];
  
  const getWorldTime = (offset: number) => {
    const now = new Date();
    const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
    const worldTime = new Date(utc + (offset * 3600000));
    return worldTime;
  };
  
  const formatWorldTime = (date: Date) => {
    let hours = date.getHours();
    const minutes = date.getMinutes();
    let ampm = '';
    
    if (!format24Hour) {
      ampm = hours >= 12 ? ' PM' : ' AM';
      hours = hours % 12;
      hours = hours ? hours : 12;
    }
    
    const hoursStr = hours.toString().padStart(2, '0');
    const minutesStr = minutes.toString().padStart(2, '0');
    
    return `${hoursStr}:${minutesStr}${ampm}`;
  };
  
  return (
    <SafeAreaView style={globalStyles.safeArea}>
      <ScrollView
        style={globalStyles.container}
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={true}
      >

        <View style={[globalStyles.rowSpaceBetween, globalStyles.paddingMedium]}>
          <Text style={globalStyles.headlineLarge}>Clock</Text>
          <View style={globalStyles.row}>
            <Pressable
              style={[
                globalStyles.surfaceButton,
                { marginRight: 8, paddingHorizontal: 16, paddingVertical: 8 }
              ]}
              onPress={() => setFormat24Hour(!format24Hour)}
            >
              <Text style={globalStyles.buttonTextSurface}>
                {format24Hour ? '24H' : '12H'}
              </Text>
            </Pressable>
            <Pressable
              style={[
                globalStyles.surfaceButton,
                { paddingHorizontal: 16, paddingVertical: 8 }
              ]}
              onPress={() => setViewMode(viewMode === 'analog' ? 'digital' : 'analog')}
            >
              <Text style={globalStyles.buttonTextSurface}>
                {viewMode === 'analog' ? 'Digital' : 'Analog'}
              </Text>
            </Pressable>
          </View>
        </View>
        

        <View style={[globalStyles.centeredContainer, { flex: 0, minHeight: 350 }]}>
          {viewMode === 'analog' ? (
            <AnalogClock size={300} />
          ) : (
            <DigitalClock showSeconds={true} format24Hour={format24Hour} />
          )}
        </View>
        

        <View style={globalStyles.paddingMedium}>
          <Text style={[globalStyles.titleLarge, { marginBottom: 16 }]}>
            World Clocks
          </Text>
          {worldClocks.map((clock, index) => (
            <View key={index} style={globalStyles.smallCard}>
              <View style={globalStyles.rowSpaceBetween}>
                <View>
                  <Text style={globalStyles.titleMedium}>{clock.city}</Text>
                  <Text style={globalStyles.bodySmall}>
                    UTC{clock.offset >= 0 ? '+' : ''}{clock.offset % 1 === 0 ? clock.offset : clock.offset.toFixed(1)}
                  </Text>
                </View>
                <Text style={globalStyles.headlineSmall}>
                  {formatWorldTime(getWorldTime(clock.offset))}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ClockScreen;
