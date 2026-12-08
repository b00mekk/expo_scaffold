import { useState } from 'react';
import { FieldGroup, Host, Switch } from '@expo/ui';
import { haptics } from '../../../lib/haptics';

export default function FieldGroupDemo() {
  const [wifi, setWifi] = useState(true);
  const [bt, setBt] = useState(false);

  return (
    <Host style={{ flex: 1 }}>
      <FieldGroup>
        <FieldGroup.Section title="Połączenia">
          <Switch
            label="Wi‑Fi"
            value={wifi}
            onValueChange={(v) => {
              setWifi(v);
              haptics.light();
            }}
          />
          <Switch
            label="Bluetooth"
            value={bt}
            onValueChange={(v) => {
              setBt(v);
              haptics.light();
            }}
          />
        </FieldGroup.Section>
        <FieldGroup.Section title="Konto">
          <Switch label="Face ID (demo)" value onValueChange={() => haptics.select()} />
        </FieldGroup.Section>
      </FieldGroup>
    </Host>
  );
}
