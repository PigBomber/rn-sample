import React, {useState} from 'react';
import {SafeAreaView, StyleSheet, View} from 'react-native';
import {TabBar} from './src/components/TabBar';
import {DiscoverScreen} from './src/screens/DiscoverScreen';
import {HomeScreen} from './src/screens/HomeScreen';
import {InboxScreen} from './src/screens/InboxScreen';
import {ProfileScreen} from './src/screens/ProfileScreen';
import {palette} from './src/theme';
import {TabKey} from './src/types';

export default function App() {
  const [tab, setTab] = useState<TabKey>('home');

  return (
    <SafeAreaView style={styles.root} testID="app-root">
      <View style={styles.body}>
        {tab === 'home' && <HomeScreen />}
        {tab === 'discover' && <DiscoverScreen />}
        {tab === 'inbox' && <InboxScreen />}
        {tab === 'profile' && <ProfileScreen />}
      </View>
      <TabBar active={tab} onSelect={setTab} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: palette.page,
    paddingLeft: 0,
    paddingRight: 0,
  },
  body: {
    flex: 1,
  },
});
