import { Column, Host, Text } from '@expo/ui';
import { useExampleTheme } from '../../../lib/theme';

export default function TextHostDemo() {
  const t = useExampleTheme();

  return (
    <Host style={{ flex: 1 }}>
      <Column spacing={12} style={{ padding: 16 }}>
        <Text textStyle={{ color: t.ink, fontSize: 22, fontWeight: '700' }}>Host + Column + Text</Text>
        <Text textStyle={{ color: t.muted, fontSize: 15 }}>
          Host to most między React Native a natywnym UI. Column układa dzieci w pionie. Text to
          natywna typografia Expo UI.
        </Text>
        <Text textStyle={{ color: t.accent, fontSize: 17 }}>To już działa w Expo Go.</Text>
      </Column>
    </Host>
  );
}
