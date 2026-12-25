import {useCallback, useEffect, useState} from 'react';
import {PHOTOS} from '../data';
import type {Photo} from '../types';

// 把一组条目按每行数量拆成若干行
export function toRows<T>(items: T[], perRow: number): T[][] {
  const rows: T[][] = [];
  for (let index = 0; index < items.length; index += perRow) {
    rows.push(items.slice(index, index + perRow));
  }
  return rows;
}

// 图库页的业务状态：当前相册、多选模式、已选项和已删除的照片
export function useGallery() {
  const [album, setAlbum] = useState('all');
  const [selecting, setSelecting] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);
  const [removed, setRemoved] = useState<string[]>([]);
  const [notice, setNotice] = useState<string | null>(null);

  const photos = PHOTOS.filter(
    item => (album === 'all' || item.album === album) && !removed.includes(item.id),
  );

  const toggleSelecting = useCallback(() => {
    setSelecting(current => !current);
    setSelected([]);
    setNotice(null);
  }, []);

  const toggleSelected = useCallback((photo: Photo) => {
    setSelected(current =>
      current.includes(photo.id)
        ? current.filter(id => id !== photo.id)
        : [...current, photo.id],
    );
  }, []);

  const copy = useCallback(() => {
    setNotice(selected.length > 0 ? `已复制 ${selected.length} 项` : '还没有选中照片');
  }, [selected]);

  const remove = useCallback(() => {
    setRemoved(current => [...current, ...selected]);
    setSelected([]);
    setNotice(null);
  }, [selected]);

  useEffect(() => {
    if (notice === null) {
      return;
    }
    const timer = setTimeout(() => setNotice(null), 2000);
    return () => clearTimeout(timer);
  }, [notice]);

  return {
    album,
    setAlbum,
    selecting,
    toggleSelecting,
    selected,
    toggleSelected,
    photos,
    copy,
    remove,
    notice,
  };
}
