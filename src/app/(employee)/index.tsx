import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../../components/Card';
import { ProfileAvatar } from '../../components/ProfileAvatar';
import { ScreenHeader } from '../../components/ScreenHeader';
import { StatusBadge } from '../../components/StatusBadge';
import { notifications } from '../../data/mockData';
import { useDemo } from '../../state/DemoContext';
import { colors, spacing } from '../../theme/tokens';

export default function EmployeeDashboard() {
  const { employees, routes, vehicles, drivers, trips } = useDemo();

  const employee = employees.find((e) => e.id === 'e1')!;
  const route = routes.find((r) => r.id === employee.routeId)!;
  const pickup = route.stops.find((s) => s.name === employee.preferredPickupStop) ?? route.stops[0];

  const upcomingTrip = trips.find(
    (t) => t.routeId === employee.routeId && t.status !== 'Completed'
  );
  const vehicle = upcomingTrip ? vehicles.find((v) => v.id === upcomingTrip.vehicleId) : undefined;
  const driver = upcomingTrip ? drivers.find((d) => d.id === upcomingTrip.driverId) : undefined;

  const statusTone = upcomingTrip?.status === 'Ongoing' ? 'warning' : 'neutral';

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good morning, Priya 👋</Text>
            <Text style={styles.sub}>{employee.employeeId}  ·  {employee.department}</Text>
          </View>
          <ProfileAvatar name={employee.name} size={44} color="#7B4EA8" />
        </View>

        {/* Commute card */}
        <Card style={styles.commuteCard}>
          <View style={styles.commuteHeader}>
            <Text style={styles.commuteTitle}>My Commute</Text>
            {upcomingTrip ? (
              <StatusBadge label={upcomingTrip.status} tone={statusTone} />
            ) : null}
          </View>
          <Text style={styles.routeName}>{route.name}</Text>
          <View style={styles.commuteDetails}>
            <View style={styles.commuteItem}>
              <Text style={styles.commuteLabel}>Pickup Stop</Text>
              <Text style={styles.commuteValue}>{employee.preferredPickupStop}</Text>
            </View>
            <View style={styles.commuteDivider} />
            <View style={styles.commuteItem}>
              <Text style={styles.commuteLabel}>Pickup Time</Text>
              <Text style={styles.commuteValue}>{pickup.time}</Text>
            </View>
          </View>
        </Card>

        {/* Vehicle / driver card */}
        {upcomingTrip ? (
          <Pressable
            onPress={() =>
              router.push({ pathname: '/(employee)/trip-details', params: { tripId: upcomingTrip.id } })
            }
            style={({ pressed }) => pressed && { opacity: 0.75 }}
          >
            <Card style={styles.vehicleCard}>
              <Text style={styles.vehicleTitle}>Next Commute Vehicle</Text>
              <View style={styles.vehicleRow}>
                <View style={styles.vehicleInfo}>
                  <Text style={styles.vehicleReg}>{vehicle?.registration ?? '—'}</Text>
                  <Text style={styles.vehicleMeta}>{vehicle?.type}  ·  {vehicle?.capacity} seats</Text>
                  <Text style={styles.vehicleMeta}>Driver: {driver?.name ?? '—'}</Text>
                </View>
                <Text style={styles.vehicleArrow}>›</Text>
              </View>
            </Card>
          </Pressable>
        ) : null}

        {/* Quick actions */}
        <View style={styles.quickActions}>
          <Pressable onPress={() => router.push('/(employee)/route')} style={styles.quickBtn}>
            <Text style={styles.quickBtnEmoji}>🗺</Text>
            <Text style={styles.quickBtnLabel}>My Route</Text>
          </Pressable>
          <Pressable onPress={() => router.push('/(employee)/trips')} style={styles.quickBtn}>
            <Text style={styles.quickBtnEmoji}>🚌</Text>
            <Text style={styles.quickBtnLabel}>My Trips</Text>
          </Pressable>
          <Pressable onPress={() => router.push('/(employee)/cab')} style={styles.quickBtn}>
            <Text style={styles.quickBtnEmoji}>🚕</Text>
            <Text style={styles.quickBtnLabel}>Cab</Text>
          </Pressable>
        </View>

        {/* Notifications */}
        <ScreenHeader title="Notifications" />
        {notifications.slice(0, 3).map((notif) => (
          <View key={notif.id} style={styles.notifRow}>
            <View style={[styles.notifDot, notif.unread && styles.notifDotUnread]} />
            <View style={styles.notifContent}>
              <Text style={styles.notifTitle}>{notif.title}</Text>
              <Text style={styles.notifBody}>{notif.body}</Text>
              <Text style={styles.notifTime}>{notif.time}</Text>
            </View>
          </View>
        ))}

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { backgroundColor: colors.background, flex: 1 },
  scroll: { padding: spacing.lg, paddingBottom: spacing.xxxl },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.xl,
  },
  greeting: { color: colors.navy, fontSize: 20, fontWeight: '800', letterSpacing: -0.3 },
  sub: { color: colors.textMuted, fontSize: 13, marginTop: 2 },
  commuteCard: { marginBottom: spacing.md },
  commuteHeader: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', marginBottom: spacing.sm },
  commuteTitle: { color: colors.textMuted, fontSize: 12, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.4 },
  routeName: { color: colors.navy, fontSize: 16, fontWeight: '800', marginBottom: spacing.lg },
  commuteDetails: { flexDirection: 'row' },
  commuteItem: { flex: 1 },
  commuteLabel: { color: colors.textMuted, fontSize: 11, fontWeight: '600', marginBottom: 3 },
  commuteValue: { color: colors.text, fontSize: 15, fontWeight: '800' },
  commuteDivider: { backgroundColor: colors.border, marginHorizontal: spacing.lg, width: 1 },
  vehicleCard: { marginBottom: spacing.xl },
  vehicleTitle: { color: colors.textMuted, fontSize: 12, fontWeight: '600', marginBottom: spacing.sm, textTransform: 'uppercase', letterSpacing: 0.4 },
  vehicleRow: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between' },
  vehicleInfo: { flex: 1 },
  vehicleReg: { color: colors.navy, fontSize: 16, fontWeight: '800' },
  vehicleMeta: { color: colors.textMuted, fontSize: 12, marginTop: 3 },
  vehicleArrow: { color: colors.primary, fontSize: 24, fontWeight: '300' },
  quickActions: {
    flexDirection: 'row',
    gap: spacing.md,
    justifyContent: 'space-between',
    marginBottom: spacing.xl,
  },
  quickBtn: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: 14,
    borderWidth: 1,
    flex: 1,
    paddingVertical: spacing.lg,
  },
  quickBtnEmoji: { fontSize: 22, marginBottom: spacing.sm },
  quickBtnLabel: { color: colors.text, fontSize: 11, fontWeight: '700' },
  notifRow: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  notifDot: {
    backgroundColor: colors.border,
    borderRadius: 5,
    height: 8,
    marginTop: 5,
    width: 8,
  },
  notifDotUnread: { backgroundColor: colors.primary },
  notifContent: { flex: 1 },
  notifTitle: { color: colors.text, fontSize: 13, fontWeight: '700' },
  notifBody: { color: colors.textMuted, fontSize: 12, lineHeight: 17, marginTop: 2 },
  notifTime: { color: colors.textMuted, fontSize: 11, marginTop: 3 },
  bottomSpacer: { height: spacing.xl },
});
