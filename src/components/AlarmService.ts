import { Alert } from 'react-native';

export interface Alarm {
  id: string;
  time: string;
  label: string;
  enabled: boolean;
  days: string[];
  action: 'none' | 'math' | 'memory';
  actionData?: {
    mathProblem?: string;
    mathAnswer?: number;
    memorySequence?: number[];
  };
  vibrationPattern: 'none' | 'yes';
}

export interface ActiveAlarm extends Alarm {
  triggerTime: Date;
  snoozedUntil?: Date;
}

class AlarmService {
  private alarms: Alarm[] = [];
  private activeAlarms: ActiveAlarm[] = [];
  private checkInterval: NodeJS.Timeout | null = null;
  private onAlarmTrigger?: (alarm: ActiveAlarm) => void;

  constructor() {
    this.startChecking();
  }

  setAlarms(alarms: Alarm[]) {
    this.alarms = alarms;
    this.updateActiveAlarms();
  }

  setOnAlarmTrigger(callback: (alarm: ActiveAlarm) => void) {
    this.onAlarmTrigger = callback;
  }

  private startChecking() {
    this.checkInterval = setInterval(() => {
      this.checkAlarms();
    }, 1000);
  }

  private updateActiveAlarms() {
    const now = new Date();

    this.activeAlarms = this.alarms
      .filter(alarm => alarm.enabled)
      .map(alarm => ({
        ...alarm,
        triggerTime: this.getNextTriggerTime(alarm, now),
      }));
  }

  private getCurrentDay(): string {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    return days[new Date().getDay()];
  }

  private getNextTriggerTime(alarm: Alarm, now: Date): Date {
    const [hours, minutes] = alarm.time.split(':').map(Number);
    const currentDay = this.getCurrentDay();

    if (alarm.days.includes(currentDay)) {
      const todayTrigger = new Date(now);
      todayTrigger.setHours(hours, minutes, 0, 0);

      if (todayTrigger > now) {
        return todayTrigger;
      }
    }

    for (let i = 1; i <= 7; i++) {
      const futureDate = new Date(now);
      futureDate.setDate(now.getDate() + i);
      const futureDay = this.getDayName(futureDate.getDay());

      if (alarm.days.includes(futureDay)) {
        futureDate.setHours(hours, minutes, 0, 0);
        return futureDate;
      }
    }

    const fallback = new Date(now);
    fallback.setDate(now.getDate() + 1);
    fallback.setHours(hours, minutes, 0, 0);
    return fallback;
  }

  private getDayName(dayIndex: number): string {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    return days[dayIndex];
  }

  private checkAlarms() {
    const now = new Date();

    this.activeAlarms.forEach(alarm => {
      const timeDiff = alarm.triggerTime.getTime() - now.getTime();
      const isTime = Math.abs(timeDiff) <= 30000;
      const isSnoozedTime = alarm.snoozedUntil && alarm.snoozedUntil <= now;

      if ((isTime && !alarm.snoozedUntil) || isSnoozedTime) {
        this.triggerAlarm(alarm);
      }
    });
  }

  private triggerAlarm(alarm: ActiveAlarm) {
    if (alarm.snoozedUntil) {
      delete alarm.snoozedUntil;
    }

    this.triggerVibration(alarm.vibrationPattern);

    if (this.onAlarmTrigger) {
      this.onAlarmTrigger(alarm);
    }

    alarm.triggerTime = this.getNextTriggerTime(alarm, new Date());
  }

  private triggerVibration(pattern: string) {
    console.log(`Vibrating: ${pattern}`);

    if (pattern === 'yes') {
      console.log('Vibration activated');
    }
  }

  snoozeAlarm(alarmId: string, minutes: number = 5) {
    const alarm = this.activeAlarms.find(a => a.id === alarmId);
    if (alarm) {
      const snoozeTime = new Date();
      snoozeTime.setMinutes(snoozeTime.getMinutes() + minutes);
      alarm.snoozedUntil = snoozeTime;
    }
  }

  dismissAlarm(alarmId: string) {
    this.activeAlarms = this.activeAlarms.filter(a => a.id !== alarmId);
  }

  getNextAlarm(): ActiveAlarm | null {
    if (this.activeAlarms.length === 0) return null;
    
    return this.activeAlarms.reduce((next, current) => {
      const nextTime = next.snoozedUntil || next.triggerTime;
      const currentTime = current.snoozedUntil || current.triggerTime;
      return currentTime < nextTime ? current : next;
    });
  }

  destroy() {
    if (this.checkInterval) {
      clearInterval(this.checkInterval);
      this.checkInterval = null;
    }
  }

  testAlarm(alarmId: string) {
    const alarm = this.alarms.find(a => a.id === alarmId);
    if (alarm) {
      const testAlarm: ActiveAlarm = {
        ...alarm,
        triggerTime: new Date()
      };
      this.triggerAlarm(testAlarm);
    }
  }
}

export const alarmService = new AlarmService();
