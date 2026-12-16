import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../../components/Card';
import { EmptyState } from '../../components/EmptyState';
import { FilterChips } from '../../components/FilterChips';
import { ProfileAvatar } from '../../components/ProfileAvatar';
import { ScreenHeader } from '../../components/ScreenHeader';
import { SearchBar } from '../../components/SearchBar';
import { StatusBadge } from '../../components/StatusBadge';
import { useDemo } from '../../state/DemoContext';
import { colors, spacing } from '../../theme/tokens';

const FILTERS = ['All', 'Cab Enabled', 'Cab Disabled'];

export default function EmployeesScreen() {
  const { employees, setEmployeeCabPermission } = useDemo();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  const filtered = employees.filter((emp) => {
    const matchSearch =
      emp.name.toLowerCase().includes(search.toLowerCase()) ||
      emp.employeeId.toLowerCase().includes(search.toLowerCase()) ||
      emp.department.toLowerCase().includes(search.toLowerCase());
    const matchFilter =
      filter === 'All' ||
      (filter === 'Cab Enabled' && emp.cabBookingEnabled) ||
      (filter === 'Cab Disabled' && !emp.cabBookingEnabled);
    return matchSearch && matchFilter;
  });

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <ScreenHeader title="Employees" subtitle={`${employees.length} registered`} />

        <SearchBar value={search} onChangeText={setSearch} placeholder="Search by name, ID or department…" />
        <FilterChips options={FILTERS} selected={filter} onSelect={setFilter} />

        {filtered.length === 0 ? (
          <EmptyState icon="👥" title="No employees found" description="Try adjusting your search or filter." />
        ) : (
          filtered.map((employee) => (
            <Pressable
              key={employee.id}
              onPress={() =>
                router.push({ pathname: '/(admin)/employee-details', params: { employeeId: employee.id } })
              }
              style={({ pressed }) => pressed && { opacity: 0.75 }}
            >
              <Card style={styles.card}>
                <View style={styles.cardTop}>
                  <ProfileAvatar name={employee.name} size={44} color="#7B4EA8" />
                  <View style={styles.info}>
                    <Text style={styles.name}>{employee.name}</Text>
                    <Text style={styles.sub}>{employee.employeeId}  ·  {employee.department}</Text>
                    <Text style={styles.sub}>{employee.shift}</Text>
                  </View>
                  <StatusBadge
                    label={employee.cabBookingEnabled ? 'Cab On' : 'Cab Off'}
                    tone={employee.cabBookingEnabled ? 'success' : 'danger'}
                  />
                </View>
                <Pressable
                  onPress={(e) => e.stopPropagation()}
                  style={styles.switchRow}
                >
                  <Text style={styles.switchLabel}>Cab booking permission</Text>
                  <Switch
                    value={employee.cabBookingEnabled}
                    onValueChange={(val) => setEmployeeCabPermission(employee.id, val)}
                    trackColor={{ false: colors.border, true: `${colors.success}66` }}
                    thumbColor={employee.cabBookingEnabled ? colors.success : colors.textMuted}
                  />
                </Pressable>
              </Card>
            </Pressable>
          ))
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
  cardTop: { alignItems: 'flex-start', flexDirection: 'row', gap: spacing.md, marginBottom: spacing.md },
  info: { flex: 1 },
  name: { color: colors.navy, fontSize: 15, fontWeight: '800' },
  sub: { color: colors.textMuted, fontSize: 12, marginTop: 2 },
  switchRow: {
    alignItems: 'center',
    borderTopColor: colors.border,
    borderTopWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: spacing.md,
  },
  switchLabel: { color: colors.text, fontSize: 13, fontWeight: '600' },
  bottomSpacer: { height: spacing.xl },
});
