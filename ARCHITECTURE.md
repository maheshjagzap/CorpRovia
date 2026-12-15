# CorpRovia Mobile Demo Architecture

## 1. Architecture Goals

- One Expo/React Native application for iOS and Android.
- Static, typed demo data with no database or network dependency.
- Predictable role-based navigation for Admin, Driver, and Employee.
- Reusable UI components and screen-specific feature modules.
- Immediate local UI feedback for demo interactions.

## 2. Runtime Layers

1. **Routing layer**
   - Expo Router file-based routes under `src/app`.
   - `src/app/index.tsx` is the demo role-entry screen.
   - Route groups provide isolated navigation stacks for each role.

2. **State layer**
   - `DemoProvider` owns the selected role and mutable demo entities.
   - React Context is sufficient for this prototype and avoids backend-style dependencies.
   - State actions update vehicles, employees, trips, route preferences, and cab requests locally.

3. **Feature layer**
   - `src/features/admin` contains Admin dashboard and operations.
   - `src/features/driver` contains assigned-trip workflows.
   - `src/features/employee` contains route, trip, and cab-booking workflows.

4. **Presentation layer**
   - `src/components` contains reusable cards, buttons, badges, list rows, headers, and empty states.
   - `src/theme` contains shared colors, spacing, radius, and typography primitives.

5. **Data/type layer**
   - `src/types/models.ts` defines domain entities and unions.
   - `src/data/*.ts` contains realistic static sample records.

## 3. Proposed Folder Structure

```text
src/
  app/
    _layout.tsx
    index.tsx
    (admin)/
      _layout.tsx
      index.tsx
    (driver)/
      _layout.tsx
      index.tsx
    (employee)/
      _layout.tsx
      index.tsx
  components/
  data/
  features/
    admin/
    driver/
    employee/
  state/
  theme/
  types/
```

## 4. State Ownership

| State | Owner | Demo behavior |
|---|---|---|
| Selected role | DemoProvider | Controls role entry and initial route |
| Vehicles | DemoProvider | Add vehicles and read vehicle details |
| Drivers | DemoProvider | Add drivers and read assigned vehicle |
| Employees | DemoProvider | Toggle cab booking permission |
| Trips | DemoProvider | Start/complete trips and open details |
| Preferred stops | DemoProvider | Change an employee pickup locally |
| Cab requests | DemoProvider | Submit mock pending requests |

No application state is persisted. A restart restores the original sample data.

## 5. Navigation Model

- Admin: Home, Vehicles, Drivers, Employees, Trips
- Driver: Home, My Trips, Profile
- Employee: Home, My Route, My Trips, Cab, Profile

The bottom tabs are role-specific. Detail screens are pushed as stack routes from list items or dashboard cards.

## 6. Explicit Boundaries

The architecture intentionally excludes:

- Databases and backend/API services
- Authentication providers
- GPS, maps, routing, geocoding, and live ETA
- Push notifications
- External document storage
- Production security and tenant isolation

## 7. Data Flow

User action -> feature screen -> DemoProvider action -> in-memory state update -> re-rendered feature screen.

## 8. Development Sequence

1. Scaffold and navigation shell.
2. Shared theme and UI primitives.
3. Demo role entry and provider.
4. Admin operational screens.
5. Driver trip workflows.
6. Employee route and cab workflows.
7. Cross-platform layout and interaction verification.
