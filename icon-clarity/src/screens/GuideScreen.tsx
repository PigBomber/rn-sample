import React from 'react';
import {Image, Pressable, StyleSheet, Text, useWindowDimensions, View} from 'react-native';
import {Page} from '../components/Page';
import {bookmark, regions, type RegionId} from '../data';
import {colors} from '../theme';

type Props = {
  onBack: () => void;
  selected: RegionId;
  onSelect: (id: RegionId) => void;
  saved: boolean;
  onToggle: () => void;
};

export function GuideScreen({onBack, selected, onSelect, saved, onToggle}: Props) {
  const wide = useWindowDimensions().width >= 680;
  const place = regions.find(region => region.key === selected) ?? regions[0];
  return (
    <Page id="guide" title="城市指南" subtitle="周末漫游" onBack={onBack}>
      <View style={styles.tabs} testID="guide-categories">
        {regions.map(region => {
          const active = selected === region.key;
          return (
            <Pressable key={region.key} accessibilityRole="button" accessibilityLabel={region.name}
              accessibilityState={{selected: active}} testID={`category-${region.key}`}
              style={[styles.tab, active && styles.active]} onPress={() => onSelect(region.key)}>
              <Image accessible={false} source={active ? region.selectedIcon : region.icon}
                testID={`category-${region.key}-icon`} style={styles.icon} resizeMode="contain" />
              <Text style={[styles.label, active && styles.activeLabel]}>{region.name}</Text>
            </Pressable>
          );
        })}
      </View>
      <View style={[styles.layout, wide && styles.row]}>
        <View style={[styles.card, wide && styles.column]}>
          <View style={styles.picture}>
            <Image testID="guide-cover" source={place.cover} style={styles.cover} resizeMode="cover"
              accessibilityLabel={place.title} />
          </View>
          <View style={styles.body}>
            <View style={styles.heading}>
              <Text style={styles.name} testID="guide-name">{place.title}</Text>
              <Pressable onPress={onToggle} style={styles.save} testID="guide-bookmark"
                accessibilityRole="button" accessibilityState={{selected: saved}}
                accessibilityLabel={saved ? '取消收藏' : '收藏路线'}>
                <Image source={saved ? bookmark.on : bookmark.off} resizeMode="contain"
                  style={styles.bookmark} accessible={false} testID="guide-bookmark-icon" />
              </Pressable>
            </View>
            <Text style={styles.intro} testID="guide-summary">{place.intro}</Text>
          </View>
        </View>
        <View style={[styles.card, styles.itinerary, wide && styles.column]}>
          <View style={styles.section}>
            <Text style={styles.sectionName}>沿途停靠</Text>
            <Text style={styles.distance}>{place.length}</Text>
          </View>
          {place.stops.map(([time, name, note], index) => (
            <View key={time} testID={`guide-stop-${index}`} style={styles.stop}>
              <Text style={styles.clock}>{time}</Text>
              <View style={styles.track}>
                {index < place.stops.length - 1 && <View style={styles.line} />}
                <View style={[styles.pin, index === 0 && styles.first]} />
              </View>
              <View style={styles.stopCopy}>
                <Text style={styles.stopTitle}>{name}</Text>
                <Text style={styles.note}>{note}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>
    </Page>
  );
}

const styles = StyleSheet.create({
  tabs: {flexDirection: 'row', gap: 9, marginBottom: 18},
  tab: {flex: 1, paddingVertical: 10, alignItems: 'center', backgroundColor: colors.surface,
    borderRadius: 16, borderWidth: 1.5, borderColor: colors.surface},
  active: {backgroundColor: colors.mint, borderColor: colors.brand},
  icon: {width: 32, height: 32},
  label: {color: colors.muted, marginTop: 5, fontSize: 14},
  activeLabel: {color: colors.brand, fontWeight: '700'},
  layout: {gap: 16, alignItems: 'center'},
  row: {flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'center'},
  card: {width: '100%', maxWidth: 400, borderRadius: 20, backgroundColor: colors.surface, overflow: 'hidden'},
  column: {flex: 1},
  picture: {width: '100%', aspectRatio: 2},
  cover: {width: '100%', height: '100%'},
  body: {paddingHorizontal: 18, paddingTop: 8, paddingBottom: 18},
  heading: {flexDirection: 'row', alignItems: 'center'},
  name: {fontSize: 22, fontWeight: '800', color: colors.ink, flex: 1},
  save: {width: 48, height: 48, marginRight: -8, alignItems: 'center', justifyContent: 'center'},
  bookmark: {width: 26, height: 26},
  intro: {fontSize: 15, lineHeight: 23, color: colors.muted},
  itinerary: {paddingHorizontal: 18, paddingTop: 18},
  section: {flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16},
  sectionName: {fontSize: 18, fontWeight: '700', color: colors.ink},
  distance: {color: colors.brand, fontSize: 13, fontWeight: '600', backgroundColor: colors.mint,
    borderRadius: 9, paddingHorizontal: 9, paddingVertical: 5},
  stop: {flexDirection: 'row'},
  clock: {fontSize: 14, fontVariant: ['tabular-nums'], color: colors.muted, marginTop: 2},
  track: {alignSelf: 'stretch', width: 35, alignItems: 'center'},
  line: {position: 'absolute', width: 1.5, top: 12, bottom: -10, backgroundColor: colors.rail},
  pin: {width: 11, height: 11, marginTop: 6, borderRadius: 6, borderWidth: 2,
    borderColor: colors.brand, backgroundColor: colors.surface},
  first: {backgroundColor: colors.sun},
  stopCopy: {flex: 1, paddingBottom: 19},
  stopTitle: {fontSize: 16, fontWeight: '600', color: colors.ink},
  note: {fontSize: 14, lineHeight: 20, marginTop: 4, color: colors.muted},
});
