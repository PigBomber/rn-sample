import React, {useCallback, useEffect, useState} from 'react';
import {Pressable, ScrollView, StyleSheet, Text, View} from 'react-native';
import {
  appendAmountKey,
  backspaceAmount,
} from '../amount';
import {Header} from '../components/Header';
import {NumericKeyboard} from '../components/NumericKeyboard';
import {QUICK_AMOUNTS, RECIPIENT} from '../data';
import {BOTTOM_SAFE_PADDING, palette} from '../theme';

type TransferScreenProps = {
  onBack: () => void;
};

export function TransferScreen({onBack}: TransferScreenProps) {
  const [rawAmount, setRawAmount] = useState('');
  const [keyboardOpen, setKeyboardOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (!toast) {
      return;
    }
    const timer = setTimeout(() => setToast(null), 2000);
    return () => clearTimeout(timer);
  }, [toast]);

  const openKeyboard = useCallback(() => {
    setKeyboardOpen(true);
  }, []);

  const closeKeyboard = useCallback(() => {
    setKeyboardOpen(false);
  }, []);

  const handleKey = useCallback((key: string) => {
    setRawAmount(previous => appendAmountKey(previous, key));
  }, []);

  const handleBackspace = useCallback(() => {
    setRawAmount(previous => backspaceAmount(previous));
  }, []);

  const handleClear = useCallback(() => {
    setRawAmount('');
  }, []);

  const confirm = useCallback(() => {
    if (!(Number(rawAmount || '0') > 0)) {
      setToast('请输入转账金额');
      return;
    }
    setToast(`已向${RECIPIENT.name}转账 ¥${rawAmount}`);
    setRawAmount('');
  }, [rawAmount]);

  return (
    <View style={styles.root} testID="transfer">
      <Header title="转账" onBack={onBack} testID="transfer-header" />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        testID="transfer-scroll">
        <View style={styles.recipient} testID="transfer-recipient">
          <View style={[styles.avatar, {backgroundColor: RECIPIENT.tint}]}>
            <Text style={styles.avatarText}>{RECIPIENT.name.slice(0, 1)}</Text>
          </View>
          <View style={styles.recipientBody}>
            <Text style={styles.recipientName}>{RECIPIENT.name}</Text>
            <Text style={styles.recipientMeta}>
              {RECIPIENT.bank} · 尾号 {RECIPIENT.tail}
            </Text>
          </View>
        </View>

        <Pressable
          style={styles.amountCard}
          onPress={openKeyboard}
          accessibilityRole="button"
          accessibilityLabel="输入转账金额"
          testID="transfer-amount-card">
          <Text style={styles.amountLabel}>转账金额</Text>
          <View style={styles.amountRow}>
            <Text style={styles.currency}>¥</Text>
            <Text
              style={[
                styles.amountValue,
                rawAmount ? null : styles.amountPlaceholder,
              ]}
              numberOfLines={1}
              testID="transfer-amount-value">
              {rawAmount || '0.00'}
            </Text>
            {keyboardOpen ? <View style={styles.caret} /> : null}
          </View>
          <Text style={styles.balance}>可用余额 ¥12,800.00</Text>
        </Pressable>

        <View style={styles.quickRow} testID="transfer-quick">
          {QUICK_AMOUNTS.map(amount => (
            <Pressable
              key={amount}
              style={styles.quickChip}
              onPress={() => setRawAmount(String(amount))}
              accessibilityRole="button"
              accessibilityLabel={`转账${amount}元`}
              testID={`transfer-quick-${amount}`}>
              <Text style={styles.quickText}>{amount}</Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.remarkRow}>
          <Text style={styles.remarkLabel}>备注</Text>
          <Text style={styles.remarkValue}>转账</Text>
        </View>

        <Pressable
          style={styles.submit}
          onPress={confirm}
          accessibilityRole="button"
          accessibilityLabel="确认转账"
          testID="transfer-submit">
          <Text style={styles.submitText}>确认转账</Text>
        </Pressable>
      </ScrollView>
      {keyboardOpen ? (
        <NumericKeyboard
          onKey={handleKey}
          onBackspace={handleBackspace}
          onClear={handleClear}
          onDone={closeKeyboard}
        />
      ) : null}
      {toast ? (
        <View style={styles.toast} pointerEvents="none" testID="transfer-toast">
          <Text style={styles.toastText}>{toast}</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: palette.page,
  },
  scroll: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: BOTTOM_SAFE_PADDING + 16,
  },
  recipient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 12,
    backgroundColor: palette.card,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  recipientBody: {
    marginLeft: 12,
    flex: 1,
  },
  recipientName: {
    fontSize: 16,
    fontWeight: '600',
    color: palette.textPrimary,
  },
  recipientMeta: {
    marginTop: 3,
    fontSize: 12,
    color: palette.textSecondary,
  },
  amountCard: {
    marginTop: 12,
    padding: 16,
    borderRadius: 12,
    backgroundColor: palette.card,
  },
  amountLabel: {
    fontSize: 13,
    color: palette.textSecondary,
  },
  amountRow: {
    marginTop: 6,
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 46,
  },
  currency: {
    fontSize: 28,
    fontWeight: '600',
    color: palette.textPrimary,
  },
  amountValue: {
    flex: 1,
    marginLeft: 6,
    fontSize: 34,
    fontWeight: '700',
    color: palette.textPrimary,
  },
  amountPlaceholder: {
    color: palette.textSecondary,
  },
  caret: {
    width: 2,
    height: 32,
    marginLeft: 4,
    borderRadius: 1,
    backgroundColor: palette.primary,
  },
  balance: {
    marginTop: 6,
    fontSize: 12,
    color: palette.textSecondary,
  },
  quickRow: {
    marginTop: 12,
    flexDirection: 'row',
  },
  quickChip: {
    flex: 1,
    height: 40,
    marginHorizontal: 4,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.card,
  },
  quickText: {
    fontSize: 15,
    fontWeight: '500',
    color: palette.textPrimary,
  },
  remarkRow: {
    marginTop: 12,
    height: 48,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 12,
    backgroundColor: palette.card,
  },
  remarkLabel: {
    fontSize: 15,
    color: palette.textPrimary,
  },
  remarkValue: {
    fontSize: 15,
    color: palette.textSecondary,
  },
  submit: {
    marginTop: 24,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.primary,
  },
  submitText: {
    fontSize: 17,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  toast: {
    position: 'absolute',
    top: 108,
    left: 24,
    right: 24,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 18,
    alignItems: 'center',
    backgroundColor: 'rgba(24, 36, 49, 0.86)',
  },
  toastText: {
    fontSize: 14,
    color: '#FFFFFF',
  },
});
