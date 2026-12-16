import { Tabs } from 'expo-router';
import { TabIcon } from '../../components/TabIcon';
import { colors, shadow } from '../../theme/tokens';

export default function AdminLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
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
        name="vehicles"
        options={{
          title: 'Vehicles',
          tabBarIcon: ({ focused, color }) => (
            <TabIcon emoji="🚌" label="Vehicles" focused={focused} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="drivers"
        options={{
          title: 'Drivers',
          tabBarIcon: ({ focused, color }) => (
            <TabIcon emoji="👤" label="Drivers" focused={focused} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="employees"
        options={{
          title: 'Employees',
          tabBarIcon: ({ focused, color }) => (
            <TabIcon emoji="👥" label="Employees" focused={focused} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="trips"
        options={{
          title: 'Trips',
          tabBarIcon: ({ focused, color }) => (
            <TabIcon emoji="🗓" label="Trips" focused={focused} color={color} />
          ),
        }}
      />
      {/* Detail and form screens — hidden from tab bar */}
      <Tabs.Screen name="vehicle-details" options={{ href: null }} />
      <Tabs.Screen name="add-vehicle" options={{ href: null }} />
      <Tabs.Screen name="driver-details" options={{ href: null }} />
      <Tabs.Screen name="add-driver" options={{ href: null }} />
      <Tabs.Screen name="employee-details" options={{ href: null }} />
      <Tabs.Screen name="trip-details" options={{ href: null }} />
      <Tabs.Screen name="cab-requests" options={{ href: null }} />
    </Tabs>
  );
}
