import { useLocalSearchParams } from 'expo-router';
import { SankeyDemo } from '../../../ux/sankey-demo';

export default function SankeyScreen() {
  const { accent } = useLocalSearchParams<{ accent?: string }>();
  const color = typeof accent === 'string' && accent.startsWith('#') ? accent : '#007AFF';

  return <SankeyDemo accent={color} />;
}
