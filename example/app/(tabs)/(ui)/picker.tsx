import { useState } from 'react';
import { Column, Host, Picker, Text } from '@expo/ui';
import { haptics } from '../../../lib/haptics';
import { useExampleTheme } from '../../../lib/theme';

export default function PickerDemo() {
  const t = useExampleTheme();
  const [city, setCity] = useState('waw');

  return (
    <Host style={{ flex: 1 }}>
      <Column spacing={16} style={{ padding: 16 }}>
        <Text textStyle={{ color: t.muted, fontSize: 15 }}>Picker.Item + selectedValue</Text>
        <Picker
          selectedValue={city}
          onValueChange={(value) => {
            setCity(value);
            haptics.select();
          }}>
          <Picker.Item label="Warszawa" value="waw" />
          <Picker.Item label="Kraków" value="krk" />
          <Picker.Item label="Gdańsk" value="gdn" />
        </Picker>
        <Text textStyle={{ color: t.ink, fontSize: 15 }}>{`Wybrane: ${city}`}</Text>
      </Column>
    </Host>
  );
}
