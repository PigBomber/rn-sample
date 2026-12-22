import React from 'react';
import {Pressable, SafeAreaView, StyleSheet, Text, View} from 'react-native';
import {Header} from '../components/Header';
import {CODE, QR_ROWS} from '../data';
import {palette} from '../theme';

const QR_SIZE = 220;

type Run = {
  x: number;
  y: number;
  width: number;
};

// 把每行里连续的深色模块合并成一段，减少节点数
function toRuns(rows: string[]): Run[] {
  const size = rows.length;
  const runs: Run[] = [];
  rows.forEach((row, y) => {
    for (let x = 0; x < size; ) {
      if (row.charAt(x) === '1') {
        let end = x + 1;
        while (end < size && row.charAt(end) === '1') {
          end += 1;
        }
        runs.push({x, y, width: end - x});
        x = end;
      } else {
        x += 1;
      }
    }
  });
  return runs;
}

const RUNS = toRuns(QR_ROWS);

function QrCode() {
  const moduleSize = QR_SIZE / QR_ROWS.length;
  return (
    <View style={styles.qr} testID="code-qr" accessibilityLabel="付款二维码">
      {RUNS.map((run, index) => (
        <View
          key={index}
          style={[
            styles.qrModule,
            {
              left: run.x * moduleSize,
              top: run.y * moduleSize,
              width: run.width * moduleSize,
            },
          ]}
        />
      ))}
    </View>
  );
}

type OptionRowProps = {
  label: string;
  value: string;
  testID: string;
};

function OptionRow({label, value, testID}: OptionRowProps) {
  return (
    <Pressable style={styles.optionRow} accessibilityRole="button" testID={testID}>
      <Text style={styles.optionLabel}>{label}</Text>
      <Text style={styles.optionValue}>{value}</Text>
      <View style={styles.chevron} />
    </Pressable>
  );
}

export function CodeScreen() {
  return (
    <SafeAreaView style={styles.root} testID="code">
      <Header title="收付款码" ownsTopInset={false} />
      <View style={styles.body}>
        <View style={styles.stage}>
          <View style={styles.card} testID="code-card">
            <Text style={styles.cardTitle}>向商家付款</Text>
            <QrCode />
            <Text style={styles.codeNumber} testID="code-number">
              {CODE.number}
            </Text>
            <Text style={styles.refreshText}>二维码每 60 秒自动更新</Text>
          </View>
          <View style={styles.actions} testID="code-actions">
            <Pressable
              style={({pressed}) => [styles.button, styles.buttonSecondary, pressed && styles.buttonPressed]}
              accessibilityRole="button"
              testID="code-action-amount">
              <Text style={styles.buttonSecondaryText}>设置金额</Text>
            </Pressable>
            <Pressable
              style={({pressed}) => [styles.button, styles.buttonPrimary, pressed && styles.buttonPressed]}
              accessibilityRole="button"
              testID="code-action-refresh">
              <Text style={styles.buttonPrimaryText}>刷新二维码</Text>
            </Pressable>
          </View>
        </View>
        <View style={styles.options} testID="code-options">
          <OptionRow label="优先支付方式" value="零钱" testID="code-option-method" />
          <OptionRow label="付款码类型" value="二维码" testID="code-option-type" />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: palette.page,
  },
  body: {
    flex: 1,
  },
  stage: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 24,
    justifyContent: 'center',
  },
  card: {
    width: '100%',
    maxWidth: 360,
    paddingVertical: 20,
    paddingHorizontal: 20,
    borderRadius: 16,
    alignItems: 'center',
    backgroundColor: palette.card,
  },
  cardTitle: {
    fontSize: 16,
    color: palette.textSecondary,
  },
  qr: {
    marginTop: 16,
    width: QR_SIZE,
    height: QR_SIZE,
  },
  // 高度多出 0.4，抵消小数尺寸取整后相邻两行之间可能出现的缝
  qrModule: {
    position: 'absolute',
    height: QR_SIZE / QR_ROWS.length + 0.4,
    backgroundColor: '#000000',
  },
  codeNumber: {
    marginTop: 14,
    fontSize: 18,
    fontWeight: '600',
    letterSpacing: 1,
    color: palette.textPrimary,
  },
  refreshText: {
    marginTop: 8,
    fontSize: 13,
    color: palette.textSecondary,
  },
  actions: {
    width: '100%',
    maxWidth: 360,
    marginTop: 20,
    flexDirection: 'row',
  },
  button: {
    flex: 1,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonSecondary: {
    backgroundColor: palette.tint,
  },
  buttonSecondaryText: {
    fontSize: 15,
    fontWeight: '600',
    color: palette.primary,
  },
  buttonPrimary: {
    marginLeft: 12,
    backgroundColor: palette.primary,
  },
  buttonPrimaryText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  buttonPressed: {
    opacity: 0.7,
  },
  options: {
    marginBottom: 24,
    paddingHorizontal: 16,
  },
  optionRow: {
    height: 52,
    marginBottom: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: palette.card,
  },
  optionLabel: {
    flex: 1,
    fontSize: 15,
    color: palette.textPrimary,
  },
  optionValue: {
    marginRight: 6,
    fontSize: 15,
    color: palette.textSecondary,
  },
  chevron: {
    width: 8,
    height: 8,
    borderRightWidth: 1.5,
    borderTopWidth: 1.5,
    borderColor: palette.textSecondary,
    transform: [{rotate: '45deg'}],
  },
});
