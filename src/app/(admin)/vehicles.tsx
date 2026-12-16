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
import { useDemo } from '../../state/DemoContext';
import { colors, spacing } from '../../theme/tokens';
import type { VehicleType } from '../../types/models';

const FILTERS = ['All', 'Bus', 'Cab', 'Van'] as const;

export default function VehiclesScreen() {
  const { vehicles, drivers } = useDemo();
  const [filter, setFilter] = useState('All');

  const filtered =
    filter === 'All' ? vehicles : vehicles.filter((v) => v.type === (filter as VehicleType));

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <ScreenHeader
          title="Vehicles"
          subtitle={`Fleet overview  ·  ${vehicles.length} total`}
          right={
            <Pressable
              onPress={() => router.push('/(admin)/add-vehicle')}
              style={styles.addBtn}
              accessibilityRole="button"
            >
              <Text style={styles.addBtnText}>+ Add</Text>
            </Pressable>
          }
        />

        <FilterChips options={FILTERS as unknown as string[]} selected={filter} onSelect={setFilter} />

        {filtered.length === 0 ? (
          <EmptyState icon="🚌" title="No vehicles" description="No vehicles match the selected filter." />
        ) : (
          filtered.map((vehicle) => {
            const driver = drivers.find((d) => d.id === vehicle.assignedDriverId);
            const tone = vehicle.status === 'On Trip' ? 'warning' : vehicle.status === 'Active' ? 'success' : 'neutral';
            return (
              <Pressable
                key={vehicle.id}
                onPress={() =>
                  router.push({ pathname: '/(admin)/vehicle-details', params: { vehicleId: vehicle.id } })
                }
                style={({ pressed }) => pressed && { opacity: 0.75 }}
              >
                <Card style={styles.card}>
                  <View style={styles.cardHeader}>
                    <View style={styles.regWrap}>
                      <Text style={styles.registration}>{vehicle.registration}</Text>
                      <StatusBadge label={vehicle.status} tone={tone} />
                    </View>
                  </View>
                  <View style={styles.row}>
                    <View style={styles.infoItem}>
                      <Text style={styles.infoLabel}>Type</Text>
                      <Text style={styles.infoValue}>{vehicle.type}</Text>
                    </View>
                    <View style={styles.infoItem}>
                      <Text style={styles.infoLabel}>Capacity</Text>
                      <Text style={styles.infoValue}>{vehicle.capacity} seats</Text>
                    </View>
                    <View style={styles.infoItem}>
                      <Text style={styles.infoLabel}>Driver</Text>
                      <Text style={styles.infoValue} numberOfLines={1}>{driver?.name ?? '—'}</Text>
                    </View>
                  </View>
                  <View style={styles.docRow}>
                    <Text style={styles.docLabel}>Documents:</Text>
                    <StatusBadge
                      label={vehicle.documentStatus}
                      tone={vehicle.documentStatus === 'Valid' ? 'success' : 'warning'}
                    />
                  </View>
                </Card>
              </Pressable>
            );
          })
        )}

        <PrimaryButton label="+ Add New Vehicle" onPress={() => router.push('/(admin)/add-vehicle')} secondary />
        <View style={styles.bottomSpacer} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { backgroundColor: colors.background, flex: 1 },
  scroll: { gap: spacing.sm, padding: spacing.lg, paddingBottom: spacing.xxxl },
  addBtn: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  addBtnText: { color: '#FFF', fontSize: 13, fontWeight: '700' },
  card: { marginBottom: 2 },
  cardHeader: { marginBottom: spacing.md },
  regWrap: { alignItems: 'center', flexDirection: 'row', gap: spacing.md },
  registration: { color: colors.navy, fontSize: 15, fontWeight: '800', flex: 1 },
  row: { flexDirection: 'row', gap: spacing.md, marginBottom: spacing.md },
  infoItem: { flex: 1 },
  infoLabel: { color: colors.textMuted, fontSize: 11, fontWeight: '600', marginBottom: 2 },
  infoValue: { color: colors.text, fontSize: 13, fontWeight: '700' },
  docRow: { alignItems: 'center', flexDirection: 'row', gap: spacing.sm, marginTop: spacing.xs },
  docLabel: { color: colors.textMuted, fontSize: 12 },
  bottomSpacer: { height: spacing.xl },
});
