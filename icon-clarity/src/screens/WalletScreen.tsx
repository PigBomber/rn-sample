import React, {useState} from 'react';
import {Image, Pressable, StyleSheet, Text, useWindowDimensions, View} from 'react-native';
import {Page} from '../components/Page';
import {tickets, type Ticket} from '../data';
import {colors} from '../theme';

const filters = [
  {key: 'all', label: '全部'},
  {key: 'next', label: '待使用'},
  {key: 'used', label: '已使用'},
] as const;

function TicketCard({ticket, wide}: {ticket: Ticket; wide: boolean}) {
  const [expanded, setExpanded] = useState(false);
  return (
    <Pressable testID={`ticket-${ticket.key}`} style={[styles.ticket, wide && styles.half]}
      accessibilityRole="button" accessibilityState={{expanded}}
      accessibilityLabel={`${ticket.title}，${ticket.from}到${ticket.to}，${ticket.used ? '已使用' : '待使用'}`}
      onPress={() => setExpanded(value => !value)}>
      <View style={styles.top}>
        <Text style={styles.kind}>{ticket.title}</Text>
        <Text style={styles.code}>{ticket.code}</Text>
        <Text style={[styles.state, ticket.used && styles.used]}>{ticket.used ? '已使用' : '待使用'}</Text>
      </View>
      <View style={styles.journey}>
        <View style={styles.station}>
          <Text style={styles.time}>{ticket.depart}</Text>
          <Text style={styles.city}>{ticket.from}</Text>
        </View>
        <View style={styles.mode}>
          <Image source={ticket.icon} style={[styles.vehicle, ticket.key === 'boat' && styles.ferry]} accessible={false}
            testID={`ticket-${ticket.key}-image`} resizeMode={ticket.key === 'train' ? 'stretch' : 'contain'} />
        </View>
        <View style={[styles.station, styles.end]}>
          <Text style={styles.time}>{ticket.arrive}</Text>
          <Text style={styles.city}>{ticket.to}</Text>
        </View>
      </View>
      <View style={styles.seam}>
        <View style={styles.notch} />
        {Array.from({length: 26}, (_, i) => <View key={i} style={styles.dash} />)}
        <View style={styles.notch} />
      </View>
      <View style={styles.bottom}>
        <Text testID={`ticket-${ticket.key}-detail`} style={styles.details}>
          {expanded ? ticket.detail : '乘车信息'}
        </Text>
        <Text style={styles.link}>{expanded ? '收起  −' : '展开  ＋'}</Text>
      </View>
    </Pressable>
  );
}

export function WalletScreen({onBack}: {onBack: () => void}) {
  const wide = useWindowDimensions().width >= 680;
  const [filter, choose] = useState<(typeof filters)[number]['key']>('all');
  const visible = tickets.filter(t => filter === 'all' || t.used === (filter === 'used'));
  return (
    <Page id="wallet" title="旅行票夹" subtitle="周末漫游" onBack={onBack}>
      <View style={styles.filters}>
        {filters.map(({key, label}) => (
          <Pressable key={key} testID={`wallet-filter-${key}`} accessibilityRole="button"
            accessibilityState={{selected: key === filter}} onPress={() => choose(key)}
            style={[styles.filter, key === filter && styles.chosen]}>
            <Text style={[styles.label, key === filter && styles.chosenLabel]}>{label}</Text>
          </Pressable>
        ))}
      </View>
      <View style={[styles.list, wide && styles.grid]}>
        {visible.map(ticket => <TicketCard key={ticket.key} ticket={ticket} wide={wide} />)}
      </View>
    </Page>
  );
}

const styles = StyleSheet.create({
  filters: {flexDirection: 'row', borderRadius: 15, padding: 4, marginBottom: 18,
    backgroundColor: '#E5E9DF', maxWidth: 400, width: '100%', alignSelf: 'flex-start'},
  filter: {flex: 1, minHeight: 48, alignItems: 'center', justifyContent: 'center', borderRadius: 12},
  label: {fontSize: 15, fontWeight: '600', color: colors.muted},
  chosen: {backgroundColor: colors.brand},
  chosenLabel: {color: colors.surface},
  list: {rowGap: 16, alignItems: 'center'},
  grid: {flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start'},
  ticket: {width: '100%', maxWidth: 400, borderRadius: 20, overflow: 'hidden', backgroundColor: colors.surface},
  half: {width: '49%'},
  top: {flexDirection: 'row', alignItems: 'center', paddingHorizontal: 18, paddingTop: 15},
  kind: {fontSize: 16, fontWeight: '700', color: colors.ink},
  code: {marginLeft: 10, color: colors.muted, fontSize: 13, flex: 1, letterSpacing: 1},
  state: {fontSize: 13, color: colors.rust, backgroundColor: colors.sand,
    borderRadius: 8, paddingHorizontal: 9, paddingVertical: 4, fontWeight: '500'},
  used: {color: colors.muted, backgroundColor: colors.light},
  journey: {flexDirection: 'row', alignItems: 'center', paddingVertical: 14, paddingHorizontal: 18},
  station: {flex: 1, gap: 3},
  end: {alignItems: 'flex-end'},
  city: {color: colors.muted, fontSize: 14},
  time: {color: colors.ink, fontWeight: '700', fontSize: 23, fontVariant: ['tabular-nums']},
  mode: {width: 76, height: 56, justifyContent: 'center', alignItems: 'center'},
  vehicle: {width: 64, height: 56},
  ferry: {objectFit: 'fill'},
  seam: {height: 16, marginHorizontal: -8, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'},
  notch: {width: 16, height: 16, borderRadius: 8, backgroundColor: colors.paper},
  dash: {height: 1.5, width: 5, backgroundColor: colors.line},
  bottom: {flexDirection: 'row', alignItems: 'center', paddingHorizontal: 18, paddingTop: 5, paddingBottom: 15},
  details: {color: colors.muted, fontSize: 14, flex: 1, lineHeight: 22},
  link: {fontSize: 14, fontWeight: '600', color: colors.brand},
});
