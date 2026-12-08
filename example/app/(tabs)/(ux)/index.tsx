import { Host, List, ListItem } from '@expo/ui';
import { router } from 'expo-router';
import { haptics } from '../../../lib/haptics';
import { CHAPTERS } from '../../../ux/chapters';

export default function UxIndexScreen() {
  return (
    <Host style={{ flex: 1 }}>
      <List>
        {CHAPTERS.map((item) => (
          <ListItem
            key={item.id}
            supportingText={item.blurb}
            onPress={() => {
              haptics.select();
              router.push(item.href);
            }}>
            {item.title}
          </ListItem>
        ))}
      </List>
    </Host>
  );
}
