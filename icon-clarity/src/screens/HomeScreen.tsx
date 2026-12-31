import React from 'react';
import {Image, Pressable, StyleSheet, Text, useWindowDimensions, View} from 'react-native';
import {Page} from '../components/Page';
import {regions, tickets} from '../data';
import {colors} from '../theme';

export type Destination = 'guide' | 'wallet';

type Props = {onOpen: (page: Destination) => void; savedCount: number};

export function HomeScreen({onOpen, savedCount}: Props) {
  const wide = useWindowDimensions().width >= 680;
  return (
    <Page id="home" title="周末，去走走" subtitle="图标清晰度 Demo">
      <View style={[styles.cards, wide && styles.wide]}>
        {([
          {id: 'guide', title: '城市指南', cover: regions[0].cover,
            note: `${regions.length} 条路线  ·  收藏 ${savedCount} 条`},
          {id: 'wallet', title: '旅行票夹', cover: regions[3].cover,
            note: `${tickets.length} 张车票  ·  ${tickets.filter(t => !t.used).length} 张待使用`},
        ] as const).map(item => (
          <Pressable key={item.id} accessibilityRole="button" accessibilityLabel={item.title}
            testID={`home-${item.id}`} onPress={() => onOpen(item.id)}
            style={({pressed}) => [styles.card, wide && styles.column, pressed && styles.down]}>
            <View style={styles.art}>
              <Image source={item.cover} style={styles.image} resizeMode="cover"
                testID={`home-${item.id}-image`} accessible={false} />
            </View>
            <View style={styles.foot}>
              <View style={styles.copy}>
                <Text style={styles.title}>{item.title}</Text>
                <Text testID={`home-${item.id}-summary`} style={styles.summary}>{item.note}</Text>
              </View>
              <View style={styles.arrow}><Text style={styles.arrowText}>↗</Text></View>
            </View>
          </Pressable>
        ))}
      </View>
    </Page>
  );
}

const styles = StyleSheet.create({
  cards: {alignItems: 'center', gap: 18},
  wide: {flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'center'},
  card: {width: '100%', maxWidth: 400, borderRadius: 22, overflow: 'hidden', backgroundColor: colors.surface},
  column: {flex: 1},
  down: {opacity: 0.82},
  art: {width: '100%', aspectRatio: 2},
  image: {width: '100%', height: '100%'},
  foot: {paddingHorizontal: 19, paddingVertical: 16, flexDirection: 'row', alignItems: 'center'},
  copy: {flex: 1},
  title: {fontSize: 21, fontWeight: '700', color: colors.ink},
  summary: {fontSize: 14, color: colors.muted, marginTop: 5},
  arrow: {width: 40, height: 40, borderRadius: 20, backgroundColor: colors.mint, alignItems: 'center', justifyContent: 'center'},
  arrowText: {fontSize: 23, color: colors.brand, fontWeight: '600'},
});
