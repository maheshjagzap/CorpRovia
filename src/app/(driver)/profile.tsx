import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../../components/Card';
import { PrimaryButton } from '../../components/PrimaryButton';
import { ProfileAvatar } from '../../components/ProfileAvatar';
import { ScreenHeader } from '../../components/ScreenHeader';
import { StatusBadge } from '../../components/StatusBadge';
import { useDemo } from '../../state/DemoContext';
import { colors, spacing } from '../../theme/tokens';

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

export default function DriverProfile() {
  const { drivers, vehicles } = useDemo();
  const driver = drivers.find((d) => d.id === 'd1');
  const vehicle = driver ? vehicles.find((v) => v.id === driver.assignedVehicleId) : undefined;

  if (!driver) return null;

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <ScreenHeader title="My Profile" subtitle="Demo Driver Account" />

        <Card style={styles.card}>
          <View style={styles.profileHeader}>
            <ProfileAvatar name={driver.name} size={72} color="#1E7B6E" />
            <View style={styles.profileInfo}>
              <Text style={styles.name}>{driver.name}</Text>
              <Text style={styles.role}>Driver  ·  Apex Technologies</Text>
              <StatusBadge
                label={driver.availability}
                tone={driver.availability === 'Available' ? 'success' : 'warning'}
              />
            </View>
          </View>
        </Card>

        <Card style={styles.card}>
          <Text style={styles.cardTitle}>Details</Text>
          <InfoRow label="Mobile" value={driver.phone} />
          <InfoRow label="License No." value={driver.licenseNumber} />
          <InfoRow label="Assigned Vehicle" value={vehicle?.registration ?? '—'} />
          <InfoRow label="Vehicle Type" value={vehicle?.type ?? '—'} />
          <InfoRow label="Availability" value={driver.availability} />
          <InfoRow label="Recent Trip" value={driver.recentTrip} />
        </Card>

        <View style={styles.demoBanner}>
          <Text style={styles.demoBannerText}>
            🔒  This is a demo account. No real driver data is used.
          </Text>
        </View>

        <PrimaryButton
          label="Exit Demo Role"
          onPress={() => { router.replace('/'); }}
          secondary
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { backgroundColor: colors.background, flex: 1 },
  scroll: { gap: spacing.md, padding: spacing.lg, paddingBottom: spacing.xxxl },
  card: {},
  profileHeader: { alignItems: 'center', flexDirection: 'row', gap: spacing.lg },
  profileInfo: { flex: 1, gap: spacing.sm },
  name: { color: colors.navy, fontSize: 20, fontWeight: '800' },
  role: { color: colors.textMuted, fontSize: 13 },
  cardTitle: { color: colors.text, fontSize: 14, fontWeight: '700', marginBottom: spacing.md },
  infoRow: { borderBottomColor: colors.border, borderBottomWidth: 1, flexDirection: 'row', justifyContent: 'space-between', paddingVertical: spacing.sm },
  infoLabel: { color: colors.textMuted, fontSize: 13 },
  infoValue: { color: colors.text, fontSize: 13, fontWeight: '700', maxWidth: '60%', textAlign: 'right' },
  demoBanner: {
    backgroundColor: colors.warningLight,
    borderRadius: 10,
    padding: spacing.md,
  },
  demoBannerText: { color: colors.warning, fontSize: 13, fontWeight: '600' },
});
