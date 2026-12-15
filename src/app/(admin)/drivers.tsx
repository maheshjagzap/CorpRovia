import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../../components/Card';
import { ScreenHeader } from '../../components/ScreenHeader';
import { StatusBadge } from '../../components/StatusBadge';
import { useDemo } from '../../state/DemoContext';
import { colors, spacing } from '../../theme/tokens';

export default function DriversScreen() {
  const { drivers, vehicles } = useDemo();
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content}>
        <ScreenHeader title="Drivers" subtitle="Driver availability" />
        {drivers.map((driver) => {
          const vehicle = vehicles.find((item) => item.id === driver.assignedVehicleId);
          return (
            <Card key={driver.id}>
              <View style={styles.row}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.name}>{driver.name}</Text>
                  <Text style={styles.meta}>{driver.phone}</Text>
                  <Text style={styles.meta}>Vehicle: {vehicle?.registration}</Text>
                  <Text style={styles.meta}>{driver.recentTrip}</Text>
                </View>
                <StatusBadge label={driver.availability} tone={driver.availability === 'Available' ? 'success' : 'warning'} />
              </View>
            </Card>
          );
        })}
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
});
