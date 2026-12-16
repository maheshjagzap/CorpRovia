import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../../components/Card';
import { ConfirmationBanner } from '../../components/ConfirmationBanner';
import { FilterChips } from '../../components/FilterChips';
import { FormField } from '../../components/FormField';
import { PrimaryButton } from '../../components/PrimaryButton';
import { ScreenHeader } from '../../components/ScreenHeader';
import { useDemo } from '../../state/DemoContext';
import { colors, spacing } from '../../theme/tokens';
import type { VehicleType } from '../../types/models';

const TYPES: VehicleType[] = ['Bus', 'Cab', 'Van'];

export default function AddVehicle() {
  const { addVehicle, drivers } = useDemo();
  const [registration, setRegistration] = useState('');
  const [type, setType] = useState<VehicleType>('Bus');
  const [capacity, setCapacity] = useState('');
  const [driverFilter, setDriverFilter] = useState('None');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState(false);

  const driverOptions = ['None', ...drivers.map((d) => d.name)];

  const validate = () => {
    const e: Record<string, string> = {};
    if (!registration.trim()) e.registration = 'Registration number is required';
    if (!capacity.trim() || isNaN(Number(capacity)) || Number(capacity) <= 0)
      e.capacity = 'Valid seat capacity is required';
    return e;
  };

  const handleSave = () => {
    const e = validate();
    if (Object.keys(e).length > 0) {
      setErrors(e);
      return;
    }
    const selectedDriver = drivers.find((d) => d.name === driverFilter);
    addVehicle({
      registration: registration.trim().toUpperCase(),
      type,
      capacity: Number(capacity),
      status: 'Active',
      assignedDriverId: selectedDriver?.id ?? '',
      documentStatus: 'Valid',
    });
    setSaved(true);
    setTimeout(() => router.back(), 1500);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <ScreenHeader
          title="Add Vehicle"
          subtitle="New fleet vehicle"
          onBack={() => router.back()}
        />

        <Card>
          <FormField
            label="Registration Number"
            required
            value={registration}
            onChangeText={(t) => { setRegistration(t); setErrors((e) => ({ ...e, registration: '' })); }}
            placeholder="e.g. MH 12 GH 3456"
            autoCapitalize="characters"
            error={errors.registration}
          />

          <Text style={styles.fieldLabel}>Vehicle Type</Text>
          <FilterChips options={TYPES} selected={type} onSelect={(t) => setType(t as VehicleType)} />

          <FormField
            label="Seating Capacity"
            required
            value={capacity}
            onChangeText={(t) => { setCapacity(t); setErrors((e) => ({ ...e, capacity: '' })); }}
            placeholder="e.g. 40"
            keyboardType="number-pad"
            error={errors.capacity}
          />

          <Text style={styles.fieldLabel}>Assign Driver (optional)</Text>
          <FilterChips options={driverOptions} selected={driverFilter} onSelect={setDriverFilter} />

          <View style={styles.actions}>
            {saved ? (
              <ConfirmationBanner message="Vehicle added successfully!" type="success" />
            ) : (
              <>
                <PrimaryButton label="Save Vehicle" onPress={handleSave} />
                <PrimaryButton label="Cancel" onPress={() => router.back()} secondary />
              </>
            )}
          </View>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { backgroundColor: colors.background, flex: 1 },
  scroll: { gap: spacing.md, padding: spacing.lg, paddingBottom: spacing.xxxl },
  fieldLabel: {
    color: colors.text,
    fontSize: 13,
    fontWeight: '600',
    marginBottom: spacing.sm,
    marginTop: spacing.md,
  },
  actions: { gap: spacing.sm, marginTop: spacing.lg },
});
