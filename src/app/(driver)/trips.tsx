import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../../components/Card';
import { EmptyState } from '../../components/EmptyState';
import { FilterChips } from '../../components/FilterChips';
import { PrimaryButton } from '../../components/PrimaryButton';
import { ScreenHeader } from '../../components/ScreenHeader';
import { StatusBadge } from '../../components/StatusBadge';
import { getRouteName, useDemo } from '../../state/DemoContext';
import { colors, spacing } from '../../theme/tokens';
import type { TripStatus } from '../../types/models';

const FILTERS = ['All', 'Scheduled', 'Ongoing', 'Completed'];

export default function DriverTrips() {
  const { trips, vehicles, setTripStatus } = useDemo();
  const [filter, setFilter] = useState('All');

  const myTrips = trips.filter((t) => t.driverId === 'd1');
  const filtered =
    filter === 'All' ? myTrips : myTrips.filter((t) => t.status === (filter as TripStatus));

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <ScreenHeader title="My Trips" subtitle="Assigned route history" />

        <FilterChips options={FILTERS} selected={filter} onSelect={setFilter} />

        {filtered.length === 0 ? (
          <EmptyState icon="🗓" title="No trips" description={`No ${filter.toLowerCase()} trips found.`} />
        ) : (
          filtered.map((trip) => {
            const vehicle = vehicles.find((v) => v.id === trip.vehicleId);
            const tone: 'neutral' | 'warning' | 'success' =
              trip.status === 'Ongoing' ? 'warning' : trip.status === 'Completed' ? 'success' : 'neutral';

            return (
              <Pressable
                key={trip.id}
                onPress={() =>
                  router.push({ pathname: '/(driver)/trip-details', params: { tripId: trip.id } })
                }
                style={({ pressed }) => pressed && { opacity: 0.75 }}
              >
                <Card style={styles.card}>
                  <View style={styles.cardRow}>
                    <View style={styles.tripInfo}>
                      <Text style={styles.route}>{getRouteName(trip.routeId)}</Text>
                      <Text style={styles.meta}>{trip.date}  ·  {trip.startTime}</Text>
                      <Text style={styles.meta}>{vehicle?.registration}</Text>
                    </View>
                    <StatusBadge label={trip.status} tone={tone} />
                  </View>
                  {trip.status === 'Scheduled' ? (
                    <View style={styles.action}>
                      <PrimaryButton label="Start Trip" onPress={() => setTripStatus(trip.id, 'Ongoing')} />
                    </View>
                  ) : trip.status === 'Ongoing' ? (
                    <View style={styles.action}>
                      <PrimaryButton label="End Trip" onPress={() => setTripStatus(trip.id, 'Completed')} danger />
                    </View>
                  ) : null}
                </Card>
              </Pressable>
            );
          })
        )}

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { backgroundColor: colors.background, flex: 1 },
  scroll: { gap: spacing.sm, padding: spacing.lg, paddingBottom: spacing.xxxl },
  card: {},
  cardRow: { alignItems: 'flex-start', flexDirection: 'row', justifyContent: 'space-between', marginBottom: spacing.sm },
  tripInfo: { flex: 1, paddingRight: spacing.md },
  route: { color: colors.navy, fontSize: 14, fontWeight: '800' },
  meta: { color: colors.textMuted, fontSize: 12, marginTop: 3 },
  action: { borderTopColor: colors.border, borderTopWidth: 1, paddingTop: spacing.md },
  bottomSpacer: { height: spacing.xl },
});
