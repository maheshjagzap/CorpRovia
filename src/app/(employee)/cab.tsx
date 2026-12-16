import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../../components/Card';
import { ConfirmationBanner } from '../../components/ConfirmationBanner';
import { FormField } from '../../components/FormField';
import { PrimaryButton } from '../../components/PrimaryButton';
import { ScreenHeader } from '../../components/ScreenHeader';
import { SectionHeader } from '../../components/SectionHeader';
import { StatusBadge } from '../../components/StatusBadge';
import { DEMO_DATE_NEXT } from '../../data/mockData';
import { useDemo } from '../../state/DemoContext';
import { colors, spacing } from '../../theme/tokens';

export default function CabBooking() {
  const { employees, cabRequests, submitCabRequest } = useDemo();
  const employee = employees.find((e) => e.id === 'e1')!;

  const [pickup, setPickup] = useState(employee.preferredPickupStop);
  const [destination, setDestination] = useState('Pune Airport');
  const [dateTime, setDateTime] = useState(`${DEMO_DATE_NEXT}, 6:30 PM`);
  const [reason, setReason] = useState('Client meeting');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');

  const myRequests = cabRequests.filter((r) => r.employeeId === employee.id);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!pickup.trim()) e.pickup = 'Pickup location is required';
    if (!destination.trim()) e.destination = 'Destination is required';
    if (!dateTime.trim()) e.dateTime = 'Date and time are required';
    if (!reason.trim()) e.reason = 'Reason is required';
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length > 0) { setErrors(e); return; }

    submitCabRequest({
      employeeId: employee.id,
      pickup: pickup.trim(),
      destination: destination.trim(),
      dateTime: dateTime.trim(),
      reason: reason.trim(),
    });
    setMessage('Cab request submitted successfully! Status: Pending');
    setErrors({});
  };

  if (!employee.cabBookingEnabled) {
    return (
      <SafeAreaView style={styles.safe}>
        <ScrollView contentContainerStyle={styles.scroll}>
          <ScreenHeader title="Cab Booking" />
          <Card style={styles.disabledCard}>
            <Text style={styles.disabledIcon}>🚫</Text>
            <Text style={styles.disabledTitle}>Cab booking not enabled</Text>
            <Text style={styles.disabledCopy}>
              Cab booking is not enabled for your account. Please contact a Company Admin to enable this permission.
            </Text>
          </Card>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <ScreenHeader title="Cab Booking" subtitle="Request a cab for official travel" />

        <Card>
          <Text style={styles.cardTitle}>New Request</Text>
          <Text style={styles.cardSub}>All fields marked * are required</Text>

          <FormField
            label="Pickup Location"
            required
            value={pickup}
            onChangeText={(t) => { setPickup(t); setErrors((e) => ({ ...e, pickup: '' })); }}
            placeholder="e.g. Aundh, Pune"
            error={errors.pickup}
          />
          <FormField
            label="Destination"
            required
            value={destination}
            onChangeText={(t) => { setDestination(t); setErrors((e) => ({ ...e, destination: '' })); }}
            placeholder="e.g. Pune Airport"
            error={errors.destination}
          />
          <FormField
            label="Date and Time"
            required
            value={dateTime}
            onChangeText={(t) => { setDateTime(t); setErrors((e) => ({ ...e, dateTime: '' })); }}
            placeholder="e.g. 16 Dec 2026, 6:30 PM"
            error={errors.dateTime}
          />
          <FormField
            label="Reason"
            required
            value={reason}
            onChangeText={(t) => { setReason(t); setErrors((e) => ({ ...e, reason: '' })); }}
            placeholder="e.g. Client meeting"
            multiline
            error={errors.reason}
          />

          {message ? (
            <ConfirmationBanner message={message} type="success" />
          ) : (
            <PrimaryButton label="Submit Request" onPress={handleSubmit} />
          )}
        </Card>

        {myRequests.length > 0 ? (
          <>
            <SectionHeader title="My Request History" />
            {myRequests.map((req) => (
              <Card key={req.id} style={styles.reqCard}>
                <View style={styles.reqHeader}>
                  <View style={styles.reqRoute}>
                    <Text style={styles.reqRouteText}>{req.pickup}</Text>
                    <Text style={styles.reqArrow}>→</Text>
                    <Text style={styles.reqRouteText}>{req.destination}</Text>
                  </View>
                  <StatusBadge
                    label={req.status}
                    tone={req.status === 'Pending' ? 'warning' : req.status === 'Approved' ? 'success' : 'danger'}
                  />
                </View>
                <Text style={styles.reqMeta}>{req.dateTime}</Text>
                <Text style={styles.reqMeta}>Reason: {req.reason}</Text>
              </Card>
            ))}
          </>
        ) : null}

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { backgroundColor: colors.background, flex: 1 },
  scroll: { gap: spacing.sm, padding: spacing.lg, paddingBottom: spacing.xxxl },
  disabledCard: { alignItems: 'center', paddingVertical: spacing.xxxl },
  disabledIcon: { fontSize: 40, marginBottom: spacing.lg },
  disabledTitle: { color: colors.text, fontSize: 17, fontWeight: '800', textAlign: 'center' },
  disabledCopy: { color: colors.textMuted, fontSize: 14, lineHeight: 20, marginTop: spacing.sm, textAlign: 'center' },
  cardTitle: { color: colors.text, fontSize: 15, fontWeight: '800', marginBottom: 2 },
  cardSub: { color: colors.textMuted, fontSize: 12, marginBottom: spacing.lg },
  reqCard: {},
  reqHeader: { alignItems: 'flex-start', flexDirection: 'row', justifyContent: 'space-between', marginBottom: spacing.sm },
  reqRoute: { alignItems: 'center', flexDirection: 'row', flex: 1, flexWrap: 'wrap', gap: spacing.sm, marginRight: spacing.md },
  reqRouteText: { color: colors.navy, fontSize: 13, fontWeight: '700' },
  reqArrow: { color: colors.textMuted, fontSize: 13 },
  reqMeta: { color: colors.textMuted, fontSize: 12, marginTop: 2 },
  bottomSpacer: { height: spacing.xl },
});
