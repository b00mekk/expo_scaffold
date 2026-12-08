import { Host, List, ListItem } from '@expo/ui';
import { router, type Href } from 'expo-router';
import { haptics } from '../../../lib/haptics';

const ITEMS: { href: Href; title: string; subtitle: string }[] = [
  {
    href: '/(tabs)/(ui)/text-host',
    title: 'Text · Host · Column',
    subtitle: 'Baza layoutu Expo UI',
  },
  { href: '/(tabs)/(ui)/button', title: 'Button', subtitle: 'filled / outlined / text' },
  { href: '/(tabs)/(ui)/text-input', title: 'TextInput', subtitle: 'Natywne pole tekstowe' },
  {
    href: '/(tabs)/(ui)/checkbox-switch',
    title: 'Checkbox · Switch',
    subtitle: 'Stany on/off',
  },
  { href: '/(tabs)/(ui)/slider', title: 'Slider', subtitle: 'Wartość z zakresu' },
  { href: '/(tabs)/(ui)/picker', title: 'Picker', subtitle: 'Wybór z listy' },
  { href: '/(tabs)/(ui)/list', title: 'List · ListItem', subtitle: 'Wiersze i supportingText' },
  { href: '/(tabs)/(ui)/collapsible', title: 'Collapsible', subtitle: 'Pokaz / ukryj treść' },
  { href: '/(tabs)/(ui)/field-group', title: 'FieldGroup', subtitle: 'Sekcje jak w Settings' },
  {
    href: '/(tabs)/(ui)/icon-row',
    title: 'Icon · Row · Spacer',
    subtitle: 'Ikony i układ poziomy',
  },
  { href: '/(tabs)/(ui)/bottom-sheet', title: 'BottomSheet', subtitle: 'Sheet od dołu' },
  { href: '/(tabs)/(ui)/scroll-view', title: 'ScrollView', subtitle: 'Przewijany kontener' },
  { href: '/(tabs)/(ui)/rn-host', title: 'RNHostView', subtitle: 'RN view wewnątrz Expo UI' },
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
