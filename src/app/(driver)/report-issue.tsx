import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../../components/Card';
import { ConfirmationBanner } from '../../components/ConfirmationBanner';
import { FormField } from '../../components/FormField';
import { PrimaryButton } from '../../components/PrimaryButton';
import { ScreenHeader } from '../../components/ScreenHeader';
import { DEMO_DATE } from '../../data/mockData';
import { useDemo } from '../../state/DemoContext';
import { colors, radius, spacing } from '../../theme/tokens';
import type { IssueReport } from '../../types/models';

const ISSUE_TYPES: IssueReport['type'][] = ['Traffic delay', 'Vehicle problem', 'Other'];

export default function ReportIssue() {
  const { submitIssueReport } = useDemo();
  const [issueType, setIssueType] = useState<IssueReport['type']>('Traffic delay');
  const [description, setDescription] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    submitIssueReport({
      driverId: 'd1',
      type: issueType,
      description: description.trim(),
      time: `${DEMO_DATE}, just now`,
    });
    setSubmitted(true);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <ScreenHeader title="Report Issue" subtitle="Driver incident report" onBack={() => router.back()} />

        <Card>
          {submitted ? (
            <View style={styles.submittedView}>
              <ConfirmationBanner message="Issue reported. This is a demo — no real notification has been sent." type="success" />
              <PrimaryButton label="Go Back" onPress={() => router.back()} secondary />
            </View>
          ) : (
            <>
              <Text style={styles.fieldLabel}>Issue Type</Text>
              <View style={styles.typeList}>
                {ISSUE_TYPES.map((type) => (
                  <Pressable
                    key={type}
                    onPress={() => setIssueType(type)}
                    style={[styles.typeOption, issueType === type && styles.typeSelected]}
                    accessibilityRole="radio"
                  >
                    <View style={[styles.radio, issueType === type && styles.radioSelected]}>
                      {issueType === type ? <View style={styles.radioInner} /> : null}
                    </View>
                    <Text style={[styles.typeLabel, issueType === type && styles.typeLabelSelected]}>
                      {type}
                    </Text>
                  </Pressable>
                ))}
              </View>

              <FormField
                label="Additional Description (optional)"
                value={description}
                onChangeText={setDescription}
                placeholder="Describe the issue in a few words…"
                multiline
              />

              <View style={styles.actions}>
                <PrimaryButton label="Submit Report" onPress={handleSubmit} />
                <PrimaryButton label="Cancel" onPress={() => router.back()} secondary />
              </View>
            </>
          )}
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { backgroundColor: colors.background, flex: 1 },
  scroll: { gap: spacing.md, padding: spacing.lg, paddingBottom: spacing.xxxl },
  fieldLabel: { color: colors.text, fontSize: 13, fontWeight: '600', marginBottom: spacing.md },
  typeList: { gap: spacing.sm, marginBottom: spacing.lg },
  typeOption: {
    alignItems: 'center',
    borderColor: colors.border,
    borderRadius: radius.md,
    borderWidth: 1.5,
    flexDirection: 'row',
    gap: spacing.md,
    padding: spacing.md,
  },
  typeSelected: { borderColor: colors.primary, backgroundColor: colors.primaryLight },
  radio: {
    alignItems: 'center',
    borderColor: colors.border,
    borderRadius: radius.pill,
    borderWidth: 2,
    height: 20,
    justifyContent: 'center',
    width: 20,
  },
  radioSelected: { borderColor: colors.primary },
  radioInner: { backgroundColor: colors.primary, borderRadius: radius.pill, height: 10, width: 10 },
  typeLabel: { color: colors.text, fontSize: 14, fontWeight: '500' },
  typeLabelSelected: { color: colors.primary, fontWeight: '700' },
  actions: { gap: spacing.sm, marginTop: spacing.sm },
  submittedView: { gap: spacing.lg },
});
