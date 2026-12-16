import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../../components/Card';
import { EmptyState } from '../../components/EmptyState';
import { ProfileAvatar } from '../../components/ProfileAvatar';
import { ScreenHeader } from '../../components/ScreenHeader';
import { StatusBadge } from '../../components/StatusBadge';
import { useDemo } from '../../state/DemoContext';
import { colors, spacing } from '../../theme/tokens';

export default function CabRequestsScreen() {
  const { cabRequests, employees } = useDemo();

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <ScreenHeader
          title="Cab Requests"
          subtitle={`${cabRequests.length} request${cabRequests.length !== 1 ? 's' : ''}`}
        />

        {cabRequests.length === 0 ? (
          <EmptyState
            icon="🚕"
            title="No cab requests"
            description="Employee cab requests will appear here once submitted."
          />
        ) : (
          cabRequests.map((req) => {
            const employee = employees.find((e) => e.id === req.employeeId);
            return (
              <Card key={req.id} style={styles.card}>
                <View style={styles.cardTop}>
                  <ProfileAvatar name={employee?.name ?? 'E'} size={40} color="#7B4EA8" />
                  <View style={styles.reqInfo}>
                    <Text style={styles.empName}>{employee?.name ?? 'Unknown'}</Text>
                    <Text style={styles.empSub}>{employee?.employeeId}  ·  {employee?.department}</Text>
                  </View>
                  <StatusBadge
                    label={req.status}
                    tone={req.status === 'Pending' ? 'warning' : req.status === 'Approved' ? 'success' : 'danger'}
                  />
                </View>
                <View style={styles.tripInfo}>
                  <View style={styles.tripRow}>
                    <Text style={styles.tripLabel}>Pickup</Text>
                    <Text style={styles.tripValue}>{req.pickup}</Text>
                  </View>
                  <View style={styles.tripRow}>
                    <Text style={styles.tripLabel}>Destination</Text>
                    <Text style={styles.tripValue}>{req.destination}</Text>
                  </View>
                  <View style={styles.tripRow}>
                    <Text style={styles.tripLabel}>Date / Time</Text>
                    <Text style={styles.tripValue}>{req.dateTime}</Text>
                  </View>
                  <View style={styles.tripRow}>
                    <Text style={styles.tripLabel}>Reason</Text>
                    <Text style={styles.tripValue}>{req.reason}</Text>
                  </View>
                </View>
              </Card>
            );
          })
        )}

        <View style={styles.note}>
          <Text style={styles.noteText}>
            This view shows all employee cab requests submitted during this demo session. Status management is for demonstration only.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { backgroundColor: colors.background, flex: 1 },
  scroll: { gap: spacing.sm, padding: spacing.lg, paddingBottom: spacing.xxxl },
  card: {},
  cardTop: { alignItems: 'center', flexDirection: 'row', gap: spacing.md, marginBottom: spacing.md },
  reqInfo: { flex: 1 },
  empName: { color: colors.navy, fontSize: 14, fontWeight: '800' },
  empSub: { color: colors.textMuted, fontSize: 12, marginTop: 2 },
  tripInfo: { borderTopColor: colors.border, borderTopWidth: 1, paddingTop: spacing.md },
  tripRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: spacing.xs },
  tripLabel: { color: colors.textMuted, fontSize: 12 },
  tripValue: { color: colors.text, fontSize: 12, fontWeight: '600', maxWidth: '55%', textAlign: 'right' },
  note: { backgroundColor: colors.primaryLight, borderRadius: 10, padding: spacing.md },
  noteText: { color: colors.primary, fontSize: 12, lineHeight: 18 },
});
