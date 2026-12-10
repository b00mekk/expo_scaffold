import { Stack } from 'expo-router';

export default function UxStackLayout() {
  return (
    <Stack
      screenOptions={{
        headerLargeTitle: true,
        headerShadowVisible: false,
      }}>
      <Stack.Screen name="index" options={{ title: 'UX Showcase' }} />
      <Stack.Screen
        name="sankey"
        options={{ title: 'SankeyChart', headerLargeTitle: false }}
      />
    </Stack>
  );
}
