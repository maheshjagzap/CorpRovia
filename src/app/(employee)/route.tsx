import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../../components/Card';
import { ConfirmationBanner } from '../../components/ConfirmationBanner';
import { RouteTimeline } from '../../components/RouteTimeline';
import { ScreenHeader } from '../../components/ScreenHeader';
import { SectionHeader } from '../../components/SectionHeader';
import { useDemo } from '../../state/DemoContext';
import { colors, radius, spacing } from '../../theme/tokens';

export default function EmployeeRoute() {
  const { employees, routes, setPreferredPickup } = useDemo();
  const employee = employees.find((e) => e.id === 'e1')!;
  const route = routes.find((r) => r.id === employee.routeId)!;
  const [confirmation, setConfirmation] = useState('');

  const chooseStop = (stopName: string) => {
    setPreferredPickup(employee.id, stopName);
    setConfirmation(`Preferred pickup updated to ${stopName}`);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <ScreenHeader title="My Route" subtitle={route.name} />

        <Card>
          <Text style={styles.cardTitle}>Route Stops</Text>
          <RouteTimeline stops={route.stops} highlightStop={employee.preferredPickupStop} />
        </Card>

        <SectionHeader title="Change Preferred Pickup Stop" />
        <View style={styles.stopList}>
          {route.stops.map((stop) => {
            const isSelected = stop.name === employee.preferredPickupStop;
            return (
              <Pressable
                key={stop.name}
                onPress={() => chooseStop(stop.name)}
                accessibilityRole="radio"
                style={({ pressed }) => [
                  styles.stopOption,
                  isSelected && styles.stopSelected,
                  pressed && { opacity: 0.75 },
                ]}
              >
                <View style={styles.stopOptionLeft}>
                  <View style={[styles.stopRadio, isSelected && styles.stopRadioSelected]}>
                    {isSelected ? <View style={styles.stopRadioInner} /> : null}
                  </View>
                  <View>
                    <Text style={[styles.stopName, isSelected && styles.stopNameSelected]}>
                      {stop.name}
                    </Text>
                    <Text style={styles.stopTime}>{stop.time}</Text>
                  </View>
                </View>
                {isSelected ? <Text style={styles.checkMark}>✓</Text> : null}
              </Pressable>
            );
          })}
        </View>

        {confirmation ? (
          <ConfirmationBanner message={confirmation} type="success" />
        ) : null}

        <Card style={styles.noteCard}>
          <Text style={styles.noteTitle}>ℹ  Note</Text>
          <Text style={styles.noteText}>
            This updates your personal pickup preference only. It does not change company trip schedules, vehicle assignments, or driver rosters.
          </Text>
        </Card>

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { backgroundColor: colors.background, flex: 1 },
  scroll: { gap: spacing.md, padding: spacing.lg, paddingBottom: spacing.xxxl },
  cardTitle: { color: colors.text, fontSize: 14, fontWeight: '700', marginBottom: spacing.md },
  stopList: { gap: spacing.sm },
  stopOption: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radius.md,
    borderWidth: 1.5,
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: spacing.lg,
  },
  stopSelected: {
    backgroundColor: colors.primaryLight,
    borderColor: colors.primary,
  },
  stopOptionLeft: { alignItems: 'center', flexDirection: 'row', gap: spacing.md },
  stopRadio: {
    alignItems: 'center',
    borderColor: colors.border,
    borderRadius: radius.pill,
    borderWidth: 2,
    height: 20,
    justifyContent: 'center',
    width: 20,
  },
  stopRadioSelected: { borderColor: colors.primary },
  stopRadioInner: { backgroundColor: colors.primary, borderRadius: radius.pill, height: 10, width: 10 },
  stopName: { color: colors.text, fontSize: 14, fontWeight: '600' },
  stopNameSelected: { color: colors.primary, fontWeight: '800' },
  stopTime: { color: colors.textMuted, fontSize: 12, marginTop: 2 },
  checkMark: { color: colors.primary, fontSize: 16, fontWeight: '900' },
  noteCard: { backgroundColor: colors.primaryLight, borderColor: colors.primary },
  noteTitle: { color: colors.primaryDark, fontSize: 13, fontWeight: '700', marginBottom: spacing.sm },
  noteText: { color: colors.primaryDark, fontSize: 12, lineHeight: 18 },
  bottomSpacer: { height: spacing.xl },
});
