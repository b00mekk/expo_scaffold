import { useRef, useState } from 'react';
import { Button, Column, Host, Text, TextInput, type TextInputRef } from '@expo/ui';
import { haptics } from '../../../lib/haptics';
import { useExampleTheme } from '../../../lib/theme';

export default function TextInputDemo() {
  const t = useExampleTheme();
  const ref = useRef<TextInputRef>(null);
  const [value, setValue] = useState('');

  return (
    <Host style={{ flex: 1 }}>
      <Column spacing={12} style={{ padding: 16 }}>
        <Text textStyle={{ color: t.muted, fontSize: 15 }}>
          TextInput mapuje się na SwiftUI / Compose. Haptyka przy submit.
        </Text>
        <TextInput
          ref={ref}
          placeholder="Wpisz coś…"
          defaultValue=""
          onChangeText={setValue}
          returnKeyType="done"
          onSubmitEditing={() => haptics.success()}
          style={{ width: '100%' }}
        />
        <Text textStyle={{ color: t.ink, fontSize: 15 }}>{`Live: ${value || '—'}`}</Text>
        <Button
          label="Wyczyść"
          variant="outlined"
          onPress={() => {
            ref.current?.clear();
            setValue('');
            haptics.light();
          }}
        />
      </Column>
    </Host>
  );
}
