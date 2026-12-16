import type {
  ActivityItem,
  CabRequest,
  Company,
  DemoRoute,
  Driver,
  Employee,
  IssueReport,
  NotificationItem,
  Trip,
  Vehicle,
} from '../types/models';

// Fixed demo reference date
export const DEMO_DATE = '15 Dec 2026';
export const DEMO_DATE_PREV = '14 Dec 2026';
export const DEMO_DATE_NEXT = '16 Dec 2026';

export const company: Company = {
  name: 'Apex Technologies',
  officeLocation: 'Hinjawadi, Pune',
  workingDay: 'Monday – Friday',
};

export const vehicles: Vehicle[] = [
  {
    id: 'v1',
    registration: 'MH 12 AB 1234',
    type: 'Bus',
    capacity: 40,
    status: 'Active',
    assignedDriverId: 'd1',
    documentStatus: 'Valid',
  },
  {
    id: 'v2',
    registration: 'MH 12 CD 5678',
    type: 'Cab',
    capacity: 4,
    status: 'Active',
    assignedDriverId: 'd2',
    documentStatus: 'Expiring Soon',
  },
  {
    id: 'v3',
    registration: 'MH 12 EF 9012',
    type: 'Bus',
    capacity: 32,
    status: 'On Trip',
    assignedDriverId: 'd3',
    documentStatus: 'Valid',
  },
];

export const drivers: Driver[] = [
  {
    id: 'd1',
    name: 'Rahul Patil',
    phone: '+91 98765 11001',
    assignedVehicleId: 'v1',
    availability: 'Available',
    recentTrip: 'Hinjawadi Route – Completed',
    licenseNumber: 'MH1420200012345',
  },
  {
    id: 'd2',
    name: 'Sneha Kulkarni',
    phone: '+91 98765 11002',
    assignedVehicleId: 'v2',
    availability: 'Available',
    recentTrip: 'Airport Cab – Completed',
    licenseNumber: 'MH1420190054321',
  },
  {
    id: 'd3',
    name: 'Amit Deshmukh',
    phone: '+91 98765 11003',
    assignedVehicleId: 'v3',
    availability: 'On Trip',
    recentTrip: 'Kharadi Route – Ongoing',
    licenseNumber: 'MH1420180098765',
  },
];

export const routes: DemoRoute[] = [
  {
    id: 'r1',
    name: 'Hinjawadi – Phase 1',
    stops: [
      { name: 'Baner', time: '7:45 AM' },
      { name: 'Aundh', time: '8:00 AM' },
      { name: 'Wakad', time: '8:15 AM' },
      { name: 'Hinjawadi Phase 1', time: '8:30 AM' },
    ],
  },
  {
    id: 'r2',
    name: 'Kharadi – Magarpatta',
    stops: [
      { name: 'Kothrud', time: '8:10 AM' },
      { name: 'Swargate', time: '8:25 AM' },
      { name: 'Hadapsar', time: '8:40 AM' },
      { name: 'Magarpatta', time: '8:50 AM' },
    ],
  },
];

export const employees: Employee[] = [
  {
    id: 'e1',
    name: 'Priya Sharma',
    employeeId: 'EMP-1042',
    department: 'Product',
    shift: 'General  9:00 AM – 6:00 PM',
    routeId: 'r1',
    preferredPickupStop: 'Aundh',
    preferredDropStop: 'Aundh',
    cabBookingEnabled: true,
  },
  {
    id: 'e2',
    name: 'Rohan Mehta',
    employeeId: 'EMP-1088',
    department: 'Engineering',
    shift: 'General  9:00 AM – 6:00 PM',
    routeId: 'r2',
    preferredPickupStop: 'Kothrud',
    preferredDropStop: 'Kothrud',
    cabBookingEnabled: false,
  },
  {
    id: 'e3',
    name: 'Neha Joshi',
    employeeId: 'EMP-1123',
    department: 'Finance',
    shift: 'General  9:00 AM – 6:00 PM',
    routeId: 'r1',
    preferredPickupStop: 'Baner',
    preferredDropStop: 'Baner',
    cabBookingEnabled: true,
  },
];

export const trips: Trip[] = [
  {
    id: 't1',
    date: DEMO_DATE,
    routeId: 'r1',
    startTime: '7:45 AM',
    vehicleId: 'v1',
    driverId: 'd1',
    status: 'Scheduled',
  },
  {
    id: 't2',
    date: DEMO_DATE,
    routeId: 'r2',
    startTime: '8:10 AM',
    vehicleId: 'v3',
    driverId: 'd3',
    status: 'Ongoing',
  },
  {
    id: 't3',
    date: DEMO_DATE_PREV,
    routeId: 'r1',
    startTime: '7:45 AM',
    vehicleId: 'v1',
    driverId: 'd1',
    status: 'Completed',
  },
  {
    id: 't4',
    date: DEMO_DATE_PREV,
    routeId: 'r2',
    startTime: '8:10 AM',
    vehicleId: 'v3',
    driverId: 'd3',
    status: 'Completed',
  },
];

export const cabRequests: CabRequest[] = [];

export const notifications: NotificationItem[] = [
  {
    id: 'n1',
    title: 'Trip started',
    body: 'Vehicle MH 12 EF 9012 started Kharadi route',
    time: '12 min ago',
    unread: true,
    type: 'trip',
  },
  {
    id: 'n2',
    title: 'Trip completed',
    body: 'Rahul Patil completed Hinjawadi route yesterday',
    time: '1 day ago',
    unread: false,
    type: 'trip',
  },
  {
    id: 'n3',
    title: 'Pickup scheduled',
    body: 'Your pickup at Aundh is confirmed for 8:00 AM',
    time: 'Today',
    unread: true,
    type: 'info',
  },
  {
    id: 'n4',
    title: 'Transport announcement',
    body: 'All routes will operate normally this week',
    time: '2 days ago',
    unread: false,
    type: 'info',
  },
];

export const activityItems: ActivityItem[] = [
  {
    id: 'a1',
    title: 'Trip started – Kharadi Route',
    time: '8:12 AM today',
    type: 'trip_start',
  },
  {
    id: 'a2',
    title: 'Trip completed – Hinjawadi Route',
    time: 'Yesterday 9:05 AM',
    type: 'trip_end',
  },
  {
    id: 'a3',
    title: 'Cab booking enabled – Priya Sharma',
    time: 'Yesterday 2:30 PM',
    type: 'permission_change',
  },
];

export const issueReports: IssueReport[] = [];
