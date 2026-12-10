import { Button, Column, Host } from '@expo/ui';
import { haptics } from '../../../lib/haptics';

export default function ButtonDemo() {
  return (
    <Host style={{ flex: 1 }}>
      <Column spacing={12} style={{ padding: 16 }}>
        <Button
          label="Button · filled"
          variant="filled"
          onPress={() => {
            haptics.medium();
          }}
        />
        <Button
          label="Button · outlined"
          variant="outlined"
          onPress={() => {
            haptics.light();
          }}
        />
        <Button
          label="Button · text"
          variant="text"
          onPress={() => {
            haptics.select();
          }}
        />
        <Button label="Button · disabled" disabled onPress={() => {}} />
      </Column>
    </Host>
  );
}
