import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, shadow, spacing } from '../theme/tokens';

interface MetricCardProps {
  value: string | number;
  label: string;
  accent?: string;
  onPress?: () => void;
}

export function MetricCard({ value, label, accent = colors.primary, onPress }: MetricCardProps) {
  const Container = onPress ? Pressable : View;
  return (
    <Container
      onPress={onPress}
      style={({ pressed }: { pressed: boolean }) => [
        styles.card,
        onPress && pressed && styles.pressed,
      ]}
    >
      <Text style={[styles.value, { color: accent }]}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </Container>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'flex-start',
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radius.lg,
    borderWidth: 1,
    flex: 1,
    minWidth: '45%',
    padding: spacing.lg,
    ...shadow.sm,
  },
  pressed: { opacity: 0.75 },
  value: {
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: -0.5,
    marginBottom: spacing.xs,
  },
  label: {
    color: colors.textMuted,
    fontSize: 12,
    fontWeight: '500',
  },
});
