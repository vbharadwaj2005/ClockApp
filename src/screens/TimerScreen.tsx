import React, { useState, useEffect, useRef } from 'react';
import { View, Text, Pressable, ScrollView, Alert, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { globalStyles } from '../styles/globalStyles';
import { clockColors } from '../styles/colors';

const TimerScreen: React.FC = () => {
  const [totalSeconds, setTotalSeconds] = useState(300);
  const [remainingSeconds, setRemainingSeconds] = useState(300);
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editableTime, setEditableTime] = useState('00:05:00');


  useEffect(() => {
    setEditableTime(formatTime(totalSeconds));
  }, []);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  
  useEffect(() => {
    if (isRunning && remainingSeconds > 0) {
      intervalRef.current = setInterval(() => {
        setRemainingSeconds(prev => {
          if (prev <= 1) {
            setIsRunning(false);
            setIsPaused(false);
            Alert.alert('Timer Finished!', 'Your timer has completed.', [
              { text: 'OK', onPress: () => reset() }
            ]);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }
    
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, remainingSeconds]);
  
  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const parseTimeString = (timeString: string): number => {
    const parts = timeString.split(':');
    if (parts.length !== 3) return 0;

    const hours = parseInt(parts[0]) || 0;
    const minutes = parseInt(parts[1]) || 0;
    const seconds = parseInt(parts[2]) || 0;

    return Math.max(0, hours * 3600 + minutes * 60 + seconds);
  };

  const handleTimeEdit = (text: string) => {

    let cleaned = text.replace(/[^0-9:]/g, '');


    const parts = cleaned.split(':');
    if (parts.length > 3) {
      cleaned = parts.slice(0, 3).join(':');
    }


    const formattedParts = parts.map((part, index) => {
      if (part.length > 2) {
        return part.slice(0, 2);
      }
      return part;
    });

    setEditableTime(formattedParts.join(':'));
  };

  const finishEditing = () => {
    if (!isRunning && !isPaused) {
      const newTotalSeconds = parseTimeString(editableTime);
      setTotalSeconds(newTotalSeconds);
      setRemainingSeconds(newTotalSeconds);
      setEditableTime(formatTime(newTotalSeconds));
    }
    setIsEditing(false);
  };

  const startEditing = () => {
    if (!isRunning && !isPaused) {
      setEditableTime(formatTime(totalSeconds));
      setIsEditing(true);
    }
  };
  
  const start = () => {
    if (remainingSeconds > 0) {
      setIsRunning(true);
      setIsPaused(false);
    }
  };
  
  const pause = () => {
    setIsRunning(false);
    setIsPaused(true);
  };
  
  const reset = () => {
    setIsRunning(false);
    setIsPaused(false);
    setRemainingSeconds(totalSeconds);
    setIsEditing(false);
  };
  
  const getProgressPercentage = () => {
    if (totalSeconds === 0) return 0;
    return ((totalSeconds - remainingSeconds) / totalSeconds) * 100;
  };
  
  const getTimerColor = () => {
    if (isRunning) return clockColors.timerActive;
    if (isPaused) return clockColors.timerPaused;
    return clockColors.textPrimary;
  };
  
  return (
    <SafeAreaView style={globalStyles.safeArea}>
      <ScrollView style={globalStyles.container} showsVerticalScrollIndicator={false}>

        <View style={[globalStyles.rowSpaceBetween, globalStyles.paddingMedium]}>
          <Text style={globalStyles.headlineLarge}>Timer</Text>
          <Pressable
            style={[
              globalStyles.dangerButton,
              {
                opacity: (!isRunning && !isPaused) ? 0.5 : 1,
                backgroundColor: 'transparent',
                borderColor: clockColors.textPrimary,
              }
            ]}
            onPress={reset}
            disabled={!isRunning && !isPaused}
          >
            <Text style={[globalStyles.buttonTextSecondary, { color: clockColors.textPrimary }]}>
              Reset
            </Text>
          </Pressable>
        </View>
        

        <View style={[globalStyles.centeredContainer, { flex: 0, minHeight: 200 }]}>
          {isEditing ? (
            <TextInput
              style={[
                globalStyles.timerDisplay,
                {
                  color: getTimerColor(),
                  borderWidth: 1,
                  borderColor: clockColors.outline,
                  borderRadius: 8,
                  paddingHorizontal: 16,
                  paddingVertical: 8,
                  textAlign: 'center',
                  backgroundColor: 'transparent',
                }
              ]}
              value={editableTime}
              onChangeText={handleTimeEdit}
              onBlur={finishEditing}
              onSubmitEditing={finishEditing}
              keyboardType="numeric"
              placeholder="00:00:00"
              placeholderTextColor={clockColors.textTertiary}
              autoFocus
              selectTextOnFocus
            />
          ) : (
            <Pressable onPress={startEditing}>
              <Text style={[globalStyles.timerDisplay, { color: getTimerColor() }]}>
                {formatTime(remainingSeconds)}
              </Text>
            </Pressable>
          )}


          <View style={{
            width: 200,
            height: 8,
            backgroundColor: clockColors.surfaceContainerHigh,
            borderRadius: 4,
            marginTop: 20,
            overflow: 'hidden',
          }}>
            <View style={{
              width: `${getProgressPercentage()}%`,
              height: '100%',
              backgroundColor: getTimerColor(),
              borderRadius: 4,
            }} />
          </View>

          <Text style={[globalStyles.bodyMedium, { marginTop: 8 }]}>
            {isRunning ? 'Running' : isPaused ? 'Paused' : isEditing ? 'Format: HH:MM:SS' : 'Tap to edit time'}
          </Text>
        </View>
        

        

        <View style={[globalStyles.row, globalStyles.paddingMedium, { justifyContent: 'center' }]}>
          {!isRunning ? (
            <Pressable
              style={[globalStyles.primaryButton, { marginHorizontal: 8 }]}
              onPress={start}
              disabled={remainingSeconds === 0}
            >
              <Text style={globalStyles.buttonText}>
                {isPaused ? 'Resume' : 'Start'}
              </Text>
            </Pressable>
          ) : (
            <Pressable
              style={[globalStyles.secondaryButton, { marginHorizontal: 8 }]}
              onPress={pause}
            >
              <Text style={globalStyles.buttonTextSecondary}>Pause</Text>
            </Pressable>
          )}
        </View>

      </ScrollView>
    </SafeAreaView>
  );
};

export default TimerScreen;
