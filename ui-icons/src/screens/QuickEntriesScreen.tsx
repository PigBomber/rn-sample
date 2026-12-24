import React from 'react';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
} from 'react-native';
import {Header} from '../components/Header';
import {IconTile} from '../components/IconTile';
import {ENTRIES} from '../data';
import {PAGE_PADDING, palette} from '../theme';
import type {Entry} from '../data';

// 一排放几个入口
const COLUMNS = 4;
// 图标宽度占格子宽度的比例
const ICON_RATIO = 0.44;

type QuickEntriesScreenProps = {
  onBack: () => void;
  onOpen: (entry: Entry) => void;
};

export function QuickEntriesScreen({onBack, onOpen}: QuickEntriesScreenProps) {
  const {width} = useWindowDimensions();
  const cellWidth = (width - PAGE_PADDING * 2) / COLUMNS;
  const iconSize = cellWidth * ICON_RATIO;

  return (
    <SafeAreaView style={styles.safe} testID="entries">
      <Header title="生活服务" onBack={onBack} ownsTopInset={false} testID="entries-header" />
      <ScrollView testID="entries-scroll" contentContainerStyle={styles.grid}>
        {ENTRIES.map(entry => (
          <Pressable
            key={entry.key}
            style={styles.cell}
            onPress={() => onOpen(entry)}
            accessibilityRole="button"
            accessibilityLabel={entry.label}
            testID={`entry-${entry.key}`}>
            <IconTile
              glyph={entry.glyph}
              color={entry.color}
              size={iconSize}
              testID={`entry-${entry.key}-icon`}
            />
            <Text style={styles.label} numberOfLines={1}>
              {entry.label}
            </Text>
          </Pressable>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: palette.page,
    paddingLeft: 0,
    paddingRight: 0,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: PAGE_PADDING,
    paddingTop: 8,
    paddingBottom: 24,
  },
  cell: {
    width: `${100 / COLUMNS}%`,
    alignItems: 'center',
    paddingVertical: 12,
  },
  label: {
    marginTop: 6,
    fontSize: 12,
    color: palette.textPrimary,
  },
});
