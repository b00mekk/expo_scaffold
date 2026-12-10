import { Host, List, ListItem } from '@expo/ui';
import { router, type Href } from 'expo-router';
import { haptics } from '../../../lib/haptics';

const ITEMS: { href: Href; title: string; subtitle: string }[] = [
  { href: '/(tabs)/(ui)/text-host', title: 'Text', subtitle: 'Host · Column' },
  { href: '/(tabs)/(ui)/button', title: 'Button', subtitle: 'filled · outlined · text' },
  { href: '/(tabs)/(ui)/text-input', title: 'TextInput', subtitle: '@expo/ui' },
  { href: '/(tabs)/(ui)/checkbox-switch', title: 'Checkbox', subtitle: 'Switch' },
  { href: '/(tabs)/(ui)/slider', title: 'Slider', subtitle: '@expo/ui' },
  { href: '/(tabs)/(ui)/picker', title: 'Picker', subtitle: 'Picker.Item' },
  { href: '/(tabs)/(ui)/list', title: 'List', subtitle: 'ListItem' },
  { href: '/(tabs)/(ui)/collapsible', title: 'Collapsible', subtitle: '@expo/ui' },
  { href: '/(tabs)/(ui)/field-group', title: 'FieldGroup', subtitle: 'FieldGroup.Section' },
  { href: '/(tabs)/(ui)/icon-row', title: 'Icon', subtitle: 'Row · Spacer' },
  { href: '/(tabs)/(ui)/bottom-sheet', title: 'BottomSheet', subtitle: '@expo/ui' },
  { href: '/(tabs)/(ui)/scroll-view', title: 'ScrollView', subtitle: '@expo/ui' },
  { href: '/(tabs)/(ui)/rn-host', title: 'RNHostView', subtitle: '@expo/ui' },
];

export default function UiCatalogScreen() {
  return (
    <Host style={{ flex: 1 }}>
      <List>
        {ITEMS.map((item) => (
          <ListItem
            key={String(item.href)}
            supportingText={item.subtitle}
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
