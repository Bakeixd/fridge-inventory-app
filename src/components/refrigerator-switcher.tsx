import { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { AppIcon } from '@/components/app-icon';
import { colors, layout, radius, spacing, typography } from '@/styles/tokens';
import { Refrigerator } from '@/types/models';

interface Props {
  refrigerators: Refrigerator[];
  activeId: string;
  saving: boolean;
  onSelect(id: string): void;
  onAdd(name: string): boolean;
}

export function RefrigeratorSwitcher({ refrigerators, activeId, saving, onSelect, onAdd }: Props) {
  const [adding, setAdding] = useState(false);
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const close = () => {
    setAdding(false);
    setName('');
    setError('');
  };

  const submit = () => {
    const trimmed = name.trim();
    if (!trimmed) {
      setError('냉장고 이름을 입력해 주세요.');
      return;
    }
    if (!onAdd(trimmed)) {
      setError('이미 사용 중인 이름입니다.');
      return;
    }
    close();
  };

  return (
    <View style={styles.wrapper}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.list}>
        {refrigerators.map(refrigerator => {
          const selected = refrigerator.id === activeId;
          return (
            <Pressable
              key={refrigerator.id}
              accessibilityRole="tab"
              accessibilityLabel={`${refrigerator.name} 선택`}
              accessibilityState={{ selected }}
              disabled={saving}
              onPress={() => onSelect(refrigerator.id)}
              style={({ pressed }) => [styles.chip, selected && styles.chipSelected, pressed && styles.pressed]}
            >
              <Text numberOfLines={1} style={[styles.chipText, selected && styles.chipTextSelected]}>{refrigerator.name}</Text>
            </Pressable>
          );
        })}
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="냉장고 추가"
          disabled={saving}
          onPress={() => setAdding(true)}
          style={({ pressed }) => [styles.addChip, pressed && styles.pressed]}
        >
          <AppIcon name="plus" />
          <Text style={styles.addText}>냉장고 추가</Text>
        </Pressable>
      </ScrollView>

      <Modal visible={adding} transparent animationType="fade" onRequestClose={close}>
        <View style={styles.modal}>
          <Pressable accessibilityRole="button" accessibilityLabel="냉장고 추가 닫기" onPress={close} style={styles.overlay} />
          <View accessibilityViewIsModal style={styles.dialog}>
            <Text style={styles.title}>냉장고 추가</Text>
            <Text style={styles.description}>구분하기 쉬운 이름을 입력하세요. 예: 주방 냉장고, 김치냉장고</Text>
            <Text style={styles.label}>냉장고 이름</Text>
            <TextInput
              autoFocus
              accessibilityLabel="새 냉장고 이름"
              maxLength={30}
              value={name}
              onChangeText={value => { setName(value); setError(''); }}
              onSubmitEditing={submit}
              placeholder="예: 두 번째 냉장고"
              returnKeyType="done"
              style={[styles.input, Boolean(error) && styles.inputError]}
            />
            {error ? <Text accessibilityLiveRegion="polite" style={styles.error}>{error}</Text> : null}
            <View style={styles.actions}>
              <Pressable accessibilityRole="button" accessibilityLabel="취소" onPress={close} style={styles.secondaryButton}>
                <Text style={styles.secondaryText}>취소</Text>
              </Pressable>
              <Pressable accessibilityRole="button" accessibilityLabel="냉장고 추가 완료" onPress={submit} style={styles.primaryButton}>
                <Text style={styles.primaryText}>추가</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginBottom: spacing.md },
  list: { gap: spacing.xs, paddingVertical: spacing.xxs },
  chip: { maxWidth: 180, minHeight: layout.touchTarget, justifyContent: 'center', paddingHorizontal: spacing.md, borderWidth: 1, borderColor: colors.hairline, borderRadius: radius.pill, backgroundColor: colors.canvas },
  chipSelected: { borderColor: colors.ink, backgroundColor: colors.ink },
  chipText: { ...typography.captionStrong, color: colors.ink },
  chipTextSelected: { color: colors.canvas },
  addChip: { minHeight: layout.touchTarget, paddingHorizontal: spacing.sm, flexDirection: 'row', alignItems: 'center', gap: spacing.xxs, borderWidth: 1, borderStyle: 'dashed', borderColor: colors.muted, borderRadius: radius.pill, backgroundColor: colors.pearl },
  addText: { ...typography.captionStrong, color: colors.ink },
  pressed: { opacity: 0.72 },
  modal: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: layout.gutter },
  overlay: { position: 'absolute', inset: 0, backgroundColor: 'rgba(37,40,45,.42)' },
  dialog: { width: '100%', maxWidth: 420, padding: spacing.lg, borderRadius: radius.lg, backgroundColor: colors.canvas },
  title: { ...typography.title, color: colors.ink },
  description: { ...typography.caption, color: colors.muted, marginTop: spacing.xs, marginBottom: spacing.md },
  label: { ...typography.captionStrong, color: colors.ink, marginBottom: spacing.xs },
  input: { minHeight: 48, borderWidth: 1, borderColor: colors.hairline, borderRadius: radius.md, paddingHorizontal: spacing.sm, ...typography.body, color: colors.ink },
  inputError: { borderColor: colors.danger },
  error: { ...typography.caption, color: colors.danger, marginTop: spacing.xs },
  actions: { flexDirection: 'row', justifyContent: 'flex-end', gap: spacing.xs, marginTop: spacing.lg },
  secondaryButton: { minHeight: layout.touchTarget, justifyContent: 'center', paddingHorizontal: spacing.md, borderRadius: radius.pill, backgroundColor: colors.parchment },
  secondaryText: { ...typography.captionStrong, color: colors.ink },
  primaryButton: { minHeight: layout.touchTarget, justifyContent: 'center', paddingHorizontal: spacing.md, borderRadius: radius.pill, backgroundColor: colors.primary },
  primaryText: { ...typography.captionStrong, color: colors.canvas },
});
