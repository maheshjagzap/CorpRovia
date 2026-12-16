import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Card } from './src/components/Card';
import { PrimaryButton } from './src/components/PrimaryButton';
import { ScreenHeader } from './src/components/ScreenHeader';
import { StatusBadge } from './src/components/StatusBadge';
import { DemoProvider, useDemo } from './src/state/DemoContext';
import { colors, radius, spacing } from './src/theme/tokens';
import type { DemoRole } from './src/types/models';

const roleOptions: Array<{ id: DemoRole; title: string; subtitle: string; icon: string }> = [
  { id: 'admin', title: 'Company Admin', subtitle: 'Operations overview', icon: 'A' },
  { id: 'driver', title: 'Driver', subtitle: 'Assigned trips and actions', icon: 'D' },
  { id: 'employee', title: 'Employee', subtitle: 'Commute and cab booking', icon: 'E' },
];

function Welcome({ onEnter }: { onEnter: (role: DemoRole) => void }) {
  return (
    <SafeAreaView style={appStyles.safe}>
      <ScrollView contentContainerStyle={appStyles.welcome}>
        <View style={appStyles.brandMark}><Text style={appStyles.brandMarkText}>CR</Text></View>
        <Text style={appStyles.appName}>CorpRovia</Text>
        <Text style={appStyles.heading}>Welcome to the demo</Text>
        <Text style={appStyles.copy}>Explore a simple transport-management experience using sample data.</Text>
        <View style={appStyles.demoBadge}><Text style={appStyles.demoBadgeText}>DEMO MODE - SAMPLE DATA</Text></View>
        <View style={appStyles.roles}>
          {roleOptions.map((item) => (
            <Pressable key={item.id} onPress={() => onEnter(item.id)} style={({ pressed }) => [appStyles.roleCard, pressed && appStyles.pressed]}>
              <View style={appStyles.roleIcon}><Text style={appStyles.roleIconText}>{item.icon}</Text></View>
              <View style={appStyles.roleText}><Text style={appStyles.roleTitle}>{item.title}</Text><Text style={appStyles.roleSubtitle}>{item.subtitle}</Text></View>
              <Text style={appStyles.arrow}>›</Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function AdminView() {
  const { vehicles, drivers, employees, trips, setTripStatus, setEmployeeCabPermission } = useDemo();
  const [tab, setTab] = useState<'home' | 'vehicles' | 'drivers' | 'employees' | 'trips'>('home');
  return (
    <SafeAreaView style={appStyles.safe}>
      <ScrollView contentContainerStyle={appStyles.content}>
        <ScreenHeader title={tab === 'home' ? 'Welcome, Admin' : tab[0].toUpperCase() + tab.slice(1)} subtitle="Apex Technologies" />
        {tab === 'home' ? (
          <>
            <View style={appStyles.summaryGrid}>
              {[['Vehicles', vehicles.length], ['Drivers', drivers.length], ['Employees', employees.length], ["Today's Trips", trips.filter((t) => t.date === '15 Dec 2026').length]].map(([label, value]) => (
                <Card key={String(label)}><Text style={appStyles.summaryValue}>{value}</Text><Text style={appStyles.summaryLabel}>{label}</Text></Card>
              ))}
            </View>
            <Text style={appStyles.sectionTitle}>Today's trips</Text>
            {trips.filter((trip) => trip.date === '15 Dec 2026').map((trip) => {
              const route = trip.routeId === 'r1' ? 'Hinjawadi - Phase 1' : 'Kharadi - Magarpatta';
              const vehicle = vehicles.find((item) => item.id === trip.vehicleId);
              return <Card key={trip.id}><View style={appStyles.row}><View><Text style={appStyles.itemTitle}>{route}</Text><Text style={appStyles.meta}>{trip.startTime} · {vehicle?.registration}</Text></View><StatusBadge label={trip.status} tone={trip.status === 'Ongoing' ? 'warning' : trip.status === 'Completed' ? 'success' : 'neutral'} /></View></Card>;
            })}
          </>
        ) : null}
        {tab === 'vehicles' ? vehicles.map((vehicle) => <Card key={vehicle.id}><View style={appStyles.row}><View><Text style={appStyles.itemTitle}>{vehicle.registration}</Text><Text style={appStyles.meta}>{vehicle.type} · {vehicle.capacity} seats</Text></View><StatusBadge label={vehicle.status} tone={vehicle.status === 'On Trip' ? 'warning' : 'success'} /></View></Card>) : null}
        {tab === 'drivers' ? drivers.map((driver) => <Card key={driver.id}><View style={appStyles.row}><View><Text style={appStyles.itemTitle}>{driver.name}</Text><Text style={appStyles.meta}>{driver.phone}</Text></View><StatusBadge label={driver.availability} tone={driver.availability === 'Available' ? 'success' : 'warning'} /></View></Card>) : null}
        {tab === 'employees' ? employees.map((employee) => <Card key={employee.id}><View style={appStyles.row}><View><Text style={appStyles.itemTitle}>{employee.name}</Text><Text style={appStyles.meta}>{employee.employeeId} · {employee.department}</Text></View><StatusBadge label={employee.cabBookingEnabled ? 'Cab Enabled' : 'Cab Disabled'} tone={employee.cabBookingEnabled ? 'success' : 'danger'} /></View><View style={appStyles.switchRow}><Text style={appStyles.switchLabel}>Allow cab booking</Text><Switch value={employee.cabBookingEnabled} onValueChange={(value) => setEmployeeCabPermission(employee.id, value)} /></View></Card>) : null}
        {tab === 'trips' ? trips.map((trip) => <Card key={trip.id}><View style={appStyles.row}><View><Text style={appStyles.itemTitle}>{trip.routeId === 'r1' ? 'Hinjawadi - Phase 1' : 'Kharadi - Magarpatta'}</Text><Text style={appStyles.meta}>{trip.date} · {trip.startTime}</Text></View><StatusBadge label={trip.status} tone={trip.status === 'Completed' ? 'success' : trip.status === 'Ongoing' ? 'warning' : 'neutral'} /></View>{trip.status !== 'Completed' ? <View style={appStyles.action}><PrimaryButton label={trip.status === 'Scheduled' ? 'Mark Ongoing' : 'Mark Completed'} onPress={() => setTripStatus(trip.id, trip.status === 'Scheduled' ? 'Ongoing' : 'Completed')} /></View> : null}</Card>) : null}
        <View style={appStyles.tabs}>
          {(['home', 'vehicles', 'drivers', 'employees', 'trips'] as const).map((item) => <Pressable key={item} onPress={() => setTab(item)} style={[appStyles.tab, tab === item && appStyles.activeTab]}><Text style={[appStyles.tabText, tab === item && appStyles.activeTabText]}>{item === 'home' ? 'HOME' : item.slice(0, 3).toUpperCase()}</Text></Pressable>)}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function DriverView() {
  const { trips, vehicles, setTripStatus } = useDemo();
  const trip = trips.find((item) => item.driverId === 'd1');
  const vehicle = trip ? vehicles.find((item) => item.id === trip.vehicleId) : undefined;
  return (
    <SafeAreaView style={appStyles.safe}>
      <ScrollView contentContainerStyle={appStyles.content}>
        <ScreenHeader title="Good morning, Rahul" subtitle="Apex Technologies" />
        <Card><Text style={appStyles.meta}>Today's assigned trips</Text><Text style={appStyles.summaryValue}>1 trip</Text></Card>
        {trip ? <Card><View style={appStyles.row}><View><Text style={appStyles.itemTitle}>{trip.routeId === 'r1' ? 'Hinjawadi - Phase 1' : 'Kharadi - Magarpatta'}</Text><Text style={appStyles.meta}>{trip.startTime} · {vehicle?.registration}</Text></View><StatusBadge label={trip.status} tone={trip.status === 'Ongoing' ? 'warning' : trip.status === 'Completed' ? 'success' : 'neutral'} /></View>{trip.status === 'Scheduled' ? <View style={appStyles.action}><PrimaryButton label="Start Trip" onPress={() => setTripStatus(trip.id, 'Ongoing')} /></View> : trip.status === 'Ongoing' ? <View style={appStyles.action}><PrimaryButton label="End Trip" onPress={() => setTripStatus(trip.id, 'Completed')} /></View> : null}</Card> : null}
      </ScrollView>
    </SafeAreaView>
  );
}

function EmployeeView() {
  const { employees, routes, vehicles, drivers, trips, setPreferredPickup, submitCabRequest } = useDemo();
  const [tab, setTab] = useState<'home' | 'route' | 'trips' | 'cab'>('home');
  const [confirmation, setConfirmation] = useState('');
  const employee = employees.find((item) => item.id === 'e1')!;
  const route = routes.find((item) => item.id === employee.routeId)!;
  const pickup = route.stops.find((stop) => stop.name === employee.preferredPickupStop) ?? route.stops[0];
  const upcoming = trips.find((trip) => trip.status === 'Scheduled');
  const vehicle = upcoming ? vehicles.find((item) => item.id === upcoming.vehicleId) : undefined;
  const driver = upcoming ? drivers.find((item) => item.id === upcoming.driverId) : undefined;

  return (
    <SafeAreaView style={appStyles.safe}>
      <ScrollView contentContainerStyle={appStyles.content}>
        <ScreenHeader title={tab === 'home' ? `Good morning, ${employee.name}` : tab === 'route' ? 'My Route' : tab === 'trips' ? 'My Trips' : 'Cab Booking'} subtitle={tab === 'home' ? `${employee.employeeId} · ${employee.department}` : route.name} />
        {tab === 'home' ? <><Card><Text style={appStyles.meta}>Assigned route</Text><Text style={appStyles.itemTitle}>{route.name}</Text><Text style={appStyles.meta}>Pickup: {employee.preferredPickupStop}</Text><Text style={appStyles.meta}>Next pickup: {pickup.time}</Text></Card><Card><Text style={appStyles.meta}>Next commute</Text><Text style={appStyles.itemTitle}>{vehicle?.registration}</Text><Text style={appStyles.meta}>Driver: {driver?.name}</Text></Card><Card><Text style={appStyles.itemTitle}>Your pickup is scheduled for {pickup.time}</Text></Card></> : null}
        {tab === 'route' ? <><Card>{route.stops.map((stop, index) => <View key={stop.name} style={appStyles.stop}><View style={appStyles.stopNumber}><Text style={appStyles.stopNumberText}>{index + 1}</Text></View><View><Text style={appStyles.itemTitle}>{stop.name}</Text><Text style={appStyles.meta}>{stop.time}</Text></View></View>)}</Card><Text style={appStyles.sectionTitle}>Preferred pickup stop</Text>{route.stops.map((stop) => <Pressable key={stop.name} onPress={() => { setPreferredPickup(employee.id, stop.name); setConfirmation(`Demo preference saved: ${stop.name}`); }} style={[appStyles.stopChoice, employee.preferredPickupStop === stop.name && appStyles.selected]}><Text style={appStyles.itemTitle}>{stop.name}</Text>{employee.preferredPickupStop === stop.name ? <Text style={appStyles.check}>✓</Text> : null}</Pressable>)}{confirmation ? <Text style={appStyles.confirmation}>{confirmation}</Text> : null}</> : null}
        {tab === 'trips' ? trips.filter((trip) => trip.routeId === employee.routeId).map((trip) => <Card key={trip.id}><View style={appStyles.row}><View><Text style={appStyles.itemTitle}>{trip.routeId === 'r1' ? 'Hinjawadi - Phase 1' : 'Kharadi - Magarpatta'}</Text><Text style={appStyles.meta}>{trip.date} · {trip.startTime}</Text></View><StatusBadge label={trip.status} tone={trip.status === 'Completed' ? 'success' : trip.status === 'Ongoing' ? 'warning' : 'neutral'} /></View></Card>) : null}
        {tab === 'cab' ? employee.cabBookingEnabled ? <Card><Text style={appStyles.itemTitle}>Mock cab request</Text><Text style={appStyles.meta}>Pickup: {employee.preferredPickupStop}</Text><Text style={appStyles.meta}>Destination: Pune Airport</Text><Text style={appStyles.meta}>Date: 16 Dec 2026, 6:30 PM</Text><View style={appStyles.action}><PrimaryButton label="Submit Request" onPress={() => { submitCabRequest({ employeeId: employee.id, pickup: employee.preferredPickupStop, destination: 'Pune Airport', dateTime: '16 Dec 2026, 6:30 PM', reason: 'Client meeting' }); setConfirmation('Request submitted - Pending'); }} /></View>{confirmation ? <Text style={appStyles.confirmation}>{confirmation}</Text> : null}</Card> : <Card><Text style={appStyles.itemTitle}>Cab booking is not enabled</Text><Text style={appStyles.meta}>Ask a Company Admin to enable it for this employee.</Text></Card> : null}
        <View style={appStyles.tabs}>
          {(['home', 'route', 'trips', 'cab'] as const).map((item) => <Pressable key={item} onPress={() => { setTab(item); setConfirmation(''); }} style={[appStyles.tab, tab === item && appStyles.activeTab]}><Text style={[appStyles.tabText, tab === item && appStyles.activeTabText]}>{item === 'home' ? 'HOME' : item === 'route' ? 'ROUTE' : item.toUpperCase()}</Text></Pressable>)}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function CorpRoviaApp() {
  const [role, setRole] = useState<DemoRole | null>(null);
  const { setRole: setDemoRole } = useDemo();

  const enter = (nextRole: DemoRole) => {
    setDemoRole(nextRole);
    setRole(nextRole);
  };

  if (!role) return <Welcome onEnter={enter} />;
  return (
    <View style={{ flex: 1 }}>
      {role === 'admin' ? <AdminView /> : role === 'driver' ? <DriverView /> : <EmployeeView />}
      <Pressable onPress={() => setRole(null)} style={appStyles.exitButton}><Text style={appStyles.exitText}>EXIT DEMO ROLE</Text></Pressable>
    </View>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <DemoProvider><CorpRoviaApp /></DemoProvider>
    </SafeAreaProvider>
  );
}

const appStyles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  welcome: { flexGrow: 1, justifyContent: 'center', padding: spacing.xl },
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
  content: { gap: spacing.sm, padding: spacing.lg, paddingBottom: 96 },
  summaryGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  summaryValue: { color: colors.text, fontSize: 22, fontWeight: '900', marginTop: spacing.xs },
  summaryLabel: { color: colors.textMuted, fontSize: 12, marginTop: spacing.xs },
  sectionTitle: { color: colors.text, fontSize: 17, fontWeight: '800', marginTop: spacing.md },
  row: { alignItems: 'flex-start', flexDirection: 'row', justifyContent: 'space-between' },
  itemTitle: { color: colors.text, fontSize: 15, fontWeight: '800' },
  meta: { color: colors.textMuted, fontSize: 13, marginTop: spacing.xs },
  action: { marginTop: spacing.md },
  switchRow: { alignItems: 'center', borderTopColor: colors.border, borderTopWidth: 1, flexDirection: 'row', justifyContent: 'space-between', marginTop: spacing.md, paddingTop: spacing.md },
  switchLabel: { color: colors.text, fontSize: 14, fontWeight: '700' },
  tabs: { bottom: 0, flexDirection: 'row', left: spacing.lg, position: 'absolute', right: spacing.lg, backgroundColor: colors.surface, borderColor: colors.border, borderRadius: radius.lg, borderWidth: 1, padding: spacing.xs },
  tab: { alignItems: 'center', borderRadius: radius.md, flex: 1, paddingVertical: spacing.sm },
  activeTab: { backgroundColor: '#DDECF2' },
  tabText: { color: colors.textMuted, fontSize: 10, fontWeight: '800' },
  activeTabText: { color: colors.primary },
  exitButton: { alignItems: 'center', bottom: 74, position: 'absolute', right: spacing.lg, backgroundColor: colors.primaryDark, borderRadius: radius.pill, paddingHorizontal: spacing.md, paddingVertical: spacing.sm },
  exitText: { color: '#FFFFFF', fontSize: 10, fontWeight: '900' },
  stop: { alignItems: 'center', borderBottomColor: colors.border, borderBottomWidth: 1, flexDirection: 'row', gap: spacing.md, paddingVertical: spacing.md },
  stopNumber: { alignItems: 'center', backgroundColor: '#DDECF2', borderRadius: radius.pill, height: 32, justifyContent: 'center', width: 32 },
  stopNumberText: { color: colors.primary, fontSize: 12, fontWeight: '900' },
  stopChoice: { alignItems: 'center', backgroundColor: colors.surface, borderColor: colors.border, borderRadius: radius.md, borderWidth: 1, flexDirection: 'row', justifyContent: 'space-between', padding: spacing.lg },
  selected: { backgroundColor: '#EDF5F8', borderColor: colors.primary },
  check: { color: colors.primary, fontSize: 16, fontWeight: '900' },
  confirmation: { backgroundColor: '#DFF3EA', borderRadius: radius.md, color: colors.success, fontSize: 13, fontWeight: '700', padding: spacing.md },
});