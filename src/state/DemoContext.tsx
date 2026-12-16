import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import {
  activityItems as initialActivity,
  cabRequests as initialCabRequests,
  drivers as initialDrivers,
  employees as initialEmployees,
  issueReports as initialIssueReports,
  routes as initialRoutes,
  trips as initialTrips,
  vehicles as initialVehicles,
} from '../data/mockData';
import type {
  ActivityItem,
  CabRequest,
  CabRequestStatus,
  DemoRole,
  DemoRoute,
  Driver,
  Employee,
  IssueReport,
  Trip,
  TripStatus,
  Vehicle,
  VehicleType,
} from '../types/models';

interface DemoContextValue {
  role: DemoRole | null;
  setRole: (role: DemoRole | null) => void;
  vehicles: Vehicle[];
  drivers: Driver[];
  routes: DemoRoute[];
  employees: Employee[];
  trips: Trip[];
  cabRequests: CabRequest[];
  activity: ActivityItem[];
  issueReports: IssueReport[];

  // Vehicle actions
  addVehicle: (vehicle: Omit<Vehicle, 'id'>) => void;

  // Driver actions
  addDriver: (driver: Omit<Driver, 'id'>) => void;

  // Employee actions
  addEmployee: (employee: Omit<Employee, 'id'>) => void;
  setEmployeeCabPermission: (employeeId: string, enabled: boolean) => void;
  setPreferredPickup: (employeeId: string, stop: string) => void;
  setPreferredDrop: (employeeId: string, stop: string) => void;

  // Trip actions
  setTripStatus: (tripId: string, status: TripStatus) => void;

  // Cab request actions
  submitCabRequest: (request: Omit<CabRequest, 'id' | 'status'>) => void;
  updateCabRequestStatus: (requestId: string, status: CabRequestStatus) => void;

  // Driver issue actions
  submitIssueReport: (report: Omit<IssueReport, 'id'>) => void;

  // Reset
  resetDemoData: () => void;
}

const DemoContext = createContext<DemoContextValue | null>(null);

export function DemoProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<DemoRole | null>(null);
  const [vehicles, setVehicles] = useState<Vehicle[]>(initialVehicles);
  const [drivers, setDrivers] = useState<Driver[]>(initialDrivers);
  const [routes] = useState<DemoRoute[]>(initialRoutes);
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees);
  const [trips, setTrips] = useState<Trip[]>(initialTrips);
  const [cabRequests, setCabRequests] = useState<CabRequest[]>(initialCabRequests);
  const [activity, setActivity] = useState<ActivityItem[]>(initialActivity);
  const [issueReports, setIssueReports] = useState<IssueReport[]>(initialIssueReports);

  const addActivity = useCallback((item: Omit<ActivityItem, 'id'>) => {
    setActivity((prev) => [
      { ...item, id: `a${Date.now()}` },
      ...prev,
    ]);
  }, []);

  const addVehicle = useCallback((vehicle: Omit<Vehicle, 'id'>) => {
    setVehicles((prev) => [...prev, { ...vehicle, id: `v${Date.now()}` }]);
  }, []);

  const addDriver = useCallback((driver: Omit<Driver, 'id'>) => {
    setDrivers((prev) => [...prev, { ...driver, id: `d${Date.now()}` }]);
  }, []);

  const addEmployee = useCallback((employee: Omit<Employee, 'id'>) => {
    setEmployees((prev) => [...prev, { ...employee, id: `e${Date.now()}` }]);
  }, []);

  const setEmployeeCabPermission = useCallback((employeeId: string, enabled: boolean) => {
    setEmployees((prev) =>
      prev.map((emp) => (emp.id === employeeId ? { ...emp, cabBookingEnabled: enabled } : emp))
    );
    addActivity({
      title: `Cab booking ${enabled ? 'enabled' : 'disabled'}`,
      time: 'Just now',
      type: 'permission_change',
    });
  }, [addActivity]);

  const setPreferredPickup = useCallback((employeeId: string, stop: string) => {
    setEmployees((prev) =>
      prev.map((emp) => (emp.id === employeeId ? { ...emp, preferredPickupStop: stop } : emp))
    );
  }, []);

  const setPreferredDrop = useCallback((employeeId: string, stop: string) => {
    setEmployees((prev) =>
      prev.map((emp) => (emp.id === employeeId ? { ...emp, preferredDropStop: stop } : emp))
    );
  }, []);

  const setTripStatus = useCallback((tripId: string, status: TripStatus) => {
    setTrips((prev) =>
      prev.map((trip) => (trip.id === tripId ? { ...trip, status } : trip))
    );
    addActivity({
      title: `Trip ${status === 'Ongoing' ? 'started' : 'completed'}`,
      time: 'Just now',
      type: status === 'Ongoing' ? 'trip_start' : 'trip_end',
    });
  }, [addActivity]);

  const submitCabRequest = useCallback((request: Omit<CabRequest, 'id' | 'status'>) => {
    setCabRequests((prev) => [
      { ...request, id: `c${Date.now()}`, status: 'Pending' },
      ...prev,
    ]);
    addActivity({
      title: `Cab request submitted – ${request.pickup} → ${request.destination}`,
      time: 'Just now',
      type: 'cab_request',
    });
  }, [addActivity]);

  const updateCabRequestStatus = useCallback((requestId: string, status: CabRequestStatus) => {
    setCabRequests((prev) =>
      prev.map((req) => (req.id === requestId ? { ...req, status } : req))
    );
  }, []);

  const submitIssueReport = useCallback((report: Omit<IssueReport, 'id'>) => {
    setIssueReports((prev) => [{ ...report, id: `i${Date.now()}` }, ...prev]);
    addActivity({
      title: `Driver issue reported – ${report.type}`,
      time: 'Just now',
      type: 'issue_report',
    });
  }, [addActivity]);

  const resetDemoData = useCallback(() => {
    setVehicles(initialVehicles);
    setDrivers(initialDrivers);
    setEmployees(initialEmployees);
    setTrips(initialTrips);
    setCabRequests(initialCabRequests);
    setActivity(initialActivity);
    setIssueReports(initialIssueReports);
  }, []);

  const value = useMemo<DemoContextValue>(
    () => ({
      role,
      setRole,
      vehicles,
      drivers,
      routes,
      employees,
      trips,
      cabRequests,
      activity,
      issueReports,
      addVehicle,
      addDriver,
      addEmployee,
      setEmployeeCabPermission,
      setPreferredPickup,
      setPreferredDrop,
      setTripStatus,
      submitCabRequest,
      updateCabRequestStatus,
      submitIssueReport,
      resetDemoData,
    }),
    [
      role,
      vehicles,
      drivers,
      routes,
      employees,
      trips,
      cabRequests,
      activity,
      issueReports,
      addVehicle,
      addDriver,
      addEmployee,
      setEmployeeCabPermission,
      setPreferredPickup,
      setPreferredDrop,
      setTripStatus,
      submitCabRequest,
      updateCabRequestStatus,
      submitIssueReport,
      resetDemoData,
    ]
  );

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemo() {
  const context = useContext(DemoContext);
  if (!context) throw new Error('useDemo must be used inside DemoProvider');
  return context;
}

// Convenience helpers used across screens
export function getRouteName(routeId: string): string {
  if (routeId === 'r1') return 'Hinjawadi – Phase 1';
  if (routeId === 'r2') return 'Kharadi – Magarpatta';
  return routeId;
}

export function getVehicleTypeIcon(type: VehicleType): string {
  if (type === 'Bus') return '🚌';
  if (type === 'Cab') return '🚕';
  return '🚐';
}
