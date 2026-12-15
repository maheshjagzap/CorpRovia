import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../../components/Card';
import { ScreenHeader } from '../../components/ScreenHeader';
import { StatusBadge } from '../../components/StatusBadge';
import { notifications } from '../../data/mockData';
import { useDemo } from '../../state/DemoContext';
import { colors, spacing } from '../../theme/tokens';

export default function AdminDashboard() {
  const { vehicles, drivers, employees, trips } = useDemo();
  const scheduled = trips.filter((trip) => trip.status === 'Scheduled').length;
  const ongoing = trips.filter((trip) => trip.status === 'Ongoing').length;
  const completed = trips.filter((trip) => trip.status === 'Completed').length;

  const summaries = [
    ['Vehicles', vehicles.length],
    ['Drivers', drivers.length],
    ['Employees', employees.length],
    ["Today's Trips", trips.filter((trip) => trip.date === '15 Dec 2026').length],
  ];

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content}>
        <ScreenHeader title="Welcome, Admin" subtitle="Apex Technologies" />
        <View style={styles.summaryGrid}>
          {summaries.map(([label, value]) => (
            <Card key={String(label)}>
              <Text style={styles.summaryValue}>{value}</Text>
              <Text style={styles.summaryLabel}>{label}</Text>
            </Card>
          ))}
        </View>
        <Text style={styles.sectionTitle}>Trip summary</Text>
        <Card>
          <View style={styles.tripSummary}>
            <View style={styles.tripMetric}><Text style={styles.metricValue}>{scheduled}</Text><Text style={styles.metricLabel}>Scheduled</Text></View>
            <View style={styles.tripMetric}><Text style={styles.metricValue}>{ongoing}</Text><Text style={styles.metricLabel}>Ongoing</Text></View>
            <View style={styles.tripMetric}><Text style={styles.metricValue}>{completed}</Text><Text style={styles.metricLabel}>Completed</Text></View>
          </View>
        </Card>
        <Text style={styles.sectionTitle}>Today Trips</Text>
        {trips.filter((trip) => trip.date === '15 Dec 2026').map((trip) => {
          const route = trip.routeId === 'r1' ? 'Hinjawadi - Phase 1' : 'Kharadi - Magarpatta';
          const vehicle = vehicles.find((item) => item.id === trip.vehicleId);
          const driver = drivers.find((item) => item.id === trip.driverId);
          return (
            <Card key={trip.id}>
              <View style={styles.tripRow}>
                <View>
                  <Text style={styles.tripRoute}>{route}</Text>
                  <Text style={styles.tripMeta}>{trip.startTime} · {vehicle?.registration}</Text>
                  <Text style={styles.tripMeta}>{driver?.name}</Text>
                </View>
                <StatusBadge label={trip.status} tone={trip.status === 'Ongoing' ? 'warning' : trip.status === 'Completed' ? 'success' : 'neutral'} />
              </View>
            </Card>
          );
        })}
        <Text style={styles.sectionTitle}>Recent activity</Text>
        {notifications.map((item) => (
          <Card key={item.id}>
            <View style={styles.activityRow}>
              <View style={[styles.activityDot, item.unread && styles.unread]} />
              <View style={{ flex: 1 }}>
                <Text style={styles.activityTitle}>{item.title}</Text>
                <Text style={styles.activityTime}>{item.time}</Text>
              </View>
            </View>
          </Card>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { gap: spacing.sm, padding: spacing.lg, paddingBottom: spacing.xxl },
  summaryGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  summaryValue: { color: colors.text, fontSize: 22, fontWeight: '900' },
  summaryLabel: { color: colors.textMuted, fontSize: 12, marginTop: spacing.xs },
  sectionTitle: { color: colors.text, fontSize: 17, fontWeight: '800', marginBottom: spacing.xs, marginTop: spacing.md },
  tripSummary: { flexDirection: 'row', justifyContent: 'space-between' },
  tripMetric: { alignItems: 'center', flex: 1 },
  metricValue: { color: colors.primary, fontSize: 20, fontWeight: '900' },
  metricLabel: { color: colors.textMuted, fontSize: 12, marginTop: spacing.xs },
  tripRow: { alignItems: 'flex-start', flexDirection: 'row', justifyContent: 'space-between' },
  tripRoute: { color: colors.text, fontSize: 15, fontWeight: '800' },
  tripMeta: { color: colors.textMuted, fontSize: 13, marginTop: spacing.xs },
  activityRow: { alignItems: 'center', flexDirection: 'row' },
  activityDot: { backgroundColor: colors.border, borderRadius: 5, height: 10, marginRight: spacing.md, width: 10 },
  unread: { backgroundColor: colors.primary },
  activityTitle: { color: colors.text, fontSize: 14, fontWeight: '700' },
  activityTime: { color: colors.textMuted, fontSize: 12, marginTop: spacing.xs },
});
