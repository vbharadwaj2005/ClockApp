import { StyleSheet, Dimensions } from 'react-native';
import { clockColors } from './colors';

const { width, height } = Dimensions.get('window');

export const globalStyles = StyleSheet.create({
  // Container Styles
  container: {
    flex: 1,
    backgroundColor: clockColors.surface,
  },
  
  safeArea: {
    flex: 1,
    backgroundColor: clockColors.surface,
  },
  
  centeredContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: clockColors.surface,
  },
  
  // Card Styles - Minimalist
  card: {
    backgroundColor: clockColors.cardBackground,
    borderRadius: 8,
    padding: 24,
    margin: 16,
    borderWidth: 1,
    borderColor: clockColors.cardBorder,
  },

  smallCard: {
    backgroundColor: clockColors.cardBackground,
    borderRadius: 8,
    padding: 16,
    margin: 8,
    borderWidth: 1,
    borderColor: clockColors.cardBorder,
  },
  
  // Button Styles - Minimalist
  primaryButton: {
    backgroundColor: clockColors.buttonPrimary,
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 120,
    borderWidth: 1,
    borderColor: clockColors.buttonPrimary,
  },

  secondaryButton: {
    backgroundColor: 'transparent',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 120,
    borderWidth: 1,
    borderColor: clockColors.outline,
  },

  dangerButton: {
    backgroundColor: 'transparent',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 120,
    borderWidth: 1,
    borderColor: clockColors.buttonDanger,
  },

  surfaceButton: {
    backgroundColor: 'transparent',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 100,
    borderWidth: 1,
    borderColor: clockColors.outline,
  },
  
  iconButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: clockColors.surfaceContainerHigh,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: clockColors.outline,
  },
  
  // Text Styles
  displayLarge: {
    fontSize: 64,
    fontWeight: '300',
    color: clockColors.textPrimary,
    fontFamily: 'System',
  },
  
  displayMedium: {
    fontSize: 48,
    fontWeight: '400',
    color: clockColors.textPrimary,
    fontFamily: 'System',
  },
  
  displaySmall: {
    fontSize: 36,
    fontWeight: '400',
    color: clockColors.textPrimary,
    fontFamily: 'System',
  },
  
  headlineLarge: {
    fontSize: 32,
    fontWeight: '600',
    color: clockColors.textPrimary,
    fontFamily: 'System',
  },
  
  headlineMedium: {
    fontSize: 28,
    fontWeight: '600',
    color: clockColors.textPrimary,
    fontFamily: 'System',
  },
  
  headlineSmall: {
    fontSize: 24,
    fontWeight: '600',
    color: clockColors.textPrimary,
    fontFamily: 'System',
  },
  
  titleLarge: {
    fontSize: 22,
    fontWeight: '500',
    color: clockColors.textPrimary,
    fontFamily: 'System',
  },
  
  titleMedium: {
    fontSize: 18,
    fontWeight: '500',
    color: clockColors.textPrimary,
    fontFamily: 'System',
  },
  
  titleSmall: {
    fontSize: 16,
    fontWeight: '500',
    color: clockColors.textPrimary,
    fontFamily: 'System',
  },
  
  bodyLarge: {
    fontSize: 16,
    fontWeight: '400',
    color: clockColors.textSecondary,
    fontFamily: 'System',
  },
  
  bodyMedium: {
    fontSize: 14,
    fontWeight: '400',
    color: clockColors.textSecondary,
    fontFamily: 'System',
  },
  
  bodySmall: {
    fontSize: 12,
    fontWeight: '400',
    color: clockColors.textTertiary,
    fontFamily: 'System',
  },
  
  labelLarge: {
    fontSize: 14,
    fontWeight: '600',
    color: clockColors.textPrimary,
    fontFamily: 'System',
  },
  
  labelMedium: {
    fontSize: 12,
    fontWeight: '600',
    color: clockColors.textSecondary,
    fontFamily: 'System',
  },
  
  labelSmall: {
    fontSize: 10,
    fontWeight: '600',
    color: clockColors.textTertiary,
    fontFamily: 'System',
  },
  
  // Button Text Styles - Monochromatic
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: clockColors.onPrimary,
    fontFamily: 'System',
  },

  buttonTextSecondary: {
    fontSize: 16,
    fontWeight: '600',
    color: clockColors.textPrimary,
    fontFamily: 'System',
  },

  buttonTextSurface: {
    fontSize: 16,
    fontWeight: '600',
    color: clockColors.textPrimary,
    fontFamily: 'System',
  },
  
  // Layout Styles
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  
  rowSpaceBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  
  column: {
    flexDirection: 'column',
  },
  
  // Spacing
  marginSmall: {
    margin: 8,
  },
  
  marginMedium: {
    margin: 16,
  },
  
  marginLarge: {
    margin: 24,
  },
  
  paddingSmall: {
    padding: 8,
  },
  
  paddingMedium: {
    padding: 16,
  },
  
  paddingLarge: {
    padding: 24,
  },
  
  // Tab Bar Styles
  tabBar: {
    backgroundColor: clockColors.surfaceContainer,
    borderTopWidth: 0,
    height: 75,
    paddingBottom: 20,
    paddingTop: 8,
    elevation: 0,
    shadowOpacity: 0,
    position: 'absolute',
    bottom: 10,
    left: 0,
    right: 0,
  },
  
  tabBarLabel: {
    fontSize: 12,
    fontWeight: '600',
    fontFamily: 'System',
  },
  
  // Clock Specific Styles
  clockContainer: {
    width: width * 0.8,
    height: width * 0.8,
    maxWidth: 320,
    maxHeight: 320,
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  digitalClock: {
    fontSize: 72,
    fontWeight: '200',
    color: clockColors.textPrimary,
    fontFamily: 'System',
    textAlign: 'center',
  },
  
  digitalDate: {
    fontSize: 24,
    fontWeight: '400',
    color: clockColors.textSecondary,
    fontFamily: 'System',
    textAlign: 'center',
    marginTop: 8,
  },
  
  // Timer/Stopwatch Display
  timerDisplay: {
    fontSize: 64,
    fontWeight: '200',
    color: clockColors.textPrimary,
    fontFamily: 'System',
    textAlign: 'center',
    fontVariant: ['tabular-nums'],
  },
  
  lapTime: {
    fontSize: 18,
    fontWeight: '400',
    color: clockColors.textSecondary,
    fontFamily: 'System',
    fontVariant: ['tabular-nums'],
  },
});

export const dimensions = {
  width,
  height,
  isSmallScreen: width < 375,
  isLargeScreen: width > 414,
};
