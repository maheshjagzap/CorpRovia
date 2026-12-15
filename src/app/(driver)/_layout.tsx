import { Tabs } from 'expo-router';
import { Text } from 'react-native';
import { colors } from '../../theme/tokens';

export default function DriverLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: colors.primary, tabBarInactiveTintColor: colors.textMuted }}>
      <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: () => <Text style={{ color: colors.primary, fontSize: 11, fontWeight: '800' }}>HOME</Text> }} />
      <Tabs.Screen name="trips" options={{ title: 'My Trips', tabBarIcon: () => <Text style={{ color: colors.primary, fontSize: 11, fontWeight: '800' }}>TRIPS</Text> }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile', tabBarIcon: () => <Text style={{ color: colors.primary, fontSize: 11, fontWeight: '800' }}>ME</Text> }} />
    </Tabs>
  );
}
