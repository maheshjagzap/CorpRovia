import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDemo } from '../state/DemoContext';
import { colors, radius, shadow, spacing } from '../theme/tokens';
import type { DemoRole } from '../types/models';

interface RoleOption {
  id: DemoRole;
  title: string;
  identity: string;
  subtitle: string;
  icon: string;
  accentColor: string;
}

const roles: RoleOption[] = [
  {
    id: 'admin',
    title: 'Company Admin',
    identity: 'Company Admin',
    subtitle: 'Manage company transportation operations',
    icon: '🏢',
    accentColor: colors.primary,
  },
  {
    id: 'driver',
    title: 'Driver',
    identity: 'Rahul Patil',
    subtitle: 'View assigned trips and manage trip activity',
    icon: '🚌',
    accentColor: '#1E7B6E',
  },
  {
    id: 'employee',
    title: 'Employee',
    identity: 'Priya Sharma',
    subtitle: 'View commute information and request cabs',
    icon: '👤',
    accentColor: '#7B4EA8',
  },
];

export default function WelcomeScreen() {
  const { setRole, resetDemoData } = useDemo();

  const enterRole = (role: DemoRole) => {
    setRole(role);
    router.replace(`/(${role})`);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll} bounces={false}>
        {/* Brand section */}
        <View style={styles.brand}>
          <View style={styles.logoContainer}>
            <View style={styles.logo}>
              <Text style={styles.logoText}>CR</Text>
            </View>
          </View>
          <Text style={styles.appName}>CorpRovia</Text>
          <Text style={styles.tagline}>Corporate Transportation Management</Text>
          <View style={styles.demoBadge}>
            <Text style={styles.demoBadgeText}>✦ DEMO MODE</Text>
          </View>
        </View>

        {/* Role selection */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Select a demo role to explore</Text>
          <View style={styles.roleList}>
            {roles.map((role) => (
              <Pressable
                key={role.id}
                accessibilityRole="button"
                accessibilityLabel={`Enter as ${role.title}`}
                onPress={() => enterRole(role.id)}
                style={({ pressed }) => [styles.roleCard, pressed && styles.roleCardPressed]}
              >
                <View style={[styles.roleIconWrap, { backgroundColor: `${role.accentColor}18` }]}>
                  <Text style={styles.roleIcon}>{role.icon}</Text>
                </View>
                <View style={styles.roleInfo}>
                  <Text style={styles.roleTitle}>{role.title}</Text>
                  <Text style={styles.roleIdentity}>Demo as: {role.identity}</Text>
                  <Text style={styles.roleSubtitle}>{role.subtitle}</Text>
                </View>
                <View style={[styles.roleArrow, { backgroundColor: `${role.accentColor}18` }]}>
                  <Text style={[styles.arrowText, { color: role.accentColor }]}>›</Text>
                </View>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Reset option */}
        <Pressable
          accessibilityRole="button"
          onPress={() => { resetDemoData(); }}
          style={({ pressed }) => [styles.resetBtn, pressed && { opacity: 0.65 }]}
        >
          <Text style={styles.resetText}>↺  Reset demo data</Text>
        </Pressable>

        <Text style={styles.footerNote}>
          All data is simulated for demonstration purposes only.{'\n'}No real trips, vehicles or employees are involved.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    backgroundColor: colors.background,
    flex: 1,
  },
  scroll: {
    flexGrow: 1,
    paddingBottom: spacing.xxxl,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xxxl,
  },
  brand: {
    alignItems: 'center',
    marginBottom: spacing.xxxl,
  },
  logoContainer: {
    ...shadow.md,
    borderRadius: radius.xl,
    marginBottom: spacing.lg,
  },
  logo: {
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: radius.xl,
    height: 80,
    justifyContent: 'center',
    width: 80,
  },
  logoText: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: -1,
  },
  appName: {
    color: colors.navy,
    fontSize: 32,
    fontWeight: '900',
    letterSpacing: -1,
  },
  tagline: {
    color: colors.textMuted,
    fontSize: 14,
    fontWeight: '500',
    marginTop: spacing.xs,
  },
  demoBadge: {
    backgroundColor: colors.warningLight,
    borderRadius: radius.pill,
    marginTop: spacing.lg,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xs + 2,
  },
  demoBadgeText: {
    color: colors.warning,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionLabel: {
    color: colors.textMuted,
    fontSize: 13,
    fontWeight: '600',
    marginBottom: spacing.lg,
    textAlign: 'center',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  roleList: {
    gap: spacing.md,
  },
  roleCard: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radius.xl,
    borderWidth: 1,
    flexDirection: 'row',
    padding: spacing.lg,
    ...shadow.sm,
  },
  roleCardPressed: {
    opacity: 0.78,
    transform: [{ scale: 0.985 }],
  },
  roleIconWrap: {
    alignItems: 'center',
    borderRadius: radius.lg,
    height: 52,
    justifyContent: 'center',
    width: 52,
  },
  roleIcon: {
    fontSize: 24,
  },
  roleInfo: {
    flex: 1,
    paddingHorizontal: spacing.md,
  },
  roleTitle: {
    color: colors.navy,
    fontSize: 15,
    fontWeight: '800',
  },
  roleIdentity: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '600',
    marginTop: 1,
  },
  roleSubtitle: {
    color: colors.textMuted,
    fontSize: 12,
    lineHeight: 17,
    marginTop: 3,
  },
  roleArrow: {
    alignItems: 'center',
    borderRadius: radius.md,
    height: 32,
    justifyContent: 'center',
    width: 32,
  },
  arrowText: {
    fontSize: 22,
    fontWeight: '300',
    lineHeight: 28,
  },
  resetBtn: {
    alignItems: 'center',
    marginBottom: spacing.xl,
    paddingVertical: spacing.md,
  },
  resetText: {
    color: colors.textMuted,
    fontSize: 13,
    fontWeight: '600',
  },
  footerNote: {
    color: colors.textMuted,
    fontSize: 11,
    lineHeight: 17,
    textAlign: 'center',
  },
});
