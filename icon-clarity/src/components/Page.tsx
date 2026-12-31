import React, {type ReactNode} from 'react';
import {Pressable, SafeAreaView, ScrollView, StyleSheet, Text, useWindowDimensions, View} from 'react-native';
import {colors} from '../theme';

type Props = {
  id: string;
  title: string;
  subtitle: string;
  onBack?: () => void;
  children: ReactNode;
};

export function Page({id, title, subtitle, onBack, children}: Props) {
  const maxWidth = useWindowDimensions().width >= 680 ? 856 : 440;
  return (
    <SafeAreaView testID={id} style={styles.root}>
      <View style={[styles.header, {maxWidth}]}>
        {onBack ? (
          <Pressable onPress={onBack} testID={`${id}-back`} style={styles.back}
            accessibilityRole="button" accessibilityLabel="返回首页">
            <View style={styles.chevron} />
            <Text style={styles.backText}>返回</Text>
          </Pressable>
        ) : (
          <View style={styles.wordmark}>
            <View style={styles.mark}><View style={styles.sun} /><View style={styles.hill} /></View>
            <Text style={styles.brand}>拾途</Text>
          </View>
        )}
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>
      <ScrollView testID={`${id}-scroll`} contentContainerStyle={[styles.content, {maxWidth}]}>
        <Text accessibilityRole="header" style={styles.title}>{title}</Text>
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {flex: 1, backgroundColor: colors.paper},
  header: {
    minHeight: 54, width: '100%', alignSelf: 'center',
    paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
  },
  wordmark: {flexDirection: 'row', alignItems: 'center', gap: 9},
  mark: {width: 27, height: 27, backgroundColor: colors.brand, borderRadius: 14, overflow: 'hidden'},
  sun: {width: 8, height: 8, borderRadius: 4, backgroundColor: colors.sun, top: 5, left: 12},
  hill: {width: 30, height: 20, top: 9, left: 1, borderRadius: 12, backgroundColor: '#93D5B5', transform: [{rotate: '-26deg'}]},
  brand: {fontSize: 19, color: colors.ink, fontWeight: '800', letterSpacing: 2},
  subtitle: {fontSize: 13, fontWeight: '500', color: colors.muted},
  back: {minWidth: 66, minHeight: 48, flexDirection: 'row', alignItems: 'center'},
  backText: {fontSize: 16, fontWeight: '600', color: colors.brand},
  chevron: {width: 10, height: 10, borderLeftWidth: 2, borderBottomWidth: 2, marginLeft: 3, marginRight: 5,
    transform: [{rotate: '45deg'}], borderColor: colors.brand},
  content: {alignSelf: 'center', width: '100%', paddingHorizontal: 20, paddingBottom: 36},
  title: {fontSize: 30, fontWeight: '800', color: colors.ink, letterSpacing: 0.6, marginTop: 8, marginBottom: 18},
});
