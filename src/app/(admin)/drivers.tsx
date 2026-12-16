import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../../components/Card';
import { EmptyState } from '../../components/EmptyState';
import { FilterChips } from '../../components/FilterChips';
import { PrimaryButton } from '../../components/PrimaryButton';
import { ProfileAvatar } from '../../components/ProfileAvatar';
import { ScreenHeader } from '../../components/ScreenHeader';
import { SearchBar } from '../../components/SearchBar';
import { StatusBadge } from '../../components/StatusBadge';
import { useDemo } from '../../state/DemoContext';
import { colors, spacing } from '../../theme/tokens';

const FILTERS = ['All', 'Available', 'On Trip'];

export default function DriversScreen() {
  const { drivers, vehicles } = useDemo();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  const filtered = drivers.filter((d) => {
    const matchSearch = d.name.toLowerCase().includes(search.toLowerCase()) || d.phone.includes(search);
    const matchFilter = filter === 'All' || d.availability === filter;
    return matchSearch && matchFilter;
  });

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <ScreenHeader
          title="Drivers"
          subtitle={`${drivers.length} registered`}
          right={
            <Pressable
              onPress={() => router.push('/(admin)/add-driver')}
              style={styles.addBtn}
              accessibilityRole="button"
            >
              <Text style={styles.addBtnText}>+ Add</Text>
            </Pressable>
          }
        />

        <SearchBar value={search} onChangeText={setSearch} placeholder="Search by name or phone…" />
        <FilterChips options={FILTERS} selected={filter} onSelect={setFilter} />

        {filtered.length === 0 ? (
          <EmptyState icon="👤" title="No drivers found" description="Try adjusting your search or filter." />
        ) : (
          filtered.map((driver) => {
            const vehicle = vehicles.find((v) => v.id === driver.assignedVehicleId);
            const tone = driver.availability === 'Available' ? 'success' : driver.availability === 'On Trip' ? 'warning' : 'neutral';
            return (
              <Pressable
                key={driver.id}
                onPress={() =>
                  router.push({ pathname: '/(admin)/driver-details', params: { driverId: driver.id } })
                }
                style={({ pressed }) => pressed && { opacity: 0.75 }}
              >
                <Card style={styles.card}>
                  <View style={styles.cardRow}>
                    <ProfileAvatar name={driver.name} size={48} color={colors.primary} />
                    <View style={styles.info}>
                      <Text style={styles.name}>{driver.name}</Text>
                      <Text style={styles.meta}>{driver.phone}</Text>
                      <Text style={styles.meta}>Vehicle: {vehicle?.registration ?? '—'}</Text>
                    </View>
                    <StatusBadge label={driver.availability} tone={tone} />
                  </View>
                  <Text style={styles.recentTrip}>{driver.recentTrip}</Text>
                </Card>
              </Pressable>
            );
          })
        )}

        <PrimaryButton label="+ Add New Driver" onPress={() => router.push('/(admin)/add-driver')} secondary />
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
  card: {},
  cardRow: { alignItems: 'center', flexDirection: 'row', gap: spacing.md, marginBottom: spacing.sm },
  info: { flex: 1 },
  name: { color: colors.navy, fontSize: 15, fontWeight: '800' },
  meta: { color: colors.textMuted, fontSize: 12, marginTop: 2 },
  recentTrip: { borderTopColor: colors.border, borderTopWidth: 1, color: colors.textMuted, fontSize: 12, paddingTop: spacing.sm },
  bottomSpacer: { height: spacing.xl },
});
