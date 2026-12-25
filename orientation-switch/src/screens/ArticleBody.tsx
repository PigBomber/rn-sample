import React, {useState} from 'react';
import {Pressable, ScrollView, StyleSheet, Text, View} from 'react-native';
import {ARTICLE} from '../data';
import {ARTICLE_PADDING, palette} from '../theme';
import type {Comment} from '../types';

// 正文字号的三档
const FONT_STEPS = [15, 17, 19];
const FONT_STEP_LABELS = ['小', '标准', '大'];
const DEFAULT_FONT_STEP = 1;

type ArticleBodyProps = {
  comments: Comment[];
};

export function ArticleBody({comments}: ArticleBodyProps) {
  const [fontStep, setFontStep] = useState(DEFAULT_FONT_STEP);
  const [following, setFollowing] = useState(false);
  const [liked, setLiked] = useState(false);
  const [favorited, setFavorited] = useState(false);

  const fontSize = FONT_STEPS[fontStep];

  return (
    <ScrollView
      style={styles.scroll}
      testID="article-scroll"
      contentContainerStyle={styles.content}>
      <View style={styles.cover} testID="article-cover">
        <Text style={styles.coverText}>封面图</Text>
      </View>
      <Text style={styles.title}>{ARTICLE.title}</Text>
      <View style={styles.authorRow}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{ARTICLE.author.slice(0, 1)}</Text>
        </View>
        <Text style={styles.author}>{ARTICLE.author}</Text>
        <Text style={styles.date}>{ARTICLE.date}</Text>
        <View style={styles.authorSpace} />
        <Pressable
          style={[styles.pill, following ? styles.pillOn : null]}
          onPress={() => setFollowing(current => !current)}
          hitSlop={6}
          accessibilityRole="button"
          accessibilityLabel={following ? '取消关注' : '关注作者'}
          testID={following ? 'article-following' : 'article-follow'}>
          <Text style={[styles.pillText, following ? styles.pillTextOn : null]}>
            {following ? '已关注' : '+ 关注'}
          </Text>
        </Pressable>
      </View>
      <View style={styles.toolbar}>
        <Pressable
          style={styles.stepButton}
          onPress={() => setFontStep(current => Math.max(0, current - 1))}
          disabled={fontStep === 0}
          hitSlop={6}
          accessibilityRole="button"
          accessibilityLabel="减小字号"
          testID="article-font-down">
          <Text style={styles.stepButtonText}>A-</Text>
        </Pressable>
        <Text style={styles.stepLabel} testID="article-font-label">
          {FONT_STEP_LABELS[fontStep]}
        </Text>
        <Pressable
          style={styles.stepButton}
          onPress={() => setFontStep(current => Math.min(FONT_STEPS.length - 1, current + 1))}
          disabled={fontStep === FONT_STEPS.length - 1}
          hitSlop={6}
          accessibilityRole="button"
          accessibilityLabel="增大字号"
          testID="article-font-up">
          <Text style={styles.stepButtonText}>A+</Text>
        </Pressable>
        <View style={styles.toolbarSpace} />
        <Pressable
          style={[styles.tool, liked ? styles.toolOn : null]}
          onPress={() => setLiked(current => !current)}
          hitSlop={6}
          accessibilityRole="button"
          accessibilityLabel={liked ? '取消点赞' : '点赞'}
          testID={liked ? 'article-liked' : 'article-like'}>
          <Text style={[styles.toolText, liked ? styles.toolTextOn : null]}>
            {liked ? '已赞' : '点赞'} {ARTICLE.likes + (liked ? 1 : 0)}
          </Text>
        </Pressable>
        <Pressable
          style={styles.tool}
          onPress={() => setFavorited(current => !current)}
          hitSlop={6}
          accessibilityRole="button"
          accessibilityLabel={favorited ? '取消收藏' : '收藏'}
          testID={favorited ? 'article-favorited' : 'article-favorite'}>
          <Text style={[styles.toolText, favorited ? styles.toolTextOn : null]}>
            {favorited ? '已收藏' : '收藏'}
          </Text>
        </Pressable>
      </View>
      {ARTICLE.paragraphs.map((paragraph, index) => (
        <Text
          key={index}
          style={[styles.paragraph, {fontSize, lineHeight: Math.round(fontSize * 1.75)}]}
          testID={`article-para-${index}`}>
          {paragraph}
        </Text>
      ))}
      <Text style={styles.commentTitle} testID="article-comment-title">
        评论 {comments.length}
      </Text>
      {comments.map(comment => (
        <View key={comment.id} style={styles.comment} testID={`article-comment-${comment.id}`}>
          <Text style={styles.commentAuthor}>{comment.author}</Text>
          <Text style={styles.commentText}>{comment.text}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: ARTICLE_PADDING,
    paddingTop: 16,
    paddingBottom: 24,
  },
  cover: {
    width: '100%',
    aspectRatio: 16 / 9,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#2F6B9A',
    overflow: 'hidden',
  },
  coverText: {
    fontSize: 15,
    color: 'rgba(255, 255, 255, 0.85)',
  },
  title: {
    marginTop: 16,
    fontSize: 22,
    lineHeight: 30,
    fontWeight: '700',
    color: palette.textPrimary,
  },
  authorRow: {
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#D9C7A8',
  },
  avatarText: {
    fontSize: 15,
    color: '#FFFFFF',
  },
  author: {
    marginLeft: 8,
    fontSize: 14,
    color: palette.textPrimary,
  },
  date: {
    marginLeft: 8,
    fontSize: 13,
    color: palette.textSecondary,
  },
  authorSpace: {
    flex: 1,
  },
  pill: {
    height: 30,
    paddingHorizontal: 12,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: palette.primary,
  },
  pillOn: {
    borderColor: palette.divider,
    backgroundColor: palette.page,
  },
  pillText: {
    fontSize: 13,
    lineHeight: 28,
    color: palette.primary,
  },
  pillTextOn: {
    color: palette.textSecondary,
  },
  toolbar: {
    marginTop: 16,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: palette.divider,
  },
  stepButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: palette.primary,
  },
  stepLabel: {
    width: 40,
    textAlign: 'center',
    fontSize: 13,
    color: palette.textSecondary,
  },
  toolbarSpace: {
    flex: 1,
  },
  tool: {
    height: 32,
    paddingHorizontal: 8,
    justifyContent: 'center',
  },
  toolOn: {
    borderRadius: 16,
    backgroundColor: palette.tint,
  },
  toolText: {
    fontSize: 14,
    color: palette.textPrimary,
  },
  toolTextOn: {
    color: palette.primary,
    fontWeight: '600',
  },
  paragraph: {
    marginTop: 16,
    color: palette.textPrimary,
  },
  commentTitle: {
    marginTop: 24,
    fontSize: 16,
    fontWeight: '600',
    color: palette.textPrimary,
  },
  comment: {
    marginTop: 12,
    padding: 12,
    borderRadius: 10,
    backgroundColor: palette.page,
  },
  commentAuthor: {
    fontSize: 13,
    fontWeight: '600',
    color: palette.textPrimary,
  },
  commentText: {
    marginTop: 4,
    fontSize: 14,
    lineHeight: 22,
    color: palette.textPrimary,
  },
});
