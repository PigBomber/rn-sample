import React, {useRef, useState} from 'react';
import {Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View} from 'react-native';
import {Header} from '../components/Header';
import {COMMENTS, Comment, DAY_PLANS, DayPlan, GUIDE, GUIDE_TABS, GuideTab, QUESTIONS, Question} from '../data/guide';
import {palette} from '../theme';
import {ScreenProps} from '../types';

function CommentRow({comment}: {comment: Comment}) {
  return (
    <View style={styles.card} testID={`guide-comment-${comment.id}`}>
      <View style={styles.commentHead}>
        <View style={[styles.commentAvatar, {backgroundColor: comment.color}]}>
          <Text style={styles.commentAvatarText}>{comment.name.slice(0, 1)}</Text>
        </View>
        <View style={styles.commentMeta}>
          <Text style={styles.commentName}>{comment.name}</Text>
          <Text style={styles.commentTime}>{comment.time}</Text>
        </View>
      </View>
      <Text style={styles.cardText}>{comment.content}</Text>
      <Text style={styles.cardFoot}>{`点赞 ${comment.likes}`}</Text>
    </View>
  );
}

function PlanCard({plan}: {plan: DayPlan}) {
  return (
    <View style={styles.card} testID={`guide-plan-${plan.id}`}>
      <Text style={styles.cardTitle}>{`${plan.day} · ${plan.place}`}</Text>
      {plan.paragraphs.map((paragraph, index) => (
        <Text key={index} style={styles.cardText}>
          {paragraph}
        </Text>
      ))}
    </View>
  );
}

function QuestionRow({question}: {question: Question}) {
  return (
    <View style={styles.card} testID={`guide-question-${question.id}`}>
      <Text style={styles.cardTitle}>{`问：${question.question}`}</Text>
      <Text style={styles.cardText}>{`答：${question.answer}`}</Text>
      <Text style={styles.cardFoot}>{`${question.asks} 人问过`}</Text>
    </View>
  );
}

// 攻略详情页：头图 + 标题信息 + 页签 + 当前页签的列表
export function GuideScreen({onBack}: ScreenProps) {
  const [tab, setTab] = useState<GuideTab>('comments');
  const listRef = useRef<ScrollView>(null);

  const selectTab = (key: GuideTab) => {
    setTab(key);
    listRef.current?.scrollTo({y: 0, animated: false});
  };

  return (
    <SafeAreaView style={styles.root} testID="guide">
      <Header title="攻略详情" onBack={onBack} insetOwner={false} testID="guide-header" />
      <View style={styles.cover} testID="guide-cover">
        <View style={styles.sun} />
        <View style={styles.mountainFar} />
        <View style={styles.mountainNear} />
        <View style={styles.sea} />
        <View style={styles.coverLabel}>
          <Text style={styles.coverLabelText}>{GUIDE.location}</Text>
        </View>
      </View>
      <View style={styles.summary} testID="guide-summary">
        <Text style={styles.guideTitle} numberOfLines={2} testID="guide-title">
          {GUIDE.title}
        </Text>
        <View style={styles.guideMeta}>
          <View style={[styles.guideAvatar, {backgroundColor: GUIDE.avatarColor}]} />
          <Text style={styles.guideAuthor}>{GUIDE.author}</Text>
          <Text style={styles.guideStats}>{GUIDE.stats}</Text>
        </View>
      </View>
      <View style={styles.tabs} testID="guide-tabs">
        {GUIDE_TABS.map(item => {
          const selected = item.key === tab;
          return (
            <Pressable
              key={item.key}
              style={styles.tab}
              onPress={() => selectTab(item.key)}
              accessibilityRole="tab"
              accessibilityState={{selected}}
              testID={`guide-tab-${item.key}`}>
              <Text style={[styles.tabText, selected && styles.tabTextSelected]}>
                {`${item.label} ${item.count}`}
              </Text>
              {selected ? <View style={styles.tabLine} /> : null}
            </Pressable>
          );
        })}
      </View>
      <ScrollView
        ref={listRef}
        style={styles.list}
        contentContainerStyle={styles.listContent}
        testID="guide-list">
        {tab === 'comments' ? COMMENTS.map(comment => <CommentRow key={comment.id} comment={comment} />) : null}
        {tab === 'itinerary' ? DAY_PLANS.map(plan => <PlanCard key={plan.id} plan={plan} />) : null}
        {tab === 'qa' ? QUESTIONS.map(question => <QuestionRow key={question.id} question={question} />) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  // 页面根是唯一的上下 inset owner；左右显式写 0，横屏时不给摄像头孔留侧边避让
  root: {
    flex: 1,
    paddingLeft: 0,
    paddingRight: 0,
    backgroundColor: palette.page,
  },
  // 头图：宽度铺满，高度随宽度按 16:9 变化
  cover: {
    width: '100%',
    aspectRatio: 16 / 9,
    backgroundColor: '#BBD7F7',
    overflow: 'hidden',
  },
  sun: {
    position: 'absolute',
    top: '14%',
    right: '12%',
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#FFD666',
  },
  mountainFar: {
    position: 'absolute',
    left: '-8%',
    bottom: '18%',
    width: 220,
    height: 220,
    backgroundColor: '#7FA8E8',
    transform: [{rotate: '45deg'}],
  },
  mountainNear: {
    position: 'absolute',
    left: '10%',
    bottom: '-2%',
    width: 200,
    height: 200,
    backgroundColor: '#5B8DEF',
    transform: [{rotate: '45deg'}],
  },
  sea: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '26%',
    backgroundColor: '#3F8EE8',
  },
  coverLabel: {
    position: 'absolute',
    left: 16,
    bottom: 14,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
  },
  coverLabelText: {
    fontSize: 12,
    color: '#FFFFFF',
  },
  summary: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 12,
    backgroundColor: palette.card,
  },
  guideTitle: {
    fontSize: 18,
    lineHeight: 26,
    fontWeight: '600',
    color: palette.textPrimary,
  },
  guideMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  guideAvatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
  },
  guideAuthor: {
    marginLeft: 8,
    fontSize: 13,
    color: palette.textPrimary,
  },
  guideStats: {
    marginLeft: 10,
    fontSize: 13,
    color: palette.textSecondary,
  },
  tabs: {
    flexDirection: 'row',
    backgroundColor: palette.card,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: palette.divider,
  },
  tab: {
    flex: 1,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabText: {
    fontSize: 15,
    color: palette.textSecondary,
  },
  tabTextSelected: {
    color: palette.primary,
    fontWeight: '600',
  },
  tabLine: {
    position: 'absolute',
    bottom: 0,
    width: 24,
    height: 2,
    borderRadius: 1,
    backgroundColor: palette.primary,
  },
  list: {
    flex: 1,
    flexGrow: 1,
    flexShrink: 1,
  },
  listContent: {
    padding: 12,
  },
  card: {
    marginBottom: 12,
    padding: 14,
    borderRadius: 10,
    backgroundColor: palette.card,
  },
  cardTitle: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '600',
    color: palette.textPrimary,
  },
  cardText: {
    marginTop: 8,
    fontSize: 15,
    lineHeight: 22,
    color: palette.textPrimary,
  },
  cardFoot: {
    marginTop: 8,
    fontSize: 12,
    color: palette.textSecondary,
  },
  commentHead: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  commentAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  commentAvatarText: {
    fontSize: 14,
    color: '#FFFFFF',
  },
  commentMeta: {
    marginLeft: 10,
  },
  commentName: {
    fontSize: 14,
    fontWeight: '600',
    color: palette.textPrimary,
  },
  commentTime: {
    marginTop: 2,
    fontSize: 12,
    color: palette.textSecondary,
  },
});
