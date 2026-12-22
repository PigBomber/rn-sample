import React, {useState} from 'react';
import {FlatList, StyleSheet, Text, View} from 'react-native';
import {Header} from '../components/Header';
import {SearchBox} from '../components/SearchBox';
import {SubTabs} from '../components/SubTabs';
import {NEWS, NEWS_TABS, NewsItem, newsTint} from '../data';
import {palette} from '../theme';
import {ScreenProps} from '../types';

function NewsRow({item, index}: {item: NewsItem; index: number}) {
  return (
    <View style={styles.row} testID={`news-row-${item.id}`}>
      <View style={styles.rowBody}>
        <Text style={styles.rowTitle} numberOfLines={2}>
          {item.title}
        </Text>
        <View style={styles.rowMeta}>
          <Text style={styles.rowSource}>{item.source}</Text>
          <Text style={styles.rowTime}>{item.time}</Text>
        </View>
      </View>
      <View style={[styles.thumb, {backgroundColor: newsTint(index)}]} />
    </View>
  );
}

function Separator() {
  return <View style={styles.separator} />;
}

export function NewsScreen({onBack}: ScreenProps) {
  const [tab, setTab] = useState('all');
  const [query, setQuery] = useState('');
  const data = tab === 'all' ? NEWS : NEWS.filter(item => item.category === tab);

  return (
    <View style={styles.root} testID="news">
      <Header title="新闻" onBack={onBack} testID="news-header" />
      <View style={styles.searchRow}>
        <SearchBox
          value={query}
          onChangeText={setQuery}
          placeholder="搜索新闻"
          testID="news-search"
        />
      </View>
      <SubTabs items={NEWS_TABS} active={tab} onChange={setTab} testID="news-subtabs" />
      <FlatList
        testID="news-list"
        data={data}
        keyExtractor={item => item.id}
        renderItem={({item, index}) => <NewsRow item={item} index={index} />}
        ItemSeparatorComponent={Separator}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: palette.card,
  },
  searchRow: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: palette.bar,
  },
  listContent: {
    paddingBottom: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  rowBody: {
    flex: 1,
    marginRight: 12,
  },
  rowTitle: {
    fontSize: 16,
    lineHeight: 22,
    color: palette.textPrimary,
  },
  rowMeta: {
    flexDirection: 'row',
    marginTop: 6,
  },
  rowSource: {
    fontSize: 12,
    color: palette.textSecondary,
  },
  rowTime: {
    marginLeft: 12,
    fontSize: 12,
    color: palette.textSecondary,
  },
  thumb: {
    width: 96,
    height: 64,
    borderRadius: 6,
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    marginLeft: 16,
    backgroundColor: palette.divider,
  },
});
