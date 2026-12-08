import { useState } from 'react';
import { Button, Column, Host, ScrollView, Switch, Text } from '@expo/ui';
import { haptics } from '../../lib/haptics';
import { useExampleTheme } from '../../lib/theme';

type NoticeKind = 'success' | 'error' | 'info' | null;

export function ResponseChapter() {
  const t = useExampleTheme();
  const [loading, setLoading] = useState(false);
  const [liked, setLiked] = useState(false);
  const [simulateError, setSimulateError] = useState(false);
  const [notice, setNotice] = useState<{ kind: NoticeKind; message: string }>({
    kind: null,
    message: '',
  });

  const showNotice = (kind: Exclude<NoticeKind, null>, message: string) => {
    setNotice({ kind, message });
    if (kind === 'success') haptics.success();
    else if (kind === 'error') haptics.error();
    else haptics.light();
  };

  const onVote = async () => {
    const previous = liked;
    setLiked(!previous);
    haptics.medium();

    if (simulateError) {
      await new Promise((r) => setTimeout(r, 650));
      setLiked(previous);
      showNotice('error', 'Nie udało się zapisać — przywrócono poprzedni stan');
    } else {
      showNotice('success', previous ? 'Cofnięto polubienie' : 'Polubiono');
    }
  };

  return (
    <Host style={{ flex: 1 }}>
      <ScrollView>
        <Column spacing={16} style={{ padding: 20 }}>
          <Text textStyle={{ color: t.muted, fontSize: 15 }}>
            Dobra odpowiedź systemu jest szybka albo uczciwie mówi, że czeka. Nigdy nie zostawia
            ciszy.
          </Text>

          <Text textStyle={{ color: t.ink, fontSize: 15, fontWeight: '700' }}>
            Stan zamiast pustki
          </Text>
          <Text textStyle={{ color: t.muted, fontSize: 13 }}>
            Wiesz, że coś się ładuje — i jak będzie wyglądać, gdy wróci treść.
          </Text>
          <Switch
            label="Symuluj ładowanie"
            value={loading}
            onValueChange={(v) => {
              setLoading(v);
              haptics.select();
            }}
          />
          {loading ? (
            <Column spacing={8}>
              <Text textStyle={{ color: t.muted, fontSize: 15 }}>Ładowanie treści…</Text>
              <Text textStyle={{ color: t.muted, fontSize: 15 }}>Przygotowuję wiersze…</Text>
              <Text textStyle={{ color: t.muted, fontSize: 15 }}>Jeszcze chwilę…</Text>
            </Column>
          ) : (
            <Column spacing={6}>
              <Text textStyle={{ color: t.ink, fontSize: 16, fontWeight: '700' }}>Gotowa treść</Text>
              <Text textStyle={{ color: t.muted, fontSize: 14 }}>
                Włącz przełącznik powyżej, żeby zobaczyć stan oczekiwania.
              </Text>
            </Column>
          )}

          <Text textStyle={{ color: t.ink, fontSize: 15, fontWeight: '700' }}>
            Natychmiastowa reakcja
          </Text>
          <Text textStyle={{ color: t.muted, fontSize: 13 }}>
            UI reaguje od razu. Jeśli zapis się nie uda — płynnie wraca i mówi dlaczego.
          </Text>
          <Switch
            label="Symuluj błąd zapisu"
            value={simulateError}
            onValueChange={(v) => {
              setSimulateError(v);
              haptics.select();
            }}
          />
          <Button
            label={liked ? 'Polubione' : 'Lubię to'}
            variant={liked ? 'filled' : 'outlined'}
            onPress={onVote}
          />

          <Text textStyle={{ color: t.ink, fontSize: 15, fontWeight: '700' }}>Krótki komunikat</Text>
          <Text textStyle={{ color: t.muted, fontSize: 13 }}>
            Potwierdzenie nie blokuje dalszej pracy — widać je tuż pod akcją.
          </Text>
          <Button label="Pokaż sukces" onPress={() => showNotice('success', 'Zapisano')} />
          <Button
            label="Pokaż błąd"
            variant="outlined"
            onPress={() => showNotice('error', 'Sprawdź połączenie i spróbuj ponownie')}
          />
          <Button
            label="Pokaż info"
            variant="text"
            onPress={() => showNotice('info', 'Zmiany są tylko na tym urządzeniu')}
          />
          {notice.kind ? (
            <Text
              textStyle={{
                color:
                  notice.kind === 'success'
                    ? t.success
                    : notice.kind === 'error'
                      ? t.danger
                      : t.accent,
                fontSize: 15,
                fontWeight: '700',
              }}>
              {notice.message}
            </Text>
          ) : null}
        </Column>
      </ScrollView>
    </Host>
  );
}
