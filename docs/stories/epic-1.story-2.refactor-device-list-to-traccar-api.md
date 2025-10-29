
### **Story 2: Refactor Device List to Use Traccar API**

**Status:** `Draft`

**Story:**
**As a** user,
**I want** to see the list of my devices fetched from Traccar,
**so that** the application no longer relies on Supabase for core data.

**Acceptance Criteria:**
1.  The device list component in the UI fetches data using the `traccarApi.getDevices()` method.
2.  The application no longer makes any direct calls to Supabase for fetching device data.
3.  The UI displays the device list correctly, showing device name and status.
4.  Existing UI functionality related to the device list is preserved.
5.  Appropriate loading and error states are handled in the UI.
6.  Unit tests for the device list component are updated or created to reflect the new data source.

---

### **Dev Notes**

*This story focuses on migrating the device list UI component to use the new Traccar API client. It requires identifying the existing data fetching logic and replacing it.* 

**API Client Usage:**
*   Import `traccarApi` from `src/utils/traccarApi`.
*   Call `traccarApi.getDevices()` to fetch the list of devices.

**Component Location (Likely):**
*   The device list component is expected to be within `apps/web/src/app` or `apps/web/src/components`.
*   You will need to search for components that display device information and currently use Supabase for data fetching.

**Data Handling:**
*   The `traccarApi.getDevices()` method returns a `Promise<Device[]>`. Ensure the UI correctly handles this type.
*   Implement loading indicators while data is being fetched.
*   Display user-friendly error messages if `traccarApi.getDevices()` fails.

**Testing Requirements:**
*   Update existing tests or create new ones for the device list component.
*   Mock the `traccarApi.getDevices()` call in unit tests to ensure component logic is tested in isolation.
*   Verify that the component renders correctly with mock data, loading states, and error states.

**Technical Constraints:**
*   Maintain existing UI/UX. No visual changes are expected in this story.
*   Ensure all Supabase-related data fetching for devices is removed from the component.

---

### **Tasks / Subtasks**

*   [ ] **Task 1: Locate Device List Component** (AC: #1)
    *   [ ] Search `apps/web/src` for components responsible for displaying the device list.
    *   [ ] Identify the current data fetching mechanism (likely Supabase-related).

*   [ ] **Task 2: Integrate Traccar API Client** (AC: #1, #2)
    *   [ ] Import `traccarApi` into the identified device list component.
    *   [ ] Replace existing Supabase data fetching calls with `traccarApi.getDevices()`.

*   [ ] **Task 3: Implement UI States** (AC: #3, #4, #5)
    *   [ ] Implement loading state (e.g., a spinner) while fetching devices.
    *   [ ] Implement error state to display a message if device fetching fails.
    *   [ ] Ensure the device list renders correctly with data from `traccarApi`.

*   [ ] **Task 4: Update/Create Tests** (AC: #6)
    *   [ ] Update existing unit tests for the device list component to mock `traccarApi.getDevices()`.
    *   [ ] Create new unit tests if none exist, covering data display, loading, and error states.
