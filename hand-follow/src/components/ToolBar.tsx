import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {ROTATE_TOOL, TOOLS} from '../data';
import {palette} from '../theme';
import type {ToolKey} from '../types';

type ToolBarProps = {
  // 当前展开了子面板的工具；都没有展开时为 null
  tool: ToolKey | null;
  onPick: (tool: ToolKey) => void;
  onRotate: () => void;
  onExport: () => void;
};

// 底部工具栏：工具和「导出」成组停靠在右端
export function ToolBar({tool, onPick, onRotate, onExport}: ToolBarProps) {
  return (
    <View style={styles.bar} testID="editor-toolbar">
      {TOOLS.map(item => {
        const active = item.key === tool;
        return (
          <Pressable
            key={item.key}
            style={[styles.item, active ? styles.itemActive : null]}
            onPress={() => onPick(item.key)}
            accessibilityRole="button"
            accessibilityLabel={item.label}
            testID={`editor-tool-${item.key}`}>
            <Text style={styles.icon} allowFontScaling={false}>
              {item.icon}
            </Text>
            <Text style={[styles.label, active ? styles.labelActive : null]}>
              {item.label}
            </Text>
          </Pressable>
        );
      })}
      <Pressable
        style={styles.item}
        onPress={onRotate}
        accessibilityRole="button"
        accessibilityLabel={ROTATE_TOOL.label}
        testID="editor-tool-rotate">
        <Text style={styles.icon} allowFontScaling={false}>
          {ROTATE_TOOL.icon}
        </Text>
        <Text style={styles.label}>{ROTATE_TOOL.label}</Text>
      </Pressable>
      <Pressable
        style={styles.export}
        onPress={onExport}
        accessibilityRole="button"
        accessibilityLabel="导出"
        testID="editor-export">
        <Text style={styles.exportText}>导出</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    height: 72,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingHorizontal: 8,
    backgroundColor: palette.bar,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: palette.divider,
  },
  item: {
    width: 64,
    height: 64,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemActive: {
    backgroundColor: palette.tint,
  },
  icon: {
    fontSize: 22,
    lineHeight: 26,
  },
  label: {
    marginTop: 2,
    fontSize: 12,
    lineHeight: 16,
    color: palette.textSecondary,
  },
  labelActive: {
    color: palette.primary,
    fontWeight: '600',
  },
  export: {
    height: 40,
    marginHorizontal: 4,
    paddingHorizontal: 20,
    borderRadius: 20,
    backgroundColor: palette.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  exportText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
