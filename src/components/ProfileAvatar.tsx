import { StyleSheet, Text, View } from 'react-native';
import { colors, radius } from '../theme/tokens';

interface ProfileAvatarProps {
  name: string;
  size?: number;
  color?: string;
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export function ProfileAvatar({ name, size = 48, color = colors.primary }: ProfileAvatarProps) {
  const initials = getInitials(name);
  const fontSize = Math.round(size * 0.35);

  return (
    <View
      style={[
        styles.avatar,
        {
          width: size,
          height: size,
          borderRadius: radius.pill,
          backgroundColor: `${color}22`,
        },
      ]}
    >
      <Text style={[styles.text, { fontSize, color }]}>{initials}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontWeight: '800',
  },
});
