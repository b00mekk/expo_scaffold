import { useState } from 'react';
import { ScrollView, useColorScheme, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  SankeyChart,
  type SankeyLink,
  type SankeyNode,
} from '@/components/ui/sankey-chart';

const NODES: SankeyNode[] = [
  { id: 'search', label: 'Szukajka' },
  { id: 'social', label: 'Social' },
  { id: 'direct', label: 'Direct' },
  { id: 'signup', label: 'Rejestracja' },
  { id: 'browse', label: 'Przeglądanie' },
  { id: 'left', label: 'Odejście' },
];

const LINKS: SankeyLink[] = [
  { source: 'search', target: 'signup', value: 5200 },
  { source: 'search', target: 'browse', value: 12400 },
  { source: 'social', target: 'browse', value: 8100 },
  { source: 'social', target: 'left', value: 9600 },
  { source: 'direct', target: 'signup', value: 3100 },
  { source: 'direct', target: 'left', value: 2800 },
];

const TOTAL = LINKS.reduce((sum, link) => sum + link.value, 0);

function formatCount(value: number) {
  return value.toLocaleString('pl-PL');
}

type SankeyDemoProps = {
  accent?: string;
  embedded?: boolean;
};

export function SankeyDemo({ accent = '#007AFF', embedded = false }: SankeyDemoProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const { width: windowWidth } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const dark = useColorScheme() === 'dark';

  const pagePad = embedded ? 0 : 20;
  const cardPad = embedded ? 0 : 16;
  const cardWidth = Math.max(280, windowWidth - pagePad * 2);
  const plotWidth = Math.max(240, cardWidth - cardPad * 2);

  const chart = (
    <View
      style={{
        width: cardWidth,
        alignSelf: 'center',
        borderRadius: embedded ? 0 : 16,
        backgroundColor: dark ? '#1C1C1E' : '#FFFFFF',
        paddingHorizontal: cardPad,
        paddingTop: embedded ? 0 : 16,
        paddingBottom: embedded ? 0 : 12,
        overflow: 'hidden',
      }}>
      <SankeyChart
        nodes={NODES}
        links={LINKS}
        orientation="vertical"
        color={accent}
        nodeWidth={12}
        nodePadding={20}
        curve={0.5}
        align="justify"
        iterations={10}
        activeId={activeId}
        onActiveIdChange={setActiveId}
        style={{ width: plotWidth }}
        className="w-full">
        <SankeyChart.Header title="Sesje" value={formatCount(TOTAL)} caption="źródło → wynik" />
        <SankeyChart.Links />
        <SankeyChart.Nodes />
        <SankeyChart.Labels
          minHeight={16}
          showValue
          formatValue={(value) => formatCount(value)}
        />
        <SankeyChart.Tooltip />
        <SankeyChart.Breakdown maxRows={6} onSelectNode={setActiveId} />
      </SankeyChart>
    </View>
  );

  if (embedded) {
    return chart;
  }

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: dark ? '#000000' : '#F2F2F7' }}
      contentContainerStyle={{
        paddingHorizontal: pagePad,
        paddingTop: 12,
        paddingBottom: insets.bottom + 32,
      }}
      contentInsetAdjustmentBehavior="automatic"
      showsVerticalScrollIndicator={false}>
      {chart}
    </ScrollView>
  );
}
