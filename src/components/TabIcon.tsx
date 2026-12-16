import type { ColorValue } from 'react-native';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/tokens';

interface TabIconProps {
  emoji: string;
  label: string;
  focused: boolean;
  color: ColorValue;
}

export function TabIcon({ emoji, label, focused, color }: TabIconProps) {
  return (
    <View style={styles.wrap}>
      <Text style={[styles.emoji, focused && styles.emojiActive]}>{emoji}</Text>
      <Text style={[styles.label, { color: color ?? colors.textMuted }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    gap: 1,
  },
  emoji: {
    fontSize: 20,
    opacity: 0.6,
  },
  emojiActive: {
    opacity: 1,
  },
  label: {
    fontSize: 10,
    fontWeight: '600',
  },
});
