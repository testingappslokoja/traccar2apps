### **Story: Implement Driver Info Pop-up**

**Status:** `Approved`

**Story:**
**As a** user,
**I want** to see a driver's details when I hover over their map marker,
**so that** I can easily identify them.

**Acceptance Criteria:**
1.  Hovering the mouse over a driver's marker on the Leaflet map displays a pop-up.
2.  The pop-up contains the driver's image, name, and device ID.
3.  The pop-up disappears when the mouse is moved away from the marker.
4.  The feature works for all visible driver markers on the map.
5.  The data for the pop-up is correctly fetched from the Supabase database.

**Tasks / Subtasks:**
- [ ] **Task 1: Data Model Investigation** (AC: #2, #5)
    - [ ] Investigate the Supabase database schema to determine how a `deviceId` (from Traccar data) is linked to a user or driver profile in the `users` table (or a similar table).
    - [ ] Document the relationship for use in the data fetching logic.
- [ ] **Task 2: Data Fetching Logic** (AC: #5)
    - [ ] Implement the logic to fetch driver profile information (name, image URL) for all devices visible on the map.
    - [ ] Consider an efficient loading strategy (e.g., fetch all visible drivers' data at once rather than on each individual hover).
- [ ] **Task 3: Implement Pop-up UI** (AC: #1, #2, #3)
    - [ ] Use the Leaflet `bindPopup` method or a similar mechanism to attach a pop-up to each driver marker.
    - [ ] Create a simple React component to format the content of the pop-up, displaying the driver's image, name, and device ID.
    - [ ] Ensure the pop-up is triggered on hover and closes when the hover ends.
- [ ] **Task 4: Verify and Test** (AC: #4)
    - [ ] Create or update tests for the pop-up functionality.
    - [ ] Manually test the feature with multiple markers to ensure the correct information is displayed for each.
    - [ ] Run the project's linting and existing test suite to check for regressions.

**Dev Notes (Revised for Emphasis):**
*   **Data Relationship is Key:** The most critical part of this story is correctly identifying and querying the relationship between the Traccar `deviceId` and the `users` table in Supabase.
*   **Leaflet Pop-ups:** The `bindPopup` method in Leaflet is the standard way to handle this. You can provide it with HTML content, which can be rendered by your React component.
*   **CRITICAL PERFORMANCE GUIDANCE: Do NOT Fetch on Hover!**
    *   **Problem:** Fetching driver details from the database every time a user hovers over a marker will create a slow, unresponsive experience and generate excessive, unnecessary database queries. This is an anti-pattern and must be avoided.
    *   **Required Approach: Fetch on Map Load/View Change & Cache Client-Side.**
        1.  **Initial Load:** When the map component first loads, get the list of all devices currently visible within the map's bounds.
        2.  **Batch Fetch:** Perform a **single** database query to fetch the profile information (name, image URL, etc.) for **all** of those visible devices at once.
        3.  **Client-Side Cache:** Store this information in the React component's state or a client-side cache (like a JavaScript `Map` or object where the `deviceId` is the key).
        4.  **Bind from Cache:** When creating the Leaflet markers, read the driver details from this local cache to build the pop-up content. The hover event should only read from the cache, not trigger a database call.
        5.  **(Optional) Update on Pan/Zoom:** If the user pans or zooms the map to a new area, listen for the map's `moveend` or `zoomend` event. When the event fires, determine the new set of visible devices and fetch details for any *new* devices that aren't already in your client-side cache.
