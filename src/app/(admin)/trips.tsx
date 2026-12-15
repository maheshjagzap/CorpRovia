import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../../components/Card';
import { PrimaryButton } from '../../components/PrimaryButton';
import { ScreenHeader } from '../../components/ScreenHeader';
import { StatusBadge } from '../../components/StatusBadge';
import { useDemo } from '../../state/DemoContext';
import { colors, spacing } from '../../theme/tokens';

export default function TripsScreen() {
  const { trips, vehicles, drivers, setTripStatus } = useDemo();
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content}>
        <ScreenHeader title="Trips" subtitle="Today's and recent demo trips" />
        {trips.map((trip) => {
          const route = trip.routeId === 'r1' ? 'Hinjawadi - Phase 1' : 'Kharadi - Magarpatta';
          const vehicle = vehicles.find((item) => item.id === trip.vehicleId);
          const driver = drivers.find((item) => item.id === trip.driverId);
          return (
            <Card key={trip.id}>
              <View style={styles.row}>
                <View>
                  <Text style={styles.route}>{route}</Text>
                  <Text style={styles.meta}>{trip.date} · {trip.startTime}</Text>
                  <Text style={styles.meta}>{vehicle?.registration} · {driver?.name}</Text>
                </View>
                <StatusBadge label={trip.status} tone={trip.status === 'Completed' ? 'success' : trip.status === 'Ongoing' ? 'warning' : 'neutral'} />
              </View>
              {trip.status !== 'Completed' ? (
                <View style={styles.action}>
                  <PrimaryButton
                    label={trip.status === 'Scheduled' ? 'Mark Ongoing' : 'Mark Completed'}
                    onPress={() => setTripStatus(trip.id, trip.status === 'Scheduled' ? 'Ongoing' : 'Completed')}
                  />
                </View>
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
