import React, {useCallback, useEffect, useRef, useState} from 'react';
import {SafeAreaView, StyleSheet, Text, View} from 'react-native';
import {Header} from '../components/Header';
import {PhotoCanvas} from '../components/PhotoCanvas';
import {ToolPanel} from '../components/ToolPanel';
import {ToolBar} from '../components/ToolBar';
import {palette} from '../theme';
import type {CropKey, FilterKey, ToolKey} from '../types';

const TOAST_DURATION = 2000;

type EditorScreenProps = {
  onBack: () => void;
};

export function EditorScreen({onBack}: EditorScreenProps) {
  const [tool, setTool] = useState<ToolKey | null>(null);
  const [filter, setFilter] = useState<FilterKey>('none');
  const [brightness, setBrightness] = useState(0);
  const [crop, setCrop] = useState<CropKey>('free');
  const [rotation, setRotation] = useState(0);
  const exportCount = useRef(0);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (!toast) {
      return;
    }
    const timer = setTimeout(() => setToast(null), TOAST_DURATION);
    return () => clearTimeout(timer);
  }, [toast]);

  // 再点一次同一个工具收起子面板
  const pickTool = useCallback((key: ToolKey) => {
    setTool(previous => (previous === key ? null : key));
  }, []);

  const rotate = useCallback(() => {
    setRotation(degrees => (degrees + 90) % 360);
  }, []);

  const exportPhoto = useCallback(() => {
    exportCount.current += 1;
    setToast(`已导出，共 ${exportCount.current} 张`);
  }, []);

  return (
    <SafeAreaView style={styles.safe} testID="editor">
      <Header title="编辑" onBack={onBack} ownsTopInset={false} testID="editor-header" />
      <View style={styles.body} testID="editor-body">
        <View style={styles.stage} testID="editor-stage">
          <PhotoCanvas
            filter={filter}
            brightness={brightness}
            crop={crop}
            rotation={rotation}
          />
        </View>
        <ToolPanel
          tool={tool}
          filter={filter}
          brightness={brightness}
          crop={crop}
          onFilter={setFilter}
          onBrightness={setBrightness}
          onCrop={setCrop}
        />
        <ToolBar
          tool={tool}
          onPick={pickTool}
          onRotate={rotate}
          onExport={exportPhoto}
        />
        {toast ? (
          <View style={styles.toastAnchor} pointerEvents="none">
            <View style={styles.toast} testID="editor-toast">
              <Text style={styles.toastText}>{toast}</Text>
            </View>
          </View>
        ) : null}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    // 横屏时 core SafeAreaView 把摄像头孔的避让区当成整高的左右 inset，页面会窄一截；显式写 0 让它通栏
    paddingLeft: 0,
    paddingRight: 0,
  },
  body: {
    flex: 1,
  },
  stage: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.page,
  },
  toastAnchor: {
    position: 'absolute',
    top: 16,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  toast: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.72)',
  },
  toastText: {
    fontSize: 14,
    color: '#FFFFFF',
  },
});
