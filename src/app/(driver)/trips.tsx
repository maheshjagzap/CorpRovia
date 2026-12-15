import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../../components/Card';
import { PrimaryButton } from '../../components/PrimaryButton';
import { ScreenHeader } from '../../components/ScreenHeader';
import { StatusBadge } from '../../components/StatusBadge';
import { useDemo } from '../../state/DemoContext';
import { colors, spacing } from '../../theme/tokens';

export default function DriverTrips() {
  const { trips, vehicles, setTripStatus } = useDemo();
  const assignedTrips = trips.filter((trip) => trip.driverId === 'd1');
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content}>
        <ScreenHeader title="My Trips" subtitle="Assigned route list" />
        {assignedTrips.map((trip) => {
          const vehicle = vehicles.find((item) => item.id === trip.vehicleId);
          return (
            <Card key={trip.id}>
              <View style={styles.row}>
                <View>
                  <Text style={styles.route}>{trip.routeId === 'r1' ? 'Hinjawadi - Phase 1' : 'Kharadi - Magarpatta'}</Text>
                  <Text style={styles.meta}>{trip.date} · {trip.startTime}</Text>
                  <Text style={styles.meta}>{vehicle?.registration}</Text>
                </View>
                <StatusBadge label={trip.status} tone={trip.status === 'Completed' ? 'success' : trip.status === 'Ongoing' ? 'warning' : 'neutral'} />
              </View>
              {trip.status === 'Scheduled' ? (
                <View style={styles.action}><PrimaryButton label="Start Trip" onPress={() => setTripStatus(trip.id, 'Ongoing')} /></View>
              ) : trip.status === 'Ongoing' ? (
                <View style={styles.action}><PrimaryButton label="End Trip" onPress={() => setTripStatus(trip.id, 'Completed')} /></View>
              ) : null}
            </Card>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { gap: spacing.sm, padding: spacing.lg },
  row: { alignItems: 'flex-start', flexDirection: 'row', justifyContent: 'space-between' },
  route: { color: colors.text, fontSize: 15, fontWeight: '800' },
  meta: { color: colors.textMuted, fontSize: 13, marginTop: spacing.xs },
  action: { marginTop: spacing.md },
});
