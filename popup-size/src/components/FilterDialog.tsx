import React, {useEffect, useState} from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {
  DEFAULT_FILTER,
  FILTER_TYPES,
  FilterState,
  SORTS,
  TIME_RANGES,
} from '../data';
import {palette} from '../theme';

type FilterDialogProps = {
  visible: boolean;
  value: FilterState;
  onCancel: () => void;
  onApply: (next: FilterState) => void;
};

type OptionRowProps = {
  label: string;
  selected: boolean;
  onPress: () => void;
  testID: string;
};

function OptionRow({label, selected, onPress, testID}: OptionRowProps) {
  return (
    <Pressable
      style={styles.option}
      onPress={onPress}
      accessibilityRole="radio"
      accessibilityState={{selected}}
      testID={testID}>
      <Text style={styles.optionText}>{label}</Text>
      {selected ? <Text style={styles.check}>✓</Text> : null}
    </Pressable>
  );
}

// 屏幕正中的筛选弹窗
export function FilterDialog({
  visible,
  value,
  onCancel,
  onApply,
}: FilterDialogProps) {
  const [draft, setDraft] = useState<FilterState>(value);

  useEffect(() => {
    if (visible) {
      setDraft(value);
    }
  }, [visible, value]);

  const toggleType = (type: FilterState['types'][number]) => {
    setDraft(prev => ({
      ...prev,
      types: prev.types.includes(type)
        ? prev.types.filter(item => item !== type)
        : [...prev.types, type],
    }));
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onCancel}>
      <View style={styles.layer} testID="filter-dialog">
        <Pressable
          style={styles.mask}
          onPress={onCancel}
          accessibilityRole="button"
          accessibilityLabel="关闭"
          testID="filter-mask"
        />
        <View style={styles.card} testID="filter-card">
          <View style={styles.header}>
            <Text style={styles.title}>筛选动态</Text>
            <Pressable
              style={styles.close}
              hitSlop={8}
              onPress={onCancel}
              accessibilityRole="button"
              accessibilityLabel="关闭"
              testID="filter-close">
              <Text style={styles.closeText}>✕</Text>
            </Pressable>
          </View>
          <ScrollView style={styles.content} testID="filter-scroll">
            <Text style={styles.section}>类型</Text>
            <View style={styles.chips}>
              {FILTER_TYPES.map(type => {
                const selected = draft.types.includes(type);
                return (
                  <Pressable
                    key={type}
                    style={[styles.chip, selected ? styles.chipActive : null]}
                    onPress={() => toggleType(type)}
                    accessibilityRole="checkbox"
                    accessibilityState={{selected}}
                    testID={`filter-type-${type}`}>
                    <Text
                      style={[
                        styles.chipText,
                        selected ? styles.chipTextActive : null,
                      ]}>
                      {type}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
            <Text style={styles.section}>发布时间</Text>
            {TIME_RANGES.map(range => (
              <OptionRow
                key={range.key}
                label={range.label}
                selected={draft.time === range.key}
                onPress={() =>
                  setDraft(prev => ({...prev, time: range.key}))
                }
                testID={`filter-time-${range.key}`}
              />
            ))}
            <Text style={styles.section}>排序</Text>
            {SORTS.map(sort => (
              <OptionRow
                key={sort.key}
                label={sort.label}
                selected={draft.sort === sort.key}
                onPress={() => setDraft(prev => ({...prev, sort: sort.key}))}
                testID={`filter-sort-${sort.key}`}
              />
            ))}
          </ScrollView>
          <View style={styles.buttons}>
            <Pressable
              style={styles.button}
              onPress={() => setDraft(DEFAULT_FILTER)}
              accessibilityRole="button"
              testID="filter-reset">
              <Text style={styles.buttonText}>重置</Text>
            </Pressable>
            <Pressable
              style={[styles.button, styles.buttonPrimary]}
              onPress={() => onApply(draft)}
              accessibilityRole="button"
              testID="filter-confirm">
              <Text style={[styles.buttonText, styles.buttonTextPrimary]}>
                确定
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  layer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mask: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  card: {
    width: 320,
    maxHeight: '80%',
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: palette.card,
  },
  header: {
    height: 56,
    paddingLeft: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: palette.textPrimary,
  },
  close: {
    width: 56,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeText: {
    fontSize: 16,
    color: palette.textSecondary,
  },
  content: {
    paddingHorizontal: 20,
  },
  section: {
    marginTop: 12,
    marginBottom: 6,
    fontSize: 14,
    color: palette.textSecondary,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  chip: {
    marginTop: 8,
    marginRight: 8,
    height: 32,
    paddingHorizontal: 14,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.page,
  },
  chipActive: {
    backgroundColor: palette.tint,
  },
  chipText: {
    fontSize: 14,
    color: palette.textPrimary,
  },
  chipTextActive: {
    color: palette.primary,
    fontWeight: '600',
  },
  option: {
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: palette.divider,
  },
  optionText: {
    fontSize: 15,
    color: palette.textPrimary,
  },
  check: {
    fontSize: 15,
    fontWeight: '700',
    color: palette.primary,
  },
  buttons: {
    paddingHorizontal: 20,
    paddingVertical: 14,
    flexDirection: 'row',
  },
  button: {
    flex: 1,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
    marginRight: 12,
    backgroundColor: palette.page,
  },
  buttonPrimary: {
    marginRight: 0,
    backgroundColor: palette.primary,
  },
  buttonText: {
    fontSize: 16,
    color: palette.textPrimary,
  },
  buttonTextPrimary: {
    color: palette.card,
  },
});
