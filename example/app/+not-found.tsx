import { Button, Column, Host, Text } from '@expo/ui';
import { router, Stack, type Href } from 'expo-router';
import { useColorScheme } from 'react-native';

export default function NotFoundScreen() {
  const dark = useColorScheme() === 'dark';
  const ink = dark ? '#FFFFFF' : '#000000';

  return (
    <>
      <Stack.Screen options={{ title: 'Brak ekranu' }} />
      <Host style={{ flex: 1 }}>
        <Column spacing={12} alignment="center" style={{ padding: 20 }}>
          <Text textStyle={{ color: ink, fontSize: 22, fontWeight: '600' }}>
            Nie ma takiej trasy
          </Text>
          <Button label="Wróć" onPress={() => router.replace('/' as Href)} />
        </Column>
      </Host>
    </>
  );
}
