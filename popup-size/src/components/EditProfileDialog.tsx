import React, {useEffect, useState} from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import {GENDERS, Gender, Profile} from '../data';
import {palette} from '../theme';

type EditProfileDialogProps = {
  visible: boolean;
  profile: Profile;
  onCancel: () => void;
  onSave: (next: Profile) => void;
};

type FieldProps = {
  label: string;
  children: React.ReactNode;
};

function Field({label, children}: FieldProps) {
  return (
    <>
      <Text style={styles.label}>{label}</Text>
      {children}
    </>
  );
}

// 屏幕正中的编辑资料弹窗
export function EditProfileDialog({
  visible,
  profile,
  onCancel,
  onSave,
}: EditProfileDialogProps) {
  const [draft, setDraft] = useState<Profile>(profile);

  useEffect(() => {
    if (visible) {
      setDraft(profile);
    }
  }, [visible, profile]);

  const update = (patch: Partial<Profile>) => {
    setDraft(prev => ({...prev, ...patch}));
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onCancel}>
      <KeyboardAvoidingView behavior="padding" style={styles.keyboard}>
        <View style={styles.layer} testID="edit-dialog">
          <Pressable
            style={styles.mask}
            onPress={onCancel}
            accessibilityRole="button"
            accessibilityLabel="关闭"
            testID="edit-mask"
          />
          <View style={styles.card} testID="edit-card">
            <View style={styles.header}>
              <Text style={styles.title}>编辑资料</Text>
              <Pressable
                style={styles.close}
                hitSlop={8}
                onPress={onCancel}
                accessibilityRole="button"
                accessibilityLabel="关闭"
                testID="edit-close">
                <Text style={styles.closeText}>✕</Text>
              </Pressable>
            </View>
            <View style={styles.body} testID="edit-body">
              <View style={styles.avatarRow}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>{draft.avatarText}</Text>
                </View>
                <Pressable style={styles.avatarButton} accessibilityRole="button">
                  <Text style={styles.link}>更换头像</Text>
                </Pressable>
              </View>
              <Field label="昵称">
                <TextInput
                  style={styles.input}
                  value={draft.nickname}
                  maxLength={16}
                  onChangeText={nickname => update({nickname})}
                  accessibilityLabel="昵称"
                  testID="edit-nickname"
                />
              </Field>
              <Field label="简介">
                <TextInput
                  style={[styles.input, styles.bioInput]}
                  value={draft.bio}
                  maxLength={120}
                  multiline
                  textAlignVertical="top"
                  onChangeText={bio => update({bio})}
                  accessibilityLabel="简介"
                  testID="edit-bio"
                />
              </Field>
              <Field label="性别">
                <View style={styles.segments}>
                  {GENDERS.map(gender => {
                    const active = gender === draft.gender;
                    return (
                      <Pressable
                        key={gender}
                        style={[styles.segment, active ? styles.segmentActive : null]}
                        onPress={() => update({gender: gender as Gender})}
                        accessibilityRole="button"
                        accessibilityLabel={gender}
                        accessibilityState={{selected: active}}
                        testID={`edit-gender-${gender}`}>
                        <Text
                          style={[
                            styles.segmentText,
                            active ? styles.segmentTextActive : null,
                          ]}>
                          {gender}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>
              </Field>
              <Field label="生日">
                <Pressable style={styles.valueRow} accessibilityRole="button">
                  <Text style={styles.value}>{draft.birthday}</Text>
                  <Text style={styles.arrow}>›</Text>
                </Pressable>
              </Field>
              <Field label="所在地">
                <Pressable style={styles.valueRow} accessibilityRole="button">
                  <Text style={styles.value}>{draft.region}</Text>
                  <Text style={styles.arrow}>›</Text>
                </Pressable>
              </Field>
              <Field label="手机号">
                <Pressable style={styles.valueRow} accessibilityRole="button">
                  <Text style={styles.value}>138****6620</Text>
                  <Text style={styles.arrow}>›</Text>
                </Pressable>
              </Field>
            </View>
            <View style={styles.buttons}>
              <Pressable
                style={styles.button}
                onPress={onCancel}
                accessibilityRole="button"
                testID="edit-cancel">
                <Text style={styles.buttonText}>取消</Text>
              </Pressable>
              <Pressable
                style={[styles.button, styles.buttonPrimary]}
                onPress={() => onSave(draft)}
                accessibilityRole="button"
                testID="edit-save">
                <Text style={[styles.buttonText, styles.buttonTextPrimary]}>
                  保存
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  keyboard: {
    flex: 1,
  },
  layer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mask: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  card: {
    width: 320,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: palette.card,
  },
  header: {
    height: 56,
    paddingLeft: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: palette.textPrimary,
  },
  close: {
    width: 56,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeText: {
    fontSize: 16,
    color: palette.textSecondary,
  },
  body: {
    paddingHorizontal: 20,
    paddingTop: 4,
    paddingBottom: 20,
  },
  avatarRow: {
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.tint,
  },
  avatarText: {
    fontSize: 26,
    fontWeight: '600',
    color: palette.primary,
  },
  avatarButton: {
    marginLeft: 16,
    paddingVertical: 6,
  },
  link: {
    fontSize: 15,
    color: palette.primary,
  },
  label: {
    marginBottom: 6,
    fontSize: 14,
    color: palette.textSecondary,
  },
  input: {
    height: 44,
    marginBottom: 12,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: palette.divider,
    fontSize: 15,
    color: palette.textPrimary,
  },
  bioInput: {
    height: 120,
    paddingTop: 10,
  },
  segments: {
    marginBottom: 12,
    height: 40,
    flexDirection: 'row',
    borderRadius: 8,
    backgroundColor: palette.page,
  },
  segment: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentActive: {
    borderRadius: 8,
    backgroundColor: palette.card,
  },
  segmentText: {
    fontSize: 15,
    color: palette.textSecondary,
  },
  segmentTextActive: {
    color: palette.primary,
    fontWeight: '600',
  },
  valueRow: {
    marginBottom: 12,
    height: 44,
    paddingLeft: 12,
    paddingRight: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: palette.divider,
  },
  value: {
    fontSize: 15,
    color: palette.textPrimary,
  },
  arrow: {
    fontSize: 20,
    color: palette.textSecondary,
  },
  buttons: {
    paddingHorizontal: 20,
    paddingTop: 14,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderColor: palette.divider,
    flexDirection: 'row',
  },
  button: {
    flex: 1,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
    marginRight: 12,
    backgroundColor: palette.page,
  },
  buttonPrimary: {
    marginRight: 0,
    backgroundColor: palette.primary,
  },
  buttonText: {
    fontSize: 16,
    color: palette.textPrimary,
  },
  buttonTextPrimary: {
    color: palette.card,
  },
});
