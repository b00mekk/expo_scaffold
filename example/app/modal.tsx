import { Column, Host, Text } from '@expo/ui';
import { StatusBar } from 'expo-status-bar';
import { Platform } from 'react-native';
import { useExampleTheme } from '../lib/theme';

export default function AboutModal() {
  const t = useExampleTheme();

  return (
    <>
      <Host style={{ flex: 1 }}>
        <Column spacing={12} style={{ padding: 20 }}>
          <Text textStyle={{ color: t.ink, fontSize: 22, fontWeight: '700' }}>Example</Text>
          <Text textStyle={{ color: t.muted, fontSize: 16 }}>
            Tab UI = katalog @expo/ui. Tab UX = wzorce interakcji. Settings = motyw.
          </Text>
          <Text textStyle={{ color: t.muted, fontSize: 16 }}>Start: npm run dev:example</Text>
        </Column>
      </Host>
      <StatusBar style={Platform.OS === 'ios' ? 'light' : 'auto'} />
    </>
  );
}
