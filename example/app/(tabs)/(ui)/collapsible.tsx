import { useState } from 'react';
import { Collapsible, Column, Host, Text } from '@expo/ui';
import { haptics } from '../../../lib/haptics';
import { useExampleTheme } from '../../../lib/theme';

export default function CollapsibleDemo() {
  const t = useExampleTheme();
  const [open, setOpen] = useState(false);

  return (
    <Host style={{ flex: 1 }}>
      <Column spacing={12} style={{ padding: 16 }}>
        <Collapsible
          label="Szczegóły płatności"
          isOpen={open}
          onOpenChange={(next) => {
            setOpen(next);
            haptics.select();
          }}>
          <Text textStyle={{ color: t.muted, fontSize: 15 }}>
            Collapsible chowa treść za etykietą — mniej szumu na starcie (progressive disclosure).
          </Text>
        </Collapsible>
      </Column>
    </Host>
  );
}
