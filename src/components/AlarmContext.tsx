import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Alert } from 'react-native';
import { alarmService, Alarm, ActiveAlarm } from './AlarmService';
import { audioService } from './AudioService';

interface AlarmContextType {
  alarms: Alarm[];
  setAlarms: (alarms: Alarm[]) => void;
  activeAlarm: ActiveAlarm | null;
  dismissAlarm: (alarmId: string) => void;
  snoozeAlarm: (alarmId: string, minutes?: number) => void;
  showAlarmChallenge: boolean;
  setShowAlarmChallenge: (show: boolean) => void;
}

const AlarmContext = createContext<AlarmContextType | undefined>(undefined);

interface AlarmProviderProps {
  children: ReactNode;
}

export const AlarmProvider: React.FC<AlarmProviderProps> = ({ children }) => {
  const [alarms, setAlarmsState] = useState<Alarm[]>([]);
  const [activeAlarm, setActiveAlarm] = useState<ActiveAlarm | null>(null);
  const [showAlarmChallenge, setShowAlarmChallenge] = useState(false);

  useEffect(() => {
    const initializeServices = async () => {
      await audioService.initialize();
    };

    initializeServices();

    alarmService.setOnAlarmTrigger((alarm: ActiveAlarm) => {
      setActiveAlarm(alarm);
      setShowAlarmChallenge(true);
      audioService.playAlarmSound();

      Alert.alert(
        `Alarm: ${alarm.label || 'Alarm'}`,
        `Time: ${alarm.time}`,
        [
          { text: 'Snooze', onPress: () => snoozeAlarm(alarm.id) },
          { text: 'Dismiss', onPress: () => dismissAlarm(alarm.id) }
        ],
        { cancelable: false }
      );
    });

    alarmService.setAlarms(alarms);

    return () => {
      alarmService.destroy();
    };
  }, [alarms]);

  const setAlarms = (newAlarms: Alarm[]) => {
    setAlarmsState(newAlarms);
    alarmService.setAlarms(newAlarms);
  };

  const dismissAlarm = (alarmId: string) => {
    alarmService.dismissAlarm(alarmId);
    audioService.stopAlarmSound();
    setActiveAlarm(null);
    setShowAlarmChallenge(false);
  };

  const snoozeAlarm = (alarmId: string, minutes: number = 5) => {
    alarmService.snoozeAlarm(alarmId, minutes);
    audioService.stopAlarmSound();
    setActiveAlarm(null);
    setShowAlarmChallenge(false);
  };

  return (
    <AlarmContext.Provider
      value={{
        alarms,
        setAlarms,
        activeAlarm,
        dismissAlarm,
        snoozeAlarm,
        showAlarmChallenge,
        setShowAlarmChallenge,
      }}
    >
      {children}
    </AlarmContext.Provider>
  );
};

export const useAlarm = (): AlarmContextType => {
  const context = useContext(AlarmContext);
  if (!context) {
    throw new Error('useAlarm must be used within an AlarmProvider');
  }
  return context;
};
