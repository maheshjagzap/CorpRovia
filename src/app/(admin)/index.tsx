import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../../components/Card';
import { MetricCard } from '../../components/MetricCard';
import { ProfileAvatar } from '../../components/ProfileAvatar';
import { SectionHeader } from '../../components/SectionHeader';
import { StatusBadge } from '../../components/StatusBadge';
import { company, DEMO_DATE } from '../../data/mockData';
import { getRouteName, useDemo } from '../../state/DemoContext';
import { colors, spacing } from '../../theme/tokens';

export default function AdminDashboard() {
  const { vehicles, drivers, employees, trips, activity } = useDemo();

  const todayTrips = trips.filter((t) => t.date === DEMO_DATE);
  const scheduled = trips.filter((t) => t.status === 'Scheduled').length;
  const ongoing = trips.filter((t) => t.status === 'Ongoing').length;
  const completed = trips.filter((t) => t.status === 'Completed').length;
  const availableVehicles = vehicles.filter((v) => v.status === 'Active').length;

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Welcome, Admin</Text>
            <Text style={styles.company}>{company.name}</Text>
          </View>
          <View style={styles.headerRight}>
            <View style={styles.demoBadge}><Text style={styles.demoBadgeText}>DEMO</Text></View>
            <ProfileAvatar name="Admin" size={40} />
          </View>
        </View>

        {/* Metric grid */}
        <View style={styles.metricsGrid}>
          <MetricCard
            value={vehicles.length}
            label="Total Vehicles"
            accent={colors.primary}
            onPress={() => router.push('/(admin)/vehicles')}
          />
          <MetricCard
            value={drivers.length}
            label="Total Drivers"
            accent="#1E7B6E"
            onPress={() => router.push('/(admin)/drivers')}
          />
          <MetricCard
            value={employees.length}
            label="Employees"
            accent="#7B4EA8"
            onPress={() => router.push('/(admin)/employees')}
          />
          <MetricCard
            value={todayTrips.length}
            label="Today's Trips"
            accent={colors.accent}
            onPress={() => router.push('/(admin)/trips')}
          />
        </View>

        {/* Trip summary card */}
        <Card style={styles.tripSummaryCard}>
          <Text style={styles.cardTitle}>Trip Summary</Text>
          <View style={styles.tripSummaryRow}>
            <View style={styles.tripMetric}>
              <Text style={[styles.tripCount, { color: colors.textMuted }]}>{scheduled}</Text>
              <Text style={styles.tripLabel}>Scheduled</Text>
            </View>
            <View style={styles.tripDivider} />
            <View style={styles.tripMetric}>
              <Text style={[styles.tripCount, { color: colors.warning }]}>{ongoing}</Text>
              <Text style={styles.tripLabel}>Ongoing</Text>
            </View>
            <View style={styles.tripDivider} />
            <View style={styles.tripMetric}>
              <Text style={[styles.tripCount, { color: colors.success }]}>{completed}</Text>
              <Text style={styles.tripLabel}>Completed</Text>
            </View>
          </View>
        </Card>

        {/* Fleet status */}
        <Card style={styles.fleetCard}>
          <Text style={styles.cardTitle}>Fleet Status</Text>
          <View style={styles.fleetRow}>
            <View style={styles.fleetItem}>
              <View style={[styles.fleetDot, { backgroundColor: colors.successLight }]}>
                <Text style={styles.fleetDotEmoji}>✓</Text>
              </View>
              <Text style={styles.fleetValue}>{availableVehicles}</Text>
              <Text style={styles.fleetLabel}>Available</Text>
            </View>
            <View style={styles.fleetItem}>
              <View style={[styles.fleetDot, { backgroundColor: colors.warningLight }]}>
                <Text style={styles.fleetDotEmoji}>→</Text>
              </View>
              <Text style={styles.fleetValue}>{vehicles.length - availableVehicles}</Text>
              <Text style={styles.fleetLabel}>On Trip</Text>
            </View>
          </View>
        </Card>

        {/* Today's trips */}
        <SectionHeader
          title={`Today's Trips  •  ${DEMO_DATE}`}
          action={
            <Pressable onPress={() => router.push('/(admin)/trips')}>
              <Text style={styles.seeAll}>See all</Text>
            </Pressable>
          }
        />
        {todayTrips.length === 0 ? (
          <Text style={styles.empty}>No trips scheduled for today.</Text>
        ) : (
          todayTrips.map((trip) => {
            const vehicle = vehicles.find((v) => v.id === trip.vehicleId);
            const driver = drivers.find((d) => d.id === trip.driverId);
            const tone =
              trip.status === 'Ongoing' ? 'warning' : trip.status === 'Completed' ? 'success' : 'neutral';
            return (
              <Pressable
                key={trip.id}
                onPress={() => router.push({ pathname: '/(admin)/trip-details', params: { tripId: trip.id } })}
                style={({ pressed }) => pressed && { opacity: 0.75 }}
              >
                <Card style={styles.tripCard}>
                  <View style={styles.tripCardRow}>
                    <View style={styles.tripCardInfo}>
                      <Text style={styles.tripRoute}>{getRouteName(trip.routeId)}</Text>
                      <Text style={styles.tripMeta}>{trip.startTime}  ·  {vehicle?.registration}</Text>
                      <Text style={styles.tripMeta}>{driver?.name}</Text>
                    </View>
                    <StatusBadge label={trip.status} tone={tone} />
                  </View>
                </Card>
              </Pressable>
            );
          })
        )}

        {/* Recent activity */}
        <SectionHeader title="Recent Activity" />
        {activity.slice(0, 5).map((item) => {
          const icon =
            item.type === 'trip_start' ? '▶' :
            item.type === 'trip_end' ? '✓' :
            item.type === 'cab_request' ? '🚕' :
            item.type === 'permission_change' ? '🔑' : '•';
          return (
            <View key={item.id} style={styles.activityRow}>
              <View style={styles.activityIcon}>
                <Text style={styles.activityIconText}>{icon}</Text>
              </View>
              <View style={styles.activityContent}>
                <Text style={styles.activityTitle}>{item.title}</Text>
                <Text style={styles.activityTime}>{item.time}</Text>
              </View>
            </View>
          );
        })}

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { backgroundColor: colors.background, flex: 1 },
  scroll: { padding: spacing.lg, paddingBottom: spacing.xxxl },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.xl,
  },
  greeting: { color: colors.navy, fontSize: 22, fontWeight: '800', letterSpacing: -0.3 },
  company: { color: colors.textMuted, fontSize: 13, fontWeight: '500', marginTop: 2 },
  headerRight: { alignItems: 'center', flexDirection: 'row', gap: spacing.sm },
  demoBadge: {
    backgroundColor: colors.warningLight,
    borderRadius: 6,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
  },
  demoBadgeText: { color: colors.warning, fontSize: 10, fontWeight: '800' },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  tripSummaryCard: { marginBottom: spacing.md },
  cardTitle: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '700',
    marginBottom: spacing.lg,
  },
  tripSummaryRow: { flexDirection: 'row', justifyContent: 'space-around' },
  tripMetric: { alignItems: 'center', flex: 1 },
  tripCount: { fontSize: 24, fontWeight: '800', letterSpacing: -0.5 },
  tripLabel: { color: colors.textMuted, fontSize: 12, marginTop: 2 },
  tripDivider: { backgroundColor: colors.border, width: 1 },
  fleetCard: { marginBottom: spacing.sm },
  fleetRow: { flexDirection: 'row', gap: spacing.xl },
  fleetItem: { alignItems: 'center', flexDirection: 'row', gap: spacing.md },
  fleetDot: { alignItems: 'center', borderRadius: 20, height: 32, justifyContent: 'center', width: 32 },
  fleetDotEmoji: { color: colors.text, fontSize: 13, fontWeight: '800' },
  fleetValue: { color: colors.text, fontSize: 20, fontWeight: '800' },
  fleetLabel: { color: colors.textMuted, fontSize: 12 },
  seeAll: { color: colors.primary, fontSize: 13, fontWeight: '600' },
  empty: { color: colors.textMuted, fontSize: 14, paddingVertical: spacing.lg, textAlign: 'center' },
  tripCard: { marginBottom: spacing.sm },
  tripCardRow: { alignItems: 'flex-start', flexDirection: 'row', justifyContent: 'space-between' },
  tripCardInfo: { flex: 1, paddingRight: spacing.md },
  tripRoute: { color: colors.text, fontSize: 14, fontWeight: '700' },
  tripMeta: { color: colors.textMuted, fontSize: 12, marginTop: 3 },
  activityRow: {
    alignItems: 'center',
    flexDirection: 'row',
    marginBottom: spacing.md,
    paddingLeft: spacing.xs,
  },
  activityIcon: {
    alignItems: 'center',
    backgroundColor: colors.primaryLight,
    borderRadius: 16,
    height: 32,
    justifyContent: 'center',
    marginRight: spacing.md,
    width: 32,
  },
  activityIconText: { fontSize: 13 },
  activityContent: { flex: 1 },
  activityTitle: { color: colors.text, fontSize: 13, fontWeight: '600' },
  activityTime: { color: colors.textMuted, fontSize: 11, marginTop: 2 },
  bottomSpacer: { height: spacing.xl },
});
