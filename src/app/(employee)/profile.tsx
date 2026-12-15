import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../../components/Card';
import { PrimaryButton } from '../../components/PrimaryButton';
import { ScreenHeader } from '../../components/ScreenHeader';
import { useDemo } from '../../state/DemoContext';
import { colors, spacing } from '../../theme/tokens';

export default function EmployeeProfile() {
  const { employees } = useDemo();
  const employee = employees.find((item) => item.id === 'e1')!;
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content}>
        <ScreenHeader title="Demo Profile" subtitle="Employee account" />
        <Card>
          <View style={styles.avatar}><Text style={styles.avatarText}>PS</Text></View>
          <Text style={styles.name}>{employee.name}</Text>
          <Text style={styles.meta}>{employee.employeeId} · {employee.department}</Text>
          <Text style={styles.meta}>{employee.shift}</Text>
          <Text style={styles.meta}>Cab booking: {employee.cabBookingEnabled ? 'Enabled' : 'Disabled'}</Text>
        </Card>
        <PrimaryButton label="Exit Demo Role" onPress={() => router.replace('/')} secondary />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { gap: spacing.md, padding: spacing.lg },
  avatar: { alignItems: 'center', alignSelf: 'flex-start', backgroundColor: '#DDECF2', borderRadius: 32, height: 64, justifyContent: 'center', width: 64 },
  avatarText: { color: colors.primary, fontSize: 18, fontWeight: '900' },
  name: { color: colors.text, fontSize: 19, fontWeight: '800', marginTop: spacing.md },
  meta: { color: colors.textMuted, fontSize: 14, marginTop: spacing.xs },
});
