import React, {useCallback, useEffect, useMemo, useState} from 'react';
import type {ReactNode} from 'react';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import Video from 'react-native-video';
import {COMMENTS, Comment, VIDEO} from '../data';
import {palette} from '../theme';
import {ScreenProps} from '../types';

const AVATAR_COLORS = ['#0A59F7', '#E8734A', '#2BA471', '#7B61FF', '#F2A93B', '#3491FA'];
const LIKE_COLOR = '#F53F3F';

// 两个圆 + 一个旋转 45° 的方块拼成的心形
function HeartGlyph({size, color}: {size: number; color: string}) {
  const lobe = size * 0.56;
  return (
    <View style={{width: size, height: size * 0.92, alignItems: 'center', justifyContent: 'flex-end'}}>
      <View
        style={{
          position: 'absolute',
          left: 0,
          bottom: size * 0.3,
          width: lobe,
          height: lobe,
          borderRadius: lobe / 2,
          backgroundColor: color,
        }}
      />
      <View
        style={{
          position: 'absolute',
          right: 0,
          bottom: size * 0.3,
          width: lobe,
          height: lobe,
          borderRadius: lobe / 2,
          backgroundColor: color,
        }}
      />
      <View
        style={{
          width: size * 0.64,
          height: size * 0.64,
          marginBottom: size * 0.08,
          backgroundColor: color,
          transform: [{rotate: '45deg'}],
        }}
      />
    </View>
  );
}

// 圆角矩形 + 左下角一个小尾巴的对话气泡
function BubbleGlyph({size, color}: {size: number; color: string}) {
  return (
    <View style={{width: size, height: size * 0.86}}>
      <View style={{width: size, height: size * 0.7, borderRadius: size * 0.18, backgroundColor: color}} />
      <View
        style={{
          position: 'absolute',
          left: size * 0.2,
          bottom: 0,
          width: 0,
          height: 0,
          borderRightWidth: size * 0.16,
          borderTopWidth: size * 0.16,
          borderRightColor: 'transparent',
          borderTopColor: color,
        }}
      />
    </View>
  );
}

// 一条横杠加一个三角的分享箭头
function ShareGlyph({size, color}: {size: number; color: string}) {
  return (
    <View style={{flexDirection: 'row', alignItems: 'center'}}>
      <View
        style={{
          width: size * 0.5,
          height: size * 0.16,
          borderTopLeftRadius: 2,
          borderBottomLeftRadius: 2,
          backgroundColor: color,
        }}
      />
      <View
        style={{
          width: 0,
          height: 0,
          borderTopWidth: size * 0.36,
          borderBottomWidth: size * 0.36,
          borderLeftWidth: size * 0.42,
          borderTopColor: 'transparent',
          borderBottomColor: 'transparent',
          borderLeftColor: color,
        }}
      />
    </View>
  );
}

function CloseGlyph({size}: {size: number}) {
  const bar = {
    position: 'absolute' as const,
    left: (size - 2) / 2,
    top: -1,
    width: 2,
    height: size + 2,
    borderRadius: 1,
    backgroundColor: palette.textPrimary,
  };
  return (
    <View style={{width: size, height: size}}>
      <View style={[bar, {transform: [{rotate: '45deg'}]}]} />
      <View style={[bar, {transform: [{rotate: '-45deg'}]}]} />
    </View>
  );
}

function ActionButton({
  label,
  count,
  active = false,
  onPress,
  children,
  testID,
}: {
  label: string;
  count: number | string;
  active?: boolean;
  onPress: () => void;
  children: ReactNode;
  testID?: string;
}) {
  return (
    <Pressable
      style={styles.action}
      onPress={onPress}
      hitSlop={6}
      accessibilityRole="button"
      accessibilityLabel={`${label} ${count}`}
      testID={testID}>
      <View style={[styles.actionIcon, active && styles.actionIconActive]}>{children}</View>
      <Text style={styles.actionText}>{count}</Text>
    </Pressable>
  );
}

// 评论面板：标题 + 列表 + 输入行。输入框里的草稿是面板自己的状态。
function CommentPanel({
  comments,
  onClose,
  onSend,
}: {
  comments: Comment[];
  onClose: () => void;
  onSend: (text: string) => void;
}) {
  const [draft, setDraft] = useState('');

  const send = useCallback(() => {
    const text = draft.trim();
    if (!text) {
      return;
    }
    onSend(text);
    setDraft('');
  }, [draft, onSend]);

  return (
    <View style={styles.panel} testID="comment-panel">
      <View style={styles.panelHeader}>
        <Text style={styles.panelTitle}>评论 {comments.length}</Text>
        <Pressable
          style={styles.closeButton}
          onPress={onClose}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel="关闭评论"
          testID="comment-close">
          <CloseGlyph size={14} />
        </Pressable>
      </View>
      <ScrollView style={styles.panelList} testID="comment-list">
        {comments.map((comment, index) => (
          <View key={comment.id} style={styles.commentItem} testID={`comment-${comment.id}`}>
            <View
              style={[
                styles.avatar,
                {backgroundColor: AVATAR_COLORS[index % AVATAR_COLORS.length]},
              ]}>
              <Text style={styles.avatarText}>{comment.author.slice(0, 1)}</Text>
            </View>
            <View style={styles.commentBody}>
              <Text style={styles.commentAuthor} numberOfLines={1}>
                {comment.author}
              </Text>
              <Text style={styles.commentText}>{comment.text}</Text>
              <Text style={styles.commentMeta}>
                {comment.time} · 回复
              </Text>
            </View>
            <Text style={styles.commentLikes}>{comment.likes} 赞</Text>
          </View>
        ))}
        <View style={styles.listTail} />
      </ScrollView>
      <View style={styles.inputRow}>
        <TextInput
          value={draft}
          onChangeText={setDraft}
          placeholder="说点什么…"
          placeholderTextColor={palette.textSecondary}
          style={styles.input}
          returnKeyType="send"
          onSubmitEditing={send}
          accessibilityLabel="写评论"
          testID="comment-input"
        />
        <Pressable
          style={styles.sendButton}
          onPress={send}
          accessibilityRole="button"
          accessibilityLabel="发送"
          testID="comment-send">
          <Text style={styles.sendText}>发送</Text>
        </Pressable>
      </View>
    </View>
  );
}

export function ShortVideoScreen({onBack}: ScreenProps) {
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const [liked, setLiked] = useState(false);
  const [commentsOpen, setCommentsOpen] = useState(false);
  const [sent, setSent] = useState<Comment[]>([]);

  const comments = useMemo(() => [...sent, ...COMMENTS], [sent]);
  const send = useCallback((text: string) => {
    setSent(list => [
      {id: `me-${Date.now()}`, author: '我', text, likes: 0, time: '刚刚'},
      ...list,
    ]);
  }, []);

  // 视频铺到状态栏下面，状态栏图标换成浅色；离开页面时恢复
  useEffect(() => {
    StatusBar.setBarStyle('light-content', true);
    return () => StatusBar.setBarStyle('dark-content', true);
  }, []);

  return (
    <View style={styles.root} testID="short-video">
      {/* 视频铺满整个窗口，状态栏和导航指示条下面也是视频 */}
      <Video
        source={{uri: VIDEO.url}}
        style={StyleSheet.absoluteFill}
        resizeMode="contain"
        paused={paused}
        repeat
        progressUpdateInterval={250}
        onProgress={data => {
          if (data.seekableDuration > 0) {
            setProgress(data.currentTime / data.seekableDuration);
          }
        }}
      />
      <Pressable
        style={StyleSheet.absoluteFill}
        onPress={() => setPaused(value => !value)}
        accessible={false}
        testID="video-tap">
        {paused ? (
          <View style={styles.bigPlay}>
            <PlayGlyph size={30} />
          </View>
        ) : null}
      </Pressable>

      {/* 浮层：整屏 SafeAreaView 负责避让状态栏和导航指示条，返回键浮在视频上 */}
      <SafeAreaView style={styles.safe} pointerEvents="box-none">
        <View style={styles.topBar}>
          <Pressable
            style={styles.backButton}
            hitSlop={8}
            onPress={onBack}
            accessibilityRole="button"
            accessibilityLabel="返回"
            testID="short-video-back">
            <View style={styles.backIcon} />
          </Pressable>
        </View>

        <View style={styles.stage} testID="video-stage">
          <View style={styles.actions} pointerEvents="box-none">
            <ActionButton
              label="赞"
              count={liked ? 2301 : 2300}
              active={liked}
              onPress={() => setLiked(value => !value)}
              testID="like-button">
              <HeartGlyph size={22} color="#FFFFFF" />
            </ActionButton>
            <ActionButton
              label="评论"
              count={comments.length}
              onPress={() => setCommentsOpen(true)}
              testID="comment-button">
              <BubbleGlyph size={22} color="#FFFFFF" />
            </ActionButton>
            <ActionButton label="分享" count="分享" onPress={() => {}}>
              <ShareGlyph size={24} color="#FFFFFF" />
            </ActionButton>
          </View>

          <Text style={styles.caption} numberOfLines={2}>
            @{VIDEO.author}
            {'\n'}
            {VIDEO.title}
          </Text>

          <View style={styles.progressTrack} pointerEvents="none" testID="video-progress">
            <View style={[styles.progressFill, {width: `${progress * 100}%`}]} />
          </View>

          {commentsOpen ? (
            <CommentPanel
              comments={comments}
              onClose={() => setCommentsOpen(false)}
              onSend={send}
            />
          ) : null}
        </View>
      </SafeAreaView>
    </View>
  );
}

function PlayGlyph({size}: {size: number}) {
  return (
    <View
      style={{
        width: 0,
        height: 0,
        marginLeft: size * 0.12,
        borderTopWidth: size * 0.5,
        borderBottomWidth: size * 0.5,
        borderLeftWidth: size * 0.8,
        borderTopColor: 'transparent',
        borderBottomColor: 'transparent',
        borderLeftColor: '#FFFFFF',
      }}
    />
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#000000',
  },
  // 铺满窗口的浮层，自己的 padding 就是状态栏和导航指示条的避让。
    // 只避让上下：横屏时 RNOH 的 SafeAreaView 会把摄像头孔的避让区当成整高的左右 inset，
    // 通到窗口左右边的内容要显式写 0
  safe: {
    ...StyleSheet.absoluteFillObject,
    paddingLeft: 0,
    paddingRight: 0,
  },
  topBar: {
    height: 44,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 8,
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.35)',
  },
  backIcon: {
    width: 10,
    height: 10,
    marginLeft: 3,
    borderLeftWidth: 2,
    borderBottomWidth: 2,
    borderColor: '#FFFFFF',
    transform: [{rotate: '45deg'}],
  },
  // 状态栏避让和返回键以下、导航指示条以上的区域
  stage: {
    flex: 1,
  },
  bigPlay: {
    position: 'absolute',
    left: '50%',
    top: '50%',
    width: 64,
    height: 64,
    marginLeft: -32,
    marginTop: -32,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
  },
  actions: {
    position: 'absolute',
    right: 12,
    bottom: 32,
    alignItems: 'center',
  },
  action: {
    alignItems: 'center',
    marginBottom: 16,
  },
  actionIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.35)',
  },
  actionIconActive: {
    backgroundColor: LIKE_COLOR,
  },
  actionText: {
    marginTop: 4,
    fontSize: 12,
    color: '#FFFFFF',
  },
  caption: {
    position: 'absolute',
    left: 12,
    bottom: 32,
    right: 80,
    fontSize: 14,
    lineHeight: 20,
    color: '#FFFFFF',
  },
  progressTrack: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
  },
  progressFill: {
    height: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
  },
  panel: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '60%',
    backgroundColor: palette.card,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    overflow: 'hidden',
  },
  panelHeader: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingLeft: 16,
    paddingRight: 8,
  },
  panelTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: palette.textPrimary,
  },
  closeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.06)',
  },
  panelList: {
    flex: 1,
  },
  commentItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 15,
    color: '#FFFFFF',
  },
  commentBody: {
    flex: 1,
    marginLeft: 10,
  },
  commentAuthor: {
    fontSize: 13,
    color: palette.textSecondary,
  },
  commentText: {
    marginTop: 2,
    fontSize: 15,
    lineHeight: 21,
    color: palette.textPrimary,
  },
  commentMeta: {
    marginTop: 4,
    fontSize: 12,
    color: palette.textSecondary,
  },
  commentLikes: {
    marginLeft: 8,
    marginTop: 2,
    fontSize: 12,
    color: palette.textSecondary,
  },
  listTail: {
    height: 16,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingTop: 8,
    paddingBottom: 12,
  },
  input: {
    flex: 1,
    height: 38,
    borderRadius: 19,
    paddingHorizontal: 14,
    fontSize: 14,
    backgroundColor: palette.page,
    color: palette.textPrimary,
  },
  sendButton: {
    marginLeft: 8,
    height: 34,
    paddingHorizontal: 16,
    borderRadius: 17,
    justifyContent: 'center',
    backgroundColor: palette.primary,
  },
  sendText: {
    fontSize: 14,
    color: '#FFFFFF',
  },
});
