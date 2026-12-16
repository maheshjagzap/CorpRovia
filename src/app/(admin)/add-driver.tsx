import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../../components/Card';
import { ConfirmationBanner } from '../../components/ConfirmationBanner';
import { FormField } from '../../components/FormField';
import { PrimaryButton } from '../../components/PrimaryButton';
import { ScreenHeader } from '../../components/ScreenHeader';
import { useDemo } from '../../state/DemoContext';
import { colors, spacing } from '../../theme/tokens';

export default function AddDriver() {
  const { addDriver, vehicles } = useDemo();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [license, setLicense] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState(false);

  const unassignedVehicles = vehicles.filter((v) => !v.assignedDriverId);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = 'Driver name is required';
    if (!phone.trim()) e.phone = 'Phone number is required';
    if (!license.trim()) e.license = 'License number is required';
    return e;
  };

  const handleSave = () => {
    const e = validate();
    if (Object.keys(e).length > 0) { setErrors(e); return; }

    addDriver({
      name: name.trim(),
      phone: phone.trim(),
      licenseNumber: license.trim().toUpperCase(),
      assignedVehicleId: unassignedVehicles[0]?.id ?? '',
      availability: 'Available',
      recentTrip: 'No trips yet',
    });
    setSaved(true);
    setTimeout(() => router.back(), 1500);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <ScreenHeader title="Add Driver" subtitle="New driver profile" onBack={() => router.back()} />

        <Card>
          <FormField
            label="Full Name"
            required
            value={name}
            onChangeText={(t) => { setName(t); setErrors((e) => ({ ...e, name: '' })); }}
            placeholder="e.g. Vikram Singh"
            error={errors.name}
          />
          <FormField
            label="Mobile Number"
            required
            value={phone}
            onChangeText={(t) => { setPhone(t); setErrors((e) => ({ ...e, phone: '' })); }}
            placeholder="+91 98765 XXXXX"
            keyboardType="phone-pad"
            error={errors.phone}
          />
          <FormField
            label="License Number"
            required
            value={license}
            onChangeText={(t) => { setLicense(t); setErrors((e) => ({ ...e, license: '' })); }}
            placeholder="e.g. MH1420210012345"
            autoCapitalize="characters"
            error={errors.license}
          />

          <View style={styles.actions}>
            {saved ? (
              <ConfirmationBanner message="Driver added successfully!" type="success" />
            ) : (
              <>
                <PrimaryButton label="Save Driver" onPress={handleSave} />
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
  actions: { gap: spacing.sm, marginTop: spacing.lg },
});
