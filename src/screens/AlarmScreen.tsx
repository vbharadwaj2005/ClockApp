import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView, Switch, Alert, TextInput, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { globalStyles } from '../styles/globalStyles';
import { clockColors } from '../styles/colors';
import DeleteIcon from '../components/DeleteIcon';
import { useAlarm } from '../components/AlarmContext';
import AlarmDismissChallenge from '../components/AlarmDismissChallenge';

interface Alarm {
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

const AlarmScreen: React.FC = () => {
  const {
    alarms,
    setAlarms,
    activeAlarm,
    dismissAlarm: contextDismissAlarm,
    snoozeAlarm: contextSnoozeAlarm,
    showAlarmChallenge
  } = useAlarm();

  const [showAddAlarm, setShowAddAlarm] = useState(false);
  const [editingAlarm, setEditingAlarm] = useState<Alarm | null>(null);
  const [newAlarmTime, setNewAlarmTime] = useState('09:00');
  const [newAlarmLabel, setNewAlarmLabel] = useState('');
  const [newAlarmAction, setNewAlarmAction] = useState<'none' | 'math' | 'memory'>('none');
  const [newAlarmDays, setNewAlarmDays] = useState<string[]>(['Mon', 'Tue', 'Wed', 'Thu', 'Fri']);
  const [newAlarmVibration, setNewAlarmVibration] = useState<'none' | 'yes'>('none');



  
  const generateMathProblem = () => {
    const num1 = Math.floor(Math.random() * 50) + 1;
    const num2 = Math.floor(Math.random() * 50) + 1;
    const operations = ['+', '-', '*'];
    const operation = operations[Math.floor(Math.random() * operations.length)];

    let answer: number;
    let problem: string;

    switch (operation) {
      case '+':
        answer = num1 + num2;
        problem = `${num1} + ${num2}`;
        break;
      case '-':
        answer = Math.abs(num1 - num2);
        problem = `${Math.max(num1, num2)} - ${Math.min(num1, num2)}`;
        break;
      case '*':
        const smallNum1 = Math.floor(Math.random() * 12) + 1;
        const smallNum2 = Math.floor(Math.random() * 12) + 1;
        answer = smallNum1 * smallNum2;
        problem = `${smallNum1} × ${smallNum2}`;
        break;
      default:
        answer = num1 + num2;
        problem = `${num1} + ${num2}`;
    }

    return { problem, answer };
  };

  const generateMemorySequence = () => {
    const sequence = [];
    const length = Math.floor(Math.random() * 3) + 4;
    for (let i = 0; i < length; i++) {
      sequence.push(Math.floor(Math.random() * 9) + 1);
    }
    return sequence;
  };



  const toggleAlarm = (id: string) => {
    setAlarms(alarms.map(alarm =>
      alarm.id === id ? { ...alarm, enabled: !alarm.enabled } : alarm
    ));
  };

  const handleTimeChange = (text: string) => {

    let cleaned = text.replace(/[^0-9:]/g, '');


    if (cleaned.length === 2 && !cleaned.includes(':')) {
      cleaned = cleaned + ':';
    }


    const parts = cleaned.split(':');
    if (parts.length > 2) {
      cleaned = parts.slice(0, 2).join(':');
    }


    if (parts.length === 2) {
      const hours = parseInt(parts[0]) || 0;
      const minutes = parseInt(parts[1]) || 0;

      if (hours > 23) {
        parts[0] = '23';
      }
      if (minutes > 59) {
        parts[1] = '59';
      }

      cleaned = parts.join(':');
    }

    setNewAlarmTime(cleaned);
  };

  const editAlarm = (alarm: Alarm) => {
    setEditingAlarm(alarm);
    setNewAlarmTime(alarm.time);
    setNewAlarmLabel(alarm.label);
    setNewAlarmAction(alarm.action);
    setNewAlarmDays([...alarm.days]);
    setNewAlarmVibration(alarm.vibrationPattern);
    setShowAddAlarm(true);
  };
  
  const deleteAlarm = (id: string) => {
    Alert.alert(
      'Delete Alarm',
      'Are you sure you want to delete this alarm?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: () => setAlarms(alarms.filter(alarm => alarm.id !== id))
        },
      ]
    );
  };
  
  const addAlarm = () => {
    let actionData = undefined;

    if (newAlarmAction === 'math') {
      const { problem, answer } = generateMathProblem();
      actionData = { mathProblem: problem, mathAnswer: answer };
    } else if (newAlarmAction === 'memory') {
      actionData = { memorySequence: generateMemorySequence() };
    }

    if (editingAlarm) {

      setAlarms(alarms.map(alarm =>
        alarm.id === editingAlarm.id
          ? {
              ...alarm,
              time: newAlarmTime,
              label: newAlarmLabel || 'Alarm',
              action: newAlarmAction,
              actionData,
              days: [...newAlarmDays],
              vibrationPattern: newAlarmVibration,
            }
          : alarm
      ));
    } else {

      const newAlarm: Alarm = {
        id: Date.now().toString(),
        time: newAlarmTime,
        label: newAlarmLabel || 'Alarm',
        enabled: true,
        days: [...newAlarmDays],
        action: newAlarmAction,
        actionData,
        vibrationPattern: newAlarmVibration,
      };

      setAlarms([...alarms, newAlarm]);
    }


    setShowAddAlarm(false);
    setEditingAlarm(null);
    setNewAlarmLabel('');
    setNewAlarmAction('none');
    setNewAlarmDays(['Mon', 'Tue', 'Wed', 'Thu', 'Fri']);
    setNewAlarmVibration('none');
  };
  
  const formatTime = (time: string) => {
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };
  

  
  return (
    <SafeAreaView style={globalStyles.safeArea}>
      <ScrollView
        style={globalStyles.container}
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={true}
      >

        <View style={[globalStyles.rowSpaceBetween, globalStyles.paddingMedium]}>
          <Text style={globalStyles.headlineLarge}>Alarms</Text>
          <Pressable
            style={globalStyles.primaryButton}
            onPress={() => setShowAddAlarm(!showAddAlarm)}
          >
            <Text style={globalStyles.buttonText}>
              {showAddAlarm ? 'Cancel' : 'Add'}
            </Text>
          </Pressable>
        </View>
        

        

        {showAddAlarm && (
          <View style={globalStyles.card}>
            <Text style={[globalStyles.titleLarge, { marginBottom: 16 }]}>
              {editingAlarm ? 'Edit Alarm' : 'New Alarm'}
            </Text>


            <View style={{ marginBottom: 16 }}>
              <Text style={[globalStyles.titleMedium, { marginBottom: 8 }]}>Time</Text>
              <TextInput
                style={{
                  borderWidth: 1,
                  borderColor: clockColors.outline,
                  borderRadius: 8,
                  paddingHorizontal: 16,
                  paddingVertical: 12,
                  fontSize: 18,
                  fontWeight: '600',
                  color: clockColors.textPrimary,
                  backgroundColor: 'transparent',
                  textAlign: 'center',
                }}
                value={newAlarmTime}
                onChangeText={handleTimeChange}
                placeholder="HH:MM (24-hour format)"
                placeholderTextColor={clockColors.textTertiary}
                keyboardType="numeric"
                maxLength={5}
              />
              <Text style={[globalStyles.bodySmall, { marginTop: 4, textAlign: 'center', color: clockColors.textTertiary }]}>
                Format: HH:MM (e.g., 07:30, 14:15)
              </Text>
            </View>


            <View style={{ marginBottom: 16 }}>
              <Text style={[globalStyles.titleMedium, { marginBottom: 8 }]}>Label</Text>
              <TextInput
                style={{
                  borderWidth: 1,
                  borderColor: clockColors.outline,
                  borderRadius: 8,
                  paddingHorizontal: 16,
                  paddingVertical: 12,
                  fontSize: 16,
                  color: clockColors.textPrimary,
                  backgroundColor: 'transparent',
                }}
                value={newAlarmLabel}
                onChangeText={setNewAlarmLabel}
                placeholder="Enter alarm label"
                placeholderTextColor={clockColors.textTertiary}
              />
            </View>


            <View style={{ marginBottom: 16 }}>
              <Text style={[globalStyles.titleMedium, { marginBottom: 8 }]}>Days</Text>
              <View style={[globalStyles.row, { flexWrap: 'wrap' }]}>
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                  <Pressable
                    key={day}
                    style={[
                      globalStyles.surfaceButton,
                      {
                        marginRight: 8,
                        marginBottom: 8,
                        paddingHorizontal: 16,
                        paddingVertical: 8,
                        backgroundColor: newAlarmDays.includes(day) ? clockColors.primary : clockColors.buttonSurface
                      }
                    ]}
                    onPress={() => {
                      if (newAlarmDays.includes(day)) {
                        setNewAlarmDays(newAlarmDays.filter(d => d !== day));
                      } else {
                        setNewAlarmDays([...newAlarmDays, day]);
                      }
                    }}
                  >
                    <Text style={[
                      globalStyles.buttonTextSurface,
                      { color: newAlarmDays.includes(day) ? clockColors.onPrimary : clockColors.textPrimary }
                    ]}>
                      {day}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>


            <View style={{ marginBottom: 16 }}>
              <Text style={[globalStyles.titleMedium, { marginBottom: 8 }]}>Dismiss Action</Text>
              <View style={[globalStyles.row, { flexWrap: 'wrap' }]}>
                {[
                  { key: 'none', label: 'None' },
                  { key: 'math', label: 'Math Problem' },
                  { key: 'memory', label: 'Memory Game' }
                ].map(action => (
                  <Pressable
                    key={action.key}
                    style={[
                      globalStyles.surfaceButton,
                      {
                        marginRight: 6,
                        marginBottom: 8,
                        paddingHorizontal: 12,
                        paddingVertical: 8,
                        backgroundColor: newAlarmAction === action.key ? clockColors.primary : clockColors.buttonSurface
                      }
                    ]}
                    onPress={() => setNewAlarmAction(action.key as any)}
                  >
                    <Text style={[
                      globalStyles.buttonTextSurface,
                      {
                        fontSize: 13,
                        color: newAlarmAction === action.key ? clockColors.onPrimary : clockColors.textPrimary
                      }
                    ]}>
                      {action.label}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>


            <View style={{ marginBottom: 16 }}>
              <Text style={[globalStyles.titleMedium, { marginBottom: 8 }]}>Vibration</Text>
              <View style={[globalStyles.row, { flexWrap: 'wrap' }]}>
                {[
                  { key: 'none', label: 'None' },
                  { key: 'yes', label: 'Yes' }
                ].map(vibration => (
                  <Pressable
                    key={vibration.key}
                    style={[
                      globalStyles.surfaceButton,
                      {
                        marginRight: 8,
                        marginBottom: 8,
                        paddingHorizontal: 16,
                        paddingVertical: 8,
                        backgroundColor: newAlarmVibration === vibration.key ? clockColors.primary : clockColors.buttonSurface
                      }
                    ]}
                    onPress={() => setNewAlarmVibration(vibration.key as any)}
                  >
                    <Text style={[
                      globalStyles.buttonTextSurface,
                      { color: newAlarmVibration === vibration.key ? clockColors.onPrimary : clockColors.textPrimary }
                    ]}>
                      {vibration.label}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>

            <View style={[globalStyles.row, { justifyContent: 'space-between' }]}>
              <Pressable
                style={[globalStyles.secondaryButton, { flex: 1, marginRight: 8 }]}
                onPress={() => {
                  setShowAddAlarm(false);
                  setEditingAlarm(null);
                  setNewAlarmLabel('');
                  setNewAlarmAction('none');
                  setNewAlarmDays(['Mon', 'Tue', 'Wed', 'Thu', 'Fri']);
                  setNewAlarmVibration('none');
                }}
              >
                <Text style={globalStyles.buttonTextSecondary}>Cancel</Text>
              </Pressable>

              <Pressable
                style={[globalStyles.primaryButton, { flex: 1, marginLeft: 8 }]}
                onPress={addAlarm}
              >
                <Text style={globalStyles.buttonText}>
                  {editingAlarm ? 'Update' : 'Add'} Alarm
                </Text>
              </Pressable>
            </View>
          </View>
        )}
        

        <View style={globalStyles.paddingMedium}>
          {alarms.length === 0 ? (
            <View style={{ alignItems: 'center', paddingVertical: 40 }}>
              <Text style={[globalStyles.headlineMedium, { marginBottom: 8 }]}>No Alarms</Text>
              <Text style={[globalStyles.bodyLarge, { textAlign: 'center', opacity: 0.7 }]}>
                Tap the + button to add your first alarm
              </Text>
            </View>
          ) : (
            alarms.map((alarm) => (
            <View key={alarm.id} style={globalStyles.card}>
              <View style={globalStyles.rowSpaceBetween}>
                <Pressable
                  style={{ flex: 1 }}
                  onPress={() => editAlarm(alarm)}
                >
                  <Text style={[
                    globalStyles.displaySmall,
                    { color: alarm.enabled ? clockColors.textPrimary : clockColors.textDisabled }
                  ]}>
                    {formatTime(alarm.time)}
                  </Text>
                  <Text style={[
                    globalStyles.bodyLarge,
                    { color: alarm.enabled ? clockColors.textSecondary : clockColors.textDisabled }
                  ]}>
                    {alarm.label}
                  </Text>
                  <Text style={[
                    globalStyles.bodySmall,
                    { color: alarm.enabled ? clockColors.textTertiary : clockColors.textDisabled }
                  ]}>
                    {alarm.days.join(', ')}
                  </Text>
                  {alarm.action !== 'none' && (
                    <Text style={[
                      globalStyles.bodySmall,
                      { color: alarm.enabled ? clockColors.textTertiary : clockColors.textDisabled, marginTop: 4 }
                    ]}>
                      Action: {alarm.action === 'math' ? 'Math Problem' :
                               alarm.action === 'memory' ? 'Memory Game' : 'None'}
                    </Text>
                  )}
                  {alarm.vibrationPattern === 'yes' && (
                    <Text style={[
                      globalStyles.bodySmall,
                      { color: alarm.enabled ? clockColors.textTertiary : clockColors.textDisabled, marginTop: 2 }
                    ]}>
                      Vibration: On
                    </Text>
                  )}
                </Pressable>
                
                <View style={[globalStyles.column, { alignItems: 'flex-end' }]}>
                  <Switch
                    value={alarm.enabled}
                    onValueChange={() => toggleAlarm(alarm.id)}
                    trackColor={{ 
                      false: clockColors.outlineVariant, 
                      true: clockColors.primaryContainer 
                    }}
                    thumbColor={alarm.enabled ? clockColors.primary : clockColors.outline}
                  />
                  <Pressable
                    style={{
                      marginTop: 8,
                      padding: 8,
                    }}
                    onPress={() => deleteAlarm(alarm.id)}
                  >
                    <DeleteIcon size={20} color={clockColors.textPrimary} />
                  </Pressable>
                </View>
              </View>
            </View>
          ))
          )}
        </View>
      </ScrollView>


      {showAlarmChallenge && activeAlarm && (
        <Modal
          visible={showAlarmChallenge}
          animationType="slide"
          presentationStyle="fullScreen"
        >
          <AlarmDismissChallenge
            alarm={activeAlarm}
            onDismiss={() => contextDismissAlarm(activeAlarm.id)}
            onSnooze={() => contextSnoozeAlarm(activeAlarm.id, 5)}
          />
        </Modal>
      )}
    </SafeAreaView>
  );
};

export default AlarmScreen;
