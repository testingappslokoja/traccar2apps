### **Story: Fix Real-Time Map Marker Updates**

**Status:** `Approved`

**Story:**
**As a** user,
**I want** to see the delivery person's location update in real-time on the map,
**so that** I can accurately track my package.

**Acceptance Criteria:**
1.  The delivery person's marker on the Leaflet map moves to reflect their current GPS coordinates as they are received.
2.  Location updates are received from the Supabase database in real-time.
3.  The frontend correctly subscribes to and handles real-time updates from the relevant Supabase table.
4.  The solution does not introduce significant performance degradation or excessive database queries.

**Tasks / Subtasks:**
- [ ] **Task 1: Investigate the Data Pipeline** (AC: #1, #2)
    - [ ] Verify that the Traccar server is receiving live GPS data.
    - [ ] Confirm that the data is being successfully sent from Traccar to the Supabase database.
    - [ ] Check the Supabase table (e.g., `positions` or `devices`) to ensure new location data is present and updating.
- [ ] **Task 2: Implement Real-Time Subscription in Frontend** (AC: #2, #3)
    - [ ] Locate the map component in the `apps/web` directory that uses Leaflet.
    - [ ] Modify the data fetching logic to use the `@supabase/supabase-js` client's real-time subscription feature on the correct table.
    - [ ] Ensure the component correctly handles incoming real-time messages.
- [ ] **Task 3: Update Map Marker Position** (AC: #1, #3)
    - [ ] On receiving a new location update, update the component's state that holds the marker's coordinates.
    - [ ] Ensure the Leaflet marker re-renders at the new position on the map.
- [ ] **Task 4: Verify and Test** (AC: #4)
    - [ ] Create or update tests to verify the real-time functionality.
    - [ ] Manually test the feature to ensure the marker moves smoothly and accurately.
    - [ ] Run the project's linting and existing test suite to check for regressions.

**Dev Notes:**
*   **Primary Focus:** The main issue is likely in the frontend code within `apps/web`. The current implementation probably performs a one-time data fetch instead of subscribing to a real-time channel.
*   **Supabase Real-time:** You will need to use the `supabase.channel(...).on(...).subscribe()` pattern from the Supabase JS client. Make sure that "Realtime" is enabled for the relevant table in your Supabase project settings.
*   **Traccar Context:** While the root cause is likely in the frontend, a quick check to confirm data is flowing from Traccar to Supabase is a good first step to avoid debugging the wrong part of the system.
*   **Environment Variables:** Ensure your `.env.local` file in `apps/web` has the correct `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
