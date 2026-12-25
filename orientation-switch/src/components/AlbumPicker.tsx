import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {ALBUMS} from '../data';
import {palette} from '../theme';

type AlbumPickerProps = {
  // 当前相册的 key
  value: string;
  onChange: (key: string) => void;
  // chips：顶部一排横向的相册入口；list：左侧竖排的相册列表
  variant: 'chips' | 'list';
};

export function AlbumPicker({value, onChange, variant}: AlbumPickerProps) {
  if (variant === 'list') {
    return (
      <View style={styles.list} testID="gallery-albums">
        {ALBUMS.map(album => {
          const on = album.key === value;
          return (
            <Pressable
              key={album.key}
              style={[styles.listItem, on ? styles.listItemOn : null]}
              onPress={() => onChange(album.key)}
              hitSlop={4}
              accessibilityRole="button"
              accessibilityLabel={`${album.title}相册`}
              accessibilityState={{selected: on}}
              testID={`album-${album.key}${on ? '-on' : ''}`}>
              <View style={[styles.indicator, on ? styles.indicatorOn : null]} />
              <Text style={[styles.listText, on ? styles.listTextOn : null]}>
                {album.title}
              </Text>
            </Pressable>
          );
        })}
      </View>
    );
  }

  return (
    <View style={styles.chips} testID="gallery-albums">
      {ALBUMS.map(album => {
        const on = album.key === value;
        return (
          <Pressable
            key={album.key}
            style={[styles.chip, on ? styles.chipOn : null]}
            onPress={() => onChange(album.key)}
            accessibilityRole="button"
            accessibilityLabel={`${album.title}相册`}
            accessibilityState={{selected: on}}
            testID={`album-${album.key}${on ? '-on' : ''}`}>
            <Text style={[styles.chipText, on ? styles.chipTextOn : null]}>
              {album.title}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  chips: {
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    backgroundColor: palette.bar,
  },
  chip: {
    flex: 1,
    height: 34,
    marginHorizontal: 4,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipOn: {
    backgroundColor: palette.tint,
  },
  chipText: {
    fontSize: 14,
    color: palette.textPrimary,
  },
  chipTextOn: {
    color: palette.primary,
    fontWeight: '600',
  },
  list: {
    paddingVertical: 8,
  },
  listItem: {
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 12,
  },
  listItemOn: {
    backgroundColor: palette.tint,
  },
  indicator: {
    width: 3,
    height: 0,
    marginRight: 9,
    borderRadius: 2,
  },
  indicatorOn: {
    height: 20,
    backgroundColor: palette.primary,
  },
  listText: {
    fontSize: 15,
    color: palette.textPrimary,
  },
  listTextOn: {
    color: palette.primary,
    fontWeight: '600',
  },
});
