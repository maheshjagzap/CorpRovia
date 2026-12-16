import { router, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../../components/Card';
import { ProfileAvatar } from '../../components/ProfileAvatar';
import { ScreenHeader } from '../../components/ScreenHeader';
import { StatusBadge } from '../../components/StatusBadge';
import { getRouteName, useDemo } from '../../state/DemoContext';
import { colors, spacing } from '../../theme/tokens';

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

export default function DriverDetails() {
  const { driverId } = useLocalSearchParams<{ driverId: string }>();
  const { drivers, vehicles, trips } = useDemo();

  const driver = drivers.find((d) => d.id === driverId);
  if (!driver) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.scroll}>
          <ScreenHeader title="Driver" onBack={() => router.back()} />
          <Text style={styles.notFound}>Driver not found.</Text>
        </View>
      </SafeAreaView>
    );
  }

  const vehicle = vehicles.find((v) => v.id === driver.assignedVehicleId);
  const driverTrips = trips.filter((t) => t.driverId === driver.id);
  const tone = driver.availability === 'Available' ? 'success' : driver.availability === 'On Trip' ? 'warning' : 'neutral';

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <ScreenHeader title="Driver Details" onBack={() => router.back()} />

        <Card style={styles.card}>
          <View style={styles.profileRow}>
            <ProfileAvatar name={driver.name} size={64} color={colors.primary} />
            <View style={styles.profileInfo}>
              <Text style={styles.driverName}>{driver.name}</Text>
              <Text style={styles.driverPhone}>{driver.phone}</Text>
              <StatusBadge label={driver.availability} tone={tone} />
            </View>
          </View>
        </Card>

        <Card style={styles.card}>
          <Text style={styles.cardTitle}>Details</Text>
          <InfoRow label="Phone" value={driver.phone} />
          <InfoRow label="License No." value={driver.licenseNumber} />
          <InfoRow label="Assigned Vehicle" value={vehicle?.registration ?? '—'} />
          <InfoRow label="Vehicle Type" value={vehicle?.type ?? '—'} />
          <InfoRow label="Availability" value={driver.availability} />
        </Card>

        <Card style={styles.card}>
          <Text style={styles.cardTitle}>Trip History</Text>
          {driverTrips.length === 0 ? (
            <Text style={styles.noData}>No trips recorded.</Text>
          ) : (
            driverTrips.map((trip) => (
              <View key={trip.id} style={styles.tripRow}>
                <View>
                  <Text style={styles.tripRoute}>{getRouteName(trip.routeId)}</Text>
                  <Text style={styles.tripMeta}>{trip.date}  ·  {trip.startTime}</Text>
                </View>
                <StatusBadge
                  label={trip.status}
                  tone={trip.status === 'Completed' ? 'success' : trip.status === 'Ongoing' ? 'warning' : 'neutral'}
                />
              </View>
            ))
          )}
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { backgroundColor: colors.background, flex: 1 },
  scroll: { gap: spacing.md, padding: spacing.lg, paddingBottom: spacing.xxxl },
  notFound: { color: colors.textMuted, fontSize: 14, padding: spacing.lg },
  card: {},
  profileRow: { alignItems: 'center', flexDirection: 'row', gap: spacing.lg },
  profileInfo: { flex: 1, gap: spacing.sm },
  driverName: { color: colors.navy, fontSize: 18, fontWeight: '800' },
  driverPhone: { color: colors.textMuted, fontSize: 14 },
  cardTitle: { color: colors.text, fontSize: 14, fontWeight: '700', marginBottom: spacing.md },
  infoRow: {
    borderBottomColor: colors.border,
    borderBottomWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
  },
  infoLabel: { color: colors.textMuted, fontSize: 13 },
  infoValue: { color: colors.text, fontSize: 13, fontWeight: '700', maxWidth: '60%', textAlign: 'right' },
  noData: { color: colors.textMuted, fontSize: 13 },
  tripRow: { alignItems: 'center', borderBottomColor: colors.border, borderBottomWidth: 1, flexDirection: 'row', justifyContent: 'space-between', paddingVertical: spacing.sm },
  tripRoute: { color: colors.text, fontSize: 13, fontWeight: '700' },
  tripMeta: { color: colors.textMuted, fontSize: 12, marginTop: 2 },
});
