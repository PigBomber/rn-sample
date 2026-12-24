import React, {useMemo, useState} from 'react';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import {ActionSheet, ActionSheetItem} from '../components/ActionSheet';
import {ConfirmDialog} from '../components/ConfirmDialog';
import {Header} from '../components/Header';
import {
  FILES,
  FileItem,
  KIND_LABEL,
  SORT_OPTIONS,
  SortKey,
  kindTint,
  sortFiles,
} from '../data';
import {palette} from '../theme';
import {ScreenProps} from '../types';

type OpenSheet =
  | {kind: 'sort'}
  | {kind: 'more'}
  | {kind: 'file'; file: FileItem}
  | null;

const PAGE_PADDING = 12;
const CELL_PADDING = 6;

function TrashIcon() {
  return (
    <View style={styles.trashIcon}>
      <View style={styles.trashHandle} />
      <View style={styles.trashLid} />
      <View style={styles.trashBody} />
    </View>
  );
}

function MoreIcon() {
  return (
    <View style={styles.moreIcon}>
      <View style={styles.dot} />
      <View style={styles.dot} />
      <View style={styles.dot} />
    </View>
  );
}

function formatSize(size: number) {
  return size < 1 ? `${Math.round(size * 1024)} KB` : `${size} MB`;
}

type FileCardProps = {
  file: FileItem;
  onDelete: () => void;
  onMore: () => void;
};

function FileCard({file, onDelete, onMore}: FileCardProps) {
  const tint = kindTint(file.kind);
  return (
    <View style={styles.card} testID={`file-card-${file.id}`}>
      <View style={[styles.badge, {backgroundColor: tint.bg}]}>
        <Text style={[styles.badgeText, {color: tint.fg}]}>
          {KIND_LABEL[file.kind]}
        </Text>
      </View>
      <Text style={styles.name} numberOfLines={1}>
        {file.name}
      </Text>
      <Text style={styles.meta} numberOfLines={1}>
        {formatSize(file.size)} · {file.modified}
      </Text>
      <View style={styles.cardActions}>
        <Pressable
          style={styles.iconButton}
          hitSlop={6}
          onPress={onDelete}
          accessibilityRole="button"
          accessibilityLabel={`删除${file.name}`}
          testID={`file-delete-${file.id}`}>
          <TrashIcon />
        </Pressable>
        <Pressable
          style={styles.iconButton}
          hitSlop={6}
          onPress={onMore}
          accessibilityRole="button"
          accessibilityLabel={`${file.name}的更多操作`}
          testID={`file-more-${file.id}`}>
          <MoreIcon />
        </Pressable>
      </View>
    </View>
  );
}

export function FileScreen({onBack}: ScreenProps) {
  const {width: windowWidth} = useWindowDimensions();
  const columns = windowWidth < 600 ? 2 : windowWidth < 840 ? 3 : 4;

  const [files, setFiles] = useState(FILES);
  const [sortKey, setSortKey] = useState<SortKey>('modified');
  const [sheet, setSheet] = useState<OpenSheet>(null);
  const [deleting, setDeleting] = useState<FileItem | null>(null);

  const sorted = useMemo(() => sortFiles(files, sortKey), [files, sortKey]);
  const closeSheet = () => setSheet(null);

  let sheetTitle: string | undefined;
  let sheetItems: ActionSheetItem[] = [];
  if (sheet?.kind === 'sort') {
    sheetTitle = '排序方式';
    sheetItems = SORT_OPTIONS.map(option => ({
      key: option.key,
      label: option.label,
      selected: option.key === sortKey,
      onSelect: () => {
        setSortKey(option.key);
        closeSheet();
      },
    }));
  } else if (sheet?.kind === 'more') {
    sheetItems = [
      {key: 'hidden', label: '显示隐藏文件', onSelect: closeSheet},
      {key: 'recycle', label: '回收站', onSelect: closeSheet},
      {key: 'export', label: '导出全部', onSelect: closeSheet},
    ];
  } else if (sheet?.kind === 'file') {
    sheetTitle = sheet.file.name;
    sheetItems = [
      {key: 'share', label: '分享', onSelect: closeSheet},
      {key: 'copy', label: '复制到', onSelect: closeSheet},
      {key: 'move', label: '移动到', onSelect: closeSheet},
      {key: 'favorite', label: '添加到收藏', onSelect: closeSheet},
    ];
  }

  return (
    <SafeAreaView style={styles.root} testID="file-screen">
      <Header
        title="文件"
        onBack={onBack}
        ownsTopInset={false}
        testID="file-header"
        actions={[
          {key: 'sort', label: '排序', onPress: () => setSheet({kind: 'sort'})},
          {key: 'more', label: '更多', onPress: () => setSheet({kind: 'more'})},
        ]}
      />
      <ScrollView
        testID="file-grid"
        contentContainerStyle={styles.gridContent}>
        <View style={styles.grid}>
          {sorted.map(file => (
            <View
              key={file.id}
              style={[styles.cell, {width: `${100 / columns}%`}]}>
              <FileCard
                file={file}
                onDelete={() => setDeleting(file)}
                onMore={() => setSheet({kind: 'file', file})}
              />
            </View>
          ))}
        </View>
      </ScrollView>
      {sheet ? (
        <ActionSheet
          title={sheetTitle}
          items={sheetItems}
          onCancel={closeSheet}
          testID="file-sheet"
        />
      ) : null}
      <ConfirmDialog
        visible={deleting !== null}
        title={deleting ? `删除「${deleting.name}」？` : ''}
        message="删除后可在回收站中找回"
        onCancel={() => setDeleting(null)}
        onConfirm={() => {
          if (deleting) {
            setFiles(prev => prev.filter(file => file.id !== deleting.id));
          }
          setDeleting(null);
        }}
        testID="file-confirm"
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
  gridContent: {
    padding: PAGE_PADDING - CELL_PADDING,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  cell: {
    padding: CELL_PADDING,
  },
  card: {
    padding: 12,
    borderRadius: 12,
    backgroundColor: palette.card,
  },
  badge: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  name: {
    marginTop: 10,
    fontSize: 14,
    fontWeight: '500',
    color: palette.textPrimary,
  },
  meta: {
    marginTop: 4,
    fontSize: 12,
    color: palette.textSecondary,
  },
  cardActions: {
    marginTop: 4,
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  iconButton: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  trashIcon: {
    width: 18,
    height: 18,
    alignItems: 'center',
  },
  trashHandle: {
    width: 6,
    height: 3,
    borderWidth: 1.5,
    borderBottomWidth: 0,
    borderTopLeftRadius: 1,
    borderTopRightRadius: 1,
    borderColor: palette.textSecondary,
  },
  trashLid: {
    width: 15,
    height: 0,
    marginTop: 1,
    borderTopWidth: 1.5,
    borderColor: palette.textSecondary,
  },
  trashBody: {
    width: 11,
    height: 9,
    borderWidth: 1.5,
    borderTopWidth: 0,
    borderBottomLeftRadius: 2,
    borderBottomRightRadius: 2,
    borderColor: palette.textSecondary,
  },
  moreIcon: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: 3.5,
    height: 3.5,
    marginHorizontal: 1.25,
    borderRadius: 2,
    backgroundColor: palette.textSecondary,
  },
});
