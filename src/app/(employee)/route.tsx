import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../../components/Card';
import { ScreenHeader } from '../../components/ScreenHeader';
import { useDemo } from '../../state/DemoContext';
import { colors, radius, spacing } from '../../theme/tokens';

export default function EmployeeRoute() {
  const { employees, routes, setPreferredPickup } = useDemo();
  const employee = employees.find((item) => item.id === 'e1')!;
  const route = routes.find((item) => item.id === employee.routeId)!;
  const [confirmation, setConfirmation] = useState('');

  const chooseStop = (stop: string) => {
    setPreferredPickup(employee.id, stop);
    setConfirmation(`Demo pickup preference saved: ${stop}`);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content}>
        <ScreenHeader title="My Route" subtitle={route.name} />
        <Card>
          {route.stops.map((stop, index) => (
            <View key={stop.name} style={[styles.stop, index === route.stops.length - 1 && styles.lastStop]}>
              <View style={styles.timeline}><Text style={styles.timelineText}>{index + 1}</Text></View>
              <View style={{ flex: 1 }}>
                <Text style={styles.stopName}>{stop.name}</Text>
                <Text style={styles.stopTime}>{stop.time}</Text>
              </View>
            </View>
          ))}
        </Card>
        <Text style={styles.sectionTitle}>Preferred pickup stop</Text>
        {route.stops.map((stop) => (
          <Pressable key={stop.name} onPress={() => chooseStop(stop.name)} style={({ pressed }) => [styles.stopChoice, employee.preferredPickupStop === stop.name && styles.selected, pressed && styles.pressed]}>
            <Text style={[styles.stopChoiceText, employee.preferredPickupStop === stop.name && styles.selectedText]}>{stop.name}</Text>
            {employee.preferredPickupStop === stop.name ? <Text style={styles.check}>✓</Text> : null}
          </Pressable>
        ))}
        {confirmation ? <Text style={styles.confirmation}>{confirmation}</Text> : null}
        <Text style={styles.note}>This changes a demo preference only. It does not alter admin schedules or assignments.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { gap: spacing.sm, padding: spacing.lg },
  stop: { alignItems: 'center', borderBottomColor: colors.border, borderBottomWidth: 1, flexDirection: 'row', paddingVertical: spacing.md },
  lastStop: { borderBottomWidth: 0 },
  timeline: { alignItems: 'center', backgroundColor: '#DDECF2', borderRadius: radius.pill, height: 32, justifyContent: 'center', marginRight: spacing.md, width: 32 },
  timelineText: { color: colors.primary, fontSize: 12, fontWeight: '900' },
  stopName: { color: colors.text, fontSize: 15, fontWeight: '800' },
  stopTime: { color: colors.textMuted, fontSize: 12, marginTop: spacing.xs },
  sectionTitle: { color: colors.text, fontSize: 17, fontWeight: '800', marginTop: spacing.md },
  stopChoice: { alignItems: 'center', backgroundColor: colors.surface, borderColor: colors.border, borderRadius: radius.md, borderWidth: 1, flexDirection: 'row', justifyContent: 'space-between', padding: spacing.lg },
  selected: { borderColor: colors.primary, backgroundColor: '#EDF5F8' },
  pressed: { opacity: 0.75 },
  stopChoiceText: { color: colors.text, fontSize: 14, fontWeight: '700' },
  selectedText: { color: colors.primary },
  check: { color: colors.primary, fontSize: 16, fontWeight: '900' },
  confirmation: { backgroundColor: '#DFF3EA', borderRadius: radius.md, color: colors.success, fontSize: 13, fontWeight: '700', padding: spacing.md },
  note: { color: colors.textMuted, fontSize: 12, lineHeight: 18, marginTop: spacing.sm },
});
