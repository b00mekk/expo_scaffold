import { useEffect, useState } from 'react';
import { Appearance, useColorScheme } from 'react-native';
import { Column, Host, Picker, Text } from '@expo/ui';

type ThemeMode = 'system' | 'light' | 'dark';

export default function SettingsScreen() {
  const scheme = useColorScheme();
  const dark = scheme === 'dark';
  const ink = dark ? '#FFFFFF' : '#000000';

  const [theme, setTheme] = useState<ThemeMode>('system');

  useEffect(() => {
    Appearance.setColorScheme(theme === 'system' ? 'unspecified' : theme);
  }, [theme]);

  return (
    <Host style={{ flex: 1 }}>
      <Column spacing={12} style={{ padding: 16 }}>
        <Text textStyle={{ color: ink, fontSize: 28, fontWeight: '700' }}>Ustawienia</Text>
        <Text textStyle={{ color: ink, fontSize: 17, fontWeight: '600' }}>Motyw</Text>
        <Picker
          selectedValue={theme}
          onValueChange={(value) => setTheme(value as ThemeMode)}>
          <Picker.Item label="Jak w systemie" value="system" />
          <Picker.Item label="Jasny" value="light" />
          <Picker.Item label="Ciemny" value="dark" />
        </Picker>
      </Column>
    </Host>
  );
}
