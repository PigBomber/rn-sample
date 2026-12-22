import React, {useMemo} from 'react';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {Header} from '../components/Header';
import {ARTICLE} from '../data';
import {palette, useRem} from '../theme';
import {ScreenProps} from '../types';

export function ArticleScreen({onBack}: ScreenProps) {
  const rem = useRem();
  const styles = useMemo(() => createStyles(rem), [rem]);

  return (
    <SafeAreaView style={staticStyles.root} testID="article">
      <Header
        title="文章阅读"
        onBack={onBack}
        insetOwner={false}
        testID="article-header"
      />
      <ScrollView contentContainerStyle={styles.scrollContent} testID="article-scroll">
        <View style={styles.column}>
          <View style={styles.tagRow} testID="article-tags">
            {ARTICLE.tags.map(tag => (
              <View key={tag} style={styles.tag}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
          </View>
          <Text style={styles.title} testID="article-title">
            {ARTICLE.title}
          </Text>
          <View style={styles.metaRow} testID="article-meta">
            <View style={styles.avatar} />
            <Text style={styles.author}>{ARTICLE.author}</Text>
            <Text style={styles.metaText}>{ARTICLE.time}</Text>
            <Text style={styles.metaText}>{ARTICLE.reads}</Text>
          </View>
          <Text style={styles.lead}>{ARTICLE.lead}</Text>
          {ARTICLE.paragraphs.map((paragraph, index) => (
            <Text key={index} style={styles.body} testID={`article-p${index}`}>
              {paragraph}
            </Text>
          ))}
          <View style={styles.figure} />
          <Text style={styles.caption} testID="article-caption">
            {ARTICLE.caption}
          </Text>
          <Text style={styles.sectionTitle}>相关阅读</Text>
          {ARTICLE.related.map(item => (
            <View key={item.title} style={styles.relatedRow}>
              <Text style={styles.relatedTitle} numberOfLines={1}>
                {item.title}
              </Text>
              <Text style={styles.relatedSource}>{item.source}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
      <View style={styles.actionBar} testID="article-actions">
        {ARTICLE.actions.map((action, index) => (
          <Pressable
            key={action.label}
            style={styles.action}
            hitSlop={4}
            accessibilityRole="button"
            accessibilityLabel={action.label}
            testID={`article-action-${index}`}>
            <View style={styles.actionIcon} />
            <Text style={styles.actionText}>
              {action.label} {action.count}
            </Text>
          </Pressable>
        ))}
      </View>
    </SafeAreaView>
  );
}

const staticStyles = StyleSheet.create({
  // 页面根是唯一的上下 inset owner；左右显式写 0，横屏时不给摄像头孔留侧边避让
  root: {
    flex: 1,
    paddingLeft: 0,
    paddingRight: 0,
    backgroundColor: palette.card,
  },
});

const createStyles = (rem: number) =>
  StyleSheet.create({
    scrollContent: {
      paddingHorizontal: 16 * rem,
      paddingTop: 16 * rem,
      paddingBottom: 24 * rem,
    },
    column: {
      width: '100%',
      maxWidth: 680,
      alignSelf: 'center',
    },
    tagRow: {
      flexDirection: 'row',
      marginBottom: 12 * rem,
    },
    tag: {
      paddingHorizontal: 8 * rem,
      paddingVertical: 3 * rem,
      marginRight: 8 * rem,
      borderRadius: 4 * rem,
      backgroundColor: palette.tint,
    },
    tagText: {
      fontSize: 10 * rem,
      color: palette.primary,
    },
    title: {
      fontSize: 22 * rem,
      lineHeight: 30 * rem,
      fontWeight: '700',
      color: palette.textPrimary,
      marginBottom: 10 * rem,
    },
    metaRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 16 * rem,
    },
    avatar: {
      width: 28 * rem,
      height: 28 * rem,
      borderRadius: 14 * rem,
      backgroundColor: '#C5D6EA',
      marginRight: 8 * rem,
    },
    author: {
      fontSize: 12 * rem,
      fontWeight: '600',
      color: palette.textPrimary,
      marginRight: 8 * rem,
    },
    metaText: {
      fontSize: 10 * rem,
      color: palette.textSecondary,
      marginRight: 8 * rem,
    },
    lead: {
      fontSize: 13 * rem,
      lineHeight: 21 * rem,
      color: palette.textSecondary,
      marginBottom: 16 * rem,
    },
    body: {
      fontSize: 15 * rem,
      lineHeight: 24 * rem,
      color: palette.textPrimary,
      marginBottom: 14 * rem,
    },
    figure: {
      width: '100%',
      aspectRatio: 16 / 9,
      borderRadius: 8 * rem,
      backgroundColor: '#CFE0F0',
      marginBottom: 6 * rem,
    },
    caption: {
      fontSize: 10 * rem,
      color: palette.textSecondary,
      marginBottom: 20 * rem,
    },
    sectionTitle: {
      fontSize: 17 * rem,
      fontWeight: '600',
      color: palette.textPrimary,
      marginBottom: 4 * rem,
    },
    relatedRow: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 10 * rem,
      borderTopWidth: StyleSheet.hairlineWidth,
      borderColor: palette.divider,
    },
    relatedTitle: {
      flex: 1,
      fontSize: 13 * rem,
      color: palette.textPrimary,
    },
    relatedSource: {
      fontSize: 10 * rem,
      color: palette.textSecondary,
      marginLeft: 8 * rem,
    },
    actionBar: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-around',
      paddingVertical: 6 * rem,
      paddingHorizontal: 8 * rem,
      borderTopWidth: StyleSheet.hairlineWidth,
      borderColor: palette.divider,
      backgroundColor: palette.bar,
    },
    action: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 6 * rem,
      paddingHorizontal: 10 * rem,
    },
    actionIcon: {
      width: 16 * rem,
      height: 16 * rem,
      borderRadius: 8 * rem,
      borderWidth: 1.5,
      borderColor: palette.textSecondary,
      marginRight: 4 * rem,
    },
    actionText: {
      fontSize: 11 * rem,
      color: palette.textSecondary,
    },
  });
