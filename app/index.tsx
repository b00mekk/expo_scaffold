import { Button, Column, Host, Text } from '@expo/ui';
import { useColorScheme } from 'react-native';

export default function ScaffoldHome() {
  const dark = useColorScheme() === 'dark';
  const ink = dark ? '#FFFFFF' : '#000000';
  const muted = dark ? '#AEAEB2' : '#8E8E93';

  return (
    <Host style={{ flex: 1 }}>
      <Column spacing={12} style={{ padding: 20 }}>
        <Text textStyle={{ color: ink, fontSize: 24, fontWeight: '700' }}>expo_scaffold</Text>
        <Text textStyle={{ color: muted, fontSize: 16 }}>
          To jest goły start. Pełny przykład z komponentami odpalasz tak:
        </Text>
        <Text textStyle={{ color: ink, fontSize: 16, fontWeight: '600' }}>npm run dev:example</Text>
        <Button
          label="To tylko stub — użyj komendy wyżej"
          variant="outlined"
          onPress={() => {}}
          disabled
        />
      </Column>
    </Host>
  );
}
