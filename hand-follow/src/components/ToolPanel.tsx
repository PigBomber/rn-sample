import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {BRIGHTNESS_LEVELS, CROPS, FILTERS} from '../data';
import {palette} from '../theme';
import type {CropKey, FilterKey, ToolKey} from '../types';

type ToolPanelProps = {
  tool: ToolKey | null;
  filter: FilterKey;
  // −3 ～ +3
  brightness: number;
  crop: CropKey;
  onFilter: (filter: FilterKey) => void;
  onBrightness: (brightness: number) => void;
  onCrop: (crop: CropKey) => void;
};

type OptionProps = {
  label: string;
  selected: boolean;
  onPress: () => void;
  testID: string;
};

function Option({label, selected, onPress, testID}: OptionProps) {
  return (
    <Pressable
      style={[styles.option, selected ? styles.optionSelected : null]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{selected}}
      accessibilityLabel={label}
      testID={testID}>
      <Text style={[styles.optionText, selected ? styles.optionTextSelected : null]}>
        {label}
      </Text>
    </Pressable>
  );
}

// 工具栏上方的一行子面板，和工具栏一样靠右停靠
export function ToolPanel({
  tool,
  filter,
  brightness,
  crop,
  onFilter,
  onBrightness,
  onCrop,
}: ToolPanelProps) {
  if (!tool) {
    return null;
  }

  return (
    <View style={styles.row} testID="editor-panel">
      {tool === 'filter'
        ? FILTERS.map(option => (
            <Option
              key={option.key}
              label={option.label}
              selected={option.key === filter}
              onPress={() => onFilter(option.key)}
              testID={`editor-filter-${option.key}`}
            />
          ))
        : null}
      {tool === 'crop'
        ? CROPS.map(option => (
            <Option
              key={option.key}
              label={option.label}
              selected={option.key === crop}
              onPress={() => onCrop(option.key)}
              testID={`editor-crop-${option.key}`}
            />
          ))
        : null}
      {tool === 'adjust' ? (
        <>
          <Pressable
            style={styles.step}
            onPress={() => onBrightness(brightness - 1)}
            disabled={brightness <= -BRIGHTNESS_LEVELS}
            accessibilityRole="button"
            accessibilityLabel="调暗"
            testID="editor-darker">
            <Text style={styles.stepText}>−</Text>
          </Pressable>
          <Text style={styles.value} testID="editor-brightness-value">
            亮度 {brightness > 0 ? `+${brightness}` : brightness}
          </Text>
          <Pressable
            style={styles.step}
            onPress={() => onBrightness(brightness + 1)}
            disabled={brightness >= BRIGHTNESS_LEVELS}
            accessibilityRole="button"
            accessibilityLabel="调亮"
            testID="editor-brighter">
            <Text style={styles.stepText}>＋</Text>
          </Pressable>
        </>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: palette.bar,
  },
  option: {
    height: 36,
    marginLeft: 8,
    paddingHorizontal: 14,
    borderRadius: 18,
    justifyContent: 'center',
    backgroundColor: palette.page,
  },
  optionSelected: {
    backgroundColor: palette.tint,
  },
  optionText: {
    fontSize: 14,
    color: palette.textPrimary,
  },
  optionTextSelected: {
    color: palette.primary,
    fontWeight: '600',
  },
  step: {
    width: 40,
    height: 36,
    marginLeft: 8,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.page,
  },
  stepText: {
    fontSize: 20,
    lineHeight: 24,
    color: palette.textPrimary,
  },
  value: {
    marginHorizontal: 8,
    fontSize: 14,
    color: palette.textPrimary,
  },
});
