import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import {
  cabRequests as initialCabRequests,
  drivers as initialDrivers,
  employees as initialEmployees,
  routes as initialRoutes,
  trips as initialTrips,
  vehicles as initialVehicles,
} from '../data/mockData';
import type { CabRequest, DemoRole, DemoRoute, Driver, Employee, Trip, TripStatus, Vehicle } from '../types/models';

interface DemoContextValue {
  role: DemoRole;
  setRole: (role: DemoRole) => void;
  vehicles: Vehicle[];
  drivers: Driver[];
  routes: DemoRoute[];
  employees: Employee[];
  trips: Trip[];
  cabRequests: CabRequest[];
  setEmployeeCabPermission: (employeeId: string, enabled: boolean) => void;
  setPreferredPickup: (employeeId: string, stop: string) => void;
  setTripStatus: (tripId: string, status: TripStatus) => void;
  submitCabRequest: (request: Omit<CabRequest, 'id' | 'status'>) => void;
}

const DemoContext = createContext<DemoContextValue | null>(null);

export function DemoProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<DemoRole>('employee');
  const [vehicles] = useState(initialVehicles);
  const [drivers] = useState(initialDrivers);
  const [routes] = useState(initialRoutes);
  const [employees, setEmployees] = useState(initialEmployees);
  const [trips, setTrips] = useState(initialTrips);
  const [cabRequests, setCabRequests] = useState(initialCabRequests);

  const value = useMemo<DemoContextValue>(() => ({
    role,
    setRole,
    vehicles,
    drivers,
    routes,
    employees,
    trips,
    cabRequests,
    setEmployeeCabPermission: (employeeId, enabled) => {
      setEmployees((current) => current.map((employee) => employee.id === employeeId ? { ...employee, cabBookingEnabled: enabled } : employee));
    },
    setPreferredPickup: (employeeId, stop) => {
      setEmployees((current) => current.map((employee) => employee.id === employeeId ? { ...employee, preferredPickupStop: stop } : employee));
    },
    setTripStatus: (tripId, status) => {
      setTrips((current) => current.map((trip) => trip.id === tripId ? { ...trip, status } : trip));
    },
    submitCabRequest: (request) => {
      setCabRequests((current) => [{ ...request, id: `c${current.length + 1}`, status: 'Pending' }, ...current]);
    },
  }), [role, vehicles, drivers, routes, employees, trips, cabRequests]);

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemo() {
  const context = useContext(DemoContext);
  if (!context) throw new Error('useDemo must be used inside DemoProvider');
  return context;
}
