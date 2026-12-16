import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing } from '../theme/tokens';

interface ConfirmationBannerProps {
  message: string;
  type?: 'success' | 'error' | 'info';
}

export function ConfirmationBanner({ message, type = 'success' }: ConfirmationBannerProps) {
  const bg = type === 'success' ? colors.successLight : type === 'error' ? colors.dangerLight : colors.primaryLight;
  const textColor = type === 'success' ? colors.success : type === 'error' ? colors.danger : colors.primary;
  return (
    <View style={[styles.banner, { backgroundColor: bg }]}>
      <Text style={[styles.text, { color: textColor }]}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    borderRadius: radius.md,
    padding: spacing.md,
  },
  text: {
    fontSize: 13,
    fontWeight: '700',
    textAlign: 'center',
  },
});
