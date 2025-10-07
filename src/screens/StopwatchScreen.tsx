import React, { useState, useEffect, useRef } from 'react';
import { View, Text, Pressable, ScrollView, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { globalStyles } from '../styles/globalStyles';
import { clockColors } from '../styles/colors';

interface LapTime {
  id: string;
  lapNumber: number;
  lapTime: number;
  totalTime: number;
}

const StopwatchScreen: React.FC = () => {
  const [elapsedTime, setElapsedTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [lapTimes, setLapTimes] = useState<LapTime[]>([]);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number>(0);
  const pausedTimeRef = useRef<number>(0);
  
  useEffect(() => {
    if (isRunning) {
      startTimeRef.current = Date.now() - pausedTimeRef.current;
      intervalRef.current = setInterval(() => {
        setElapsedTime(Date.now() - startTimeRef.current);
      }, 10);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      pausedTimeRef.current = elapsedTime;
    }
    
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning]);
  
  const formatTime = (milliseconds: number, showMilliseconds: boolean = true) => {
    const totalSeconds = Math.floor(milliseconds / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const ms = Math.floor((milliseconds % 1000) / 10);
    
    if (showMilliseconds) {
      return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${ms.toString().padStart(2, '0')}`;
    }
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };
  
  const start = () => {
    setIsRunning(true);
  };
  
  const pause = () => {
    setIsRunning(false);
  };
  
  const reset = () => {
    setIsRunning(false);
    setElapsedTime(0);
    pausedTimeRef.current = 0;
    setLapTimes([]);
  };
  
  const addLap = () => {
    if (isRunning && elapsedTime > 0) {
      const lastLapTime = lapTimes.length > 0 ? lapTimes[0].totalTime : 0;
      const currentLapTime = elapsedTime - lastLapTime;
      
      const newLap: LapTime = {
        id: Date.now().toString(),
        lapNumber: lapTimes.length + 1,
        lapTime: currentLapTime,
        totalTime: elapsedTime,
      };
      
      setLapTimes([newLap, ...lapTimes]);
    }
  };
  
  const getStopwatchColor = () => {
    if (isRunning) return clockColors.stopwatchActive;
    if (elapsedTime > 0) return clockColors.stopwatchPaused;
    return clockColors.textPrimary;
  };
  
  const getBestLap = () => {
    if (lapTimes.length === 0) return null;
    return lapTimes.reduce((best, current) => 
      current.lapTime < best.lapTime ? current : best
    );
  };
  
  const getWorstLap = () => {
    if (lapTimes.length === 0) return null;
    return lapTimes.reduce((worst, current) => 
      current.lapTime > worst.lapTime ? current : worst
    );
  };
  
  const bestLap = getBestLap();
  const worstLap = getWorstLap();
  
  const renderLapItem = ({ item }: { item: LapTime }) => {
    const isBest = bestLap?.id === item.id && lapTimes.length > 1;
    const isWorst = worstLap?.id === item.id && lapTimes.length > 1;
    
    return (
      <View style={[
        globalStyles.smallCard,
        {
          backgroundColor: isBest ? clockColors.success + '20' : 
                          isWorst ? clockColors.error + '20' : 
                          clockColors.cardBackground,
          borderColor: isBest ? clockColors.success : 
                      isWorst ? clockColors.error : 
                      clockColors.cardBorder,
        }
      ]}>
        <View style={globalStyles.rowSpaceBetween}>
          <Text style={[
            globalStyles.titleMedium,
            { 
              color: isBest ? clockColors.success : 
                     isWorst ? clockColors.error : 
                     clockColors.textPrimary 
            }
          ]}>
            Lap {item.lapNumber}
          </Text>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={[
              globalStyles.lapTime,
              { 
                color: isBest ? clockColors.success : 
                       isWorst ? clockColors.error : 
                       clockColors.textPrimary 
              }
            ]}>
              {formatTime(item.lapTime)}
            </Text>
            <Text style={[globalStyles.bodySmall, { marginTop: 2 }]}>
              Total: {formatTime(item.totalTime, false)}
            </Text>
          </View>
        </View>
      </View>
    );
  };
  
  return (
    <SafeAreaView style={globalStyles.safeArea}>
      <View style={globalStyles.container}>

        <View style={[globalStyles.rowSpaceBetween, globalStyles.paddingMedium]}>
          <Text style={globalStyles.headlineLarge}>Stopwatch</Text>
          <Pressable
            style={[
              globalStyles.dangerButton,
              {
                opacity: elapsedTime === 0 ? 0.5 : 1,
                backgroundColor: 'transparent',
                borderColor: clockColors.textPrimary,
              }
            ]}
            onPress={reset}
            disabled={elapsedTime === 0}
          >
            <Text style={[globalStyles.buttonTextSecondary, { color: clockColors.textPrimary }]}>
              Reset
            </Text>
          </Pressable>
        </View>
        

        <View style={[globalStyles.centeredContainer, { flex: 0, minHeight: 200 }]}>
          <Text style={[globalStyles.timerDisplay, { color: getStopwatchColor() }]}>
            {formatTime(elapsedTime)}
          </Text>
          
          <Text style={[globalStyles.bodyMedium, { marginTop: 8 }]}>
            {isRunning ? 'Running' : elapsedTime > 0 ? 'Paused' : 'Ready'}
          </Text>
        </View>
        

        <View style={[globalStyles.row, globalStyles.paddingMedium, { justifyContent: 'center' }]}>
          {!isRunning ? (
            <Pressable
              style={[globalStyles.primaryButton, { marginHorizontal: 8 }]}
              onPress={start}
            >
              <Text style={globalStyles.buttonText}>
                {elapsedTime > 0 ? 'Resume' : 'Start'}
              </Text>
            </Pressable>
          ) : (
            <>
              <Pressable
                style={[globalStyles.secondaryButton, { marginHorizontal: 8 }]}
                onPress={pause}
              >
                <Text style={globalStyles.buttonTextSecondary}>Pause</Text>
              </Pressable>
              <Pressable
                style={[globalStyles.surfaceButton, { marginHorizontal: 8 }]}
                onPress={addLap}
              >
                <Text style={globalStyles.buttonTextSurface}>Lap</Text>
              </Pressable>
            </>
          )}
        </View>
        

        {lapTimes.length > 0 && (
          <View style={[globalStyles.paddingMedium, { flex: 1 }]}>
            <View style={[globalStyles.rowSpaceBetween, { marginBottom: 16 }]}>
              <Text style={globalStyles.titleMedium}>
                Lap Times ({lapTimes.length})
              </Text>
              {lapTimes.length > 1 && (
                <View style={globalStyles.row}>
                  <View style={[globalStyles.row, { marginRight: 16 }]}>
                    <View style={{
                      width: 12,
                      height: 12,
                      backgroundColor: clockColors.success,
                      borderRadius: 6,
                      marginRight: 4,
                    }} />
                    <Text style={globalStyles.bodySmall}>Best</Text>
                  </View>
                  <View style={globalStyles.row}>
                    <View style={{
                      width: 12,
                      height: 12,
                      backgroundColor: clockColors.error,
                      borderRadius: 6,
                      marginRight: 4,
                    }} />
                    <Text style={globalStyles.bodySmall}>Worst</Text>
                  </View>
                </View>
              )}
            </View>
            
            <FlatList
              data={lapTimes}
              renderItem={renderLapItem}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
              style={{ flex: 1 }}
            />
          </View>
        )}
      </View>
    </SafeAreaView>
  );
};

export default StopwatchScreen;
