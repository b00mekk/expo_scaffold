import { useRef, useState } from 'react';
import { Button, Column, Host, RNHostView, Row, ScrollView, Slider, Text } from '@expo/ui';
import { MenuView } from '@expo/ui/community/menu';
import { Text as RNText, View } from 'react-native';
import { haptics } from '../../lib/haptics';
import { useExampleTheme } from '../../lib/theme';

const ITEMS = [
  { id: '1', title: 'Potwierdzenie rezerwacji', preview: 'Dzisiaj · 18:30' },
  { id: '2', title: 'Przypomnienie o płatności', preview: 'Jutro · 09:00' },
  { id: '3', title: 'Nowa wiadomość', preview: '2 min temu' },
];

export function TouchChapter() {
  const t = useExampleTheme();
  const [selected, setSelected] = useState<string | null>(null);
  const [menuAction, setMenuAction] = useState<string | null>(null);
  const [amount, setAmount] = useState(180);
  const lastTick = useRef(180);

  return (
    <Host style={{ flex: 1 }}>
      <ScrollView>
        <Column spacing={16} style={{ padding: 20 }}>
          <Text textStyle={{ color: t.muted, fontSize: 15 }}>
            Gest ma być oczywisty i odwracalny. Haptyka potwierdza, że system Cię usłyszał.
          </Text>

          <Text textStyle={{ color: t.ink, fontSize: 15, fontWeight: '700' }}>
            Szybkie akcje wiersza
          </Text>
          <Text textStyle={{ color: t.muted, fontSize: 13 }}>
            Akcje są przy wierszu — bez wchodzenia w detal. Potwierdzenie czuć od razu.
          </Text>
          {ITEMS.map((item) => (
            <Column key={item.id} spacing={6}>
              <Text textStyle={{ color: t.ink, fontSize: 16, fontWeight: '700' }}>{item.title}</Text>
              <Text textStyle={{ color: t.muted, fontSize: 13 }}>{item.preview}</Text>
              <Row spacing={8}>
                <Button
                  label="Otwórz"
                  variant="outlined"
                  onPress={() => {
                    setSelected(item.title);
                    haptics.select();
                  }}
                />
                <Button
                  label="Usuń"
                  variant="text"
                  onPress={() => {
                    setSelected(item.title);
                    haptics.warning();
                  }}
                />
              </Row>
            </Column>
          ))}
          {selected ? (
            <Text textStyle={{ color: t.muted, fontSize: 13 }}>{`Ostatnio: ${selected}`}</Text>
          ) : null}

          <Text textStyle={{ color: t.ink, fontSize: 15, fontWeight: '700' }}>
            Menu po przytrzymaniu
          </Text>
          <Text textStyle={{ color: t.muted, fontSize: 13 }}>
            Rzadsze akcje zostają schowane, aż naprawdę ich potrzebujesz.
          </Text>
          <RNHostView matchContents>
            <MenuView
              title="Akcje"
              shouldOpenOnLongPress
              onOpenMenu={() => haptics.heavy()}
              onPressAction={({ nativeEvent }) => {
                setMenuAction(nativeEvent.event);
                haptics.select();
              }}
              actions={[
                { id: 'share', title: 'Udostępnij', image: 'square.and.arrow.up' },
                { id: 'move', title: 'Przenieś', image: 'folder' },
                {
                  id: 'delete',
                  title: 'Usuń',
                  image: 'trash',
                  attributes: { destructive: true },
                },
              ]}>
              <View
                style={{
                  backgroundColor: t.card,
                  borderRadius: 16,
                  borderWidth: 1,
                  borderColor: t.cardBorder,
                  padding: 16,
                  minHeight: 72,
                  justifyContent: 'center',
                }}>
                <RNText style={{ color: t.ink, fontSize: 16, fontWeight: '700' }}>
                  Przytrzymaj tę kartę
                </RNText>
                <RNText style={{ color: t.muted, fontSize: 13, marginTop: 4 }}>
                  Pojawi się natywne menu.
                </RNText>
              </View>
            </MenuView>
          </RNHostView>
          {menuAction ? (
            <Text textStyle={{ color: t.muted, fontSize: 13 }}>{`Wybrano: ${menuAction}`}</Text>
          ) : null}

          <Text textStyle={{ color: t.ink, fontSize: 15, fontWeight: '700' }}>
            Suwak z impulsem
          </Text>
          <Text textStyle={{ color: t.muted, fontSize: 13 }}>
            Każdy krok czuć w dłoni — łatwiej trafić w konkretną wartość.
          </Text>
          <Text textStyle={{ color: t.ink, fontSize: 28, fontWeight: '700' }}>
            {`${Math.round(amount)} zł`}
          </Text>
          <Slider
            value={amount}
            min={0}
            max={1000}
            step={10}
            onValueChange={(next) => {
              setAmount(next);
              if (Math.round(next) !== lastTick.current) {
                lastTick.current = Math.round(next);
                haptics.select();
              }
            }}
          />
        </Column>
      </ScrollView>
    </Host>
  );
}
