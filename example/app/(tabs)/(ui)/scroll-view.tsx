import { Column, Host, ScrollView, Text } from '@expo/ui';
import { useExampleTheme } from '../../../lib/theme';

export default function ScrollViewDemo() {
  const t = useExampleTheme();

  return (
    <Host style={{ flex: 1 }}>
      <ScrollView>
        <Column spacing={12} style={{ padding: 16 }}>
          {Array.from({ length: 20 }, (_, i) => (
            <Text key={i} textStyle={{ color: t.ink, fontSize: 16 }}>
              {`Wiersz przewijany #${i + 1}`}
            </Text>
          ))}
        </Column>
      </ScrollView>
    </Host>
  );
}
