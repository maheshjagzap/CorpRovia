import { Tabs } from 'expo-router';
import { Text } from 'react-native';
import { colors } from '../../theme/tokens';

function TabIcon({ label }: { label: string }) {
  return <Text style={{ color: colors.primary, fontSize: 11, fontWeight: '800' }}>{label}</Text>;
}

export default function AdminLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: colors.primary, tabBarInactiveTintColor: colors.textMuted }}>
      <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: () => <TabIcon label="HOME" /> }} />
      <Tabs.Screen name="vehicles" options={{ title: 'Vehicles', tabBarIcon: () => <TabIcon label="VEH" /> }} />
      <Tabs.Screen name="drivers" options={{ title: 'Drivers', tabBarIcon: () => <TabIcon label="DRV" /> }} />
      <Tabs.Screen name="employees" options={{ title: 'Employees', tabBarIcon: () => <TabIcon label="EMP" /> }} />
      <Tabs.Screen name="trips" options={{ title: 'Trips', tabBarIcon: () => <TabIcon label="TRP" /> }} />
    </Tabs>
  );
}
