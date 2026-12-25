import React from 'react';
import {ScrollView, StyleSheet, View} from 'react-native';
import {AlbumPicker} from '../components/AlbumPicker';
import {GalleryActionBar} from '../components/GalleryActionBar';
import {Header} from '../components/Header';
import {PhotoTile} from '../components/PhotoTile';
import {toRows, useGallery} from '../hooks/useGallery';
import {ALBUM_PANEL_WIDTH, SIDE_TILE_SIZE, TILES_PER_ROW} from '../layout';
import {palette} from '../theme';

type LandscapeGalleryProps = {
  onBack: () => void;
};

// 横屏排法：相册列表在左侧竖排，右边是一排三张的网格
export function LandscapeGallery({onBack}: LandscapeGalleryProps) {
  const gallery = useGallery();
  const rows = toRows(gallery.photos, TILES_PER_ROW);

  return (
    <View style={styles.root}>
      <Header
        title="图库"
        onBack={onBack}
        ownsTopInset={false}
        actions={[
          {
            key: 'select',
            label: gallery.selecting ? '取消' : '选择',
            onPress: gallery.toggleSelecting,
          },
        ]}
        testID="gallery-header"
      />
      <View style={styles.content}>
        <View style={styles.panel}>
          <AlbumPicker variant="list" value={gallery.album} onChange={gallery.setAlbum} />
        </View>
        <ScrollView testID="gallery-grid" contentContainerStyle={styles.grid}>
          {rows.map(row => (
            <View key={row[0].id} style={styles.row}>
              {row.map(photo => (
                <PhotoTile
                  key={photo.id}
                  photo={photo}
                  size={SIDE_TILE_SIZE}
                  selecting={gallery.selecting}
                  selected={gallery.selected.includes(photo.id)}
                  onPress={gallery.toggleSelected}
                />
              ))}
            </View>
          ))}
        </ScrollView>
      </View>
      {gallery.selecting ? (
        <GalleryActionBar
          count={gallery.selected.length}
          notice={gallery.notice}
          onCopy={gallery.copy}
          onDelete={gallery.remove}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  content: {
    flex: 1,
    flexDirection: 'row',
  },
  panel: {
    width: ALBUM_PANEL_WIDTH,
    borderRightWidth: StyleSheet.hairlineWidth,
    borderRightColor: palette.divider,
    backgroundColor: palette.bar,
  },
  grid: {
    paddingTop: 4,
  },
  row: {
    flexDirection: 'row',
  },
});
