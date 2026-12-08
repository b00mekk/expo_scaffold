import { Host, List, ListItem, Text } from '@expo/ui';
import { haptics } from '../../../lib/haptics';
import { useExampleTheme } from '../../../lib/theme';

export default function ListDemo() {
  const t = useExampleTheme();

  return (
    <Host style={{ flex: 1 }}>
      <List>
        <ListItem
          supportingText="supportingText slot"
          onPress={() => haptics.select()}>
          Pierwszy wiersz
        </ListItem>
        <ListItem supportingText="Tap daje haptykę" onPress={() => haptics.light()}>
          Drugi wiersz
        </ListItem>
        <ListItem>
          <Text textStyle={{ color: t.ink }}>Wiersz bez onPress</Text>
        </ListItem>
      </List>
    </Host>
  );
}
