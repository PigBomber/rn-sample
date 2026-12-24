import React, {useMemo, useState} from 'react';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {EditProfileDialog} from '../components/EditProfileDialog';
import {FilterDialog} from '../components/FilterDialog';
import {Header} from '../components/Header';
import {
  DEFAULT_FILTER,
  DEFAULT_PROFILE,
  FilterState,
  POSTS,
  SORTS,
  TIME_RANGES,
  applyFilter,
  countActiveFilter,
  formatMinutes,
} from '../data';
import {palette} from '../theme';
import {ScreenProps} from '../types';

type OpenDialog = 'none' | 'edit' | 'filter';

function describeFilter(filter: FilterState): string {
  const parts: string[] = [];
  if (filter.types.length > 0) {
    parts.push(filter.types.join('、'));
  }
  const range = TIME_RANGES.find(option => option.key === filter.time);
  if (range && range.key !== DEFAULT_FILTER.time) {
    parts.push(range.label);
  }
  const sort = SORTS.find(option => option.key === filter.sort);
  if (sort && sort.key !== DEFAULT_FILTER.sort) {
    parts.push(sort.label);
  }
  return parts.length > 0 ? parts.join(' · ') : '全部动态';
}

export function ProfileScreen({onBack}: ScreenProps) {
  const [profile, setProfile] = useState(DEFAULT_PROFILE);
  const [filter, setFilter] = useState<FilterState>(DEFAULT_FILTER);
  const [dialog, setDialog] = useState<OpenDialog>('none');

  const posts = useMemo(() => applyFilter(POSTS, filter), [filter]);
  const activeCount = countActiveFilter(filter);
  const closeDialog = () => setDialog('none');

  return (
    <SafeAreaView style={styles.root} testID="profile-screen">
      <Header
        title="个人主页"
        onBack={onBack}
        ownsTopInset={false}
        testID="profile-header"
        actions={[
          {key: 'edit', label: '编辑资料', onPress: () => setDialog('edit')},
        ]}
      />
      <ScrollView testID="profile-feed" contentContainerStyle={styles.content}>
        <View style={styles.profileCard}>
          <View style={styles.profileTop}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{profile.avatarText}</Text>
            </View>
            <View style={styles.profileInfo}>
              <Text style={styles.nickname} testID="profile-nickname">
                {profile.nickname}
              </Text>
              <Text style={styles.userId}>{profile.userId}</Text>
              <Text style={styles.bio} testID="profile-bio">
                {profile.bio}
              </Text>
            </View>
          </View>
          <View style={styles.stats}>
            <View style={styles.stat}>
              <Text style={styles.statValue}>{POSTS.length}</Text>
              <Text style={styles.statLabel}>动态</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statValue}>{profile.following}</Text>
              <Text style={styles.statLabel}>关注</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statValue}>{profile.followers}</Text>
              <Text style={styles.statLabel}>粉丝</Text>
            </View>
          </View>
        </View>
        <View style={styles.filterBar}>
          <Pressable
            style={styles.filterButton}
            onPress={() => setDialog('filter')}
            accessibilityRole="button"
            testID="profile-filter">
            <Text style={styles.filterButtonText}>筛选动态</Text>
            {activeCount > 0 ? (
              <View style={styles.filterBadge}>
                <Text style={styles.filterBadgeText}>{activeCount}</Text>
              </View>
            ) : null}
          </Pressable>
          <Text style={styles.filterSummary} testID="profile-filter-summary">
            {describeFilter(filter)}
          </Text>
        </View>
        {posts.map(post => (
          <View key={post.id} style={styles.post} testID={`profile-post-${post.id}`}>
            <View style={styles.postMeta}>
              <Text style={styles.postType}>{post.type}</Text>
              <Text style={styles.postTime}>{formatMinutes(post.minutesAgo)}</Text>
            </View>
            <Text style={styles.postText}>{post.text}</Text>
            <View style={styles.postActions}>
              <Text style={styles.postStat}>赞 {post.likes}</Text>
              <Text style={styles.postStat}>评论 {post.comments}</Text>
            </View>
          </View>
        ))}
        {posts.length === 0 ? (
          <Text style={styles.empty}>没有符合条件的动态</Text>
        ) : null}
      </ScrollView>
      <EditProfileDialog
        visible={dialog === 'edit'}
        profile={profile}
        onCancel={closeDialog}
        onSave={next => {
          setProfile(next);
          closeDialog();
        }}
      />
      <FilterDialog
        visible={dialog === 'filter'}
        value={filter}
        onCancel={closeDialog}
        onApply={next => {
          setFilter(next);
          closeDialog();
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: palette.page,
    // 横屏时 core SafeAreaView 把摄像头孔的避让区当成整高的左右 inset，页面会窄一截；显式写 0 让它通栏
    paddingLeft: 0,
    paddingRight: 0,
  },
  content: {
    padding: 12,
  },
  profileCard: {
    padding: 16,
    borderRadius: 12,
    backgroundColor: palette.card,
  },
  profileTop: {
    flexDirection: 'row',
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.tint,
  },
  avatarText: {
    fontSize: 26,
    fontWeight: '600',
    color: palette.primary,
  },
  profileInfo: {
    flex: 1,
    marginLeft: 12,
  },
  nickname: {
    fontSize: 18,
    fontWeight: '600',
    color: palette.textPrimary,
  },
  userId: {
    marginTop: 2,
    fontSize: 12,
    color: palette.textSecondary,
  },
  bio: {
    marginTop: 6,
    fontSize: 14,
    lineHeight: 20,
    color: palette.textPrimary,
  },
  stats: {
    marginTop: 16,
    flexDirection: 'row',
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 17,
    fontWeight: '600',
    color: palette.textPrimary,
  },
  statLabel: {
    marginTop: 2,
    fontSize: 12,
    color: palette.textSecondary,
  },
  filterBar: {
    marginTop: 12,
    marginBottom: 4,
    flexDirection: 'row',
    alignItems: 'center',
  },
  filterButton: {
    height: 32,
    paddingHorizontal: 12,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: palette.card,
  },
  filterButtonText: {
    fontSize: 14,
    color: palette.textPrimary,
  },
  filterBadge: {
    marginLeft: 6,
    minWidth: 18,
    height: 18,
    paddingHorizontal: 5,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.primary,
  },
  filterBadgeText: {
    fontSize: 11,
    color: palette.card,
  },
  filterSummary: {
    flex: 1,
    marginLeft: 10,
    fontSize: 13,
    color: palette.textSecondary,
  },
  post: {
    marginTop: 8,
    padding: 14,
    borderRadius: 12,
    backgroundColor: palette.card,
  },
  postMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  postType: {
    fontSize: 12,
    color: palette.primary,
  },
  postTime: {
    fontSize: 12,
    color: palette.textSecondary,
  },
  postText: {
    marginTop: 8,
    fontSize: 15,
    lineHeight: 22,
    color: palette.textPrimary,
  },
  postActions: {
    marginTop: 8,
    flexDirection: 'row',
  },
  postStat: {
    marginRight: 16,
    fontSize: 13,
    color: palette.textSecondary,
  },
  empty: {
    marginTop: 32,
    textAlign: 'center',
    fontSize: 14,
    color: palette.textSecondary,
  },
});
