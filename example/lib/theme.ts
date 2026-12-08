import { useColorScheme } from 'react-native';

export function useExampleTheme() {
  const scheme = useColorScheme();
  const dark = scheme === 'dark';

  return {
    dark,
    ink: dark ? '#FFFFFF' : '#000000',
    muted: dark ? '#AEAEB2' : '#8E8E93',
    card: dark ? '#1C1C1E' : '#FFFFFF',
    cardBorder: dark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)',
    fill: dark ? '#2C2C2E' : '#F2F2F7',
    accent: '#007AFF',
    danger: '#FF3B30',
    success: '#34C759',
    warning: '#FF9F0A',
    skeleton: dark ? '#3A3A3C' : '#E5E5EA',
  };
}
