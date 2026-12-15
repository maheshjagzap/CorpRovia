import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../../components/Card';
import { ScreenHeader } from '../../components/ScreenHeader';
import { StatusBadge } from '../../components/StatusBadge';
import { useDemo } from '../../state/DemoContext';
import { colors, spacing } from '../../theme/tokens';

export default function VehiclesScreen() {
  const { vehicles, drivers } = useDemo();
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content}>
        <ScreenHeader title="Vehicles" subtitle="Fleet overview" />
        {vehicles.map((vehicle) => {
          const driver = drivers.find((item) => item.id === vehicle.assignedDriverId);
          return (
            <Card key={vehicle.id}>
              <View style={styles.row}>
                <View>
                  <Text style={styles.registration}>{vehicle.registration}</Text>
                  <Text style={styles.meta}>{vehicle.type} · {vehicle.capacity} seats</Text>
                  <Text style={styles.meta}>Driver: {driver?.name}</Text>
                  <Text style={styles.meta}>Documents: {vehicle.documentStatus}</Text>
                </View>
                <StatusBadge label={vehicle.status} tone={vehicle.status === 'On Trip' ? 'warning' : 'success'} />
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
  row: { alignItems: 'flex-start', flexDirection: 'row', justifyContent: 'space-between' },
  registration: { color: colors.text, fontSize: 16, fontWeight: '800' },
  meta: { color: colors.textMuted, fontSize: 13, marginTop: spacing.xs },
});
