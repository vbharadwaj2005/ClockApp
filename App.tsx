
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import TabNavigator from './src/navigation/TabNavigator';
import { AlarmProvider } from './src/components/AlarmContext';
import { clockColors } from './src/styles/colors';

export default function App() {
  return (
    <AlarmProvider>
      <NavigationContainer
        theme={{
          dark: true,
          colors: {
            primary: clockColors.primary,
            background: clockColors.surface,
            card: clockColors.surfaceContainer,
            text: clockColors.textPrimary,
            border: clockColors.outline,
            notification: clockColors.error,
          },
        }}
      >
        <StatusBar style="light" backgroundColor={clockColors.surface} />
        <TabNavigator />
      </NavigationContainer>
    </AlarmProvider>
  );
}
