import { Column, Host, Icon, Row, Spacer, Text } from '@expo/ui';
import { useExampleTheme } from '../../../lib/theme';

const STAR = Icon.select({
  ios: 'star.fill',
  android: import('@expo/material-symbols/star.xml'),
});

export default function IconRowDemo() {
  const t = useExampleTheme();

  return (
    <Host style={{ flex: 1 }}>
      <Column spacing={16} style={{ padding: 16 }}>
        <Text textStyle={{ color: t.muted, fontSize: 15 }}>
          Icon.select + Row + Spacer.flexible
        </Text>
        <Row spacing={8} alignment="center">
          <Icon name={STAR} size={24} color="#FF9F0A" />
          <Text textStyle={{ color: t.ink, fontSize: 17 }}>Ulubione</Text>
          <Spacer flexible />
          <Text textStyle={{ color: t.muted, fontSize: 15 }}>12</Text>
        </Row>
      </Column>
    </Host>
  );
}
