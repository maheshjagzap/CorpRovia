import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../../components/Card';
import { PrimaryButton } from '../../components/PrimaryButton';
import { ProfileAvatar } from '../../components/ProfileAvatar';
import { ScreenHeader } from '../../components/ScreenHeader';
import { StatusBadge } from '../../components/StatusBadge';
import { company } from '../../data/mockData';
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

export default function EmployeeProfile() {
  const { employees, routes } = useDemo();
  const employee = employees.find((e) => e.id === 'e1')!;
  const route = routes.find((r) => r.id === employee.routeId);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <ScreenHeader title="My Profile" subtitle="Demo Employee Account" />

        <Card style={styles.card}>
          <View style={styles.profileHeader}>
            <ProfileAvatar name={employee.name} size={72} color="#7B4EA8" />
            <View style={styles.profileInfo}>
              <Text style={styles.empName}>{employee.name}</Text>
              <Text style={styles.empCompany}>{company.name}</Text>
              <Text style={styles.empDept}>{employee.department}</Text>
            </View>
          </View>
        </Card>

        <Card style={styles.card}>
          <Text style={styles.cardTitle}>Details</Text>
          <InfoRow label="Employee ID" value={employee.employeeId} />
          <InfoRow label="Department" value={employee.department} />
          <InfoRow label="Shift" value={employee.shift} />
          <InfoRow label="Company" value={company.name} />
          <InfoRow label="Assigned Route" value={route?.name ?? employee.routeId} />
          <InfoRow label="Preferred Pickup" value={employee.preferredPickupStop} />
          <InfoRow label="Preferred Drop" value={employee.preferredDropStop} />
        </Card>

        <Card style={styles.card}>
          <Text style={styles.cardTitle}>Cab Booking</Text>
          <StatusBadge
            label={employee.cabBookingEnabled ? 'Permission Enabled' : 'Permission Disabled'}
            tone={employee.cabBookingEnabled ? 'success' : 'danger'}
          />
          <Text style={styles.permNote}>
            {employee.cabBookingEnabled
              ? 'You can submit cab booking requests.'
              : 'Cab booking is disabled. Contact a Company Admin to enable it.'}
          </Text>
        </Card>

        <View style={styles.demoBanner}>
          <Text style={styles.demoBannerText}>
            🔒  This is a demo account. No real employee data is used.
          </Text>
        </View>

        <PrimaryButton label="Exit Demo Role" onPress={() => router.replace('/')} secondary />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { backgroundColor: colors.background, flex: 1 },
  scroll: { gap: spacing.md, padding: spacing.lg, paddingBottom: spacing.xxxl },
  card: {},
  profileHeader: { alignItems: 'center', flexDirection: 'row', gap: spacing.lg },
  profileInfo: { flex: 1 },
  empName: { color: colors.navy, fontSize: 20, fontWeight: '800' },
  empCompany: { color: colors.textMuted, fontSize: 13, marginTop: 2 },
  empDept: { color: colors.textMuted, fontSize: 13 },
  cardTitle: { color: colors.text, fontSize: 14, fontWeight: '700', marginBottom: spacing.md },
  infoRow: { borderBottomColor: colors.border, borderBottomWidth: 1, flexDirection: 'row', justifyContent: 'space-between', paddingVertical: spacing.sm },
  infoLabel: { color: colors.textMuted, fontSize: 13 },
  infoValue: { color: colors.text, fontSize: 13, fontWeight: '700', maxWidth: '60%', textAlign: 'right' },
  permNote: { color: colors.textMuted, fontSize: 13, lineHeight: 18, marginTop: spacing.sm },
  demoBanner: { backgroundColor: colors.warningLight, borderRadius: 10, padding: spacing.md },
  demoBannerText: { color: colors.warning, fontSize: 13, fontWeight: '600' },
});
