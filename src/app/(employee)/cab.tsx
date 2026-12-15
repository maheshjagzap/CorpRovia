import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../../components/Card';
import { PrimaryButton } from '../../components/PrimaryButton';
import { ScreenHeader } from '../../components/ScreenHeader';
import { StatusBadge } from '../../components/StatusBadge';
import { useDemo } from '../../state/DemoContext';
import { colors, radius, spacing } from '../../theme/tokens';

export default function CabBooking() {
  const { employees, cabRequests, submitCabRequest } = useDemo();
  const employee = employees.find((item) => item.id === 'e1')!;
  const [pickup, setPickup] = useState(employee.preferredPickupStop);
  const [destination, setDestination] = useState('Pune Airport');
  const [dateTime, setDateTime] = useState('16 Dec 2026, 6:30 PM');
  const [reason, setReason] = useState('Client meeting');
  const [message, setMessage] = useState('');

  if (!employee.cabBookingEnabled) {
    return (
      <SafeAreaView style={styles.safe}>
        <ScrollView contentContainerStyle={styles.content}>
          <ScreenHeader title="Cab Booking" subtitle="Employee cab permission" />
          <Card>
            <Text style={styles.disabledTitle}>Cab booking is not enabled</Text>
            <Text style={styles.disabledCopy}>Ask a Company Admin to enable cab booking for this employee.</Text>
          </Card>
        </ScrollView>
      </SafeAreaView>
    );
  }

  const submit = () => {
    if (!pickup.trim() || !destination.trim() || !dateTime.trim() || !reason.trim()) {
      setMessage('Please complete all required fields.');
      return;
    }
    submitCabRequest({ employeeId: employee.id, pickup: pickup.trim(), destination: destination.trim(), dateTime: dateTime.trim(), reason: reason.trim() });
    setMessage('Request submitted');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content}>
        <ScreenHeader title="Cab Booking" subtitle="Submit a mock cab request" />
        <Card>
          <Text style={styles.fieldLabel}>Pickup *</Text>
          <TextInput value={pickup} onChangeText={setPickup} style={styles.input} />
          <Text style={styles.fieldLabel}>Destination *</Text>
          <TextInput value={destination} onChangeText={setDestination} style={styles.input} />
          <Text style={styles.fieldLabel}>Date and time *</Text>
          <TextInput value={dateTime} onChangeText={setDateTime} style={styles.input} />
          <Text style={styles.fieldLabel}>Reason *</Text>
          <TextInput value={reason} onChangeText={setReason} style={styles.input} multiline />
          <PrimaryButton label="Submit Request" onPress={submit} />
          {message ? <Text style={[styles.message, message.includes('complete') && styles.error]}>{message}</Text> : null}
        </Card>
        {cabRequests.filter((request) => request.employeeId === employee.id).map((request) => (
          <Card key={request.id}>
            <View style={styles.requestRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.requestTitle}>{request.pickup} → {request.destination}</Text>
                <Text style={styles.requestMeta}>{request.dateTime}</Text>
                <Text style={styles.requestMeta}>{request.reason}</Text>
              </View>
              <StatusBadge label={request.status} tone="warning" />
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
  disabledTitle: { color: colors.text, fontSize: 17, fontWeight: '800' },
  disabledCopy: { color: colors.textMuted, fontSize: 14, lineHeight: 20, marginTop: spacing.sm },
  fieldLabel: { color: colors.text, fontSize: 13, fontWeight: '700', marginBottom: spacing.xs, marginTop: spacing.sm },
  input: { backgroundColor: colors.background, borderColor: colors.border, borderRadius: radius.md, borderWidth: 1, color: colors.text, fontSize: 14, minHeight: 48, paddingHorizontal: spacing.md, textAlignVertical: 'top' },
  message: { backgroundColor: '#DFF3EA', borderRadius: radius.md, color: colors.success, fontSize: 13, fontWeight: '700', marginTop: spacing.md, padding: spacing.md, textAlign: 'center' },
  error: { backgroundColor: '#F9DFE1', color: colors.danger },
  requestRow: { alignItems: 'flex-start', flexDirection: 'row' },
  requestTitle: { color: colors.text, fontSize: 14, fontWeight: '800' },
  requestMeta: { color: colors.textMuted, fontSize: 12, marginTop: spacing.xs },
});
