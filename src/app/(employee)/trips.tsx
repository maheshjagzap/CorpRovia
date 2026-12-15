import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../../components/Card';
import { ScreenHeader } from '../../components/ScreenHeader';
import { StatusBadge } from '../../components/StatusBadge';
import { useDemo } from '../../state/DemoContext';
import { colors, spacing } from '../../theme/tokens';

export default function EmployeeTrips() {
  const { trips, vehicles, employees } = useDemo();
  const employee = employees.find((item) => item.id === 'e1')!;
  const employeeTrips = trips.filter((trip) => trip.routeId === employee.routeId);
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content}>
        <ScreenHeader title="My Trips" subtitle="Upcoming and previous commutes" />
        {employeeTrips.map((trip) => {
          const vehicle = vehicles.find((item) => item.id === trip.vehicleId);
          return (
            <Card key={trip.id}>
              <View style={styles.row}>
                <View>
                  <Text style={styles.route}>{trip.routeId === 'r1' ? 'Hinjawadi - Phase 1' : 'Kharadi - Magarpatta'}</Text>
                  <Text style={styles.meta}>{trip.date} · Pickup {trip.startTime}</Text>
                  <Text style={styles.meta}>Vehicle: {vehicle?.registration}</Text>
                </View>
                <StatusBadge label={trip.status} tone={trip.status === 'Completed' ? 'success' : trip.status === 'Ongoing' ? 'warning' : 'neutral'} />
              </View>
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
});
