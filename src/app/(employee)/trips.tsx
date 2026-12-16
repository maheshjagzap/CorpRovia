import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../../components/Card';
import { EmptyState } from '../../components/EmptyState';
import { ScreenHeader } from '../../components/ScreenHeader';
import { SectionHeader } from '../../components/SectionHeader';
import { StatusBadge } from '../../components/StatusBadge';
import { getRouteName, useDemo } from '../../state/DemoContext';
import { colors, spacing } from '../../theme/tokens';

export default function EmployeeTrips() {
  const { trips, vehicles, employees } = useDemo();
  const employee = employees.find((e) => e.id === 'e1')!;

  const myTrips = trips.filter((t) => t.routeId === employee.routeId);
  const upcoming = myTrips.filter((t) => t.status !== 'Completed');
  const previous = myTrips.filter((t) => t.status === 'Completed');

  const renderTrip = (trip: (typeof trips)[0]) => {
    const vehicle = vehicles.find((v) => v.id === trip.vehicleId);
    const tone =
      trip.status === 'Completed' ? 'success' : trip.status === 'Ongoing' ? 'warning' : 'neutral';

    return (
      <Pressable
        key={trip.id}
        onPress={() =>
          router.push({ pathname: '/(employee)/trip-details', params: { tripId: trip.id } })
        }
        style={({ pressed }) => pressed && { opacity: 0.75 }}
      >
        <Card style={styles.card}>
          <View style={styles.cardRow}>
            <View style={styles.tripInfo}>
              <Text style={styles.route}>{getRouteName(trip.routeId)}</Text>
              <Text style={styles.meta}>{trip.date}  ·  Pickup {trip.startTime}</Text>
              <Text style={styles.meta}>{vehicle?.registration}</Text>
            </View>
            <StatusBadge label={trip.status} tone={tone} />
          </View>
        </Card>
      </Pressable>
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <ScreenHeader title="My Trips" subtitle="Upcoming and previous commutes" />

        {upcoming.length > 0 ? (
          <>
            <SectionHeader title="Upcoming" />
            {upcoming.map(renderTrip)}
          </>
        ) : null}

        {previous.length > 0 ? (
          <>
            <SectionHeader title="Previous" />
            {previous.map(renderTrip)}
          </>
        ) : null}

        {myTrips.length === 0 ? (
          <EmptyState icon="🚌" title="No trips yet" description="Your commute trips will appear here." />
        ) : null}

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { backgroundColor: colors.background, flex: 1 },
  scroll: { gap: spacing.sm, padding: spacing.lg, paddingBottom: spacing.xxxl },
  card: {},
  cardRow: { alignItems: 'flex-start', flexDirection: 'row', justifyContent: 'space-between' },
  tripInfo: { flex: 1, paddingRight: spacing.md },
  route: { color: colors.navy, fontSize: 14, fontWeight: '700' },
  meta: { color: colors.textMuted, fontSize: 12, marginTop: 3 },
  bottomSpacer: { height: spacing.xl },
});
