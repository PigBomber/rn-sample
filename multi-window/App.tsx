import React from 'react';
import {StyleSheet, useWindowDimensions, View} from 'react-native';
import {Shop} from './src/Shop';

export default function App() {
  const {width, height} = useWindowDimensions();
  const layout = `${Math.round(width)}x${Math.round(height)}`;

  return (
    <View style={styles.root} testID="app-root">
      <Shop key={layout} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#F4F5F7',
  },
});
