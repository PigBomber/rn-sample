import React, {useEffect, useState} from 'react';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {Header} from '../components/Header';
import {ARTICLE, ARTICLE_PARAGRAPHS} from '../data';
import {readerPalette, type ReaderMode} from '../theme';

type ArticleScreenProps = {
  onBack: () => void;
};

export function ArticleScreen({onBack}: ArticleScreenProps) {
  const [mode, setMode] = useState<ReaderMode>('dark');
  const [liked, setLiked] = useState(false);
  const [favorite, setFavorite] = useState(false);
  const theme = readerPalette[mode];

  // 状态栏内容色跟随当前阅读主题，离开时交还给浅色页面
  useEffect(() => {
    StatusBar.setBarStyle(
      mode === 'dark' ? 'light-content' : 'dark-content',
      true,
    );
    return () => StatusBar.setBarStyle('dark-content', true);
  }, [mode]);

  return (
    <View
      style={[styles.root, {backgroundColor: theme.page}]}
      testID="article-screen">
      <SafeAreaView style={[styles.safe, {backgroundColor: theme.page}]}>
        <Header
          title="文章阅读"
          onBack={onBack}
          titleColor={theme.title}
          barColor={theme.page}
          actionColor={theme.title}
          testID="article-header"
          right={
            <Pressable
              style={[styles.themeToggle, {backgroundColor: theme.toggleBg}]}
              onPress={() =>
                setMode(previous => (previous === 'dark' ? 'light' : 'dark'))
              }
              accessibilityRole="button"
              accessibilityLabel={
                mode === 'dark' ? '切换到日间模式' : '切换到夜间模式'
              }
              testID="article-theme-toggle">
              <Text style={[styles.themeToggleText, {color: theme.toggleText}]}>
                {mode === 'dark' ? '日间模式' : '夜间模式'}
              </Text>
            </Pressable>
          }
        />
        <ScrollView
          testID="article-scroll"
          contentContainerStyle={styles.content}>
          <Text
            style={[styles.category, {color: theme.meta}]}
            testID="article-category">
            {ARTICLE.category} · 阅读 6 分钟
          </Text>
          <Text
            style={[styles.title, {color: theme.title}]}
            testID="article-title">
            {ARTICLE.title}
          </Text>
          <Text
            style={[styles.author, {color: theme.meta}]}
            testID="article-author">
            {ARTICLE.author} · {ARTICLE.date}
          </Text>
          <View
            style={[styles.card, {backgroundColor: theme.card}]}
            testID="article-card">
            {ARTICLE_PARAGRAPHS.map(paragraph =>
              paragraph.kind === 'quote' ? (
                <View
                  key={paragraph.id}
                  style={[styles.quote, {backgroundColor: theme.quoteBg}]}
                  testID={`article-quote-${paragraph.id}`}>
                  <Text style={[styles.quoteText, {color: theme.quoteText}]}>
                    {paragraph.text}
                  </Text>
                </View>
              ) : (
                <Text
                  key={paragraph.id}
                  style={[styles.body, {color: theme.body}]}
                  testID={`article-paragraph-${paragraph.id}`}>
                  {paragraph.text}
                </Text>
              ),
            )}
            <Pressable
              onPress={() => {}}
              accessibilityRole="link"
              testID="article-source-link">
              <Text style={[styles.link, {color: theme.accent}]}>
                查看原文 ›
              </Text>
            </Pressable>
            <View style={styles.tagRow} testID="article-tags">
              {ARTICLE.tags.map(tag => (
                <Text
                  key={tag}
                  style={[styles.tag, {color: theme.tagRaw}]}
                  testID={`article-tag-${tag}`}>
                  #{tag}
                </Text>
              ))}
            </View>
          </View>
        </ScrollView>
        <View
          style={[styles.toolbar, {borderTopColor: theme.divider}]}
          testID="article-toolbar">
          <Pressable
            style={styles.tool}
            onPress={() => setLiked(value => !value)}
            accessibilityRole="button"
            testID="article-tool-like">
            <Text
              style={[styles.toolText, {color: theme.meta}]}
              allowFontScaling={false}>
              {liked ? '♥ 已赞' : '♡ 赞 128'}
            </Text>
          </Pressable>
          <Pressable
            style={styles.tool}
            onPress={() => {}}
            accessibilityRole="button"
            testID="article-tool-comment">
            <Text
              style={[styles.toolText, {color: theme.meta}]}
              allowFontScaling={false}>
              ✎ 留言
            </Text>
          </Pressable>
          <Pressable
            style={styles.tool}
            onPress={() => setFavorite(value => !value)}
            accessibilityRole="button"
            testID="article-tool-favorite">
            <Text
              style={[styles.toolText, {color: theme.meta}]}
              allowFontScaling={false}>
              {favorite ? '★ 已收藏' : '☆ 收藏'}
            </Text>
          </Pressable>
          <Pressable
            style={styles.tool}
            onPress={() => {}}
            accessibilityRole="button"
            testID="article-tool-more">
            <Text
              style={[styles.toolText, {color: theme.meta}]}
              allowFontScaling={false}>
              ⋯ 更多
            </Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  safe: {
    flex: 1,
    // 横屏时 core SafeAreaView 会把摄像头孔避让区当成整高的左右 inset，页面会窄一截；显式写 0 让它通栏
    paddingLeft: 0,
    paddingRight: 0,
  },
  content: {
    paddingHorizontal: 14,
    paddingBottom: 24,
  },
  category: {
    marginTop: 8,
    fontSize: 12,
  },
  title: {
    marginTop: 8,
    fontSize: 22,
    lineHeight: 30,
    fontWeight: '700',
  },
  author: {
    marginTop: 8,
    marginBottom: 14,
    fontSize: 12,
  },
  card: {
    borderRadius: 14,
    padding: 16,
  },
  body: {
    fontSize: 16,
    lineHeight: 28,
    marginBottom: 12,
  },
  quote: {
    borderRadius: 10,
    padding: 14,
    marginBottom: 12,
  },
  quoteText: {
    fontSize: 15,
    lineHeight: 24,
  },
  link: {
    marginTop: 2,
    fontSize: 14,
    fontWeight: '600',
  },
  tagRow: {
    marginTop: 12,
    flexDirection: 'row',
    flexWrap: 'wrap',
    columnGap: 10,
    rowGap: 4,
  },
  tag: {
    fontSize: 12,
  },
  toolbar: {
    flexDirection: 'row',
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingVertical: 10,
  },
  tool: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 4,
  },
  toolText: {
    fontSize: 13,
  },
  themeToggle: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
  },
  themeToggleText: {
    fontSize: 12,
    fontWeight: '600',
  },
});
