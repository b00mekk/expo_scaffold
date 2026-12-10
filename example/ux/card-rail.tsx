import { useCallback, useState } from 'react';
import {
  Image,
  LazyHStack,
  ScrollView,
  Text,
  VStack,
} from '@expo/ui/swift-ui';
import {
  background,
  clipped,
  defaultScrollAnchor,
  defaultScrollAnchorForRole,
  disabled,
  font,
  foregroundStyle,
  lineLimit,
  truncationMode,
  frame,
  onLongPressGesture,
  onTapGesture,
  padding,
  scaleEffect,
  scrollClipDisabled,
  scrollIndicators,
  shapes,
  useScrollGeometryChange,
  zIndex,
} from '@expo/ui/swift-ui/modifiers';

/** Jedna karta w `CardRail`. */
export type CardRailItem = {
  id: string;
  title: string;
  meta: string;
  symbol:
    | 'sun.max.fill'
    | 'bolt.fill'
    | 'flame.fill'
    | 'leaf.fill'
    | 'moon.stars.fill'
    | 'heart.fill'
    | 'doc.fill'
    | 'photo.fill'
    | 'plus';
  tone: string;
};

export type CardRailProps = {
  items: readonly CardRailItem[];
  /** Id aktywnej karty. */
  selectedId: string;
  onSelect: (id: string) => void;
  onLongPress?: (id: string) => void;
  /** Kolor ikony aktywnej karty. */
  accent?: string;
  /** Blokuje wybór (np. Toggle w showcase). */
  locked?: boolean;
  /** Wysokość toru. */
  height?: number;
  /** Szerokość jednej karty. */
  cardWidth?: number;
};

const GAP = 14;
const CARD_HEIGHT = 112;
/** Skala karty dokładnie na środku viewportu. Sąsiedzi zostają przy 1. */
const CENTER_SCALE = 1.07;

function scaleFor(index: number, cardWidth: number, offsetX: number, viewport: number) {
  if (viewport <= 0) return 1;
  const stride = cardWidth + GAP;
  const cardCenter = index * stride + cardWidth / 2;
  const focus = offsetX + viewport / 2;
  const t = Math.min(1, Math.abs(cardCenter - focus) / stride);
  const eased = t * t * (3 - 2 * t);
  const wanted = 1 + (1 - eased) * (CENTER_SCALE - 1);
  const half = cardWidth / 2;
  const room = Math.min(cardCenter - offsetX, offsetX + viewport - cardCenter) - 1;
  const fit = room / half;
  if (!Number.isFinite(fit) || fit <= 1) return 1;
  return Math.min(wanted, fit);
}

/**
 * CardRail — poziomy rząd kart.
 *
 * `ScrollView` + `LazyHStack`. Start od pierwszej karty (leading).
 * Karta mijająca środek viewportu jest lekko większa; skala idzie ze scrollem.
 * Użycie: `import { CardRail } from '@/example/ux/card-rail'`.
 */
export function CardRail({
  items,
  selectedId,
  onSelect,
  onLongPress,
  accent = '#007AFF',
  locked = false,
  height = 148,
  cardWidth = 168,
}: CardRailProps) {
  const [scroll, setScroll] = useState({ x: 0, width: 0 });
  const geometry = useScrollGeometryChange((g) => {
    setScroll((prev) => {
      if (Math.abs(prev.x - g.contentOffsetX) < 0.4 && prev.width === g.containerWidth) return prev;
      return { x: g.contentOffsetX, width: g.containerWidth };
    });
  });

  const renderCard = useCallback(
    ({ item, index }: { item: CardRailItem; index: number }) => {
      const active = item.id === selectedId;
      const scale = scaleFor(index, cardWidth, scroll.x, scroll.width);
      return (
        <VStack
          spacing={8}
          alignment={item.symbol === 'plus' ? 'center' : 'leading'}
          modifiers={[
            padding({ horizontal: 14, vertical: 12 }),
            frame({
              width: cardWidth,
              height: CARD_HEIGHT,
              alignment: item.symbol === 'plus' ? 'center' : 'leading',
            }),
            background(
              item.tone,
              shapes.roundedRectangle({ cornerRadius: 16, roundedCornerStyle: 'continuous' })
            ),
            scaleEffect(scale),
            zIndex(scale > 1.02 ? 1 : 0),
            onTapGesture(() => {
              if (!locked) onSelect(item.id);
            }),
            ...(onLongPress
              ? [
                  onLongPressGesture(() => {
                    if (!locked) onLongPress(item.id);
                  }),
                ]
              : []),
            disabled(locked),
          ]}>
          {item.symbol === 'plus' ? null : (
            <Image systemName={item.symbol} size={22} color={active ? accent : '#000000'} />
          )}
          <Text
            modifiers={[
              font({
                textStyle: item.symbol === 'plus' ? 'title' : 'headline',
                weight: 'semibold',
              }),
              lineLimit(item.symbol === 'plus' ? 1 : 2),
              truncationMode('tail'),
            ]}>
            {item.title}
          </Text>
          {item.meta.trim() ? (
            <Text modifiers={[font({ textStyle: 'footnote' }), foregroundStyle('#3C3C43')]}>{item.meta}</Text>
          ) : null}
        </VStack>
      );
    },
    [accent, cardWidth, locked, onLongPress, onSelect, scroll.width, scroll.x, selectedId]
  );

  return (
    <ScrollView
      axes="horizontal"
      showsIndicators={false}
      modifiers={[
        frame({ height, alignment: 'leading' }),
        frame({ maxWidth: 10000, alignment: 'leading' }),
        defaultScrollAnchor('leading'),
        defaultScrollAnchorForRole('leading', 'initialOffset'),
        defaultScrollAnchorForRole('leading', 'sizeChanges'),
        scrollIndicators('never', 'horizontal'),
        scrollClipDisabled(true),
        clipped(false),
        ...(geometry ? [geometry] : []),
      ]}>
      <LazyHStack spacing={GAP} alignment="center">
        <LazyHStack.ForEach data={items} keyExtractor={(item) => item.id} recycling={false}>
          {renderCard}
        </LazyHStack.ForEach>
      </LazyHStack>
    </ScrollView>
  );
}
