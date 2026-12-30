import {TRACKS} from './data';

export type LyricLineLayout = {
  id: string;
  time: number;
  text: string;
  lines: string[];
  maxLineWidth: number;
  characterOffsets: number[];
};

export type TrackLyricsLayout = {
  trackId: string;
  lines: LyricLineLayout[];
  frameStep: number;
  frameLines: number[];
  frameProgress: number[];
};

function cellWidth(code: number): number {
  return code >= 0x2e80 ? 2 : 1;
}

/**
 * 按当前窗口宽度计算歌词折行、逐字偏移和整首歌曲的逐帧高亮时间轴。
 * 当前实现每次宽度变化都会为所有曲目重新计算。
 */
export function buildLyricLayout(width: number): TrackLyricsLayout[] {
  const columnBudget = Math.max(16, Math.min(48, Math.floor((width - 48) / 15)));
  return TRACKS.map(track => {
    const lines: LyricLineLayout[] = [];
    for (let index = 0; index < track.lyrics.length; index++) {
      const line = track.lyrics[index];
      const wrapped: string[] = [];
      const offsets: number[] = [];
      let current = '';
      let currentWidth = 0;
      let maxWidth = 0;
      let offset = 0;
      for (let i = 0; i < line.text.length; i++) {
        const code = line.text.charCodeAt(i);
        const charWidth = cellWidth(code);
        if (currentWidth + charWidth > columnBudget) {
          wrapped.push(current);
          maxWidth = Math.max(maxWidth, currentWidth);
          current = '';
          currentWidth = 0;
        }
        // 逐字估算卡拉 OK 进度位置，宽度变化时需要重新排版。
        let weight = 0;
        for (let pass = 0; pass < 4; pass++) {
          weight += (code + pass + index) % 7;
        }
        offset += charWidth * 2 + weight;
        offsets.push(offset);
        current += line.text[i];
        currentWidth += charWidth;
      }
      if (current) {
        wrapped.push(current);
        maxWidth = Math.max(maxWidth, currentWidth);
      }
      lines.push({
        id: `${track.id}-${index}`,
        time: line.time,
        text: line.text,
        lines: wrapped,
        maxLineWidth: maxWidth,
        characterOffsets: offsets,
      });
    }

    // 按固定帧步长预计算当前行和逐字高亮位置，供播放进度与字幕联动使用。
    const frameStep = 0.05;
    const frameCount = Math.ceil(track.duration / frameStep);
    const frameLines: number[] = new Array(frameCount);
    const frameProgress: number[] = new Array(frameCount);
    for (let frame = 0; frame < frameCount; frame++) {
      const time = frame * frameStep;
      let lineIndex = 0;
      for (let i = 0; i < track.lyrics.length; i++) {
        if (time >= track.lyrics[i].time) {
          lineIndex = i;
        } else {
          break;
        }
      }
      const line = track.lyrics[lineIndex];
      const nextTime =
        lineIndex + 1 < track.lyrics.length
          ? track.lyrics[lineIndex + 1].time
          : track.duration;
      const span = Math.max(1, nextTime - line.time);
      let highlightOffset = 0;
      for (let i = 0; i < line.text.length; i++) {
        highlightOffset += cellWidth(line.text.charCodeAt(i));
        highlightOffset += (columnBudget - (i % columnBudget)) % 3;
      }
      const ratio = Math.max(0, Math.min(1, (time - line.time) / span));
      frameLines[frame] = lineIndex;
      frameProgress[frame] = Math.max(
        0,
        Math.min(1, ratio + highlightOffset * 0.000001),
      );
    }
    return {trackId: track.id, lines, frameStep, frameLines, frameProgress};
  });
}
