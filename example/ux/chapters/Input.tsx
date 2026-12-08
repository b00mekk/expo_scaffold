import { useMemo, useState } from 'react';
import { Button, Column, Host, Row, ScrollView, Text, TextInput } from '@expo/ui';
import { haptics } from '../../lib/haptics';
import { useExampleTheme } from '../../lib/theme';

const CARDS = ['Spokojny start', 'Jasny następny krok', 'Czyste zakończenie'];

export function InputChapter() {
  const t = useExampleTheme();
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [place, setPlace] = useState('');
  const [when, setWhen] = useState('');
  const [who, setWho] = useState('');
  const [amount, setAmount] = useState('');
  const [sent, setSent] = useState(false);
  const [card, setCard] = useState(0);

  const amountValid = useMemo(() => {
    const n = Number(amount.replace(',', '.'));
    return amount.length > 0 && !Number.isNaN(n) && n > 0 && n <= 10000;
  }, [amount]);

  const amountHint = !amount
    ? 'Wpisz kwotę'
    : amountValid
      ? 'Możesz wysłać'
      : 'Użyj liczby z zakresu 1–10 000';

  const canNext =
    (step === 0 && place.trim().length > 1) ||
    (step === 1 && when.trim().length > 1) ||
    (step === 2 && who.trim().length > 0);

  return (
    <Host style={{ flex: 1 }}>
      <ScrollView>
        <Column spacing={16} style={{ padding: 20 }}>
          <Text textStyle={{ color: t.muted, fontSize: 15 }}>
            Formularz nie powinien pytać o wszystko naraz. Prowadzi, sprawdza i puszcza dalej.
          </Text>

          <Text textStyle={{ color: t.ink, fontSize: 15, fontWeight: '700' }}>Krok po kroku</Text>
          <Text textStyle={{ color: t.muted, fontSize: 13 }}>
            Jedno pytanie na ekran. Wiesz, gdzie jesteś i co zostaje.
          </Text>

          {done ? (
            <Column spacing={10}>
              <Text textStyle={{ color: t.ink, fontSize: 18, fontWeight: '700' }}>Gotowe</Text>
              <Text textStyle={{ color: t.muted, fontSize: 14 }}>{`${place} · ${when} · ${who}`}</Text>
              <Button
                label="Zacznij od nowa"
                variant="outlined"
                onPress={() => {
                  setDone(false);
                  setStep(0);
                  setPlace('');
                  setWhen('');
                  setWho('');
                  haptics.light();
                }}
              />
            </Column>
          ) : (
            <Column spacing={10}>
              <Text textStyle={{ color: t.muted, fontSize: 13, fontWeight: '600' }}>
                {`Krok ${step + 1} z 3`}
              </Text>
              {step === 0 ? (
                <TextInput
                  placeholder="Gdzie?"
                  defaultValue={place}
                  onChangeText={setPlace}
                  style={{ width: '100%' }}
                />
              ) : null}
              {step === 1 ? (
                <TextInput
                  placeholder="Kiedy?"
                  defaultValue={when}
                  onChangeText={setWhen}
                  style={{ width: '100%' }}
                />
              ) : null}
              {step === 2 ? (
                <TextInput
                  placeholder="Dla kogo?"
                  defaultValue={who}
                  onChangeText={setWho}
                  style={{ width: '100%' }}
                />
              ) : null}
              <Button
                label={step === 2 ? 'Zakończ' : 'Dalej'}
                disabled={!canNext}
                onPress={() => {
                  if (step < 2) {
                    setStep((s) => s + 1);
                    haptics.medium();
                  } else {
                    setDone(true);
                    haptics.success();
                  }
                }}
              />
              {step > 0 ? (
                <Button
                  label="Wstecz"
                  variant="text"
                  onPress={() => {
                    haptics.light();
                    setStep((s) => Math.max(0, s - 1));
                  }}
                />
              ) : null}
            </Column>
          )}

          <Text textStyle={{ color: t.ink, fontSize: 15, fontWeight: '700' }}>
            Walidacja przy polu
          </Text>
          <Text textStyle={{ color: t.muted, fontSize: 13 }}>
            Przycisk ożywa dopiero, gdy wartość ma sens. Błąd widać od razu.
          </Text>
          <TextInput
            placeholder="Kwota"
            keyboardType="decimal-pad"
            defaultValue={amount}
            onChangeText={(v) => {
              setAmount(v);
              setSent(false);
              haptics.select();
            }}
            style={{ width: '100%' }}
          />
          <Text
            textStyle={{
              color: sent ? t.success : amountValid ? t.success : t.muted,
              fontSize: 13,
            }}>
            {sent ? 'Wysłano' : amountHint}
          </Text>
          <Button
            label="Wyślij"
            disabled={!amountValid}
            onPress={() => {
              setSent(true);
              haptics.success();
            }}
          />

          <Text textStyle={{ color: t.ink, fontSize: 15, fontWeight: '700' }}>
            Przewijanie treści
          </Text>
          <Text textStyle={{ color: t.muted, fontSize: 13 }}>
            Aktywna karta jest wyraźniejsza. Przewijasz w poziomie — jedna myśl na raz.
          </Text>
          <ScrollView direction="horizontal" showsIndicators={false}>
            <Row spacing={10}>
              {CARDS.map((title, index) => (
                <Button
                  key={title}
                  label={title}
                  variant={index === card ? 'filled' : 'outlined'}
                  onPress={() => {
                    setCard(index);
                    haptics.select();
                  }}
                />
              ))}
            </Row>
          </ScrollView>
          <Text textStyle={{ color: t.muted, fontSize: 13 }}>{`Aktywna: ${CARDS[card]}`}</Text>
        </Column>
      </ScrollView>
    </Host>
  );
}
