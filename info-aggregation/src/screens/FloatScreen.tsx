import React, {useState} from 'react';
import {FlatList, StyleSheet, Text, View} from 'react-native';
import {Header} from '../components/Header';
import {FloatTabBar} from '../components/FloatTabBar';
import {MiniPlayer} from '../components/MiniPlayer';
import {CURRENT_TRACK, FEED, FLOAT_TABS, FeedItem} from '../data';
import {FLOAT_BAR_BOTTOM, FLOAT_BAR_GAP, palette} from '../theme';
import {ScreenProps} from '../types';

const CARD_TINTS = ['#DCEBFF', '#E3F1DC', '#FFF0D9', '#FBE0E6'];

function FeedCard({item, index}: {item: FeedItem; index: number}) {
  return (
    <View style={styles.card} testID={`feed-${item.id}`}>
      <View style={[styles.cardCover, {backgroundColor: CARD_TINTS[index % CARD_TINTS.length]}]} />
      <Text style={styles.cardTitle} numberOfLines={1}>
        {item.title}
      </Text>
      <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
    </View>
  );
}

export function FloatScreen({onBack}: ScreenProps) {
  const [tab, setTab] = useState('home');
  const [playing, setPlaying] = useState(false);
  const data = tab === 'home' ? FEED : FEED.filter(item => item.section === tab);

  return (
    <View style={styles.root} testID="float">
      <Header title="悬浮页签" onBack={onBack} testID="float-header" />
      <FlatList
        testID="float-list"
        data={data}
        keyExtractor={item => item.id}
        renderItem={({item, index}) => <FeedCard item={item} index={index} />}
        contentContainerStyle={styles.listContent}
      />
      <View pointerEvents="box-none" style={styles.overlay}>
        <MiniPlayer
          compact
          track={CURRENT_TRACK}
          playing={playing}
          onTogglePlay={() => setPlaying(value => !value)}
          testID="float-minibar"
        />
        <FloatTabBar
          items={FLOAT_TABS}
          active={tab}
          onChange={setTab}
          style={styles.tabs}
          testID="float-tabbar"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: palette.page,
  },
  listContent: {
    padding: 12,
    paddingBottom: FLOAT_BAR_BOTTOM + 56 + FLOAT_BAR_GAP + 48 + 24,
  },
  card: {
    marginBottom: 12,
    padding: 12,
    borderRadius: 12,
    backgroundColor: palette.card,
  },
  cardCover: {
    height: 120,
    borderRadius: 8,
  },
  cardTitle: {
    marginTop: 10,
    fontSize: 16,
    color: palette.textPrimary,
  },
  cardSubtitle: {
    marginTop: 4,
    fontSize: 12,
    color: palette.textSecondary,
  },
  overlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: FLOAT_BAR_BOTTOM,
    alignItems: 'center',
  },
  tabs: {
    marginTop: FLOAT_BAR_GAP,
  },
});
