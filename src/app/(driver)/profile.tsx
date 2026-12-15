import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../../components/Card';
import { PrimaryButton } from '../../components/PrimaryButton';
import { ScreenHeader } from '../../components/ScreenHeader';
import { colors, spacing } from '../../theme/tokens';

export default function DriverProfile() {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content}>
        <ScreenHeader title="Demo Profile" subtitle="Driver account" />
        <Card>
          <View style={styles.avatar}><Text style={styles.avatarText}>RP</Text></View>
          <Text style={styles.name}>Rahul Patil</Text>
          <Text style={styles.meta}>+91 98765 11001</Text>
          <Text style={styles.meta}>Assigned vehicle: MH 12 AB 1234</Text>
        </Card>
        <PrimaryButton label="Exit Demo Role" onPress={() => router.replace('/')} secondary />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { gap: spacing.md, padding: spacing.lg },
  avatar: { alignItems: 'center', alignSelf: 'flex-start', backgroundColor: '#DDECF2', borderRadius: 32, height: 64, justifyContent: 'center', width: 64 },
  avatarText: { color: colors.primary, fontSize: 18, fontWeight: '900' },
  name: { color: colors.text, fontSize: 19, fontWeight: '800', marginTop: spacing.md },
  meta: { color: colors.textMuted, fontSize: 14, marginTop: spacing.xs },
});
