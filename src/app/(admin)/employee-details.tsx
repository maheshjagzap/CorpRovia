import { router, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../../components/Card';
import { ProfileAvatar } from '../../components/ProfileAvatar';
import { ScreenHeader } from '../../components/ScreenHeader';
import { StatusBadge } from '../../components/StatusBadge';
import { useDemo } from '../../state/DemoContext';
import { colors, spacing } from '../../theme/tokens';

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

export default function EmployeeDetails() {
  const { employeeId } = useLocalSearchParams<{ employeeId: string }>();
  const { employees, routes, setEmployeeCabPermission } = useDemo();

  const employee = employees.find((e) => e.id === employeeId);
  if (!employee) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.scroll}>
          <ScreenHeader title="Employee" onBack={() => router.back()} />
          <Text style={styles.notFound}>Employee not found.</Text>
        </View>
      </SafeAreaView>
    );
  }

  const route = routes.find((r) => r.id === employee.routeId);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <ScreenHeader title="Employee Details" onBack={() => router.back()} />

        <Card style={styles.card}>
          <View style={styles.profileRow}>
            <ProfileAvatar name={employee.name} size={64} color="#7B4EA8" />
            <View style={styles.profileInfo}>
              <Text style={styles.empName}>{employee.name}</Text>
              <Text style={styles.empId}>{employee.employeeId}  ·  {employee.department}</Text>
            </View>
          </View>
        </Card>

        <Card style={styles.card}>
          <Text style={styles.cardTitle}>Details</Text>
          <InfoRow label="Employee ID" value={employee.employeeId} />
          <InfoRow label="Department" value={employee.department} />
          <InfoRow label="Shift" value={employee.shift} />
          <InfoRow label="Route" value={route?.name ?? employee.routeId} />
          <InfoRow label="Preferred Pickup" value={employee.preferredPickupStop} />
          <InfoRow label="Preferred Drop" value={employee.preferredDropStop} />
        </Card>

        <Card style={styles.card}>
          <Text style={styles.cardTitle}>Cab Booking Permission</Text>
          <View style={styles.permRow}>
            <View>
              <StatusBadge
                label={employee.cabBookingEnabled ? 'Enabled' : 'Disabled'}
                tone={employee.cabBookingEnabled ? 'success' : 'danger'}
              />
              <Text style={styles.permNote}>
                {employee.cabBookingEnabled
                  ? 'This employee can submit cab requests.'
                  : 'This employee cannot submit cab requests.'}
              </Text>
            </View>
            <Switch
              value={employee.cabBookingEnabled}
              onValueChange={(val) => setEmployeeCabPermission(employee.id, val)}
              trackColor={{ false: colors.border, true: `${colors.success}66` }}
              thumbColor={employee.cabBookingEnabled ? colors.success : colors.textMuted}
            />
          </View>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { backgroundColor: colors.background, flex: 1 },
  scroll: { gap: spacing.md, padding: spacing.lg, paddingBottom: spacing.xxxl },
  notFound: { color: colors.textMuted, fontSize: 14, padding: spacing.lg },
  card: {},
  profileRow: { alignItems: 'center', flexDirection: 'row', gap: spacing.lg },
  profileInfo: { flex: 1 },
  empName: { color: colors.navy, fontSize: 18, fontWeight: '800' },
  empId: { color: colors.textMuted, fontSize: 13, marginTop: 4 },
  cardTitle: { color: colors.text, fontSize: 14, fontWeight: '700', marginBottom: spacing.md },
  infoRow: {
    borderBottomColor: colors.border,
    borderBottomWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
  },
  infoLabel: { color: colors.textMuted, fontSize: 13 },
  infoValue: { color: colors.text, fontSize: 13, fontWeight: '700', maxWidth: '60%', textAlign: 'right' },
  permRow: { alignItems: 'flex-start', flexDirection: 'row', justifyContent: 'space-between' },
  permNote: { color: colors.textMuted, fontSize: 12, lineHeight: 18, marginTop: spacing.sm, maxWidth: 220 },
});
