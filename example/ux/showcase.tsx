import { useState } from 'react';
import { Platform } from 'react-native';
import {
  Alert,
  BottomSheet,
  Button,
  ColorPicker,
  ConfirmationDialog,
  ContextMenu,
  DatePicker,
  DisclosureGroup,
  Divider,
  Form,
  Gauge,
  Group,
  Host,
  Image,
  Label,
  LabeledContent,
  Menu,
  Picker,
  ProgressView,
  Section,
  SecureField,
  Slider,
  Text,
  TextField,
  Toggle,
  useNativeState,
  VStack,
} from '@expo/ui/swift-ui';
import {
  buttonStyle,
  contentTransition,
  datePickerStyle,
  disabled,
  font,
  foregroundStyle,
  gaugeStyle,
  keyboardType,
  monospacedDigit,
  pickerStyle,
  presentationDetents,
  presentationDragIndicator,
  progressViewStyle,
  submitLabel,
  symbolEffect,
  tag,
  textContentType,
  tint,
} from '@expo/ui/swift-ui/modifiers';
import { Column, Host as UniversalHost, Text as UniversalText } from '@expo/ui';
import { router, type Href } from 'expo-router';
import { CardRail, type CardRailItem } from './card-rail';
import { SankeyDemo } from './sankey-demo';

type Scheme = 'system' | 'light' | 'dark';

const CARDS: CardRailItem[] = [
  { id: '1', title: 'Poranek', meta: '07:30', symbol: 'sun.max.fill', tone: '#FFE8CC' },
  { id: '2', title: 'Focus', meta: '25 min', symbol: 'bolt.fill', tone: '#D6E4FF' },
  { id: '3', title: 'Ruch', meta: '4,2 km', symbol: 'flame.fill', tone: '#FFD6D6' },
  { id: '4', title: 'Spokój', meta: '10 min', symbol: 'leaf.fill', tone: '#D8F5E5' },
  { id: '5', title: 'Wieczór', meta: '21:00', symbol: 'moon.stars.fill', tone: '#E8DEFF' },
];

export function UxShowcase() {
  const [locked, setLocked] = useState(false);
  const [scheme, setScheme] = useState<Scheme>('system');
  const [accent, setAccent] = useState('#007AFF');
  const [level, setLevel] = useState(36);
  const [date, setDate] = useState(() => new Date());
  const [sheet, setSheet] = useState(false);
  const [menuPick, setMenuPick] = useState('—');
  const [contextPick, setContextPick] = useState('—');
  const [cardId, setCardId] = useState(CARDS[0].id);
  const [notesOpen, setNotesOpen] = useState(false);
  const spark = useNativeState(0);

  if (Platform.OS !== 'ios') {
    return (
      <UniversalHost style={{ flex: 1 }}>
        <Column spacing={12} style={{ padding: 20 }}>
          <UniversalText textStyle={{ fontSize: 17, fontWeight: '600' }}>UX Showcase</UniversalText>
          <UniversalText textStyle={{ fontSize: 15 }}>SwiftUI · otwórz na iOS</UniversalText>
          <SankeyDemo accent={accent} embedded />
        </Column>
      </UniversalHost>
    );
  }

  const lock = disabled(locked);
  const accentTint = tint(accent);
  const rounded = Math.round(level);
  const activeCard = CARDS.find((card) => card.id === cardId) ?? CARDS[0];

  return (
    <Host
      style={{ flex: 1 }}
      useViewportSizeMeasurement
      seedColor={accent}
      colorScheme={scheme === 'system' ? undefined : scheme}>
      <Form>
        <Section title="Przyciski i akcje">
          <VStack spacing={10}>
            <Button
              label="Button · automatic"
              onPress={() => spark.set(spark.get() + 1)}
              modifiers={[lock]}
            />
            <Button
              label="Button · bordered"
              systemImage="paperplane.fill"
              modifiers={[buttonStyle('bordered'), accentTint, lock]}
            />
            <Button
              label="Button · borderedProminent"
              systemImage="sparkles"
              onPress={() => spark.set(spark.get() + 1)}
              modifiers={[
                buttonStyle('borderedProminent'),
                accentTint,
                lock,
                symbolEffect({ effect: 'bounce', direction: 'up' }, { value: spark }),
              ]}
            />
            <Button
              label="Button · plain"
              systemImage="trash"
              role="destructive"
              modifiers={[buttonStyle('plain'), foregroundStyle('#FF3B30'), lock]}
            />
          </VStack>
          <Label title="Label · sparkles" systemImage="sparkles" modifiers={[foregroundStyle(accent)]} />
          <Label title="Label · paperplane.fill" systemImage="paperplane.fill" />
          <Label title="Label · trash" systemImage="trash" modifiers={[foregroundStyle('#FF3B30')]} />
          <LabeledContent label="Image · sparkles">
            <Image
              systemName="sparkles"
              size={22}
              color={accent}
              modifiers={[symbolEffect({ effect: 'bounce', direction: 'up' }, { value: spark })]}
            />
          </LabeledContent>
          <LabeledContent label="Image · paperplane.fill">
            <Image systemName="paperplane.fill" size={22} color={accent} />
          </LabeledContent>
          <LabeledContent label="Image · trash">
            <Image systemName="trash" size={22} color="#FF3B30" />
          </LabeledContent>
          <Alert title="Alert">
            <Alert.Trigger>
              <Button
                label="Alert"
                systemImage="exclamationmark.triangle"
                modifiers={[buttonStyle('bordered'), lock]}
              />
            </Alert.Trigger>
            <Alert.Message>
              <Text>Alert</Text>
            </Alert.Message>
            <Alert.Actions>
              <Button label="Anuluj" role="cancel" />
              <Button label="OK" />
            </Alert.Actions>
          </Alert>
          <ConfirmationDialog title="ConfirmationDialog" titleVisibility="visible">
            <ConfirmationDialog.Trigger>
              <Button
                label="ConfirmationDialog"
                systemImage="trash"
                role="destructive"
                modifiers={[buttonStyle('bordered'), lock]}
              />
            </ConfirmationDialog.Trigger>
            <ConfirmationDialog.Message>
              <Text>Usunąć ten element?</Text>
            </ConfirmationDialog.Message>
            <ConfirmationDialog.Actions>
              <Button label="Usuń" role="destructive" />
              <Button label="Anuluj" role="cancel" />
            </ConfirmationDialog.Actions>
          </ConfirmationDialog>
        </Section>

        <Section title="Karty">
          <CardRail
            items={CARDS}
            selectedId={cardId}
            onSelect={setCardId}
            accent={accent}
            locked={locked}
          />
          <LabeledContent label="CardRail">
            <Text>{`${activeCard.title} · ${activeCard.meta}`}</Text>
          </LabeledContent>
        </Section>

        <Section title="Wybór">
          <Toggle
            label="Toggle"
            systemImage={locked ? 'lock.fill' : 'lock.open'}
            isOn={locked}
            onIsOnChange={setLocked}
          />
          <Picker
            label="Picker · segmented"
            selection={scheme}
            onSelectionChange={(value) => {
              if (value === 'system' || value === 'light' || value === 'dark') setScheme(value);
            }}
            modifiers={[pickerStyle('segmented'), lock]}>
            <Text modifiers={[tag('system')]}>System</Text>
            <Text modifiers={[tag('light')]}>Jasny</Text>
            <Text modifiers={[tag('dark')]}>Ciemny</Text>
          </Picker>
          <ColorPicker
            label="ColorPicker"
            selection={accent}
            supportsOpacity={false}
            onSelectionChange={setAccent}
            modifiers={[lock]}
          />
          <DatePicker
            title="DatePicker · compact"
            selection={date}
            displayedComponents={['date']}
            onDateChange={setDate}
            modifiers={[datePickerStyle('compact'), lock]}
          />
        </Section>

        <Section title="Wartości">
          <Slider
            value={level}
            min={0}
            max={100}
            step={1}
            onValueChange={setLevel}
            modifiers={[accentTint, lock]}
          />
          <LabeledContent label="Slider">
            <Text
              modifiers={[
                monospacedDigit(),
                contentTransition('numericText'),
                font({ textStyle: 'body', weight: 'semibold' }),
                foregroundStyle(accent),
              ]}>
              {String(rounded)}
            </Text>
          </LabeledContent>
          <TextField
            placeholder="TextField"
            modifiers={[keyboardType('default'), submitLabel('done'), textContentType('name'), lock]}
          />
          <SecureField
            placeholder="SecureField"
            modifiers={[submitLabel('done'), textContentType('password'), lock]}
          />
        </Section>

        <Section title="Postęp">
          <ProgressView value={level / 100} modifiers={[progressViewStyle('linear'), accentTint]}>
            <Text>ProgressView · linear</Text>
          </ProgressView>
          <Gauge
            value={level}
            min={0}
            max={100}
            currentValueLabel={<Text modifiers={[monospacedDigit()]}>{String(rounded)}</Text>}
            minimumValueLabel={<Text>0</Text>}
            maximumValueLabel={<Text>100</Text>}
            modifiers={[gaugeStyle('circular'), accentTint]}>
            <Text>Gauge</Text>
          </Gauge>
          <ProgressView modifiers={[progressViewStyle('circular')]}>
            <Text>ProgressView</Text>
          </ProgressView>
        </Section>

        <Section title="Warstwy">
          <DisclosureGroup label="DisclosureGroup" isExpanded={notesOpen} onIsExpandedChange={setNotesOpen}>
            <LabeledContent label="Form">
              <Text>@expo/ui/swift-ui</Text>
            </LabeledContent>
            <LabeledContent label="CardRail">
              <Text>ScrollView · LazyHStack</Text>
            </LabeledContent>
            <LabeledContent label="SankeyChart">
              <Text>panelui</Text>
            </LabeledContent>
          </DisclosureGroup>
          <Menu label="Menu" systemImage="ellipsis.circle">
            <Button
              label="Udostępnij"
              systemImage="square.and.arrow.up"
              onPress={() => setMenuPick('Udostępnij')}
            />
            <Button label="Przenieś" systemImage="folder" onPress={() => setMenuPick('Przenieś')} />
            <Divider />
            <Button
              label="Usuń"
              role="destructive"
              systemImage="trash"
              onPress={() => setMenuPick('Usuń')}
            />
          </Menu>
          <LabeledContent label="Menu">
            <Text>{menuPick}</Text>
          </LabeledContent>
          <ContextMenu>
            <ContextMenu.Trigger>
              <Label title="ContextMenu" systemImage="hand.tap" />
            </ContextMenu.Trigger>
            <ContextMenu.Items>
              <Button label="Kopiuj" systemImage="doc.on.doc" onPress={() => setContextPick('Kopiuj')} />
              <Button label="Ulubione" systemImage="star" onPress={() => setContextPick('Ulubione')} />
              <Button
                label="Usuń"
                role="destructive"
                systemImage="trash"
                onPress={() => setContextPick('Usuń')}
              />
            </ContextMenu.Items>
          </ContextMenu>
          <LabeledContent label="ContextMenu">
            <Text>{contextPick}</Text>
          </LabeledContent>
          <BottomSheet
            isPresented={sheet}
            onIsPresentedChange={setSheet}
            anchor={
              <Button
                label="BottomSheet"
                systemImage="rectangle.bottomhalf.inset.filled"
                onPress={() => setSheet(true)}
                modifiers={[buttonStyle('borderedProminent'), accentTint, lock]}
              />
            }>
            <Group
              modifiers={[presentationDetents(['medium', 'large']), presentationDragIndicator('visible')]}>
              <VStack spacing={12}>
                <Text modifiers={[font({ textStyle: 'title2', weight: 'bold' })]}>BottomSheet</Text>
                <LabeledContent label="presentationDetents">
                  <Text>medium · large</Text>
                </LabeledContent>
                <Button label="Zamknij" modifiers={[buttonStyle('bordered')]} onPress={() => setSheet(false)} />
              </VStack>
            </Group>
          </BottomSheet>
        </Section>

        <Section title="Wykres">
          <Button
            label="SankeyChart"
            systemImage="chart.bar.doc.horizontal"
            onPress={() =>
              router.push({
                pathname: '/(tabs)/(ux)/sankey',
                params: { accent },
              } as Href)
            }
            modifiers={[buttonStyle('borderedProminent'), accentTint, lock]}
          />
        </Section>
      </Form>
    </Host>
  );
}
