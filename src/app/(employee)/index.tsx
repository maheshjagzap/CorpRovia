import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../../components/Card';
import { ScreenHeader } from '../../components/ScreenHeader';
import { StatusBadge } from '../../components/StatusBadge';
import { useDemo } from '../../state/DemoContext';
import { colors, spacing } from '../../theme/tokens';

export default function EmployeeDashboard() {
  const { employees, routes, vehicles, drivers, trips } = useDemo();
  const employee = employees.find((item) => item.id === 'e1')!;
  const route = routes.find((item) => item.id === employee.routeId)!;
  const pickup = route.stops.find((stop) => stop.name === employee.preferredPickupStop) ?? route.stops[0];
  const upcomingTrip = trips.find((trip) => trip.status === 'Scheduled');
  const vehicle = upcomingTrip ? vehicles.find((item) => item.id === upcomingTrip.vehicleId) : undefined;
  const driver = upcomingTrip ? drivers.find((item) => item.id === upcomingTrip.driverId) : undefined;

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content}>
        <ScreenHeader title={`Good morning, ${employee.name}`} subtitle={`${employee.employeeId} · ${employee.department}`} />
        <Card>
          <Text style={styles.label}>Assigned route</Text>
          <Text style={styles.value}>{route.name}</Text>
          <Text style={styles.meta}>Pickup: {employee.preferredPickupStop}</Text>
          <Text style={styles.meta}>Next pickup: {pickup.time}</Text>
        </Card>
        <Card>
          <View style={styles.tripRow}>
            <View>
              <Text style={styles.label}>Next commute</Text>
              <Text style={styles.value}>{vehicle?.registration}</Text>
              <Text style={styles.meta}>Driver: {driver?.name}</Text>
            </View>
            <StatusBadge label="Scheduled" tone="neutral" />
          </View>
        </Card>
        <Text style={styles.sectionTitle}>Service notifications</Text>
        <Card><Text style={styles.notification}>Your pickup is scheduled for {pickup.time}</Text></Card>
        <Card><Text style={styles.notification}>Your preferred stop is {employee.preferredPickupStop}</Text></Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { gap: spacing.md, padding: spacing.lg },
  label: { color: colors.textMuted, fontSize: 13 },
  value: { color: colors.text, fontSize: 20, fontWeight: '900', marginTop: spacing.xs },
  meta: { color: colors.textMuted, fontSize: 13, marginTop: spacing.xs },
  tripRow: { alignItems: 'flex-start', flexDirection: 'row', justifyContent: 'space-between' },
  sectionTitle: { color: colors.text, fontSize: 17, fontWeight: '800', marginTop: spacing.md },
  notification: { color: colors.text, fontSize: 14, fontWeight: '700' },
});
