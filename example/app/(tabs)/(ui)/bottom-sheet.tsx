import { useState } from 'react';
import { BottomSheet, Button, Column, Host, Text } from '@expo/ui';
import { haptics } from '../../../lib/haptics';
import { useExampleTheme } from '../../../lib/theme';

export default function BottomSheetDemo() {
  const t = useExampleTheme();
  const [open, setOpen] = useState(false);

  return (
    <>
      <Host style={{ flex: 1 }}>
        <Column spacing={12} style={{ padding: 16 }}>
          <Text textStyle={{ color: t.muted, fontSize: 15 }}>
            BottomSheet z @expo/ui — snap half/full
          </Text>
          <Button
            label="Otwórz sheet"
            onPress={() => {
              setOpen(true);
              haptics.medium();
            }}
          />
        </Column>
      </Host>
      <BottomSheet
        isPresented={open}
        onDismiss={() => setOpen(false)}
        snapPoints={['half', 'full']}>
        <Column spacing={12}>
          <Text textStyle={{ color: t.ink, fontSize: 20, fontWeight: '700' }}>Sheet</Text>
          <Text textStyle={{ color: t.muted, fontSize: 15 }}>
            Przeciągnij między half a full albo zamknij gestem.
          </Text>
          <Button
            label="Zamknij"
            variant="outlined"
            onPress={() => {
              setOpen(false);
              haptics.light();
            }}
          />
        </Column>
      </BottomSheet>
    </>
  );
}
