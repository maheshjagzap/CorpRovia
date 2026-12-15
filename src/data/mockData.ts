import type {
  CabRequest,
  Company,
  DemoRoute,
  Driver,
  Employee,
  NotificationItem,
  Trip,
  Vehicle,
} from '../types/models';

export const company: Company = {
  name: 'Apex Technologies',
  officeLocation: 'Pune Office',
  workingDay: 'Monday - Friday',
};

export const vehicles: Vehicle[] = [
  { id: 'v1', registration: 'MH 12 AB 1234', type: 'Bus', capacity: 40, status: 'Active', assignedDriverId: 'd1', documentStatus: 'Valid' },
  { id: 'v2', registration: 'MH 12 CD 5678', type: 'Cab', capacity: 4, status: 'Active', assignedDriverId: 'd2', documentStatus: 'Expiring Soon' },
  { id: 'v3', registration: 'MH 12 EF 9012', type: 'Bus', capacity: 32, status: 'On Trip', assignedDriverId: 'd3', documentStatus: 'Valid' },
];

export const drivers: Driver[] = [
  { id: 'd1', name: 'Rahul Patil', phone: '+91 98765 11001', assignedVehicleId: 'v1', availability: 'Available', recentTrip: 'Hinjawadi Route - Completed' },
  { id: 'd2', name: 'Sneha Kulkarni', phone: '+91 98765 11002', assignedVehicleId: 'v2', availability: 'Available', recentTrip: 'Airport Cab - Completed' },
  { id: 'd3', name: 'Amit Deshmukh', phone: '+91 98765 11003', assignedVehicleId: 'v3', availability: 'On Trip', recentTrip: 'Kharadi Route - Ongoing' },
];

export const routes: DemoRoute[] = [
  { id: 'r1', name: 'Hinjawadi - Phase 1', stops: [{ name: 'Baner', time: '7:45 AM' }, { name: 'Aundh', time: '8:00 AM' }, { name: 'Hinjawadi', time: '8:30 AM' }] },
  { id: 'r2', name: 'Kharadi - Magarpatta', stops: [{ name: 'Kothrud', time: '8:10 AM' }, { name: 'Swargate', time: '8:25 AM' }, { name: 'Magarpatta', time: '8:50 AM' }] },
];

export const employees: Employee[] = [
  { id: 'e1', name: 'Priya Sharma', employeeId: 'EMP-1042', department: 'Product', shift: 'General 9 AM - 6 PM', routeId: 'r1', preferredPickupStop: 'Aundh', preferredDropStop: 'Aundh', cabBookingEnabled: true },
  { id: 'e2', name: 'Rohan Mehta', employeeId: 'EMP-1088', department: 'Engineering', shift: 'General 9 AM - 6 PM', routeId: 'r2', preferredPickupStop: 'Kothrud', preferredDropStop: 'Kothrud', cabBookingEnabled: false },
  { id: 'e3', name: 'Neha Joshi', employeeId: 'EMP-1123', department: 'Finance', shift: 'General 9 AM - 6 PM', routeId: 'r1', preferredPickupStop: 'Baner', preferredDropStop: 'Baner', cabBookingEnabled: true },
];

export const trips: Trip[] = [
  { id: 't1', date: '15 Dec 2026', routeId: 'r1', startTime: '7:45 AM', vehicleId: 'v1', driverId: 'd1', status: 'Scheduled' },
  { id: 't2', date: '15 Dec 2026', routeId: 'r2', startTime: '8:10 AM', vehicleId: 'v3', driverId: 'd3', status: 'Ongoing' },
  { id: 't3', date: '14 Dec 2026', routeId: 'r1', startTime: '7:45 AM', vehicleId: 'v1', driverId: 'd1', status: 'Completed' },
];

export const cabRequests: CabRequest[] = [];

export const notifications: NotificationItem[] = [
  { id: 'n1', title: 'Vehicle MH 12 EF 9012 is on trip', time: '12 min ago', unread: true },
  { id: 'n2', title: 'Rahul Patil completed Hinjawadi Route', time: '35 min ago', unread: false },
];
