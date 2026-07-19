import { StyleSheet, Text, TextInput, View } from 'react-native';
import { colors, radius, typography } from '@/styles/tokens';

export function DateField({ label, value, error, onChange }: { label: string; value: string | null; error?: string; onChange(value: string | null): void }) {
  return <View style={styles.field}><Text style={styles.label}>{label}</Text><TextInput accessibilityLabel={label} value={value ?? ''} onChangeText={next => onChange(next || null)} placeholder="YYYY-MM-DD" autoCapitalize="none" style={[styles.input, error && styles.errorInput]} />{error ? <Text accessibilityRole="alert" style={styles.error}>{error}</Text> : null}</View>;
}
const styles = StyleSheet.create({ field: { gap: 6 }, label: { ...typography.captionStrong, color: colors.ink }, input: { minHeight: 48, borderWidth: 1, borderColor: colors.hairline, borderRadius: radius.md, backgroundColor: colors.canvas, paddingHorizontal: 13, ...typography.body }, errorInput: { borderColor: colors.danger }, error: { ...typography.caption, color: colors.danger } });
