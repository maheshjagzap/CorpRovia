import { router, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../../components/Card';
import { RouteTimeline } from '../../components/RouteTimeline';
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

export default function EmployeeTripDetails() {
  const { tripId } = useLocalSearchParams<{ tripId: string }>();
  const { trips, routes, vehicles, drivers, employees } = useDemo();

  const trip = trips.find((t) => t.id === tripId);
  const employee = employees.find((e) => e.id === 'e1')!;

  if (!trip) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.scroll}>
          <ScreenHeader title="Trip" onBack={() => router.back()} />
          <Text style={styles.notFound}>Trip not found.</Text>
        </View>
      </SafeAreaView>
    );
  }

  const route = routes.find((r) => r.id === trip.routeId);
  const vehicle = vehicles.find((v) => v.id === trip.vehicleId);
  const driver = drivers.find((d) => d.id === trip.driverId);
  const tone =
    trip.status === 'Ongoing' ? 'warning' : trip.status === 'Completed' ? 'success' : 'neutral';

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <ScreenHeader
          title={getRouteName(trip.routeId)}
          subtitle="Trip Details"
          onBack={() => router.back()}
        />

        <Card style={styles.card}>
          <View style={styles.statusRow}>
            <Text style={styles.tripId}>Trip #{trip.id.toUpperCase()}</Text>
            <StatusBadge label={trip.status} tone={tone} />
          </View>
          <InfoRow label="Date" value={trip.date} />
          <InfoRow label="Pickup Time" value={trip.startTime} />
          <InfoRow label="Vehicle" value={vehicle?.registration ?? '—'} />
          <InfoRow label="Driver" value={driver?.name ?? '—'} />
          <InfoRow label="Your Pickup Stop" value={employee.preferredPickupStop} />
        </Card>

        {route ? (
          <Card style={styles.card}>
            <Text style={styles.cardTitle}>Route Stops</Text>
            <RouteTimeline stops={route.stops} highlightStop={employee.preferredPickupStop} />
          </Card>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { backgroundColor: colors.background, flex: 1 },
  scroll: { gap: spacing.md, padding: spacing.lg, paddingBottom: spacing.xxxl },
  notFound: { color: colors.textMuted, fontSize: 14, padding: spacing.lg },
  card: {},
  statusRow: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', marginBottom: spacing.md },
  tripId: { color: colors.textMuted, fontSize: 13, fontWeight: '600' },
  cardTitle: { color: colors.text, fontSize: 14, fontWeight: '700', marginBottom: spacing.md },
  infoRow: { borderBottomColor: colors.border, borderBottomWidth: 1, flexDirection: 'row', justifyContent: 'space-between', paddingVertical: spacing.sm },
  infoLabel: { color: colors.textMuted, fontSize: 13 },
  infoValue: { color: colors.text, fontSize: 13, fontWeight: '700', maxWidth: '60%', textAlign: 'right' },
});
