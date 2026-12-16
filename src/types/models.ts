export type DemoRole = 'admin' | 'driver' | 'employee';
export type TripStatus = 'Scheduled' | 'Ongoing' | 'Completed';
export type VehicleStatus = 'Active' | 'On Trip' | 'Inactive';
export type VehicleType = 'Bus' | 'Cab' | 'Van';
export type DriverAvailability = 'Available' | 'On Trip' | 'Off Duty';
export type CabRequestStatus = 'Pending' | 'Approved' | 'Rejected';

export interface Company {
  name: string;
  officeLocation: string;
  workingDay: string;
}

export interface Vehicle {
  id: string;
  registration: string;
  type: VehicleType;
  capacity: number;
  status: VehicleStatus;
  assignedDriverId: string;
  documentStatus: 'Valid' | 'Expiring Soon';
}

export interface Driver {
  id: string;
  name: string;
  phone: string;
  assignedVehicleId: string;
  availability: DriverAvailability;
  recentTrip: string;
  licenseNumber: string;
}

export interface RouteStop {
  name: string;
  time: string;
}

export interface DemoRoute {
  id: string;
  name: string;
  stops: RouteStop[];
}

export interface Employee {
  id: string;
  name: string;
  employeeId: string;
  department: string;
  shift: string;
  routeId: string;
  preferredPickupStop: string;
  preferredDropStop: string;
  cabBookingEnabled: boolean;
}

export interface Trip {
  id: string;
  date: string;
  routeId: string;
  startTime: string;
  vehicleId: string;
  driverId: string;
  status: TripStatus;
}

export interface CabRequest {
  id: string;
  employeeId: string;
  pickup: string;
  destination: string;
  dateTime: string;
  reason: string;
  status: CabRequestStatus;
}

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  time: string;
  unread: boolean;
  type: 'trip' | 'cab' | 'info';
}

export interface ActivityItem {
  id: string;
  title: string;
  time: string;
  type: 'trip_start' | 'trip_end' | 'cab_request' | 'permission_change' | 'issue_report';
}

export interface IssueReport {
  id: string;
  driverId: string;
  type: 'Traffic delay' | 'Vehicle problem' | 'Other';
  description: string;
  time: string;
}
