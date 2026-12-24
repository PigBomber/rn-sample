import React, {useState} from 'react';
import {
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import {Header} from '../components/Header';
import {IconTile} from '../components/IconTile';
import {TOOLS} from '../data';
import {DESIGN_WIDTH, palette} from '../theme';
import type {Tool} from '../data';

// 工具栏一排放几个工具，其余收进「更多」
const VISIBLE_TOOLS = 5;
// 设计稿上的图标尺寸
const DESIGN_ICON_SIZE = 24;

type EditorScreenProps = {
  onBack: () => void;
};

type ToolButtonProps = {
  tool: Tool;
  iconSize: number;
  active: boolean;
  onPress: () => void;
  style?: object;
  testID: string;
};

function ToolButton({tool, iconSize, active, onPress, style, testID}: ToolButtonProps) {
  return (
    <Pressable
      style={[styles.tool, style]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={tool.label}
      testID={testID}>
      <IconTile
        glyph={tool.glyph}
        size={iconSize}
        color={active ? palette.tint : 'transparent'}
        glyphRatio={0.8}
        testID={`${testID}-icon`}
      />
      <Text style={[styles.toolLabel, active && styles.toolLabelActive]}>{tool.label}</Text>
    </Pressable>
  );
}

export function EditorScreen({onBack}: EditorScreenProps) {
  const {width} = useWindowDimensions();
  // 图标按设计稿等比换算
  const iconSize = (DESIGN_ICON_SIZE * width) / DESIGN_WIDTH;
  const [activeTool, setActiveTool] = useState<string | null>(null);
  const [moreOpen, setMoreOpen] = useState(false);

  const visibleTools = TOOLS.slice(0, VISIBLE_TOOLS);
  const moreTools = TOOLS.slice(VISIBLE_TOOLS);

  return (
    <SafeAreaView style={styles.safe} testID="editor">
      <Header title="图片编辑" onBack={onBack} ownsTopInset={false} testID="editor-header" />
      <View style={styles.stage} testID="editor-stage">
        <View style={styles.photo} testID="editor-photo">
          <View style={styles.sun} />
          <View style={styles.hillFar} />
          <View style={styles.hillNear} />
        </View>
      </View>
      {moreOpen ? (
        <View style={styles.morePanel} testID="editor-more-panel">
          {moreTools.map(tool => (
            <ToolButton
              key={tool.key}
              tool={tool}
              iconSize={iconSize}
              active={activeTool === tool.key}
              onPress={() => {
                setActiveTool(tool.key);
                setMoreOpen(false);
              }}
              style={styles.panelTool}
              testID={`panel-tool-${tool.key}`}
            />
          ))}
        </View>
      ) : null}
      <View style={styles.toolbar} testID="editor-toolbar">
        {visibleTools.map(tool => (
          <ToolButton
            key={tool.key}
            tool={tool}
            iconSize={iconSize}
            active={activeTool === tool.key}
            onPress={() => setActiveTool(tool.key)}
            testID={`tool-${tool.key}`}
          />
        ))}
        <Pressable
          style={styles.more}
          onPress={() => setMoreOpen(open => !open)}
          accessibilityRole="button"
          accessibilityLabel="更多"
          testID="editor-more">
          <IconTile
            glyph="⋯"
            size={iconSize}
            color="transparent"
            glyphRatio={1}
            glyphColor={palette.textPrimary}
            testID="editor-more-icon"
          />
          <Text style={styles.toolLabel}>更多</Text>
        </Pressable>
      </View>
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
  stage: {
    flex: 1,
    padding: 24,
  },
  photo: {
    flex: 1,
    borderRadius: 12,
    backgroundColor: '#CFE0F2',
    overflow: 'hidden',
  },
  sun: {
    position: 'absolute',
    top: '14%',
    right: '14%',
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FFD66B',
  },
  hillFar: {
    position: 'absolute',
    left: '-12%',
    bottom: '-30%',
    width: '70%',
    height: '70%',
    borderRadius: 200,
    backgroundColor: '#8FB4DC',
  },
  hillNear: {
    position: 'absolute',
    right: '-20%',
    bottom: '-42%',
    width: '85%',
    height: '80%',
    borderRadius: 240,
    backgroundColor: '#5E8FC4',
  },
  toolbar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: palette.bar,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: palette.divider,
  },
  tool: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
  },
  panelTool: {
    flex: 0,
    width: '25%',
  },
  more: {
    width: 64,
    alignItems: 'center',
    paddingVertical: 8,
  },
  morePanel: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 8,
    paddingVertical: 8,
    backgroundColor: palette.card,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: palette.divider,
  },
  toolLabel: {
    marginTop: 4,
    fontSize: 12,
    color: palette.textPrimary,
  },
  toolLabelActive: {
    color: palette.primary,
    fontWeight: '600',
  },
});
