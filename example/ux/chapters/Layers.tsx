import { useMemo, useState } from 'react';
import {
  BottomSheet,
  Button,
  Column,
  Host,
  RNHostView,
  ScrollView,
  Text,
  TextInput,
} from '@expo/ui';
import { SegmentedControl } from '@expo/ui/community/segmented-control';
import { haptics } from '../../lib/haptics';
import { useExampleTheme } from '../../lib/theme';

const SEGMENTS = ['Dziś', 'Tydzień', 'Wszystko'] as const;
const RECENT = ['Poranna trasa', 'Spotkanie 14:00', 'Notatka z podróży'];

export function LayersChapter() {
  const t = useExampleTheme();
  const [sheet, setSheet] = useState(false);
  const [searchSheet, setSearchSheet] = useState(false);
  const [segment, setSegment] = useState(0);
  const [query, setQuery] = useState('');

  const filtered = useMemo(
    () => RECENT.filter((item) => item.toLowerCase().includes(query.toLowerCase())),
    [query]
  );

  return (
    <>
      <Host style={{ flex: 1 }}>
        <ScrollView>
          <Column spacing={16} style={{ padding: 20 }}>
            <Text textStyle={{ color: t.muted, fontSize: 15 }}>
              Warstwy pomagają skupić uwagę: najpierw kontekst, potem szczegóły. Jedna rzecz na raz.
            </Text>

            <Text textStyle={{ color: t.ink, fontSize: 15, fontWeight: '700' }}>Arkusz od dołu</Text>
            <Text textStyle={{ color: t.muted, fontSize: 13 }}>
              Dodatkowa decyzja bez opuszczania ekranu. Zamkniesz gestem albo przyciskiem.
            </Text>
            <Button
              label="Pokaż szczegóły"
              onPress={() => {
                setSheet(true);
                haptics.medium();
              }}
            />

            <Text textStyle={{ color: t.ink, fontSize: 15, fontWeight: '700' }}>Segmenty</Text>
            <Text textStyle={{ color: t.muted, fontSize: 13 }}>
              Przełączasz widok w tym samym miejscu — bez skakania po aplikacji.
            </Text>
            <RNHostView matchContents>
              <SegmentedControl
                values={[...SEGMENTS]}
                selectedIndex={segment}
                onChange={(e) => {
                  setSegment(e.nativeEvent.selectedSegmentIndex);
                  haptics.select();
                }}
                tintColor={t.accent}
                style={{ width: '100%' }}
              />
            </RNHostView>
            <Text textStyle={{ color: t.muted, fontSize: 14 }}>{`Widok: ${SEGMENTS[segment]}`}</Text>

            <Text textStyle={{ color: t.ink, fontSize: 15, fontWeight: '700' }}>Szukanie</Text>
            <Text textStyle={{ color: t.muted, fontSize: 13 }}>
              Zaczynasz od jednego gestu. Reszta pojawia się dopiero, gdy naprawdę szukasz.
            </Text>
            <Button
              label="Szukaj…"
              variant="outlined"
              onPress={() => {
                setSearchSheet(true);
                haptics.medium();
              }}
            />
          </Column>
        </ScrollView>
      </Host>

      <BottomSheet isPresented={sheet} onDismiss={() => setSheet(false)} snapPoints={['half', 'full']}>
        <Column spacing={12}>
          <Text textStyle={{ color: t.ink, fontSize: 20, fontWeight: '700' }}>Szczegóły</Text>
          <Text textStyle={{ color: t.muted, fontSize: 15 }}>
            To warstwa nad treścią. Przeciągnij w dół albo zamknij przyciskiem — wracasz dokładnie
            tam, gdzie byłeś.
          </Text>
          <Button
            label="Zamknij"
            variant="outlined"
            onPress={() => {
              setSheet(false);
              haptics.light();
            }}
          />
        </Column>
      </BottomSheet>

      <BottomSheet
        isPresented={searchSheet}
        onDismiss={() => {
          setSearchSheet(false);
          setQuery('');
        }}
        snapPoints={['full']}>
        <Column spacing={12}>
          <Text textStyle={{ color: t.ink, fontSize: 20, fontWeight: '700' }}>Szukaj</Text>
          <TextInput
            placeholder="Czego szukasz?"
            defaultValue={query}
            onChangeText={setQuery}
            style={{ width: '100%' }}
          />
          <Text textStyle={{ color: t.muted, fontSize: 13 }}>Ostatnie</Text>
          {filtered.map((item) => (
            <Button
              key={item}
              label={item}
              variant="outlined"
              onPress={() => {
                haptics.select();
                setSearchSheet(false);
              }}
            />
          ))}
          {filtered.length === 0 ? (
            <Text textStyle={{ color: t.muted, fontSize: 14 }}>
              Brak wyników — spróbuj innego hasła
            </Text>
          ) : null}
          <Button
            label="Anuluj"
            variant="text"
            onPress={() => {
              setSearchSheet(false);
              setQuery('');
              haptics.light();
            }}
          />
        </Column>
      </BottomSheet>
    </>
  );
}
