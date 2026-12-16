import { router, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../../components/Card';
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

export default function VehicleDetails() {
  const { vehicleId } = useLocalSearchParams<{ vehicleId: string }>();
  const { vehicles, drivers, trips } = useDemo();

  const vehicle = vehicles.find((v) => v.id === vehicleId);
  if (!vehicle) {
    return (
      <SafeAreaView style={styles.safe}>
        <ScreenHeader title="Vehicle" onBack={() => router.back()} />
        <Text style={styles.notFound}>Vehicle not found.</Text>
      </SafeAreaView>
    );
  }

  const driver = drivers.find((d) => d.id === vehicle.assignedDriverId);
  const vehicleTrips = trips.filter((t) => t.vehicleId === vehicle.id);
  const tone = vehicle.status === 'On Trip' ? 'warning' : vehicle.status === 'Active' ? 'success' : 'neutral';

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <ScreenHeader
          title={vehicle.registration}
          subtitle="Vehicle Details"
          onBack={() => router.back()}
        />

        <Card style={styles.card}>
          <View style={styles.cardTitleRow}>
            <Text style={styles.cardTitle}>General Info</Text>
            <StatusBadge label={vehicle.status} tone={tone} />
          </View>
          <InfoRow label="Registration" value={vehicle.registration} />
          <InfoRow label="Type" value={vehicle.type} />
          <InfoRow label="Capacity" value={`${vehicle.capacity} seats`} />
          <InfoRow label="Document Status" value={vehicle.documentStatus} />
        </Card>

        <Card style={styles.card}>
          <Text style={styles.cardTitle}>Assigned Driver</Text>
          {driver ? (
            <>
              <InfoRow label="Name" value={driver.name} />
              <InfoRow label="Phone" value={driver.phone} />
              <InfoRow label="Availability" value={driver.availability} />
              <InfoRow label="Recent Trip" value={driver.recentTrip} />
            </>
          ) : (
            <Text style={styles.noData}>No driver assigned.</Text>
          )}
        </Card>

        <Card style={styles.card}>
          <Text style={styles.cardTitle}>Trip History</Text>
          {vehicleTrips.length === 0 ? (
            <Text style={styles.noData}>No trips recorded.</Text>
          ) : (
            vehicleTrips.map((trip) => (
              <View key={trip.id} style={styles.tripRow}>
                <View>
                  <Text style={styles.tripRoute}>{trip.routeId === 'r1' ? 'Hinjawadi – Phase 1' : 'Kharadi – Magarpatta'}</Text>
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
  cardTitleRow: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', marginBottom: spacing.md },
  cardTitle: { color: colors.text, fontSize: 14, fontWeight: '700', marginBottom: spacing.md },
  infoRow: {
    borderBottomColor: colors.border,
    borderBottomWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
  },
  infoLabel: { color: colors.textMuted, fontSize: 13, fontWeight: '500' },
  infoValue: { color: colors.text, fontSize: 13, fontWeight: '700', flexShrink: 1, textAlign: 'right', maxWidth: '60%' },
  noData: { color: colors.textMuted, fontSize: 13 },
  tripRow: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', paddingVertical: spacing.sm, borderBottomColor: colors.border, borderBottomWidth: 1 },
  tripRoute: { color: colors.text, fontSize: 13, fontWeight: '700' },
  tripMeta: { color: colors.textMuted, fontSize: 12, marginTop: 2 },
});
