import { useEffect, useState } from 'react';
import { Appearance, useColorScheme } from 'react-native';
import { Column, Host, Picker, Switch, Text } from '@expo/ui';

type ThemeMode = 'system' | 'light' | 'dark';

export default function SettingsScreen() {
  const scheme = useColorScheme();
  const dark = scheme === 'dark';
  const ink = dark ? '#FFFFFF' : '#000000';
  const muted = dark ? '#AEAEB2' : '#8E8E93';

  const [theme, setTheme] = useState<ThemeMode>('system');
  const [reminders, setReminders] = useState(true);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    if (theme === 'system') {
      Appearance.setColorScheme('unspecified');
    } else {
      Appearance.setColorScheme(theme);
    }
  }, [theme]);

  return (
    <Host style={{ flex: 1 }}>
      <Column spacing={20} style={{ padding: 16 }}>
        <Column spacing={4}>
          <Text textStyle={{ color: ink, fontSize: 28, fontWeight: '700' }}>Settings</Text>
          <Text textStyle={{ color: muted, fontSize: 15 }}>
            Motyw i kilka przełączników na próbę
          </Text>
        </Column>

        <Column spacing={8}>
          <Text textStyle={{ color: ink, fontSize: 17, fontWeight: '600' }}>Motyw</Text>
          <Text textStyle={{ color: muted, fontSize: 13 }}>
            {`Aktualnie system widzi: ${scheme ?? 'unknown'}`}
          </Text>
          <Picker selectedValue={theme} onValueChange={(value) => setTheme(value as ThemeMode)}>
            <Picker.Item label="Jak w systemie" value="system" />
            <Picker.Item label="Jasny" value="light" />
            <Picker.Item label="Ciemny" value="dark" />
          </Picker>
        </Column>

        <Column spacing={12}>
          <Switch label="Przypomnienia" value={reminders} onValueChange={setReminders} />
          <Switch label="Zwarta lista" value={compact} onValueChange={setCompact} />
        </Column>
      </Column>
    </Host>
  );
}
