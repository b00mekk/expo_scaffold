import { Stack } from 'expo-router';

export default function UiStackLayout() {
  return (
    <Stack
      screenOptions={{
        headerLargeTitle: true,
        headerShadowVisible: false,
      }}>
      <Stack.Screen name="index" options={{ title: 'UI Showcase' }} />
      <Stack.Screen name="text-host" options={{ title: 'Text / Host / Column' }} />
      <Stack.Screen name="button" options={{ title: 'Button' }} />
      <Stack.Screen name="text-input" options={{ title: 'TextInput' }} />
      <Stack.Screen name="checkbox-switch" options={{ title: 'Checkbox / Switch' }} />
      <Stack.Screen name="slider" options={{ title: 'Slider' }} />
      <Stack.Screen name="picker" options={{ title: 'Picker' }} />
      <Stack.Screen name="list" options={{ title: 'List' }} />
      <Stack.Screen name="collapsible" options={{ title: 'Collapsible' }} />
      <Stack.Screen name="field-group" options={{ title: 'FieldGroup' }} />
      <Stack.Screen name="icon-row" options={{ title: 'Icon / Row / Spacer' }} />
      <Stack.Screen name="bottom-sheet" options={{ title: 'BottomSheet' }} />
      <Stack.Screen name="scroll-view" options={{ title: 'ScrollView' }} />
      <Stack.Screen name="rn-host" options={{ title: 'RNHostView' }} />
    </Stack>
  );
}
