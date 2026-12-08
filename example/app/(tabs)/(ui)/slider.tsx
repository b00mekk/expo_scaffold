import { useRef, useState } from 'react';
import { Column, Host, Slider, Text } from '@expo/ui';
import { haptics } from '../../../lib/haptics';
import { useExampleTheme } from '../../../lib/theme';

export default function SliderDemo() {
  const t = useExampleTheme();
  const [value, setValue] = useState(35);
  const lastStep = useRef(35);

  return (
    <Host style={{ flex: 1 }}>
      <Column spacing={16} style={{ padding: 16 }}>
        <Text textStyle={{ color: t.muted, fontSize: 15 }}>Slider 0–100, tick haptyczny co 5</Text>
        <Text textStyle={{ color: t.ink, fontSize: 28, fontWeight: '700' }}>{`${Math.round(value)}`}</Text>
        <Slider
          value={value}
          min={0}
          max={100}
          step={1}
          onValueChange={(next) => {
            setValue(next);
            const step = Math.round(next / 5) * 5;
            if (step !== lastStep.current) {
              lastStep.current = step;
              haptics.select();
            }
          }}
        />
      </Column>
    </Host>
  );
}
