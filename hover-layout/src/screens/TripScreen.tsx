import React, {useState} from 'react';
import type {StyleProp, ViewStyle} from 'react-native';
import {Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View} from 'react-native';
import {Header} from '../components/Header';
import {RouteOption, TRIP} from '../data';
import {palette} from '../theme';
import {ScreenProps} from '../types';

// 自绘地图：几条道路、一片水域和一条路线，随容器尺寸按比例摆放
function FakeMap({style}: {style?: StyleProp<ViewStyle>}) {
  return (
    <View style={[styles.map, style]} testID="trip-map" accessibilityLabel="地图">
      <View style={[styles.road, styles.roadHorizontalA]} />
      <View style={[styles.road, styles.roadHorizontalB]} />
      <View style={[styles.road, styles.roadHorizontalC]} />
      <View style={[styles.road, styles.roadVerticalA]} />
      <View style={[styles.road, styles.roadVerticalB]} />
      <View style={styles.water} />
      <View style={[styles.routeLine, styles.routeVertical]} />
      <View style={[styles.routeLine, styles.routeHorizontal]} />
      <View style={[styles.pin, styles.pinOrigin]} />
      <View style={[styles.pin, styles.pinDestination]} />
    </View>
  );
}

function RouteCard({route}: {route: RouteOption}) {
  return (
    <Pressable style={styles.routeCard} accessibilityRole="button" testID={`trip-route-${route.id}`}>
      <View style={styles.routeHead}>
        <Text style={styles.routeMode}>{route.mode}</Text>
        <Text style={styles.routeDuration}>{route.duration}</Text>
        <Text style={styles.routePrice}>{route.price}</Text>
      </View>
      <Text style={styles.routeSchedule}>
        {route.depart} 出发 − {route.arrive} 到达 · {route.transfers}
      </Text>
      <View style={styles.tagRow}>
        {route.tags.map(tag => (
          <Text key={tag} style={styles.tag}>
            {tag}
          </Text>
        ))}
      </View>
    </Pressable>
  );
}

export function TripScreen({onBack}: ScreenProps) {
  const {width, height} = useWindowDimensions();
  // 宽大于高就当成横屏悬停，改成地图在上、路线面板在下
  const hovering = width > height;
  const [expanded, setExpanded] = useState(false);
  const sizeKey = `${Math.round(width)}x${Math.round(height)}`;

  const toggle = () => setExpanded(current => !current);

  return (
    <View style={styles.root} testID="trip">
      <Header title="出行" onBack={onBack} />
      <View style={styles.stage}>
        <FakeMap style={hovering ? styles.mapHover : styles.mapFill} />
        <View style={styles.searchBar}>
          <Text style={styles.searchText}>{TRIP.origin}</Text>
          <Text style={styles.searchArrow}>→</Text>
          <Text style={styles.searchText}>{TRIP.destination}</Text>
        </View>
        {expanded ? (
          <Pressable
            style={styles.mask}
            onPress={() => setExpanded(false)}
            accessibilityRole="button"
            accessibilityLabel="收起路线面板"
            testID="trip-mask"
          />
        ) : null}
        <View style={[styles.panel, hovering && styles.panelHover]} testID="trip-panel">
          <Pressable
            style={styles.handleHit}
            onPress={toggle}
            accessibilityRole="button"
            accessibilityLabel={expanded ? '收起路线' : '展开路线'}
            accessibilityState={{expanded}}
            testID="trip-handle">
            <View style={styles.handle} />
            <Text style={styles.panelTitle}>
              {TRIP.origin} → {TRIP.destination}
            </Text>
          </Pressable>
          {expanded ? (
            <ScrollView
              key={sizeKey}
              style={styles.panelScroll}
              contentContainerStyle={styles.panelContent}
              testID="trip-list">
              {TRIP.routes.map(route => (
                <RouteCard key={route.id} route={route} />
              ))}
            </ScrollView>
          ) : null}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: palette.page,
  },
  stage: {
    flex: 1,
    overflow: 'hidden',
  },
  map: {
    overflow: 'hidden',
    backgroundColor: palette.map,
  },
  mapFill: {
    ...StyleSheet.absoluteFillObject,
  },
  mapHover: {
    width: '100%',
    height: '55%',
  },
  road: {
    position: 'absolute',
    backgroundColor: palette.mapRoad,
  },
  roadHorizontalA: {
    left: 0,
    right: 0,
    top: '22%',
    height: 14,
  },
  roadHorizontalB: {
    left: 0,
    right: 0,
    top: '58%',
    height: 22,
  },
  roadHorizontalC: {
    left: 0,
    right: 0,
    top: '84%',
    height: 10,
  },
  roadVerticalA: {
    top: 0,
    bottom: 0,
    left: '30%',
    width: 18,
  },
  roadVerticalB: {
    top: 0,
    bottom: 0,
    left: '72%',
    width: 12,
  },
  water: {
    position: 'absolute',
    left: '-8%',
    top: '-12%',
    width: '34%',
    height: '26%',
    borderRadius: 60,
    backgroundColor: palette.mapWater,
  },
  routeLine: {
    position: 'absolute',
    backgroundColor: palette.primary,
  },
  routeVertical: {
    left: '30%',
    top: '22%',
    bottom: '18%',
    width: 6,
    marginLeft: 6,
  },
  routeHorizontal: {
    left: '30%',
    right: '26%',
    bottom: '18%',
    height: 6,
  },
  pin: {
    position: 'absolute',
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 3,
    borderColor: '#FFFFFF',
    backgroundColor: palette.primary,
  },
  pinOrigin: {
    left: '30%',
    top: '22%',
    marginLeft: 1,
    marginTop: -4,
  },
  pinDestination: {
    right: '24%',
    bottom: '15%',
  },
  searchBar: {
    position: 'absolute',
    top: 12,
    left: 16,
    right: 16,
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    borderRadius: 24,
    backgroundColor: palette.card,
  },
  searchText: {
    fontSize: 15,
    color: palette.textPrimary,
  },
  searchArrow: {
    marginHorizontal: 12,
    fontSize: 15,
    color: palette.textSecondary,
  },
  mask: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.35)',
  },
  panel: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    maxHeight: '62%',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    backgroundColor: palette.card,
    paddingBottom: 24,
  },
  panelHover: {
    height: '45%',
    maxHeight: '45%',
  },
  handleHit: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  handle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: palette.divider,
  },
  panelTitle: {
    marginTop: 8,
    fontSize: 16,
    fontWeight: '600',
    color: palette.textPrimary,
  },
  panelScroll: {
    flexGrow: 1,
  },
  panelContent: {
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  routeCard: {
    marginBottom: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: palette.page,
  },
  routeHead: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  routeMode: {
    width: 48,
    fontSize: 14,
    fontWeight: '600',
    color: palette.primary,
  },
  routeDuration: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: palette.textPrimary,
  },
  routePrice: {
    fontSize: 14,
    color: palette.textPrimary,
  },
  routeSchedule: {
    marginTop: 4,
    fontSize: 13,
    color: palette.textSecondary,
  },
  tagRow: {
    flexDirection: 'row',
    marginTop: 8,
  },
  tag: {
    marginRight: 6,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    backgroundColor: palette.tint,
    fontSize: 12,
    color: palette.primary,
  },
});
