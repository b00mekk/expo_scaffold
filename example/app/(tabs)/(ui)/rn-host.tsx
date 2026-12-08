import { Column, Host, RNHostView, Text } from '@expo/ui';
import { Text as RNText, View } from 'react-native';
import { useExampleTheme } from '../../../lib/theme';

export default function RnHostDemo() {
  const t = useExampleTheme();

  return (
    <Host style={{ flex: 1 }}>
      <Column spacing={12} style={{ padding: 16 }}>
        <Text textStyle={{ color: t.muted, fontSize: 15 }}>
          RNHostView wpuszcza klasyczny React Native do drzewa Expo UI.
        </Text>
        <RNHostView matchContents>
          <View
            style={{
              padding: 14,
              borderRadius: 14,
              backgroundColor: t.fill,
              borderWidth: 1,
              borderColor: t.cardBorder,
            }}>
            <RNText style={{ color: t.ink, fontSize: 16 }}>
              To View + Text z react-native
            </RNText>
          </View>
        </RNHostView>
      </Column>
    </Host>
  );
}
