import React, {useCallback, useState} from 'react';
import {SafeAreaView, StyleSheet, View} from 'react-native';
import {ActivityDialog} from './src/components/ActivityDialog';
import {FloatingTabBar} from './src/components/FloatingTabBar';
import {TABS} from './src/data';
import {BlankTab} from './src/screens/BlankTab';
import {HomeScreen} from './src/screens/HomeScreen';
import {palette} from './src/theme';
import {TabKey} from './src/types';

export default function App() {
  const [current, setCurrent] = useState<TabKey>('home');
  const [dialogVisible, setDialogVisible] = useState(false);
  const openActivity = useCallback(() => setDialogVisible(true), []);
  const closeActivity = useCallback(() => setDialogVisible(false), []);
  // 占位页的标题就是页签名
  const currentTab = TABS.find(tab => tab.key === current) ?? TABS[0];

  return (
    <View style={styles.root} testID="app-root">
      <SafeAreaView style={styles.safe} testID="app-safe">
        {/* 绝对定位的子节点不认父节点的 padding，悬浮页签要放进避让容器的内层才会停在导航条上方 */}
        <View style={styles.content} testID="app-content">
          {/* 首页常驻，切走再切回不丢滚动位置和趋势页签 */}
          <HomeScreen onOpenActivity={openActivity} testID="home" />
          {current !== 'home' ? (
            <BlankTab title={currentTab.title} style={StyleSheet.absoluteFill} testID={`tab-page-${current}`} />
          ) : null}
          <FloatingTabBar tabs={TABS} current={current} onChange={setCurrent} testID="tab-bar" />
        </View>
      </SafeAreaView>
      {/* 弹窗放在避让容器外面，遮罩和居中都以整个窗口为准，和 ArkUI CustomDialog 一致 */}
      {dialogVisible ? <ActivityDialog onClose={closeActivity} testID="activity-dialog" /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: palette.page,
  },
  safe: {
    flex: 1,
    backgroundColor: palette.page,
    // 横屏时 core SafeAreaView 把摄像头孔的避让区当成整高的左右 inset，页面会窄一截；显式写 0 让它通栏
    paddingLeft: 0,
    paddingRight: 0,
  },
  content: {
    flex: 1,
  },
});
