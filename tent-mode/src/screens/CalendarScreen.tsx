import React, {useState} from 'react';
import {Pressable, SafeAreaView, ScrollView, StyleSheet, Text, useWindowDimensions, View} from 'react-native';
import {Header} from '../components/Header';
import {
  addMonths,
  formatDayLabel,
  formatMonthTitle,
  formatWeekday,
  getEvents,
  getMonthGrid,
  isSameDay,
  startOfDay,
  TODAY,
  WEEKDAYS,
} from '../data/calendar';
import {useTentByWindow} from '../hooks/useTentByWindow';
import {palette} from '../theme';

// 月历上方各栏的高度合计：标题栏 56 + 月份导航 48 + 星期栏 32
const CHROME_HEIGHT = 136;
// 日程区至少留出的高度
const AGENDA_MIN_HEIGHT = 120;
const MIN_CELL_SIZE = 40;

// 普通布局（折叠态、展开态相同）：月历 + 选中日的日程
function MonthCalendar() {
  const {width, height} = useWindowDimensions();
  const today = startOfDay(TODAY);
  const [month, setMonth] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const [selected, setSelected] = useState(today);
  const grid = getMonthGrid(month);
  const events = getEvents(selected);
  // 格子按宽高里更紧的那个算，6 行月历尽量不用滚动就能看全
  const cellSize = Math.max(
    MIN_CELL_SIZE,
    Math.min(width / 7, (height - CHROME_HEIGHT - AGENDA_MIN_HEIGHT) / 6),
  );

  const goToToday = () => {
    setMonth(new Date(today.getFullYear(), today.getMonth(), 1));
    setSelected(today);
  };

  const renderRow = (rowIndex: number) => {
    const row = grid.slice(rowIndex * 7, rowIndex * 7 + 7);
    return (
      <View key={row[0].getTime()} style={styles.row}>
        {row.map(date => {
          const inMonth = date.getMonth() === month.getMonth();
          const isToday = isSameDay(date, today);
          const isSelected = isSameDay(date, selected);
          return (
            <Pressable
              key={date.getTime()}
              style={[styles.cell, {height: cellSize}]}
              onPress={() => {
                setSelected(date);
                if (!inMonth) {
                  setMonth(new Date(date.getFullYear(), date.getMonth(), 1));
                }
              }}
              accessibilityRole="button"
              accessibilityLabel={`${formatDayLabel(date)} ${formatWeekday(date)}`}
              accessibilityState={{selected: isSelected}}
              testID={`calendar-day-${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`}>
              <View style={[styles.dayBadge, isToday && styles.dayBadgeToday, isSelected && styles.dayBadgeSelected]}>
                <Text style={[styles.dayText, !inMonth && styles.dayTextOutside, isToday && styles.dayTextToday]}>
                  {date.getDate()}
                </Text>
              </View>
              <View style={styles.dots}>
                {getEvents(date)
                  .slice(0, 3)
                  .map(event => (
                    <View key={event.id} style={[styles.dot, {backgroundColor: event.color}]} />
                  ))}
              </View>
            </Pressable>
          );
        })}
      </View>
    );
  };

  return (
    <View style={styles.root} testID="calendar-month">
      <Header title="日历" rightLabel="今天" onRight={goToToday} testID="calendar-header" />
      <View style={styles.navigator} testID="calendar-navigator">
        <Pressable
          style={styles.navButton}
          onPress={() => setMonth(addMonths(month, -1))}
          accessibilityRole="button"
          accessibilityLabel="上个月"
          testID="calendar-prev">
          <Text style={styles.navIcon}>‹</Text>
        </Pressable>
        <Text style={styles.monthTitle} testID="calendar-month-title">
          {formatMonthTitle(month)}
        </Text>
        <Pressable
          style={styles.navButton}
          onPress={() => setMonth(addMonths(month, 1))}
          accessibilityRole="button"
          accessibilityLabel="下个月"
          testID="calendar-next">
          <Text style={styles.navIcon}>›</Text>
        </Pressable>
      </View>
      <View style={styles.weekdays}>
        {WEEKDAYS.map(day => (
          <Text key={day} style={styles.weekdayText}>
            {day}
          </Text>
        ))}
      </View>
      <View style={styles.grid} testID="calendar-grid">
        {[0, 1, 2, 3, 4, 5].map(renderRow)}
      </View>
      <ScrollView style={styles.agenda} contentContainerStyle={styles.agendaContent} testID="calendar-agenda">
        <Text style={styles.agendaDate} testID="calendar-agenda-date">
          {`${formatDayLabel(selected)} ${formatWeekday(selected)}`}
        </Text>
        {events.map(event => (
          <View key={event.id} style={styles.eventRow} testID={`calendar-event-${event.id}`}>
            <View style={[styles.eventBar, {backgroundColor: event.color}]} />
            <Text style={styles.eventTime}>{event.time}</Text>
            <Text style={styles.eventTitle} numberOfLines={1}>
              {event.title}
            </Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

// 帐篷布局：今天的单日放大显示
function TentToday() {
  const {height} = useWindowDimensions();
  const today = startOfDay(TODAY);
  const events = getEvents(today);
  const numberSize = Math.max(96, Math.min(240, height * 0.42));

  return (
    <SafeAreaView style={styles.tentRoot} testID="calendar-tent">
      <View style={styles.tentRow}>
        <View style={styles.tentDate} testID="calendar-tent-date">
          <Text style={[styles.tentDayNumber, {fontSize: numberSize}]}>{today.getDate()}</Text>
          <Text style={styles.tentMonth}>{`${today.getMonth() + 1}月 ${formatWeekday(today)}`}</Text>
          <Text style={styles.tentYear}>{`${today.getFullYear()}年`}</Text>
        </View>
        <View style={styles.tentAgenda} testID="calendar-tent-agenda">
          <Text style={styles.tentAgendaTitle}>今日日程</Text>
          {events.map(event => (
            <View key={event.id} style={styles.tentEventRow} testID={`calendar-tent-event-${event.id}`}>
              <Text style={styles.tentEventTime}>{event.time}</Text>
              <Text style={styles.tentEventTitle} numberOfLines={1}>
                {event.title}
              </Text>
            </View>
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
}

export function CalendarScreen() {
  const tent = useTentByWindow();
  return tent ? <TentToday /> : <MonthCalendar />;
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: palette.page,
  },
  navigator: {
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: palette.card,
  },
  navButton: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navIcon: {
    fontSize: 28,
    lineHeight: 34,
    color: palette.primary,
  },
  monthTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '600',
    color: palette.textPrimary,
  },
  weekdays: {
    height: 32,
    flexDirection: 'row',
    backgroundColor: palette.card,
  },
  weekdayText: {
    flex: 1,
    textAlign: 'center',
    fontSize: 13,
    color: palette.textSecondary,
  },
  grid: {
    backgroundColor: palette.card,
  },
  row: {
    flexDirection: 'row',
  },
  cell: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayBadge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  dayBadgeToday: {
    backgroundColor: palette.primary,
  },
  dayBadgeSelected: {
    borderColor: palette.primary,
  },
  dayText: {
    fontSize: 16,
    color: palette.textPrimary,
  },
  dayTextOutside: {
    color: palette.textSecondary,
  },
  dayTextToday: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  dots: {
    flexDirection: 'row',
    marginTop: 2,
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    marginHorizontal: 1.5,
  },
  agenda: {
    flex: 1,
    flexGrow: 1,
    flexShrink: 1,
  },
  agendaContent: {
    padding: 16,
  },
  agendaDate: {
    fontSize: 17,
    fontWeight: '600',
    color: palette.textPrimary,
  },
  eventRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    padding: 14,
    borderRadius: 10,
    backgroundColor: palette.card,
  },
  eventBar: {
    width: 4,
    height: 36,
    borderRadius: 2,
  },
  eventTime: {
    width: 64,
    marginLeft: 12,
    fontSize: 15,
    color: palette.textSecondary,
  },
  eventTitle: {
    flex: 1,
    fontSize: 16,
    color: palette.textPrimary,
  },
  // 帐篷布局
  tentRoot: {
    flex: 1,
    backgroundColor: palette.card,
  },
  tentRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  tentDate: {
    alignItems: 'center',
  },
  tentDayNumber: {
    fontWeight: '200',
    lineHeight: 250,
    color: palette.textPrimary,
  },
  tentMonth: {
    marginTop: 8,
    fontSize: 28,
    fontWeight: '600',
    color: palette.primary,
  },
  tentYear: {
    marginTop: 4,
    fontSize: 20,
    color: palette.textSecondary,
  },
  tentAgenda: {
    flex: 1,
    marginLeft: 48,
  },
  tentAgendaTitle: {
    fontSize: 22,
    fontWeight: '600',
    color: palette.textSecondary,
  },
  tentEventRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
  },
  tentEventTime: {
    width: 120,
    fontSize: 26,
    color: palette.primary,
  },
  tentEventTitle: {
    flex: 1,
    fontSize: 28,
    fontWeight: '600',
    color: palette.textPrimary,
  },
});
