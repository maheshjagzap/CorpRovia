import { Tabs } from 'expo-router';
import { TabIcon } from '../../components/TabIcon';
import { colors, shadow } from '../../theme/tokens';

export default function EmployeeLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#7B4EA8',
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          borderTopWidth: 1,
          ...shadow.sm,
          height: 60,
          paddingBottom: 6,
          paddingTop: 4,
        },
        tabBarLabelStyle: { display: 'none' },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ focused, color }) => (
            <TabIcon emoji="🏠" label="Home" focused={focused} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="route"
        options={{
          title: 'My Route',
          tabBarIcon: ({ focused, color }) => (
            <TabIcon emoji="🗺" label="Route" focused={focused} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="trips"
        options={{
          title: 'My Trips',
          tabBarIcon: ({ focused, color }) => (
            <TabIcon emoji="🚌" label="Trips" focused={focused} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="cab"
        options={{
          title: 'Cab',
          tabBarIcon: ({ focused, color }) => (
            <TabIcon emoji="🚕" label="Cab" focused={focused} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ focused, color }) => (
            <TabIcon emoji="👤" label="Profile" focused={focused} color={color} />
          ),
        }}
      />
      {/* Hidden screens */}
      <Tabs.Screen name="trip-details" options={{ href: null }} />
    </Tabs>
  );
}
