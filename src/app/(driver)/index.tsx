import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../../components/Card';
import { PrimaryButton } from '../../components/PrimaryButton';
import { ProfileAvatar } from '../../components/ProfileAvatar';
import { ScreenHeader } from '../../components/ScreenHeader';
import { StatusBadge } from '../../components/StatusBadge';
import { drivers as driversData } from '../../data/mockData';
import { getRouteName, useDemo } from '../../state/DemoContext';
import { colors, spacing } from '../../theme/tokens';

const DEMO_DRIVER = driversData[0]; // Rahul Patil

export default function DriverDashboard() {
  const { trips, vehicles, setTripStatus } = useDemo();

  const myTrips = trips.filter((t) => t.driverId === DEMO_DRIVER.id);
  const assignedTrip = myTrips.find((t) => t.status !== 'Completed') ?? myTrips[0];
  const vehicle = assignedTrip ? vehicles.find((v) => v.id === assignedTrip.vehicleId) : undefined;
  const route = assignedTrip ? getRouteName(assignedTrip.routeId) : null;

  const tone =
    assignedTrip?.status === 'Ongoing' ? 'warning' :
    assignedTrip?.status === 'Completed' ? 'success' : 'neutral';

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good morning, Rahul 👋</Text>
            <Text style={styles.company}>Apex Technologies  ·  Driver</Text>
          </View>
          <ProfileAvatar name={DEMO_DRIVER.name} size={44} color="#1E7B6E" />
        </View>

        {/* Summary card */}
        <Card style={styles.summaryCard}>
          <View style={styles.summaryRow}>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryValue}>{myTrips.length}</Text>
              <Text style={styles.summaryLabel}>Total Trips</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.summaryItem}>
              <Text style={styles.summaryValue}>{myTrips.filter((t) => t.status === 'Completed').length}</Text>
              <Text style={styles.summaryLabel}>Completed</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.summaryItem}>
              <Text style={styles.summaryValue}>{vehicle?.registration ?? '—'}</Text>
              <Text style={styles.summaryLabel}>My Vehicle</Text>
            </View>
          </View>
        </Card>

        <ScreenHeader title="Today's Assignment" />

        {assignedTrip ? (
          <Card style={styles.tripCard}>
            <View style={styles.tripHeader}>
              <View style={styles.tripTitleRow}>
                <Text style={styles.tripRoute}>{route}</Text>
                <StatusBadge label={assignedTrip.status} tone={tone} />
              </View>
              <Text style={styles.tripMeta}>{assignedTrip.startTime}  ·  {vehicle?.registration}</Text>
              <Text style={styles.tripMeta}>{assignedTrip.date}</Text>
            </View>

            {assignedTrip.status === 'Scheduled' ? (
              <PrimaryButton
                label="▶  Start Trip"
                onPress={() => setTripStatus(assignedTrip.id, 'Ongoing')}
              />
            ) : assignedTrip.status === 'Ongoing' ? (
              <PrimaryButton
                label="⏹  End Trip"
                onPress={() => setTripStatus(assignedTrip.id, 'Completed')}
                danger
              />
            ) : (
              <View style={styles.completedNote}>
                <Text style={styles.completedText}>✓  Trip completed</Text>
              </View>
            )}

            <Pressable
              onPress={() =>
                router.push({ pathname: '/(driver)/trip-details', params: { tripId: assignedTrip.id } })
              }
              style={styles.detailsLink}
            >
              <Text style={styles.detailsLinkText}>View full trip details →</Text>
            </Pressable>
          </Card>
        ) : (
          <Card>
            <Text style={styles.noTrip}>No trips assigned for today.</Text>
          </Card>
        )}

        <ScreenHeader title="Quick Actions" />
        <View style={styles.actions}>
          <PrimaryButton
            label="🗓  My Trip History"
            onPress={() => router.push('/(driver)/trips')}
            secondary
          />
          <PrimaryButton
            label="⚠  Report an Issue"
            onPress={() => router.push('/(driver)/report-issue')}
            secondary
          />
        </View>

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
  greeting: { color: colors.navy, fontSize: 20, fontWeight: '800', letterSpacing: -0.3 },
  company: { color: colors.textMuted, fontSize: 13, marginTop: 2 },
  summaryCard: { marginBottom: spacing.xl },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-around' },
  summaryItem: { alignItems: 'center', flex: 1 },
  summaryValue: { color: colors.primary, fontSize: 20, fontWeight: '800' },
  summaryLabel: { color: colors.textMuted, fontSize: 11, marginTop: 2 },
  divider: { backgroundColor: colors.border, width: 1 },
  tripCard: { marginBottom: spacing.xl },
  tripHeader: { marginBottom: spacing.lg },
  tripTitleRow: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', marginBottom: spacing.sm },
  tripRoute: { color: colors.navy, flex: 1, fontSize: 16, fontWeight: '800', marginRight: spacing.sm },
  tripMeta: { color: colors.textMuted, fontSize: 13, marginTop: 3 },
  completedNote: {
    backgroundColor: colors.successLight,
    borderRadius: 8,
    padding: spacing.md,
  },
  completedText: { color: colors.success, fontSize: 14, fontWeight: '700' },
  detailsLink: { alignItems: 'center', marginTop: spacing.md },
  detailsLinkText: { color: colors.primary, fontSize: 13, fontWeight: '600' },
  noTrip: { color: colors.textMuted, fontSize: 14 },
  actions: { gap: spacing.sm, marginBottom: spacing.xl },
  bottomSpacer: { height: spacing.xl },
});
