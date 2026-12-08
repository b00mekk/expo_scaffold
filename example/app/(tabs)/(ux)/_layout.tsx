import { Stack } from 'expo-router';

export default function UxStackLayout() {
  return (
    <Stack
      screenOptions={{
        headerLargeTitle: true,
        headerShadowVisible: false,
      }}>
      <Stack.Screen name="index" options={{ title: 'Studio' }} />
      <Stack.Screen name="layers" options={{ title: 'Warstwy', headerLargeTitle: false }} />
      <Stack.Screen name="touch" options={{ title: 'Dotyk', headerLargeTitle: false }} />
      <Stack.Screen name="response" options={{ title: 'Odpowiedź', headerLargeTitle: false }} />
      <Stack.Screen name="input" options={{ title: 'Wprowadzanie', headerLargeTitle: false }} />
    </Stack>
  );
}
