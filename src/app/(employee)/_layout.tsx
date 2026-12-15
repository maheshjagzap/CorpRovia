import { Tabs } from 'expo-router';
import { Text } from 'react-native';
import { colors } from '../../theme/tokens';

function TabIcon({ label }: { label: string }) {
  return <Text style={{ color: colors.primary, fontSize: 11, fontWeight: '800' }}>{label}</Text>;
}

export default function EmployeeLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: colors.primary, tabBarInactiveTintColor: colors.textMuted }}>
      <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: () => <TabIcon label="HOME" /> }} />
      <Tabs.Screen name="route" options={{ title: 'My Route', tabBarIcon: () => <TabIcon label="ROUTE" /> }} />
      <Tabs.Screen name="trips" options={{ title: 'My Trips', tabBarIcon: () => <TabIcon label="TRIPS" /> }} />
      <Tabs.Screen name="cab" options={{ title: 'Cab', tabBarIcon: () => <TabIcon label="CAB" /> }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile', tabBarIcon: () => <TabIcon label="ME" /> }} />
    </Tabs>
  );
}
