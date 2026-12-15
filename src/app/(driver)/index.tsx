import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../../components/Card';
import { PrimaryButton } from '../../components/PrimaryButton';
import { ScreenHeader } from '../../components/ScreenHeader';
import { StatusBadge } from '../../components/StatusBadge';
import { useDemo } from '../../state/DemoContext';
import { colors, spacing } from '../../theme/tokens';

export default function DriverDashboard() {
  const { trips, vehicles, setTripStatus } = useDemo();
  const assignedTrip = trips.find((trip) => trip.driverId === 'd1');
  const vehicle = assignedTrip ? vehicles.find((item) => item.id === assignedTrip.vehicleId) : undefined;
  const routeName = assignedTrip?.routeId === 'r1' ? 'Hinjawadi - Phase 1' : 'Kharadi - Magarpatta';

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content}>
        <ScreenHeader title="Good morning, Rahul" subtitle="Apex Technologies" />
        <Card>
          <Text style={styles.label}>Today Assigned Trips</Text>
          <Text style={styles.value}>1 trip</Text>
        </Card>
        {assignedTrip ? (
          <Card>
            <View style={styles.tripHeader}>
              <View>
                <Text style={styles.route}>{routeName}</Text>
                <Text style={styles.meta}>{assignedTrip.startTime} · {vehicle?.registration}</Text>
              </View>
              <StatusBadge label={assignedTrip.status} tone={assignedTrip.status === 'Ongoing' ? 'warning' : assignedTrip.status === 'Completed' ? 'success' : 'neutral'} />
            </View>
            {assignedTrip.status === 'Scheduled' ? (
              <View style={styles.action}><PrimaryButton label="Start Trip" onPress={() => setTripStatus(assignedTrip.id, 'Ongoing')} /></View>
            ) : assignedTrip.status === 'Ongoing' ? (
              <View style={styles.action}><PrimaryButton label="End Trip" onPress={() => setTripStatus(assignedTrip.id, 'Completed')} /></View>
            ) : null}
          </Card>
        ) : null}
        <PrimaryButton label="View All My Trips" onPress={() => router.push('/(driver)/trips')} secondary />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { gap: spacing.md, padding: spacing.lg },
  label: { color: colors.textMuted, fontSize: 13 },
  value: { color: colors.text, fontSize: 22, fontWeight: '900', marginTop: spacing.xs },
  tripHeader: { alignItems: 'flex-start', flexDirection: 'row', justifyContent: 'space-between' },
  route: { color: colors.text, fontSize: 16, fontWeight: '800' },
  meta: { color: colors.textMuted, fontSize: 13, marginTop: spacing.xs },
  action: { marginTop: spacing.lg },
});
