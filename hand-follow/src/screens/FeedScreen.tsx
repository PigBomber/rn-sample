import React, {useCallback, useMemo, useState} from 'react';
import {
  KeyboardAvoidingView,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {ComposeSheet} from '../components/ComposeSheet';
import {FeedCard} from '../components/FeedCard';
import {FloatingTabBar} from '../components/FloatingTabBar';
import {Header} from '../components/Header';
import {FEED_ITEMS} from '../data';
import {FAB_GAP, FAB_SIZE, FLOATING_EDGE, palette, TAB_BAR_HEIGHT} from '../theme';
import type {FeedItem, FeedTabKey, Published} from '../types';

// 悬浮按钮停在页签栏上方
const FAB_BOTTOM = TAB_BAR_HEIGHT + 12 + FAB_GAP;

type FeedScreenProps = {
  onBack: () => void;
};

export function FeedScreen({onBack}: FeedScreenProps) {
  const [tab, setTab] = useState<FeedTabKey>('home');
  const [published, setPublished] = useState<Published[]>([]);
  const [composing, setComposing] = useState(false);

  const items = useMemo(() => {
    // 「我的」里能看到全部已发布内容，其它页签只看发布时所在页签的
    const posted = published
      .filter(entry => tab === 'mine' || entry.tab === tab)
      .map(entry => entry.item);
    return [...posted, ...FEED_ITEMS[tab]];
  }, [published, tab]);

  const publish = useCallback(
    (text: string) => {
      const item: FeedItem = {
        id: `p${Date.now()}`,
        title: text,
        source: '我',
        tint: palette.tint,
      };
      setPublished(previous => [{tab, item}, ...previous]);
      setComposing(false);
    },
    [tab],
  );

  return (
    <KeyboardAvoidingView style={styles.root} behavior="padding">
      <SafeAreaView style={styles.safe} testID="feed">
        <Header title="资讯" onBack={onBack} ownsTopInset={false} testID="feed-header" />
        <View style={styles.body} testID="feed-body">
          <ScrollView testID="feed-list" contentContainerStyle={styles.listContent}>
            {items.map(item => (
              <FeedCard key={item.id} item={item} />
            ))}
          </ScrollView>

          {/* 页签停靠在右下角，悬浮按钮贴右缘、停在页签上方 */}
          <FloatingTabBar tab={tab} onChange={setTab} />
          <Pressable
            style={styles.fab}
            onPress={() => setComposing(true)}
            accessibilityRole="button"
            accessibilityLabel="发布动态"
            testID="feed-fab">
            <Text style={styles.fabIcon} allowFontScaling={false}>
              ＋
            </Text>
          </Pressable>

          <ComposeSheet
            visible={composing}
            onCancel={() => setComposing(false)}
            onPublish={publish}
          />
        </View>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: palette.page,
  },
  safe: {
    flex: 1,
    // 横屏时 core SafeAreaView 把摄像头孔的避让区当成整高的左右 inset，页面会窄一截；显式写 0 让它通栏
    paddingLeft: 0,
    paddingRight: 0,
  },
  body: {
    flex: 1,
  },
  listContent: {
    padding: 12,
    // 给悬浮页签和悬浮按钮让出位置
    paddingBottom: FAB_BOTTOM + FAB_SIZE + FLOATING_EDGE,
  },
  fab: {
    position: 'absolute',
    right: FLOATING_EDGE,
    bottom: FAB_BOTTOM,
    width: FAB_SIZE,
    height: FAB_SIZE,
    borderRadius: FAB_SIZE / 2,
    backgroundColor: palette.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOpacity: 0.2,
    shadowRadius: 8,
    shadowOffset: {width: 0, height: 4},
  },
  fabIcon: {
    fontSize: 36,
    lineHeight: 42,
    color: '#FFFFFF',
  },
});
