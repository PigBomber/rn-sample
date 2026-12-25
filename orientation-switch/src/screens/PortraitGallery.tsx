import React from 'react';
import {ScrollView, StyleSheet, View} from 'react-native';
import {AlbumPicker} from '../components/AlbumPicker';
import {GalleryActionBar} from '../components/GalleryActionBar';
import {Header} from '../components/Header';
import {PhotoTile} from '../components/PhotoTile';
import {toRows, useGallery} from '../hooks/useGallery';
import {TILE_SIZE, TILES_PER_ROW} from '../layout';

type PortraitGalleryProps = {
  onBack: () => void;
};

// 竖屏排法：相册入口在标题栏下面横排，下面是一排三张的网格
export function PortraitGallery({onBack}: PortraitGalleryProps) {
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
      <AlbumPicker variant="chips" value={gallery.album} onChange={gallery.setAlbum} />
      <ScrollView testID="gallery-grid" contentContainerStyle={styles.grid}>
        {rows.map(row => (
          <View key={row[0].id} style={styles.row}>
            {row.map(photo => (
              <PhotoTile
                key={photo.id}
                photo={photo}
                size={TILE_SIZE}
                selecting={gallery.selecting}
                selected={gallery.selected.includes(photo.id)}
                onPress={gallery.toggleSelected}
              />
            ))}
          </View>
        ))}
      </ScrollView>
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
  grid: {
    paddingTop: 4,
  },
  row: {
    flexDirection: 'row',
  },
});
