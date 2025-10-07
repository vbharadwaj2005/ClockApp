import React, { useState, useEffect } from 'react';
import { View, Text, Pressable, TextInput, Alert } from 'react-native';
import { globalStyles } from '../styles/globalStyles';
import { clockColors } from '../styles/colors';

interface AlarmDismissChallengeProps {
  alarm: {
    id: string;
    time: string;
    label: string;
    action: 'none' | 'math' | 'memory';
    actionData?: {
      mathProblem?: string;
      mathAnswer?: number;
      memorySequence?: number[];
    };
  };
  onDismiss: () => void;
  onSnooze: () => void;
}

const AlarmDismissChallenge: React.FC<AlarmDismissChallengeProps> = ({
  alarm,
  onDismiss,
  onSnooze,
}) => {

  const [isCompleted, setIsCompleted] = useState(false);
  const [userAnswer, setUserAnswer] = useState('');
  const [memoryInput, setMemoryInput] = useState<number[]>([]);
  const [showMemorySequence, setShowMemorySequence] = useState(true);

  const handleMathSubmit = () => {
    const answer = parseInt(userAnswer);
    if (answer === alarm.actionData?.mathAnswer) {
      setIsCompleted(true);
      Alert.alert('Correct!', 'Alarm dismissed', [
        { text: 'OK', onPress: onDismiss }
      ]);
    } else {
      Alert.alert('Incorrect', 'Try again!');
      setUserAnswer('');
    }
  };



  const handleMemoryInput = (number: number) => {
    const newInput = [...memoryInput, number];
    setMemoryInput(newInput);

    if (newInput.length === alarm.actionData?.memorySequence?.length) {
      const isCorrect = newInput.every((num, index) => num === alarm.actionData?.memorySequence?.[index]);
      if (isCorrect) {
        setIsCompleted(true);
        Alert.alert('Perfect Memory!', 'Alarm dismissed', [
          { text: 'OK', onPress: onDismiss }
        ]);
      } else {
        Alert.alert('Wrong Sequence', 'Try again!');
        setMemoryInput([]);
      }
    }
  };



  useEffect(() => {
    if (alarm.action === 'memory' && showMemorySequence) {
      const timer = setTimeout(() => {
        setShowMemorySequence(false);
      }, 3000); // Show sequence for 3 seconds
      return () => clearTimeout(timer);
    }
  }, [alarm.action, showMemorySequence]);

  const renderChallenge = () => {
    switch (alarm.action) {
      case 'math':
        return (
          <View style={{ alignItems: 'center' }}>
            <Text style={[globalStyles.headlineLarge, { marginBottom: 20, textAlign: 'center' }]}>
              Solve this problem:
            </Text>
            <Text style={[globalStyles.displayMedium, { marginBottom: 20, color: clockColors.primary }]}>
              {alarm.actionData?.mathProblem} = ?
            </Text>
            <TextInput
              style={{
                borderWidth: 2,
                borderColor: clockColors.primary,
                borderRadius: 8,
                paddingHorizontal: 20,
                paddingVertical: 15,
                fontSize: 24,
                color: clockColors.textPrimary,
                backgroundColor: 'transparent',
                textAlign: 'center',
                minWidth: 120,
                marginBottom: 20,
              }}
              value={userAnswer}
              onChangeText={setUserAnswer}
              keyboardType="numeric"
              placeholder="Answer"
              placeholderTextColor={clockColors.textTertiary}
              autoFocus
            />
            <Pressable
              style={[globalStyles.primaryButton, { minWidth: 150 }]}
              onPress={handleMathSubmit}
            >
              <Text style={globalStyles.buttonText}>Submit</Text>
            </Pressable>
          </View>
        );



      case 'memory':
        return (
          <View style={{ alignItems: 'center' }}>
            <Text style={[globalStyles.headlineLarge, { marginBottom: 20, textAlign: 'center' }]}>
              {showMemorySequence ? 'Memorize this sequence:' : 'Enter the sequence:'}
            </Text>

            {showMemorySequence ? (
              <View style={[globalStyles.row, { marginBottom: 30 }]}>
                {alarm.actionData?.memorySequence?.map((num, index) => (
                  <Text key={index} style={[
                    globalStyles.displayMedium,
                    {
                      marginHorizontal: 8,
                      color: clockColors.primary,
                      fontSize: 36
                    }
                  ]}>
                    {num}
                  </Text>
                ))}
              </View>
            ) : (
              <>
                <View style={[globalStyles.row, { marginBottom: 20, flexWrap: 'wrap' }]}>
                  {memoryInput.map((num, index) => (
                    <Text key={index} style={[
                      globalStyles.headlineMedium,
                      {
                        marginHorizontal: 4,
                        color: clockColors.primary
                      }
                    ]}>
                      {num}
                    </Text>
                  ))}
                </View>

                <View style={[globalStyles.row, { flexWrap: 'wrap', justifyContent: 'center' }]}>
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => (
                    <Pressable
                      key={num}
                      style={[
                        globalStyles.surfaceButton,
                        {
                          margin: 4,
                          width: 60,
                          height: 60,
                          justifyContent: 'center',
                          alignItems: 'center'
                        }
                      ]}
                      onPress={() => handleMemoryInput(num)}
                    >
                      <Text style={[globalStyles.headlineMedium]}>{num}</Text>
                    </Pressable>
                  ))}
                </View>
              </>
            )}
          </View>
        );



      default:
        return (
          <View style={{ alignItems: 'center' }}>
            <Pressable
              style={[globalStyles.primaryButton, { minWidth: 150 }]}
              onPress={onDismiss}
            >
              <Text style={globalStyles.buttonText}>Dismiss</Text>
            </Pressable>
          </View>
        );
    }
  };

  return (
    <View style={[
      globalStyles.safeArea,
      {
        backgroundColor: clockColors.surface,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
      }
    ]}>
      <Text style={[globalStyles.displayLarge, { marginBottom: 10, textAlign: 'center' }]}>
        {alarm.time}
      </Text>
      <Text style={[globalStyles.headlineMedium, { marginBottom: 40, textAlign: 'center' }]}>
        {alarm.label}
      </Text>

      {renderChallenge()}

      <View style={[globalStyles.row, { marginTop: 40, justifyContent: 'space-around', width: '100%' }]}>
        <Pressable
          style={[globalStyles.secondaryButton, { minWidth: 120 }]}
          onPress={onSnooze}
        >
          <Text style={globalStyles.buttonTextSecondary}>Snooze</Text>
        </Pressable>
      </View>
    </View>
  );
};

export default AlarmDismissChallenge;
