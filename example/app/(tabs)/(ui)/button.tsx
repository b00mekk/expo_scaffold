import { Button, Column, Host, Text } from '@expo/ui';
import { haptics } from '../../../lib/haptics';
import { useExampleTheme } from '../../../lib/theme';

export default function ButtonDemo() {
  const t = useExampleTheme();

  return (
    <Host style={{ flex: 1 }}>
      <Column spacing={12} style={{ padding: 16 }}>
        <Text textStyle={{ color: t.muted, fontSize: 15 }}>Trzy warianty Button z @expo/ui</Text>
        <Button
          label="Filled"
          variant="filled"
          onPress={() => {
            haptics.medium();
          }}
        />
        <Button
          label="Outlined"
          variant="outlined"
          onPress={() => {
            haptics.light();
          }}
        />
        <Button
          label="Text"
          variant="text"
          onPress={() => {
            haptics.select();
          }}
        />
        <Button label="Disabled" disabled onPress={() => {}} />
      </Column>
    </Host>
  );
}
