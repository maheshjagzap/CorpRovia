import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, radius, spacing } from '../theme/tokens';
import { useDemo } from '../state/DemoContext';

const roles = [
  { id: 'admin' as const, title: 'Company Admin', subtitle: 'Operations overview', icon: 'A' },
  { id: 'driver' as const, title: 'Driver', subtitle: 'Assigned trips and actions', icon: 'D' },
  { id: 'employee' as const, title: 'Employee', subtitle: 'Commute and cab booking', icon: 'E' },
];

export default function WelcomeScreen() {
  const { setRole } = useDemo();

  const enterRole = (role: 'admin' | 'driver' | 'employee') => {
    setRole(role);
    router.replace(`/(${role})`);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.brandMark}><Text style={styles.brandMarkText}>CR</Text></View>
        <Text style={styles.appName}>CorpRovia</Text>
        <Text style={styles.heading}>Welcome to the demo</Text>
        <Text style={styles.copy}>Explore a simple transport-management experience using sample data.</Text>
        <View style={styles.demoBadge}><Text style={styles.demoBadgeText}>DEMO MODE - SAMPLE DATA</Text></View>
        <View style={styles.roles}>
          {roles.map((item) => (
            <Pressable key={item.id} accessibilityRole="button" onPress={() => enterRole(item.id)} style={({ pressed }) => [styles.roleCard, pressed && styles.pressed]}>
              <View style={styles.roleIcon}><Text style={styles.roleIconText}>{item.icon}</Text></View>
              <View style={styles.roleText}>
                <Text style={styles.roleTitle}>{item.title}</Text>
                <Text style={styles.roleSubtitle}>{item.subtitle}</Text>
              </View>
              <Text style={styles.arrow}>›</Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { flexGrow: 1, justifyContent: 'center', padding: spacing.xl },
  brandMark: { alignItems: 'center', alignSelf: 'center', backgroundColor: colors.primary, borderRadius: radius.lg, height: 72, justifyContent: 'center', width: 72 },
  brandMarkText: { color: '#FFFFFF', fontSize: 24, fontWeight: '900' },
  appName: { color: colors.primaryDark, fontSize: 30, fontWeight: '900', marginTop: spacing.md, textAlign: 'center' },
  heading: { color: colors.text, fontSize: 20, fontWeight: '800', marginTop: spacing.xxl, textAlign: 'center' },
  copy: { color: colors.textMuted, fontSize: 15, lineHeight: 22, marginTop: spacing.sm, textAlign: 'center' },
  demoBadge: { alignSelf: 'center', backgroundColor: '#FFF0D5', borderRadius: radius.pill, marginTop: spacing.lg, paddingHorizontal: spacing.md, paddingVertical: spacing.sm },
  demoBadgeText: { color: colors.warning, fontSize: 11, fontWeight: '900' },
  roles: { gap: spacing.md, marginTop: spacing.xl },
  roleCard: { alignItems: 'center', backgroundColor: colors.surface, borderColor: colors.border, borderRadius: radius.lg, borderWidth: 1, flexDirection: 'row', padding: spacing.lg },
  pressed: { opacity: 0.75 },
  roleIcon: { alignItems: 'center', backgroundColor: '#DDECF2', borderRadius: radius.pill, height: 48, justifyContent: 'center', width: 48 },
  roleIconText: { color: colors.primary, fontSize: 16, fontWeight: '900' },
  roleText: { flex: 1, marginLeft: spacing.lg },
  roleTitle: { color: colors.text, fontSize: 16, fontWeight: '800' },
  roleSubtitle: { color: colors.textMuted, fontSize: 13, marginTop: spacing.xs },
  arrow: { color: colors.primary, fontSize: 30, lineHeight: 32 },
});
