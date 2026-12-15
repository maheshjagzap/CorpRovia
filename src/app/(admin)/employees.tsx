import { ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../../components/Card';
import { ScreenHeader } from '../../components/ScreenHeader';
import { StatusBadge } from '../../components/StatusBadge';
import { useDemo } from '../../state/DemoContext';
import { colors, spacing } from '../../theme/tokens';

export default function EmployeesScreen() {
  const { employees, setEmployeeCabPermission } = useDemo();
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content}>
        <ScreenHeader title="Employees" subtitle="Employee and cab access" />
        {employees.map((employee) => (
          <Card key={employee.id}>
            <View style={styles.row}>
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{employee.name}</Text>
                <Text style={styles.meta}>{employee.employeeId} · {employee.department}</Text>
                <Text style={styles.meta}>{employee.shift}</Text>
              </View>
              <StatusBadge label={employee.cabBookingEnabled ? 'Cab Enabled' : 'Cab Disabled'} tone={employee.cabBookingEnabled ? 'success' : 'danger'} />
            </View>
            <View style={styles.switchRow}>
              <Text style={styles.switchLabel}>Allow cab booking</Text>
              <Switch value={employee.cabBookingEnabled} onValueChange={(value) => setEmployeeCabPermission(employee.id, value)} />
            </View>
          </Card>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { gap: spacing.sm, padding: spacing.lg },
  row: { alignItems: 'flex-start', flexDirection: 'row' },
  name: { color: colors.text, fontSize: 16, fontWeight: '800' },
  meta: { color: colors.textMuted, fontSize: 13, marginTop: spacing.xs },
  switchRow: { alignItems: 'center', borderTopColor: colors.border, borderTopWidth: 1, flexDirection: 'row', justifyContent: 'space-between', marginTop: spacing.md, paddingTop: spacing.md },
  switchLabel: { color: colors.text, fontSize: 14, fontWeight: '700' },
});
