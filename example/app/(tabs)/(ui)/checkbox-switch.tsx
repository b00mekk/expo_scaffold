import { useState } from 'react';
import { Checkbox, Column, Host, Switch, Text } from '@expo/ui';
import { haptics } from '../../../lib/haptics';
import { useExampleTheme } from '../../../lib/theme';

export default function CheckboxSwitchDemo() {
  const t = useExampleTheme();
  const [accepted, setAccepted] = useState(false);
  const [enabled, setEnabled] = useState(true);

  return (
    <Host style={{ flex: 1 }}>
      <Column spacing={16} style={{ padding: 16 }}>
        <Text textStyle={{ color: t.muted, fontSize: 15 }}>Checkbox i Switch — osobne semantyki</Text>
        <Checkbox
          label="Akceptuję warunki"
          value={accepted}
          onValueChange={(v) => {
            setAccepted(v);
            haptics.select();
          }}
        />
        <Switch
          label="Powiadomienia"
          value={enabled}
          onValueChange={(v) => {
            setEnabled(v);
            haptics.light();
          }}
        />
      </Column>
    </Host>
  );
}
