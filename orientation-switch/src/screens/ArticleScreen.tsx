import React, {useCallback, useState} from 'react';
import {
  KeyboardAvoidingView,
  SafeAreaView,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';
import {CommentBar} from '../components/CommentBar';
import {Header} from '../components/Header';
import {INITIAL_COMMENTS} from '../data';
import {palette} from '../theme';
import type {Comment} from '../types';
import {ArticleBody} from './ArticleBody';

// 正文和评论输入栏共用一份评论列表
function ArticlePane() {
  const [comments, setComments] = useState<Comment[]>(INITIAL_COMMENTS);

  const send = useCallback((text: string) => {
    setComments(previous => [
      ...previous,
      {id: `c${previous.length + 1}`, author: '我', text},
    ]);
  }, []);

  return (
    <>
      <ArticleBody comments={comments} />
      <CommentBar onSend={send} />
    </>
  );
}

type ArticleScreenProps = {
  onBack: () => void;
};

export function ArticleScreen({onBack}: ArticleScreenProps) {
  const {width, height} = useWindowDimensions();

  // 横屏和竖屏是两套排版，方向变了整块重排
  const layout = width > height ? 'landscape' : 'portrait';

  return (
    <KeyboardAvoidingView style={styles.root} behavior="padding">
      <SafeAreaView style={styles.safe} testID="article">
        <Header title="文章" onBack={onBack} ownsTopInset={false} testID="article-header" />
        <View key={layout} style={styles.body} testID="article-body">
          <ArticlePane />
        </View>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: palette.card,
  },
  safe: {
    flex: 1,
    // 横屏时 core SafeAreaView 把摄像头孔的避让区当成整高的左右 inset，页面会窄一截；显式写 0 让它通栏
    paddingLeft: 0,
    paddingRight: 0,
  },
  body: {
    flex: 1,
  },
});
