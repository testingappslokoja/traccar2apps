### **Story 3.1: Implement Order Status Display**

**Status:** `Done`

**Story:**
**As a** user,
**I want** to view the current status of my order,
**so that** I know what stage of the fulfillment process it is in.

**Acceptance Criteria:**
1.  A new page is created at the `/track/[orderId]` route.
2.  The page displays the unique order number from the URL.
3.  The page displays the current status of the order.
4.  The status updates correctly through the key stages: "Driver on the way to pick up," "Cylinder at gas branch," "Cylinder on the way back," and "Delivered."
5.  The page is responsive and provides a clear, user-friendly view of the order status.

---

### **Dev Notes**

*This story focuses on creating the UI for displaying the status of an order. For now, the status updates will be simulated on the client-side.*

**Component Structure:**
*   Create a new page component at `apps/web/src/app/track/[orderId]/page.tsx`.
*   Create a reusable `OrderStatus` component in `apps/web/src/components/ui/order-status.tsx` to display the status steps.

**State Management:**
*   Use `useState` and `useEffect` to simulate the order status updates. For example, you can cycle through the statuses every few seconds.

**Data Handling:**
*   The `orderId` will be retrieved from the URL using the `params` prop in a Next.js App Router page component.

**Styling:**
*   Use Tailwind CSS for all styling. The status display should be a clear, linear progression (e.g., a vertical or horizontal stepper).

---

### **Tasks / Subtasks**

*   [x] **Task 1: Create Order Status Component** (AC: #3, #4)
    *   [x] Create `apps/web/src/components/ui/order-status.tsx`.
    *   [x] Implement a component that takes the current status as a prop and visually represents the key stages of the order.

*   [x] **Task 2: Build Order Tracking Page UI** (AC: #1, #2, #5)
    *   [x] Create the directory `apps/web/src/app/track/[orderId]`.
    *   [x] Create the file `apps/web/src/app/track/[orderId]/page.tsx`.
    *   [x] Display the order number from the URL.
    *   [x] Integrate the `OrderStatus` component.

*   [x] **Task 3: Implement Simulated Status Updates** (AC: #4)
    *   [x] In the `OrderTrackingPage` component, use `useEffect` and `setTimeout` to cycle through the order statuses every few seconds to simulate real-time updates.

*   [x] **Task 4: Write Unit Tests** (AC: #2, #3, #4)
    *   [x] Create `apps/web/src/app/track/[orderId]/page.test.tsx`.
    *   [x] Write unit tests to verify that the order number is displayed correctly and that the `OrderStatus` component renders the correct status based on its props.



---



### **File List**



*   **Created**: `apps/web/src/components/ui/order-status.tsx`

*   **Created**: `apps/web/src/app/track/[orderId]/page.tsx`

*   **Created**: `apps/web/src/app/track/[orderId]/page.test.tsx`



---



## QA Results



### Review Date: 2025-10-17



### Reviewed By: Quinn (Test Architect)



### Code Quality Assessment



The implementation of the order status display is clean, well-structured, and adheres to the architectural guidelines. The use of a dedicated component for the status progression is a good practice.



### Refactoring Performed



None required. The implementation is of high quality.



### Compliance Check



-   Coding Standards: ✓

-   Project Structure: ✓

-   Testing Strategy: ✓

-   All ACs Met: ✓



### Improvements Checklist



-   [x] All items completed and verified.



### Security Review



N/A for this story.



### Performance Considerations



The use of `setInterval` for status updates is acceptable for this simulation, but for a production application, a more robust solution like WebSockets or server-sent events would be preferable.



### Files Modified During Review



None.



### Gate Status



Gate: PASS



### Recommended Status



✓ Ready for Done
